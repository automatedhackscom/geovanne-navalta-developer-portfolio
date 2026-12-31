import test from 'node:test'
import assert from 'node:assert/strict'
import { software } from '../src/software.ts'
test('independent showcases are unique and have validation scope',()=>{
  assert.equal(software.length,9)
  assert.equal(new Set(software.map(p=>p.id)).size,software.length)
  for(const p of software){assert.ok(p.version&&p.stack.length&&p.validation&&p.limitations)}
})
test('source links point only to verified public repositories',()=>{
  const expected = ["https://github.com/automatedhackscom/geovanne-navalta-advanced-website-scanner","https://github.com/automatedhackscom/geovanne-navalta-screen-capture","https://github.com/automatedhackscom/geovanne-navalta-hand-gesture-mouse-controller","https://github.com/automatedhackscom/geovanne-navalta-media-converter","https://github.com/automatedhackscom/geovanne-navalta-google-drive-storage-audit","https://github.com/automatedhackscom/geovanne-navalta-developer-portfolio","https://github.com/automatedhackscom/geovanne-navalta-countdown-pro-android","https://github.com/automatedhackscom/geovanne-navalta-smart-text-scanner-android","https://github.com/automatedhackscom/geovanne-navalta-time-tracker"]
  assert.deepEqual(software.filter(p=>p.repository).map(p=>p.repository).sort(),expected.sort())
  assert.ok(software.find(p=>p.id==='scanner')?.repository)
  assert.ok(software.find(p=>p.id==='countdown')?.repository)
})
