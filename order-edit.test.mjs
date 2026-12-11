import test from 'node:test';
import assert from 'node:assert/strict';
import {example} from './core.js';
import {updateOrder} from './order-edit.js';
import {receiptTimeline} from './receipt-timeline.js';
test('editing dates and times updates the receipt without replacing or reordering editor rows',()=>{
  const state=example('receipt'),rows=state.items,first=rows[0],last=rows.at(-1),ids=rows.map(x=>x.id);
  for(const item of rows)item.date='2026-12-11';
  updateOrder(state,last.id,'clock','00:30');
  assert.equal(state.items,rows);assert.equal(state.items[0],first);assert.equal(state.items.at(-1),last);
  assert.deepEqual(rows.map(x=>x.id),ids);
  assert.equal(receiptTimeline(state).groups[0].sides[last.side][0].id,last.id);
  updateOrder(state,last.id,'date','2026-12-10');
  assert.equal(receiptTimeline(state).groups[0].date,'2026-12-10');
  assert.deepEqual(rows.map(x=>x.id),ids);
});
test('invalid field edits roll back in place and do not stale other field handlers',()=>{
  const state=example('receipt'),rows=state.items,item=rows[0],before=structuredClone(state);
  for(const [key,value] of [['clock',''],['date','2026-02-30'],['amount','-1'],['scale',3],['name','']]){
    assert.throws(()=>updateOrder(state,item.id,key,value));
    assert.deepEqual(state,before);assert.equal(state.items,rows);assert.equal(state.items[0],item);
  }
  updateOrder(state,item.id,'amount','23.45');
  updateOrder(state,item.id,'clock','13:30');
  assert.equal(item.amount,'23.45');assert.equal(item.clock,'13:30');
  assert.throws(()=>updateOrder(state,'missing','clock','13:00'));
});
