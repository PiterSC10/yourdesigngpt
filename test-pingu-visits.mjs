import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {webcrypto} from 'node:crypto';
import {createHandler} from './api/pingucolor-visitas.js';
const source=readFileSync('pingucolor/visitas.js','utf8');
const ok={total:242,hoy:1,mes:242,fecha:'2026-12-29',historial:[],registrada:true,sitio:'pingucolor',registroPausado:false};
const pause=()=>new Promise(r=>setImmediate(r));
function fixture({choice='yes',nav='navigate',referrer='',state=new Map(),fail=false}={}){
 const calls=[],timers=[],handlers={},nodes=Object.fromEntries(['pcConsent','pcConsentEdit','pcNo','pcYes'].map(k=>[k,{focus(){}}]));
 const storage={getItem:k=>state.get(k)??null,setItem:(k,v)=>state.set(k,v),removeItem:k=>state.delete(k)};
 const document={hidden:false,referrer,getElementById:k=>nodes[k]??null,addEventListener:(k,fn)=>handlers[k]=fn};
 const window={addEventListener:(k,fn)=>handlers[k]=fn};
 const ctx={document,window,history:{state:null},location:{origin:'https://pingucolor.es',href:'https://pingucolor.es/graffiti-studio.html',search:'',hash:''},performance:{getEntriesByType:()=>[{type:nav}]},URL,URLSearchParams,crypto:webcrypto,sessionStorage:storage,localStorage:{getItem:()=>JSON.stringify({value:choice,until:Date.now()+10000}),setItem(){}},fetch:async(url,opt)=>{calls.push({url,opt});if(fail&&opt.method==='POST')throw Error('offline');return {ok:true,json:async()=>ok}},setTimeout:fn=>{timers.push(fn);return timers.length},clearTimeout(){},setInterval(){},AbortSignal,Intl,Date};
 runInNewContext(source,ctx);return {calls,timers,nodes,state,handlers};
}
test('consented direct SEO visit is registered and acknowledged',async()=>{const f=fixture();await pause();assert.equal(f.calls.length,1);assert.equal(f.calls[0].opt.method,'POST');assert.match(JSON.parse(f.calls[0].opt.body).session,/^[a-f0-9]{32}$/);assert.equal(f.state.has('pc-visit-pending-v2'),false);assert.ok(f.state.has('pc-visit-confirmed-v2'));});
test('rejected consent never sends a write',async()=>{const f=fixture({choice:'no'});await pause();assert.equal(f.calls.length,0);});
test('navigation from another counted PinguColor page does not duplicate, reload counts',async()=>{const state=new Map([['pc-visit-confirmed-v2',String(Date.now())]]);const internal=fixture({state,referrer:'https://pingucolor.es/animales.html'});await pause();assert.equal(internal.calls.length,0);const reload=fixture({state,nav:'reload',referrer:'https://pingucolor.es/animales.html'});await pause();assert.equal(reload.calls[0].opt.method,'POST');});
test('failed write retains same identifier across navigation and is acknowledged on retry',async()=>{const first=fixture({fail:true});await pause();const token=JSON.parse(first.calls[0].opt.body).session;assert.equal(first.state.get('pc-visit-pending-v2'),token);assert.ok(first.timers.length);const second=fixture({state:first.state,referrer:'https://pingucolor.es/animales.html'});await pause();assert.equal(JSON.parse(second.calls[0].opt.body).session,token);assert.equal(second.state.has('pc-visit-pending-v2'),false);});
test('public API validates domains and forwards the same idempotent token',async()=>{let calls=0;const h=createHandler({endpoint:'https://script.google.com/macros/s/test/exec',fetcher:async u=>{calls++;assert.equal(u.searchParams.get('session'),'a'.repeat(32));return {ok:true,json:async()=>ok}}});const call=async origin=>{let status,data;await h({method:'POST',headers:{origin,host:'vercel.example'},body:{session:'a'.repeat(32)}},{status(n){status=n},setHeader(){},end(v){data=JSON.parse(v)}});return {status,data}};assert.equal((await call('https://pingucolor.es')).status,200);assert.equal((await call('https://www.pingucolor.es')).status,200);assert.equal((await call('https://other.example')).status,403);assert.equal(calls,2);});
