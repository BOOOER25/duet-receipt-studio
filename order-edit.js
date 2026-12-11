import {validate} from './core.js';
// A field edit must not replace its row or discard the other inputs' objects.
// Validate in place and roll back only this field if the value is invalid.
export function updateOrder(state,id,key,value) {
  if(!['name','amount','date','clock','asset','scale'].includes(key))throw new Error('不支持的明细字段');
  const item=state.items.find(item=>item.id===id);
  if(!item)throw new Error('这笔明细已被移除');
  const previous=item[key];
  try{item[key]=value;validate(state);}
  catch(e){item[key]=previous;throw e;}
  return item;
}
