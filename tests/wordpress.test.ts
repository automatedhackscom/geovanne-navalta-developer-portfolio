import test from 'node:test'
import assert from 'node:assert/strict'
import { wordpressThemes, filterWordPressThemes, wordpressSourceLink, wordpressSourceRepository } from '../src/wordpress.ts'
test('archive catalog contains 34 unique reviewed theme releases',()=>{
 assert.equal(wordpressThemes.length,34)
 assert.equal(new Set(wordpressThemes.map(x=>x.id)).size,34)
 for(const t of wordpressThemes){assert.match(t.version,/^\d+\.\d+\.\d+$/);assert.deepEqual(Object.keys(t).sort(),['id','title','version'])}
})
test('archive filtering is case insensitive and handles no matches',()=>{
 assert.equal(filterWordPressThemes('  HOLIDAY HAVEN  ').length,1)
 assert.equal(filterWordPressThemes('1.21.0').length,1)
 assert.equal(filterWordPressThemes('').length,34)
 assert.equal(filterWordPressThemes('not-a-theme').length,0)
})

test('only the three reviewed public source projects have links',()=>{
 assert.equal(wordpressSourceLink('atlanta-lumina'),wordpressSourceRepository+'/tree/main/themes/atlanta-lumina')
 assert.equal(wordpressSourceLink('atlanta-lights-quora-theme'),'https://github.com/automatedhackscom/geovanne-navalta-atlanta-lights-community')
 assert.equal(wordpressSourceLink('christmas-light-installers-atlanta-theme'),wordpressSourceRepository+'/tree/main/themes/christmas-light-installers-atlanta-theme')
 assert.equal(wordpressThemes.filter(t=>wordpressSourceLink(t.id)).length,3)
})
