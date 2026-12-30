import test from 'node:test'
import assert from 'node:assert/strict'
import { software } from '../src/software.ts'
test('independent showcases are unique and have validation scope',()=>{
  assert.equal(software.length,7)
  assert.equal(new Set(software.map(p=>p.id)).size,software.length)
  for(const p of software){assert.ok(p.version&&p.stack.length&&p.validation&&p.limitations)}
})
test('only verified public repository has a source link',()=>{
  assert.deepEqual(software.filter(p=>p.repository).map(p=>p.repository),['https://github.com/automatedhackscom/geovanne-navalta-developer-portfolio'])
})
