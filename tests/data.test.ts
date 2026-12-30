import test from 'node:test'
import assert from 'node:assert/strict'
import { categories, projects, filterProjects, profile, experience } from '../src/data.ts'

test('all projects returned by default',()=>assert.equal(filterProjects('All','').length,projects.length))
test('categories select projects exclusively',()=>{for(const category of categories.slice(1)){const matches=filterProjects(category,'');assert.ok(matches.length);assert.ok(matches.every(p=>p.category===category))}})
test('search is case-insensitive and ignores surrounding whitespace',()=>assert.ok(filterProjects('All','  CLOUDFLARE  ').some(p=>p.id==='leadgen')))
test('combined filters and empty states',()=>{assert.equal(filterProjects('Web & CMS','Cloudflare').length,0);assert.equal(filterProjects('All','not-a-project').length,0)})
test('public references and unique projects',()=>{assert.equal(new Set(projects.map(p=>p.id)).size,projects.length);for(const p of projects){assert.ok([profile.portfolio,profile.about,profile.studio].includes(p.source));assert.ok(p.evidence&&p.approach.length&&p.flow.length===4)}})
test('career starts with remote work, not a claimed developer role',()=>assert.equal(experience.at(-1)?.title,'Started remote professional work'))
