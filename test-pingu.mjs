import test from 'node:test';
import assert from 'node:assert/strict';
import {cataloguePrice,allows,valid,createShop} from './api/pingu.js';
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
const order={immediate:true,waiver:true,action:'checkout',plan:'plus',adult:true};
test('no live keys, no production, no unauthorised purchases',async()=>{
 for(const patch of [{VERCEL_ENV:'production'},{PINGU_STRIPE_TEST_KEY:'sk_live_fake'},{PINGU_STRIPE_TEST_KEY:''}])assert.equal((await run(createShop({...env,...patch}),order,'',null,patch.VERCEL_ENV==='production'?'https://yourdesigngpt.es':origin)).code,503);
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
 assert.deepEqual((await run(shop,null,result.cookie+"x")).data.owned,[]);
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
test('live mode needs the catalogue, sales switch and verified Stripe receipt',{skip:!process.env.PINGU_V2_ART_KEY},async()=>{
 const host='https://yourdesigngpt.es';
 const cfg={...env,VERCEL_ENV:'production',PINGU_V2_ART_KEY:process.env.PINGU_V2_ART_KEY,PINGU_STRIPE_LIVE_KEY:'sk_live_fake',RESEND_API_KEY:'fake',YDG_BUDGET_FROM:'fake',PINGU_SALES:'enabled',PINGU_TAX_CODE:'txcd_10000000',PINGU_WEBHOOK_SECRET:'fake'};
 for(const k of ['PINGU_V2_ART_KEY','PINGU_SALES','PINGU_STRIPE_LIVE_KEY','RESEND_API_KEY']){
  assert.equal((await run(createShop({...cfg,[k]:''}),order,'',null,host)).code,503);
 }
 for(const [plan,price,count] of [['plus',399,120],['premium',799,500]]){
  let nonce;
  const shop=createShop(cfg,async(url,opt)=>{
   if(url.includes('/products/'))return Response.json(mockProduct(plan));
   if(opt.method==='POST'){
    nonce=opt.body.get('client_reference_id');
    assert.equal(opt.body.get('allowed_payment_method_types[0]'),'card');
    assert.equal(opt.body.get('automatic_tax[enabled]'),'true');
    assert.equal(opt.body.get('line_items[0][price]'),'price_'+plan);
    return Response.json({livemode:true,url:'https://checkout.stripe.com/fake'});
   }
   return Response.json({...paid,metadata:{...paid.metadata,plan},amount_total:price,client_reference_id:nonce,livemode:true});
  });
  assert.equal((await run(shop,null)).data.plates.flat().length,8);
  const init=await run(shop,{...order,plan},'',null,host);
  const result=await run(shop,{action:'confirm',session:'cs_live_fake'},init.cookie,null,host);
  assert.equal(result.code,200);
 assert.deepEqual((await run(shop,null,result.cookie+"x")).data.owned,[]);
  assert.equal(new Set((await run(shop,null,result.cookie)).data.plates.flat()).size,count);
 }
});
import {signed} from './api/pingu-hook.js';
import {createHmac} from 'node:crypto';
test('webhook rejects altered payload, wrong key and expired timestamp',()=>{
 const t=Math.floor(Date.now()/1000),body='{"ok":1}',sig=v=>'t='+v+',v1='+createHmac('sha256','test').update(v+'.'+body).digest('hex');
 assert.ok(signed(body,sig(t),'test'));
 assert.ok(!signed(body+' ',sig(t),'test'));
 assert.ok(!signed(body,sig(t),'bad'));
 assert.ok(!signed(body,sig(t-400),'test'));
});
test('upgrade requires a signed Plus purchase and explicit consent',async()=>{
 const shop=createShop(env);
 for(const patch of [{plan:'upgrade'},{immediate:false},{waiver:false}])assert.equal((await run(shop,{...order,...patch})).code,400)
});
test('verified Plus upgrades at 400 cents with the original Stripe customer',async()=>{
 let nonce,upgrading=false;
 const shop=createShop(env,async(url,opt)=>{
  if(opt.method==='POST'){
   nonce=opt.body.get('client_reference_id');
   if(upgrading){
    assert.equal(opt.body.get('customer'),'cus_test');
    assert.equal(opt.body.get('line_items[0][price_data][unit_amount]'),'400');
    assert.equal(opt.body.get('metadata[plus]'),'cs_test_original');
   }
   return Response.json({livemode:false,url:'https://checkout.stripe.com/test'});
  }
  return Response.json({...paid,id:'cs_test_original',customer:'cus_test',client_reference_id:nonce});
 });
 const init=await run(shop,order);
 const result=await run(shop,{action:'confirm',session:'cs_test_original'},init.cookie);
 upgrading=true;
 assert.equal((await run(shop,{...order,plan:'upgrade'},result.cookie)).code,200);
 assert.equal((await run(shop,{...order,plan:'premium'},result.cookie)).code,400);
});
test('failed or expired Checkout sessions do not issue a cookie',async()=>{
 for(const patch of [{status:'expired'},{payment_status:'unpaid'},{payment_intent:{status:'requires_payment_method'}}]){
  let nonce;
  const shop=createShop(env,async(url,opt)=>{
   if(opt.method==='POST'){nonce=opt.body.get('client_reference_id');return Response.json({livemode:false,url:'https://checkout.stripe.com/test'})}
   return Response.json({...paid,...patch,client_reference_id:nonce});
  });
  const start=await run(shop,order);
  const end=await run(shop,{action:'confirm',session:'cs_test_fail'},start.cookie);
  assert.equal(end.code,403);assert.equal(end.cookie,undefined);
 }
});

function mockProduct(plan){
 const [id,unit_amount]={plus:['prod_VorTCPIYn4LWC6',399],premium:['prod_VorThrahKIact6',799],upgrade:['prod_VorTdr9C3GonDk',400]}[plan];
 return {id,active:true,livemode:true,tax_code:'txcd_10000000',default_price:{
  id:'price_'+plan,active:true,livemode:true,type:'one_time',product:id,currency:'eur',tax_behavior:'inclusive',unit_amount}};
}
test('live catalogue uses only the three verified one-time prices',async()=>{
 for(const plan of ['plus','premium','upgrade']){
  const product=mockProduct(plan);
  assert.equal(await cataloguePrice(plan,async path=>{
   assert.equal(path,'products/'+product.id+'?expand[]=default_price');return product;
  }),'price_'+plan);
  for(const patch of [{type:'recurring'},{unit_amount:1},{currency:'usd'},{active:false},{livemode:false},{product:'other'},{tax_behavior:'exclusive'}]){
   await assert.rejects(cataloguePrice(plan,async()=>({...product,default_price:{...product.default_price,...patch}})));
  }
  await assert.rejects(cataloguePrice(plan,async()=>({...product,default_price:null})));
 }
});
test('paused sales preserve verified purchases and email recovery',async()=>{
 let link;
 const previous={...paid,id:'cs_test_previous',customer:'cus_1'};
 const shop=createShop({...env,PINGU_SALES:'disabled',RESEND_API_KEY:'fake',YDG_BUDGET_FROM:'test@example.com'},async(url,opt)=>{
  if(url.includes('resend')){link=JSON.parse(opt.body).text.split('#access=')[1];return Response.json({})}
  if(url.includes('cs_test_previous'))return Response.json(previous);
  return Response.json({data:url.includes('customers?')?[{id:'cus_1'}]:[previous]});
 });
 assert.equal((await run(shop,order)).code,503);
 assert.equal((await run(shop,null)).data.recovery,true);
 await run(shop,{action:'recover',adult:true,email:'test@example.com'});
 const restored=await run(shop,{action:'restore',link});
 assert.deepEqual((await run(shop,null,restored.cookie)).data.owned,['plus']);
 assert.equal((await run(shop,{action:'restore',link:link+'.extra'})).code,403);
});
test('upgrades require a paid and unrefunded Plus receipt for the same customer',async()=>{
 let nonce,customer='cus_1',refunded=false;
 const shop=createShop(env,async(url,opt)=>{
  if(opt.method==='POST'){
   nonce=opt.body.get('client_reference_id');
   return Response.json({livemode:false,url:'https://checkout.stripe.com/test'});
  }
  if(url.includes('cs_test_upgrade'))return Response.json({...paid,id:'cs_test_upgrade',amount_total:400,metadata:{shop:'pingu-v1',plan:'upgrade',plus:'cs_test_original'},customer:'cus_1',client_reference_id:nonce});
  return Response.json({...paid,id:'cs_test_original',customer,client_reference_id:nonce,payment_intent:{status:'succeeded',latest_charge:{refunded,amount_refunded:refunded?399:0,disputed:false}}});
 });
 const init=await run(shop,order);
 const plus=await run(shop,{action:'confirm',session:'cs_test_original'},init.cookie);
 const upgrade=await run(shop,{...order,plan:'upgrade'},plus.cookie);
 const confirm={action:'confirm',session:'cs_test_upgrade'};
 const result=await run(shop,confirm,upgrade.cookie);
 assert.deepEqual(result.data.owned,['premium']);
 customer='cus_2';
 assert.equal((await run(shop,confirm,upgrade.cookie)).code,403);
 customer='cus_1';refunded=true;
 assert.deepEqual((await run(shop,null,result.cookie)).data.owned,[]);
});
