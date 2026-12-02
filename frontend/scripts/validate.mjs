import assert from 'node:assert/strict';
import {lessons,tracks} from '../src/lessons.js';
import {guides} from '../src/guides.js';
import {spawnSync} from 'node:child_process';
const ids=new Set();let thin=0;const starterPass=[];
for(const l of lessons){
 assert(!ids.has(l.id),'Duplicate lesson '+l.id);ids.add(l.id);
 assert(tracks.includes(l.track),l.id+' invalid track');
 assert([1,2,3].includes(l.level),l.id+' invalid level');
 for(const k of ['title','concept','example','task','starter','hint','solution','tests','question'])assert(typeof l[k]==='string'&&l[k].trim(),l.id+' missing '+k);
 assert(Number.isInteger(l.answer)&&l.answer>=0&&l.answer<l.options.length,l.id+' invalid answer');
 assert(guides[l.title]?.steps?.length,l.id+' missing walkthrough');
 if(l.tests.trim().split('\n').length<3)thin++;
 if(!l.packages.length){
 const source=l.solution+'\n'+l.tests;
 const harness=l.id==='Python-async-concurrency' ? 'import asyncio\nasync def __lesson_test():\n'+source.split('\n').map(line=>'    '+line).join('\n')+'\nasyncio.run(__lesson_test())' : source;
 const result=spawnSync(process.env.PYTHON||'python',['-c',harness],{encoding:'utf8',timeout:10000});
 assert.equal(result.status,0,l.id+' failed: '+(result.stderr||result.error||''));
 if(l.id!=='Python-async-concurrency'){const starter=spawnSync(process.env.PYTHON||'python',['-c',l.starter+'\n'+l.tests],{encoding:'utf8',timeout:3000});if(starter.status===0)starterPass.push(l.id);}
 }
}
console.log('Validated '+lessons.length+' lessons; runnable standard-library reference solutions passed.');

console.log('Short test blocks:',thin);if(starterPass.length)console.warn('Starters passing tests:',starterPass.join(', '));
