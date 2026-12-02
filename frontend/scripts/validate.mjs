import assert from 'node:assert/strict';
import {lessons,tracks} from '../src/lessons.js';
import {guides} from '../src/guides.js';
import {spawnSync} from 'node:child_process';
const ids=new Set();
for(const l of lessons){
 assert(!ids.has(l.id),'Duplicate lesson '+l.id);ids.add(l.id);
 assert(tracks.includes(l.track),l.id+' invalid track');
 assert([1,2,3].includes(l.level),l.id+' invalid level');
 for(const k of ['title','concept','example','task','starter','hint','solution','tests','question'])assert(typeof l[k]==='string'&&l[k].trim(),l.id+' missing '+k);
 assert(Number.isInteger(l.answer)&&l.answer>=0&&l.answer<l.options.length,l.id+' invalid answer');
 assert(guides[l.title]?.steps?.length,l.id+' missing walkthrough');
 if(l.track==='Python'||l.track==='DSA'){
 const result=spawnSync(process.env.PYTHON||'python',['-c',l.solution+'\n'+l.tests],{encoding:'utf8',timeout:10000});
 assert.equal(result.status,0,l.id+' failed: '+(result.stderr||result.error||''));
 }
}
console.log('Validated '+lessons.length+' lessons; Python and DSA reference solutions passed.');
