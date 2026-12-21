import {randomBytes} from 'node:crypto';

// All paths are HMAC-derived identifiers. No email, gift code or personal name
// is stored in this shared Blob store. The fixed decision object is write-once.
export function makeGifts(sign, opts, blobLoader=()=>import('@vercel/blob')){
 const root='pingu-gifts-v1/';
 const emailHash=email=>sign('gift-email:'+email);
 const codeHash=code=>sign('gift-code:'+code);
 const prefix=hash=>root+hash+'/';
 const validHash=hash=>/^[a-f0-9]{64}$/.test(hash||'');
 const normalizeEmail=value=>{const email=String(value||'').trim().toLowerCase();return email.length<=180&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)?email:null};
 const codeValid=code=>/^PINTI-[A-F0-9]{24}$/.test(code);
 async function listGrants(hash){
  if(!validHash(hash))return [];
  const {list}=await blobLoader(), grants=[];let cursor;
  do{
   const result=await list({prefix:prefix(hash),cursor,token:opts.token});
   for(const blob of result.blobs){
    const [id,plan,kind]=blob.pathname.slice(prefix(hash).length).split('/');
    if(validHash(id)&&['plus','premium'].includes(plan)&&kind==='issued')grants.push({id,plan,path:prefix(hash)+id+'/'+plan+'/'});
   }
   cursor=result.hasMore?result.cursor:undefined;
  }while(cursor);
  const {get}=await blobLoader();
  return Promise.all(grants.map(async grant=>{
   const state=await get(grant.path+'decision',{access:'public',token:opts.token,useCache:false});
   const decision=state?.statusCode===200?await new Response(state.stream).text():'pending';
   return {...grant,state:['active','revoked'].includes(decision)?decision:'pending'};
  }));
 }
 const index=hash=>'pc-verified-v1/'+hash+'/';
 const proof=(hash,plan,exp)=>sign('verified-invite:'+hash+':'+plan+':'+exp);
 async function remember(email,plan,exp){
  if(!normalizeEmail(email)||!['premium','plus'].includes(plan)||!Number.isSafeInteger(exp)||exp<=Date.now())return false;
  const hash=emailHash(email),path=index(hash)+exp+'-'+proof(hash,plan,exp);
  const {list,put}=await blobLoader();
  const exists=async()=> (await list({prefix:path,limit:1,token:opts.token})).blobs.some(b=>b.pathname===path);
  if(await exists())return true;
  for(const access of ['public','private']){
   try{await put(path,'1',{token:opts.token,access,addRandomSuffix:false,allowOverwrite:false,contentType:'text/plain'});return true}
   catch{if(await exists())return true}
  }
  throw Error('Invitation storage unavailable')
 }
 async function verified(hash){
  if(!validHash(hash))return null;
  let cursor,plus=false;const {list}=await blobLoader();
  do{
   const result=await list({prefix:index(hash),cursor,token:opts.token});
   for(const b of result.blobs){
    const [exp,id]=b.pathname.slice(index(hash).length).split('-');
    if(!/^\d{13}$/.test(exp)||Number(exp)<=Date.now())continue;
    if(id===proof(hash,'premium',exp))return 'premium';
    if(id===proof(hash,'plus',exp))plus=true;
   }
   cursor=result.hasMore?result.cursor:undefined
  }while(cursor);
  return plus?'plus':null
 }
 async function rights(hash){const saved=await verified(hash);if(saved==='premium')return saved;
 const grants=await listGrants(hash);return grants.some(g=>g.state==='active'&&g.plan==='premium')?'premium':grants.some(g=>g.state==='active'&&g.plan==='plus')?'plus':saved}
 async function issue(email,plan){
  if(!['plus','premium'].includes(plan)||!normalizeEmail(email))throw Error('Invalid gift');
  const hash=emailHash(email),code='PINTI-'+randomBytes(12).toString('hex').toUpperCase(),id=codeHash(code),{put}=await blobLoader();
  await put(prefix(hash)+id+'/'+plan+'/issued','1',{access:'public',addRandomSuffix:false,allowOverwrite:false,token:opts.token,contentType:'text/plain'});
  return code;
 }
 async function identify(email,code){
  const clean=String(code||'').trim().toUpperCase();
  if(!normalizeEmail(email)||!codeValid(clean))return null;
  const hash=emailHash(email),id=codeHash(clean),g=(await listGrants(hash)).find(x=>x.id===id&&x.state!=='revoked');
  return g?{hash,id,plan:g.plan}:null;
 }
 async function decide(hash,id,action){
  if(!validHash(hash)||!validHash(id)||!['active','revoked'].includes(action))return null;
  let grant=(await listGrants(hash)).find(x=>x.id===id);
  if(!grant||grant.state!=='pending')return grant?.state===action?grant.plan:null;
  const {put}=await blobLoader();
  try{await put(grant.path+'decision',action,{access:'public',addRandomSuffix:false,allowOverwrite:false,token:opts.token,contentType:'text/plain'})}
  catch{grant=(await listGrants(hash)).find(x=>x.id===id);if(grant?.state!==action)return null}
  return grant.plan;
 }
 return {remember,normalizeEmail,emailHash,issue,identify,listGrants,rights,decide};
}
