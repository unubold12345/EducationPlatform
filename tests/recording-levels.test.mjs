// The recorded IELTS Listening files and the two free JLPT mocks are levelled (owner request 2026-12-07):
// scripts/audio/level-recordings.py measures them, changes the MP3 gain field without re-encoding and writes the record
// this test reads. A recording that is replaced no longer matches its hash here until the tool has been run on it again.
import test from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {existsSync,readFileSync,readdirSync} from "node:fs";

const root=new URL("../",import.meta.url);
const recordFile=new URL("scripts/audio/recording-levels.json",root);
const record=existsSync(recordFile)?JSON.parse(readFileSync(recordFile,"utf8")):{files:{}};
const served=[
 ...readdirSync(new URL("assets/listening-lab/",root)).filter(name=>name.endsWith(".mp3")).map(name=>"assets/listening-lab/"+name),
 ...readdirSync(new URL("assets/ielts-real-audio/",root)).filter(name=>name.endsWith(".mp3")).map(name=>"assets/ielts-real-audio/"+name),
 ...readdirSync(new URL("assets/free-audio/",root)).filter(name=>/^jlpt-n[45]-free-part-\d\.mp3$/.test(name)).map(name=>"assets/free-audio/"+name),
];

test("every recorded IELTS file and free JLPT part is in the levels record with the hash of the served file",()=>{
 assert.equal(served.length,40+48+8);
 assert.deepEqual(Object.keys(record.files).sort(),[...served].sort());
 for(const file of served)assert.equal(createHash("sha256").update(readFileSync(new URL(file,root))).digest("hex"),record.files[file].sha256,file);
});

test("the recordings sit near one level, and the parts of one test within 3.5 LU of each other",()=>{
 const groups={};
 for(const [file,entry] of Object.entries(record.files)){
  assert.ok(entry.lufs>=-24&&entry.lufs<=-19.5,`${file} is at ${entry.lufs} LUFS`);
  assert.ok(entry.steps<=0||entry.peak<=-0.5,`${file} was raised into clipping (peak ${entry.peak} dBFS)`);
  assert.ok(Math.abs(entry.from.lufs+entry.steps*1.505-entry.lufs)<0.06,file);
  (groups[entry.group]??=[]).push(entry.lufs);
 }
 assert.equal(Object.keys(groups).length,10+12+2);
 for(const [group,levels] of Object.entries(groups))assert.ok(Math.max(...levels)-Math.min(...levels)<=3.5,`${group}: ${levels.join(", ")}`);
});

test("the free-audio generator keeps the lower level of the two free JLPT Part 3 tracks",()=>{
 const source=readFileSync(new URL("scripts/audio/generate-free-audio.py",root),"utf8");
 assert.match(source,/'jlpt-n5-free-part-3\.mp3'/);assert.match(source,/'jlpt-n4-free-part-3\.mp3'/);
 for(const part of ["jlpt-n5-free-part-3.mp3","jlpt-n4-free-part-3.mp3"])assert.equal(record.files["assets/free-audio/"+part]?.steps,-4,part);
});
