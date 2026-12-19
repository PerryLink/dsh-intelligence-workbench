import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
const root = path.resolve(import.meta.dirname, '..')
const dsh = process.env.DSH_BIN || 'dsh'
const profile = 'e2e-intelligence'
const home = mkdtempSync(path.join(tmpdir(), 'dsh-intelligence-e2e-'))
const env = { ...process.env, DSH_HOME: home }
const run = args => {
  const r = spawnSync(dsh, args, { cwd: root, env, encoding: 'utf8' })
  if (r.status !== 0) throw new Error(`dsh ${args.join(' ')} failed: ${(r.stderr || r.stdout || '').slice(0, 1000)}`)
  return r.stdout
}
try {
  for (const spec of ['@perrylink/dsh-research-suite@0.1.18', 'dsh-industry-research@0.3.38', 'dsh-fund-research@0.6.0', 'dsh-deliverables@0.1.1', root]) {
    run(['plugin', '--profile', profile, 'add', spec])
  }
  const config = run(['--profile', profile, '--dump-config'])
  for (const id of ['dsh-intelligence-workbench', 'dsh-industry-research', 'dsh-fund-research', 'dsh-research-suite', 'dsh-deliverables']) {
    if (!config.includes(`id: ${id}`)) throw new Error(`missing plugin row: ${id}`)
  }
  if (!config.includes('id: preset-intelligence')) throw new Error('missing preset-intelligence row')
  console.log('PASS intelligence profile install')
} finally {
  rmSync(home, { recursive: true, force: true })
}
