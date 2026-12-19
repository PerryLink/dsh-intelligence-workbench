import assert from 'node:assert/strict'
import test from 'node:test'
import { apply, loadSkills, parseSkill } from '../index.js'

test('loads the intelligence skills', () => {
  const skills = loadSkills()
  assert.deepEqual(skills.map(skill => skill.name).sort(), ['intelligence-industry', 'intelligence-investment'])
  for (const skill of skills) {
    assert.ok(skill.description.length > 20)
    assert.ok(skill.whenToUse.length > 10)
    assert.match(skill.content, /未运行/u)
  }
  assert.ok(skills.find(skill => skill.name === 'intelligence-industry').content.includes('industry_map'))
  assert.ok(skills.find(skill => skill.name === 'intelligence-investment').content.includes('fund_research'))
})

test('rejects malformed frontmatter', () => {
  assert.throws(() => parseSkill('no frontmatter', '/x'), /frontmatter/u)
  assert.throws(() => parseSkill('---\nname: Bad_Name\ndescription: x\n---\nbody', '/x'), /skill name/u)
  assert.throws(() => parseSkill('---\nname: dup\nname: dup\ndescription: x\n---\nbody', '/x'), /duplicate/u)
  assert.throws(() => parseSkill('---\nname: bad\nnot a pair\ndescription: x\n---\nbody', '/x'), /key: value/u)
})

test('registers the skill and honours enabled', () => {
  const registered = []
  const ctx = {
    get: name => name === 'skills'
      ? { register: skill => { registered.push(skill); return () => {} } }
      : undefined,
    effect: fn => fn(),
  }
  apply(ctx, {})
  assert.equal(registered.length, 2)
  assert.deepEqual(registered.map(skill => skill.name).sort(), ['intelligence-industry', 'intelligence-investment'])
  assert.equal(registered[0].metadata.provider, 'dsh-intelligence-workbench')

  registered.length = 0
  apply(ctx, { enabled: false })
  assert.equal(registered.length, 0)
})

test('registers the /intelligence discovery command', () => {
  const commands = []
  const ctx = {
    get: name => name === 'skills'
      ? { register: () => () => {} }
      : name === 'commands'
        ? { register: command => { commands.push(command); return () => {} } }
        : undefined,
    effect: fn => fn(),
  }
  apply(ctx, {})
  assert.deepEqual(commands.map(command => command.name), ['intelligence'])
  const sent = []
  const result = commands[0].handler({ agent: { steer: message => sent.push(message) }, rawInput: '储能行业' })
  assert.equal(result.kind, 'success')
  assert.match(result.text, /已交给/u)
  assert.equal(sent.length, 1)
  assert.match(sent[0].content[0].text, /intelligence-industry/u)
  assert.match(sent[0].content[0].text, /储能行业/u)
})
