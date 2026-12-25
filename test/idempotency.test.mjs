import assert from 'node:assert/strict';
const storage=new Map();globalThis.sessionStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
const api=await import('../src/utils/api.js');
const token='test.'+btoa(JSON.stringify({id:1}))+'.signature';let keys=[],fail=true;
globalThis.fetch=async(url,options)=>{keys.push(options.headers['Idempotency-Key']);if(fail){fail=false;throw Error('network');}return new Response(JSON.stringify({skin:{id:'test'},balance:100}),{status:200,headers:{'content-type':'application/json'}});};
await api.openCase('snow',token,1).catch(()=>{});await api.openCase('snow',token,1);assert.equal(keys[0],keys[1]);await api.openCase('snow',token,1);assert.notEqual(keys[1],keys[2]);
await api.sellSkin(token,1);await api.sellAllSkins(token);assert.ok(keys.every(key=>typeof key==='string'&&key.length>20));assert.equal(storage.size,0);console.log('PASS HTTP keys: network retry stable, successful repeat fresh, both sale endpoints protected, confirmed keys cleared');
