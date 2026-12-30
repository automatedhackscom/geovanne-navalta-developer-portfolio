import test from 'node:test'
import assert from 'node:assert/strict'
import { androidProjects, androidSourceRepository } from '../src/android.ts'
test('17 unique actual Android Studio projects have public links',()=>{
 assert.equal(androidProjects.length,17)
 assert.equal(new Set(androidProjects.map(t=>t.id)).size,17)
 assert.equal(androidSourceRepository,'https://github.com/automatedhackscom/geovanne-navalta-android-app-portfolio')
})
