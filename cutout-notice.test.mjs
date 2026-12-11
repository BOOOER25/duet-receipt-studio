import test from 'node:test';
import assert from 'node:assert/strict';
import {createCutoutNotice} from './cutout-notice.js';
test('download notice appears once, including across page sessions',()=>{
  const values=new Map(),storage={getItem:key=>values.get(key),setItem:(key,value)=>values.set(key,value)};
  const first=createCutoutNotice(()=>storage,'receipt-cutout');
  assert.equal(first(),true);
  assert.equal(first(),false);
  assert.equal(createCutoutNotice(()=>storage,'receipt-cutout')(),false);
  assert.equal(createCutoutNotice(()=>storage,'another-project')(),true);
});
test('restricted storage never prevents processing and only reminds once in memory',()=>{
  const notice=createCutoutNotice(()=>{throw new Error('storage denied');},'receipt-cutout');
  assert.equal(notice(),true);
  assert.equal(notice(),false);
  const readOnly=createCutoutNotice(()=>({getItem:()=>null,setItem:()=>{throw new Error('quota');}}),'receipt-cutout');
  assert.equal(readOnly(),true);
  assert.equal(readOnly(),false);
});
