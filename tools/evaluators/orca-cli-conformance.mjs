import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import process from 'node:process'

const checkout = path.resolve(process.argv[2] ?? '')
const wrapper = path.join(checkout, 'config', 'scripts', 'orca-dev.mjs')
const entrypoint = path.join(checkout, 'out', 'cli', 'index.js')

if (!process.argv[2] || !existsSync(wrapper) || !existsSync(entrypoint)) {
  console.error(
    'Usage: node tools/evaluators/orca-cli-conformance.mjs <built-orca-checkout>\n' +
      'The checkout must contain config/scripts/orca-dev.mjs and a built out/cli/index.js.'
  )
  process.exit(2)
}

const isolatedConfig = mkdtempSync(path.join(tmpdir(), 'orca-cli-conformance-config.'))
const invocationEnv = { ...process.env }
delete invocationEnv.ORCA_PAIRING_CODE
delete invocationEnv.ORCA_CLI_CWD
invocationEnv.ORCA_DEV_USER_DATA_PATH = isolatedConfig
invocationEnv.ORCA_ENVIRONMENT = 'conformance-must-not-resolve'

function run(args) {
  const result = spawnSync(process.execPath, [wrapper, ...args], {
    cwd: checkout,
    env: invocationEnv,
    encoding: 'utf8',
    timeout: 10_000,
    maxBuffer: 10 * 1024 * 1024
  })
  if (result.error) throw result.error
  return result
}

function requireSuccess(label, result) {
  const stderr = result.stderr?.trim() ?? ''
  if (result.status !== 0 || result.signal || stderr) {
    throw new Error(
      `${label} failed: exit=${result.status} signal=${result.signal ?? 'none'} ` +
        `stderr=${JSON.stringify(stderr)}`
    )
  }
}

try {
  const schemaResult = run(['agent-context', '--json'])
  requireSuccess('agent-context', schemaResult)
  const schema = JSON.parse(schemaResult.stdout)

  const rootResult = run(['--help'])
  requireSuccess('root help', rootResult)
  const rootHelp = rootResult.stdout

  const parsed = schema.commands.filter((command) => command.argumentMode === 'parsed')
  const passthrough = schema.commands.filter((command) => command.argumentMode === 'passthrough')
  const leafFailures = []

  for (const command of parsed) {
    const result = run([...command.path, '--help'])
    const stdout = result.stdout ?? ''
    const stderr = result.stderr?.trim() ?? ''
    const problems = []
    if (result.status !== 0) problems.push(`exit=${result.status}`)
    if (result.signal) problems.push(`signal=${result.signal}`)
    if (stderr) problems.push(`stderr=${JSON.stringify(stderr)}`)
    if (!stdout.includes(`orca ${command.command}`)) problems.push('missing heading')
    if (!stdout.includes(`Usage: ${command.usage}`)) problems.push('missing usage')
    if (!stdout.includes(command.summary)) problems.push('missing summary')
    if (problems.length > 0) leafFailures.push({ command: command.command, problems })
  }

  const groupedCommands = new Map()
  for (const command of schema.commands.filter((entry) => entry.path.length > 1)) {
    const group = command.path[0]
    const entries = groupedCommands.get(group) ?? []
    entries.push(command)
    groupedCommands.set(group, entries)
  }

  const groupFailures = []
  for (const [group, commands] of groupedCommands) {
    const result = run([group, '--help'])
    const stdout = result.stdout ?? ''
    const stderr = result.stderr?.trim() ?? ''
    const missing = commands
      .filter((command) => !stdout.includes(command.path.slice(1).join(' ')))
      .map((command) => command.command)
    if (result.status !== 0 || result.signal || stderr || missing.length > 0) {
      groupFailures.push({
        group,
        exit: result.status,
        signal: result.signal,
        stderr,
        missing
      })
    }
  }

  const rootMissing = schema.commands
    .filter((command) => !rootHelp.includes(command.command))
    .map((command) => command.command)
  const packageJson = JSON.parse(readFileSync(path.join(checkout, 'package.json'), 'utf8'))
  const commit = execFileSync('git', ['rev-parse', 'HEAD'], {
    cwd: checkout,
    encoding: 'utf8'
  }).trim()

  const report = {
    source: { version: packageJson.version, commit },
    schema: {
      version: schema.schemaVersion,
      commands: schema.commandCount,
      parsed: parsed.length,
      passthrough: passthrough.length
    },
    leafHelp: { checked: parsed.length, failures: leafFailures },
    groupHelp: { checked: groupedCommands.size, failures: groupFailures },
    rootHelp: {
      missingCount: rootMissing.length,
      missing: rootMissing,
      orchestrationMissing: rootMissing.filter((command) =>
        command.startsWith('orchestration ')
      ),
      emulatorMissing: rootMissing.filter((command) => command.startsWith('emulator '))
    },
    passthrough: passthrough.map((command) => ({
      command: command.command,
      flags: command.flags,
      usage: command.usage,
      notes: command.notes
    }))
  }

  console.log(JSON.stringify(report, null, 2))
  if (leafFailures.length > 0 || groupFailures.length > 0) process.exitCode = 1
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error))
  process.exitCode = 1
} finally {
  rmSync(isolatedConfig, { recursive: true, force: true })
}
