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
 async function rights(hash){const grants=await listGrants(hash);return grants.some(g=>g.state==='active'&&g.plan==='premium')?'premium':grants.some(g=>g.state==='active'&&g.plan==='plus')?'plus':null}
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
 return {normalizeEmail,emailHash,issue,identify,listGrants,rights,decide};
}
