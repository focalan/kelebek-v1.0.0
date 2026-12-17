import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {branchKey,examFor,legacyGroups,validateSessions,preflight} from './sessions.js';
import {solve,signature} from './distribution.js';
import {reportData,copyMatrix,sheetsFor} from './report-data.js';
import {printDocument,reportTypes} from './reports.js';
const fixture=JSON.parse(readFileSync(process.argv[2]||'/tmp/k051-preview/fixture.json'));const sc=fixture.schools.high,s=sc.sessions[0];
const old=structuredClone(s);const canonical=validateSessions([old],[9,10,11,12])[0];assert.equal(signature(validateSessions([canonical],[9,10,11,12])[0],sc),signature(canonical,sc));
// Synthetic fixture: both schools represented in each grade; one shared and three split grade papers.
sc.students.forEach((st,i)=>st.institution=Math.floor(i/4)%2?'Anadolu Lisesi':'Fen Lisesi');
s.examGroups=legacyGroups(s,sc.students).flatMap(g=>g.grade===9?[g]:['Anadolu Lisesi','Fen Lisesi'].map((inst,i)=>({...g,id:`${g.id}-${i}`,name:g.name,branches:g.branches.filter(b=>JSON.parse(b)[0]===inst)})));
assert.equal(s.examGroups.length,7);assert.equal(new Set(sc.students.map(st=>examFor(s,st).id)).size,7);
const valid=validateSessions([s],[9,10,11,12])[0];assert.deepEqual(valid.examGroups,s.examGroups);
const duplicate=structuredClone(s);duplicate.examGroups[2].branches.push(duplicate.examGroups[1].branches[0]);assert.throws(()=>validateSessions([duplicate],[9,10,11,12]));
const missing=structuredClone(s);missing.examGroups[0].branches=[];assert(preflight(missing,sc).errors.some(x=>x.includes('Sınavı tanımlanmamış şube')));
const r=solve(s,sc,{seed:71});assert(!r.errors,JSON.stringify(r.errors));const d={sessionId:s.id,signature:signature(s,sc),assignments:r.assignments,locks:[],relaxed:r.levelCount>0,savedAt:new Date().toISOString()};sc.distributions=[d];
const data=reportData(s,sc,d),m=copyMatrix(data,2);assert.equal(data.rows.length,225);assert.equal(data.exams.length,7);assert.equal(m.total,225);assert.equal(m.total+m.spareTotal,239);for(const [i,x] of data.exams.entries())assert.equal(m.totals[i],sc.students.filter(st=>examFor(s,st).id===x.id).length);assert.equal(new Set(data.exams.map(x=>x.label)).size,7);assert.equal(sheetsFor(data,2)[3].rows[0].length,9);assert.equal((printDocument(data,'copies').match(/<section class="rp-page/g)||[]).length,2);
const out=process.argv[3];if(out){mkdirSync(out,{recursive:true});for(const k of Object.keys(reportTypes))writeFileSync(`${out}/${k}.html`,printDocument(data,k,{spare:2}));fixture.version=6;writeFileSync(`${out}/fixture.json`,JSON.stringify(fixture));}
console.log('Branch tests passed: legacy compatibility, duplicate/missing branch checks, 225 students, 7 separate papers, 239 copies incl. reserves, 2 matrix pages.');
