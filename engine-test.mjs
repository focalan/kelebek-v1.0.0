import assert from 'node:assert/strict';
import {solve,buildModel,inspect,signature,validateDistributions} from './distribution.js';
function fixture(n=300,rooms=15,mode='double',gender='same'){
 const students=Array.from({length:n},(_,i)=>({id:'s'+i,name:'Test '+i,number:String(i),grade:9+i%4,branch:'A',gender:i%3?'K':'E',special:[],room:'',desk:''}));
 const rs=Array.from({length:rooms},(_,i)=>({id:'r'+i,name:i===0?'9-A':'Salon '+(i+1),cols:5,rows:5,board:['top','right','bottom','left'][i%4],items:[...Array.from({length:12},(_,j)=>({id:'d'+j,kind:'desk',number:j+1,x:2*Math.floor(j/4),y:1+j%4,active:true})),{id:'door',kind:'door',x:0,y:0}]}));
 const school={year:'2026-2027',students,rooms:rs};const session={id:'t',year:school.year,studentIds:students.map(s=>s.id),roomIds:rs.map(r=>r.id),mode,gender,exams:{9:'A',10:'B',11:'C',12:'D'},rules:{sameDesk:true,frontBack:true,acrossAisle:true,avoidHome:true,balance:true}};return {school,session};}
function test(name,f,options={}){const start=Date.now();const r=solve(f.session,f.school,{seed:52,...options});assert(!r.errors,JSON.stringify(r.errors));const m=buildModel(f.session,f.school),report=inspect(m,r.assignments);assert.equal(report.errors.length,0);assert.equal(r.assignments.length,f.school.students.length);console.log(name,`${r.assignments.length} students, ${report.levelCount} level conflicts, ${Date.now()-start}ms`);return {r,m,report};}
let f=fixture();f.school.students[0].special=['alone','front'];f.school.students[0].room='9-A';f.school.students[1].special=['door'];f.school.students[2].room='Salon 2';f.school.students[2].desk='3';let a=test('300 students, same gender, special',f);assert.equal(a.report.levelCount,0);let locked=a.r.assignments.slice(0,8);let b=test('locked regeneration',f,{locked,seed:97});for(const x of locked)assert(b.r.assignments.some(y=>JSON.stringify(x)===JSON.stringify(y)));
let single=fixture(150,15,'single','mixed');assert.equal(test('single seating',single).report.levelCount,0);
let mixed=fixture(225,10,'double','mixed');assert.equal(test('mixed seating',mixed).report.levelCount,0);
let hard=fixture(25,1);assert(solve(hard.session,hard.school).errors);
let impossible=fixture(2,1);for(const s of impossible.school.students){s.room='9-A';s.desk='1';s.special=['alone'];}assert(solve(impossible.session,impossible.school,{attempts:4}).errors);
let relaxed=fixture(24,1,'double','mixed');for(const s of relaxed.school.students)s.grade=9;assert(test('unavoidable soft conflicts',relaxed,{attempts:4}).report.levelCount>0);
let tampered=structuredClone(a.r.assignments);tampered[0]={...tampered[1]};assert(inspect(a.m,tampered).errors.length);
const record={sessionId:f.session.id,signature:signature(f.session,f.school),assignments:a.r.assignments,locks:locked.map(x=>x.studentId),relaxed:false,savedAt:new Date().toISOString()};assert.equal(validateDistributions([record],[f.session]).length,1);f.school.students[0].name='changed';assert.notEqual(record.signature,signature(f.session,f.school));
console.log('All engine assertions passed');
