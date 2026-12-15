import test from 'node:test';
import assert from 'node:assert/strict';
import {allows,valid,createShop} from './api/pingu.js';
import {pattern} from './api/_pingu/pattern.js';
const origin='https://test.example';
const env={PINGU_URL:origin,PINGU_STRIPE_TEST_KEY:'sk_test_fake',PINGU_SESSION_SECRET:'1'.repeat(40),VERCEL_ENV:'preview'};
const paid={livemode:false,status:'complete',payment_status:'paid',mode:'payment',metadata:{shop:'pingu-v1',plan:'plus'},currency:'eur',amount_total:399,customer_details:{email:'test@example.com'},payment_intent:{status:'succeeded',latest_charge:{refunded:false,amount_refunded:0,disputed:false}}};
test('250 variations and plan limits',()=>{
 const ids=Array.from({length:250},(_,i)=>i);
 assert.equal(new Set(ids.map(pattern)).size,250);
 for(const [owned,count] of [[[],9],[['plus'],100],[['premium'],250],[['stars'],59],[['flowers'],50]])assert.equal(ids.filter(i=>allows(owned,i)).length,count);
 for(const i of [-1,1.3,250,NaN])assert.equal(allows(['premium'],i),false);
});
test('rejects invalid and reversed orders',()=>{
 assert.ok(valid(paid));
 for(const patch of [{status:'expired'},{livemode:true},{payment_status:'unpaid'},{amount_total:1},{currency:'usd'},{metadata:{plan:'premium'}},...[{refunded:true},{amount_refunded:100},{disputed:true}].map(c=>({payment_intent:{status:'succeeded',latest_charge:{refunded:false,...c}}}))])assert.ok(!valid({...paid,...patch}));
});
async function run(shop,body,cookie='',id,host=origin){
 const res={setHeader(k,v){if(k==='Set-Cookie')this.cookie=v.split(';')[0]},status(c){this.code=c;return this},json(b){this.data=b}};
 await shop({method:body?'POST':'GET',headers:{origin:host,cookie,'content-type':'application/json'},body,query:{id}},res);
 return res;
}
const order={action:'checkout',plan:'plus',adult:true};
test('no live keys, no production, no unauthorised purchases',async()=>{
 for(const patch of [{VERCEL_ENV:'production'},{PINGU_STRIPE_TEST_KEY:'sk_live_fake'},{PINGU_STRIPE_TEST_KEY:''}])assert.equal((await run(createShop({...env,...patch}),order)).code,503);
 const shop=createShop(env);
 for(const patch of [{adult:false},{plan:'constructor'},{plan:'bogus'}])assert.equal((await run(shop,{...order,...patch})).code,400);
 assert.equal((await run(shop,order,'',null,'https://other.example')).code,403);
 assert.equal((await run(shop,{action:'admin'})).code,403);
});
test('mock Stripe checkout binds browser, price and verified rights',async()=>{
 let nonce;
 const shop=createShop(env,async(url,opt)=>{
  if(opt.method==='POST'){
   assert.equal(opt.body.get('line_items[0][price_data][unit_amount]'),'399');
   nonce=opt.body.get('client_reference_id');
   return Response.json({livemode:false,url:'https://checkout.stripe.com/test'});
  }
  return Response.json({...paid,client_reference_id:nonce});
 });
 const confirm={action:'confirm',session:'cs_test_fake'};
 const init=await run(shop,{...order,amount:0});
 assert.equal(init.code,200);
 assert.equal((await run(shop,confirm)).code,403);
 const result=await run(shop,confirm,init.cookie);
 assert.equal(result.code,200);
 assert.equal((await run(shop,null,result.cookie,70)).code,200);
 assert.equal((await run(shop,null,result.cookie,110)).code,403);
 assert.equal((await run(shop,null,result.cookie+'x',70)).code,403);
});
test('simulated mail recovery',async()=>{
 let link;
 const shop=createShop({...env,RESEND_API_KEY:'fake',YDG_BUDGET_FROM:'test@example.com'},async(url,opt)=>{
 if(url.includes('resend')){link=JSON.parse(opt.body).text.split('#access=')[1];return Response.json({})}
 return Response.json({data:url.includes('customers?')?[{id:'cus_1'}]:[paid]});
 });
 await run(shop,{action:'recover',adult:true,email:'test@example.com'});
 assert.deepEqual((await run(shop,{action:'restore',link})).data.owned,['plus']);
 assert.equal((await run(shop,{action:'restore',link:link+'x'})).code,403);
});
test('private dashboard without payment or storage credentials',async()=>{
 const key='a'.repeat(48),shop=createShop({...env,PINGU_ADMIN_KEY:key,PINGU_STRIPE_TEST_KEY:''});
 assert.equal((await run(shop,{action:'admin',key:'wrong'})).code,403);
 assert.deepEqual((await run(shop,{action:'admin',key})).data,{stats:{},ready:false});
});
test('private catalogue is distinct and never exposed by the public endpoint',async()=>{
 for(const [stage,branch,n] of [['preview','pinti-vip',252],['production','pinti-vip',0],['preview','main',0]]){
  const shop=createShop({VERCEL_ENV:stage,VERCEL_GIT_COMMIT_REF:branch});
  let result;
  await shop({method:'GET',headers:{},query:{}},{setHeader(){},status(){return this},json(v){result=v}});
  assert.equal(result.plates.length,12);
  assert.equal(new Set(result.plates.flat()).size,n);
  assert.ok(result.plates.every(p=>p.length===n/12));
 }
});
