import pcInk0 from './_pingu/print0.js';
import pcInk1 from './_pingu/print1.js';
import pcInk2 from './_pingu/print2.js';
import pcInk3 from './_pingu/print3.js';
import pcInk4 from './_pingu/print4.js';
import pcInk5 from './_pingu/print5.js';
import pcInk6 from './_pingu/print6.js';
import pcInk7 from './_pingu/print7.js';
import pcInk8 from './_pingu/print8.js';
import pcInk9 from './_pingu/print9.js';
import pcInk10 from './_pingu/print10.js';
import pcInk11 from './_pingu/print11.js';
import pcInk12 from './_pingu/print12.js';
import pcInk13 from './_pingu/print13.js';
import pcInk14 from './_pingu/print14.js';
import pcInk15 from './_pingu/print15.js';
import pcInk16 from './_pingu/print16.js';
import pcInk17 from './_pingu/print17.js';
import pcInk18 from './_pingu/print18.js';
import pcInk19 from './_pingu/print19.js';
import pcInk20 from './_pingu/print20.js';
import pcInk21 from './_pingu/print21.js';
import pcInk22 from './_pingu/print22.js';
import pcInk23 from './_pingu/print23.js';
import pcInk24 from './_pingu/print24.js';
import pcInk25 from './_pingu/print25.js';
import pcInk26 from './_pingu/print26.js';
import row0 from './_pingu/locked0.js';
import row1 from './_pingu/locked1.js';
import row2 from './_pingu/locked2.js';
import row3 from './_pingu/locked3.js';
import row4 from './_pingu/locked4.js';
import row5 from './_pingu/locked5.js';
import row6 from './_pingu/locked6.js';
import row7 from './_pingu/locked7.js';
import row8 from './_pingu/locked8.js';
import row9 from './_pingu/locked9.js';
import row10 from './_pingu/locked10.js';
import row11 from './_pingu/locked11.js';
import {createDecipheriv} from 'node:crypto';
function unlock(secret){
 const rows=[row0,row1,row2,row3,row4,row5,row6,row7,row8,row9,row10,row11];
 return rows.flat().map((encoded,n)=>{
  const data=Buffer.from(encoded,'base64');
  const decipher=createDecipheriv('aes-256-gcm',Buffer.from(secret,'hex'),data.subarray(0,12));
  decipher.setAuthTag(data.subarray(-16));
  const images=JSON.parse(Buffer.concat([decipher.update(data.subarray(12,-16)),decipher.final()]));
  if(images.length!==(n<20?15:50))throw Error('catalogue');
  return images;
 });
}
import {metric,activity,funnelMetric,funnelTotals,funnelEvents} from './_pingu/metrics.js';
import {createHmac,timingSafeEqual,randomBytes} from 'node:crypto';
import {pattern} from './_pingu/pattern.js';
import {familyVault} from './_pingu/family.js';
import {makeGifts} from './_pingu/gifts.js';
import {mandalaArt} from './_pingu/mandala-master.js';
import {masterArt} from './_pingu/master.js';
const plans={plus:399,premium:799,upgrade:400,flowers:199,stars:199,hearts:199,gems:199,snow:199};
// YourDesignGPT web catalogue. Never take a product or price ID from the browser.
const products={plus:'prod_VorTCPIYn4LWC6',premium:'prod_VorThrahKIact6',upgrade:'prod_VorTdr9C3GonDk'};
export async function cataloguePrice(plan,stripe){
 if(!Object.hasOwn(products,plan))throw Error('Unknown plan');
 const id=products[plan];
 const product=await stripe('products/'+id+'?expand[]=default_price');
 const price=product.default_price;
 if(product.id!==id||!product.active||!product.livemode||product.tax_code!=='txcd_10000000'||
    !price?.active||!price.livemode||price.product!==id||!/^price_[A-Za-z0-9]+$/.test(price.id)||
    price.type!=='one_time'||price.currency!=='eur'||price.tax_behavior!=='inclusive'||
    price.unit_amount!==plans[plan])throw Error('Invalid PinguColor price');
 return price.id;
}
const packs=Object.keys(plans).slice(3);
const emailOf=s=>s.customer_details?.email?.trim().toLowerCase();
export function valid(s,live=false){
 return s.livemode===live && s.mode==='payment' && s.status==='complete' &&
 s.payment_status==='paid' && s.currency==='eur' && s.metadata?.shop==='pingu-v1' &&
 Object.hasOwn(plans,s.metadata.plan) && s.amount_total===plans[s.metadata.plan] &&
 !!emailOf(s) && s.payment_intent?.status==='succeeded' && s.payment_intent.latest_charge?.refunded===false &&
 !s.payment_intent.latest_charge.amount_refunded && !s.payment_intent.latest_charge.disputed;
}
export function allows(owned,id){
 return Number.isInteger(id)&&id>=0&&id<250&&(id<9||owned.includes('premium')||
 (owned.includes('plus')&&id<100)||owned.includes(packs[Math.floor(id/50)]));
}
export function createShop(env,request=fetch,blobLoader){
 const live=env.VERCEL_ENV==='production';
 const key=(live?env.PINGU_STRIPE_LIVE_KEY:env.PINGU_STRIPE_TEST_KEY)||'',secret=env.PINGU_SESSION_SECRET||'';
 const origin=live?'https://yourdesigngpt.es':env.PINGU_URL||(env.VERCEL_URL?'https://'+env.VERCEL_URL:'');
 let catalogue;
 if(env.PINGU_V2_ART_KEY)try{catalogue=unlock(env.PINGU_V2_ART_KEY)}catch{console.error('PinguColor catalogue unavailable')}
 const hasKey=live?/^(sk|rk)_live_/.test(key):/^(sk|rk)_test_/.test(key);
 const access=!!(hasKey&&(!live||catalogue)&&secret.length>=32&&/^https:\/\/[a-z0-9.-]+$/.test(origin));
 const recovery=!!(access&&env.RESEND_API_KEY&&env.YDG_BUDGET_FROM);
 const master=masterArt(env.PINGU_MASTER_KEY);
 const mandalas=mandalaArt(env.PINGU_MANDALA_KEY);
 const inviteReady=!!(recovery&&env.PINGU_GIFT_OWNER);
 const giftReady=!!(inviteReady&&env.BLOB_READ_WRITE_TOKEN);
 const gifts=makeGifts(value=>sign(value),{token:env.BLOB_READ_WRITE_TOKEN},blobLoader);
 const ready=!!(access&&(live?env.PINGU_SALES==='enabled'&&env.PINGU_TAX_CODE==='txcd_10000000'&&env.PINGU_WEBHOOK_SECRET&&recovery:env.PINGU_SALES!=='disabled'));
 const sign=value=>createHmac('sha256',secret).update(value).digest('hex');
 const tokenUntil=(purpose,data,exp)=>{
  const body=Buffer.from(JSON.stringify({purpose,data,exp})).toString('base64url');
  return body+'.'+sign(body);
 };
 const token=(purpose,data,ttl)=>tokenUntil(purpose,data,Date.now()+ttl);
 async function giftMail(origin,email,purpose,data,path,subject){
  const end=(Math.floor(Date.now()/900000)+2)*900000;
  const url=origin+(origin==='https://pingucolor.es'?path.replace('/pingucolor/','/'):path)+tokenUntil(purpose,data,end);
  const message=await request('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':sign('pingu-mail:'+purpose+':'+JSON.stringify(data)+':'+end)},body:JSON.stringify({from:env.YDG_BUDGET_FROM,to:[email],subject,text:'Enlace personal de PinguColor. Caduca en un máximo de 30 minutos. No lo compartas. '+url})});
  if(!message.ok)throw Error('Email unavailable');
 }
 function verify(purpose,str=''){
  const [body,sig,extra]=String(str).split('.');
  if(!access||extra!==undefined||!/^[a-f0-9]{64}$/.test(sig)||!timingSafeEqual(Buffer.from(sig),Buffer.from(sign(body))))return;
  const t=JSON.parse(Buffer.from(body,'base64url'));
  if(t.exp>Date.now()&&t.purpose===purpose)return t.data;
 }
 async function stripe(path,fields){
  const r=await request('https://api.stripe.com/v1/'+path,{method:fields?'POST':'GET',headers:{Authorization:'Bearer '+key},body:fields?new URLSearchParams(fields):undefined,signal:AbortSignal.timeout(9000)});
  if(!r.ok)throw Error('Stripe unavailable');
  return r.json();
 }
 const invitation=link=>{const data=verify('gift-invite',link);return data&&['plus','premium'].includes(data.plan)&&gifts.normalizeEmail(data.email)&&/^[a-f0-9]{32}$/.test(data.nonce)?data:null};
 const inviteCode=data=>'PINTI-'+sign('invite-code:'+data.nonce).slice(0,20).toUpperCase();
 const receipt=id=>stripe('checkout/sessions/'+encodeURIComponent(id)+'?expand[]=payment_intent.latest_charge');
 async function verifiedPlan(order){
  if(!valid(order,live))return;
  const {plan,plus}=order.metadata;
  if(plan!=='upgrade')return plan;
  if(order.metadata.gift_invite){const inv=invitation(order.metadata.gift_invite);return inv?.plan==='plus'&&emailOf(order)===inv.email?'premium':undefined;}
  if(order.metadata.gift){
   if(!giftReady||!await gifts.rights(order.metadata.gift))return;
   return 'premium';
  }
  if(!order.customer||!/^cs_(test|live)_[a-zA-Z0-9_]+$/.test(plus))return;
  const original=await receipt(plus);
  if(valid(original,live)&&original.metadata.plan==='plus'&&original.customer===order.customer)return 'premium';
 }
 async function purchases(email){
  const customers=await stripe('customers?limit=100&email='+encodeURIComponent(email));
  const result=[];
  for(const customer of customers.data){
   let after='';
   do{
    const batch=await stripe('checkout/sessions?limit=100&expand[]=data.payment_intent.latest_charge&customer='+encodeURIComponent(customer.id)+after);
    result.push(...batch.data.filter(s=>valid(s,live)&&emailOf(s)===email));
    after=batch.has_more?'&starting_after='+batch.data.at(-1).id:'';
   }while(after);
  }
  return result;
 }
 async function rememberInvite(link,inv){
  if(!giftReady)return false;
  const {exp}=JSON.parse(Buffer.from(link.split('.')[0],'base64url'));
  return gifts.remember(inv.email,inv.plan,exp);
 }
 const defaultOrigin=origin;
 return async(req,res)=>{
  const branded=live&&req.headers.host==='pingucolor.es';
  const origin=branded?'https://pingucolor.es':defaultOrigin;
  const home=origin+(branded?'/':'/pingucolor/');
  res.setHeader('Cache-Control','private, no-store');
  const send=(status,body)=>res.status(status).json(body);
  const cookie=(name,value,age)=>res.setHeader('Set-Cookie',name+'='+value+'; Path=/api/pingu; Max-Age='+age+'; Secure; HttpOnly; SameSite=Lax');
  const read=name=>req.headers.cookie?.split(/; */).find(v=>v.startsWith(name+'='))?.slice(name.length+1);
  const login=(owned,purchase,giftEmail,giftInvite,verifiedEmail)=>cookie('pc_access',token('access-v2',{owned,purchase,giftEmail,giftInvite,family:verifiedEmail?sign('family-account:'+verifiedEmail):undefined},live?2592000000:3600000),live?2592000:3600);
  try{
   const sessionData=verify('access-v2',read('pc_access'));
   let owned=sessionData?.owned||[],purchase;
   if(sessionData?.purchase&&(req.method==='GET'||req.body?.action==='checkout')){
    purchase=await receipt(sessionData.purchase);
    const current=await verifiedPlan(purchase);
    owned=current?[current]:[];
   }
   let giftPlan=null;
   const direct=inviteReady?invitation(sessionData?.giftInvite):null;
   if(direct&&req.method==='GET'&&!req.query?.collection&&giftReady){
    const marker=sign('indexed:'+sessionData.giftInvite);
    if(read('pc_indexed')!==marker&&await rememberInvite(sessionData.giftInvite,direct).catch(()=>false))cookie('pc_indexed',marker,2592000);
   }
   if(direct){giftPlan=direct.plan;if(!owned.includes('premium'))owned=[giftPlan];}
   if(giftReady&&sessionData?.giftEmail&&(req.method==='GET'||req.body?.action==='checkout')){
    giftPlan=await gifts.rights(gifts.emailHash(sessionData.giftEmail));
    if(giftPlan&&!owned.includes('premium'))owned=[giftPlan];
    if(!giftPlan&&!sessionData.purchase)owned=[];
   }
   if(req.method==='GET'){
    const level=owned.includes('premium')?2:owned.includes('plus')?1:0;
    const inkQuery=new URL(req.url||'','https://pingucolor.es').searchParams;
    if((req.query?.collection||inkQuery.get('collection'))==='ink'){
     const idx=Number(req.query?.id??inkQuery.get('id'))-1510;
     if(!Number.isInteger(idx)||idx<0||idx>=27||!level||(level===1&&idx>=9))return send(403,{});
     return send(200,{ink:[pcInk0,pcInk1,pcInk2,pcInk3,pcInk4,pcInk5,pcInk6,pcInk7,pcInk8,pcInk9,pcInk10,pcInk11,pcInk12,pcInk13,pcInk14,pcInk15,pcInk16,pcInk17,pcInk18,pcInk19,pcInk20,pcInk21,pcInk22,pcInk23,pcInk24,pcInk25,pcInk26][idx]});
    }
    if(req.query?.collection==='mandalas'||new URL(req.url||'','https://yourdesigngpt.es').searchParams.get('collection')==='mandalas'){
     return level===2&&mandalas.length===50?send(200,{mandalas}):send(403,{});
    }
    const plates=catalogue?.map((row,n)=>row.slice(0,level===2?row.length:level===1?n<12?10:0:n<7||n===20?1:0));
    return send(200,{schoolV2:level===2?[["A","B","C","D","E","F","G","H","I","J","K","L","M","N","Ñ","O","P","Q","R","S","T","U","V","W","X","Y","Z"],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[0,1,2,3,4,5,6,7,8,9,10,11],["España|Spain|es","Italia|Italy|it","Francia|France|fr","Alemania|Germany|de","Países Bajos|Netherlands|nl","Austria|Austria|at","Bélgica|Belgium|be","Irlanda|Ireland|ie","Polonia|Poland|pl","Ucrania|Ukraine|ua","Japón|Japan|jp","Suecia|Sweden|se","Dinamarca|Denmark|dk","Finlandia|Finland|fi","Bulgaria|Bulgaria|bg","Hungría|Hungary|hu","Estonia|Estonia|ee","Nigeria|Nigeria|ng","Afganistán|Afghanistan|af","Albania|Albania|al","Argelia|Algeria|dz","Andorra|Andorra|ad","Angola|Angola|ao","Antigua y Barbuda|Antigua & Barbuda|ag","Argentina|Argentina|ar","Armenia|Armenia|am","Australia|Australia|au","Azerbaiyán|Azerbaijan|az","Bahamas|Bahamas|bs","Baréin|Bahrain|bh","Bangladés|Bangladesh|bd","Barbados|Barbados|bb","Bielorrusia|Belarus|by","Belice|Belize|bz","Benín|Benin|bj","Bután|Bhutan|bt","Bolivia|Bolivia|bo","Bosnia y Herzegovina|Bosnia & Herzegovina|ba","Botsuana|Botswana|bw","Brasil|Brazil|br","Brunéi|Brunei|bn","Burkina Faso|Burkina Faso|bf","Burundi|Burundi|bi","Cabo Verde|Cape Verde|cv","Camboya|Cambodia|kh","Camerún|Cameroon|cm","Canadá|Canada|ca","República Centroafricana|Central African Republic|cf","Chad|Chad|td","Chile|Chile|cl","China|China|cn","Colombia|Colombia|co","Comoras|Comoros|km","Congo|Congo - Brazzaville|cg","República Democrática del Congo|Congo - Kinshasa|cd","Costa Rica|Costa Rica|cr","Côte d’Ivoire|Côte d’Ivoire|ci","Croacia|Croatia|hr","Cuba|Cuba|cu","Chipre|Cyprus|cy","Chequia|Czechia|cz","Yibuti|Djibouti|dj","Dominica|Dominica|dm","República Dominicana|Dominican Republic|do","Ecuador|Ecuador|ec","Egipto|Egypt|eg","El Salvador|El Salvador|sv","Guinea Ecuatorial|Equatorial Guinea|gq","Eritrea|Eritrea|er","Esuatini|Eswatini|sz","Etiopía|Ethiopia|et","Fiyi|Fiji|fj","Gabón|Gabon|ga","Gambia|Gambia|gm","Georgia|Georgia|ge","Ghana|Ghana|gh","Grecia|Greece|gr","Granada|Grenada|gd","Guatemala|Guatemala|gt","Guinea|Guinea|gn","Guinea-Bisáu|Guinea-Bissau|gw","Guyana|Guyana|gy","Haití|Haiti|ht","Honduras|Honduras|hn","Islandia|Iceland|is","India|India|in","Indonesia|Indonesia|id","Irán|Iran|ir","Irak|Iraq|iq","Israel|Israel|il","Jamaica|Jamaica|jm","Jordania|Jordan|jo","Kazajistán|Kazakhstan|kz","Kenia|Kenya|ke","Kiribati|Kiribati|ki","Corea del Norte|North Korea|kp","Corea del Sur|South Korea|kr","Kuwait|Kuwait|kw","Kirguistán|Kyrgyzstan|kg","Laos|Laos|la","Letonia|Latvia|lv","Líbano|Lebanon|lb","Lesoto|Lesotho|ls","Liberia|Liberia|lr","Libia|Libya|ly","Liechtenstein|Liechtenstein|li","Lituania|Lithuania|lt","Luxemburgo|Luxembourg|lu","Madagascar|Madagascar|mg","Malaui|Malawi|mw","Malasia|Malaysia|my","Maldivas|Maldives|mv","Mali|Mali|ml","Malta|Malta|mt","Islas Marshall|Marshall Islands|mh","Mauritania|Mauritania|mr","Mauricio|Mauritius|mu","México|Mexico|mx","Micronesia|Micronesia|fm","Moldavia|Moldova|md","Mónaco|Monaco|mc","Mongolia|Mongolia|mn","Montenegro|Montenegro|me","Marruecos|Morocco|ma","Mozambique|Mozambique|mz","Myanmar (Birmania)|Myanmar (Burma)|mm","Namibia|Namibia|na","Nauru|Nauru|nr","Nepal|Nepal|np","Nueva Zelanda|New Zealand|nz","Nicaragua|Nicaragua|ni","Níger|Niger|ne","Macedonia del Norte|North Macedonia|mk","Noruega|Norway|no","Omán|Oman|om","Pakistán|Pakistan|pk","Palaos|Palau|pw","Territorios Palestinos|Palestinian Territories|ps","Panamá|Panama|pa","Papúa Nueva Guinea|Papua New Guinea|pg","Paraguay|Paraguay|py","Perú|Peru|pe","Filipinas|Philippines|ph","Portugal|Portugal|pt","Catar|Qatar|qa","Rumanía|Romania|ro","Rusia|Russia|ru","Ruanda|Rwanda|rw","San Cristóbal y Nieves|St. Kitts & Nevis|kn","Santa Lucía|St. Lucia|lc","San Vicente y las Granadinas|St. Vincent & Grenadines|vc","Samoa|Samoa|ws","San Marino|San Marino|sm","Santo Tomé y Príncipe|São Tomé & Príncipe|st","Arabia Saudí|Saudi Arabia|sa","Senegal|Senegal|sn","Serbia|Serbia|rs","Seychelles|Seychelles|sc","Sierra Leona|Sierra Leone|sl","Singapur|Singapore|sg","Eslovaquia|Slovakia|sk","Eslovenia|Slovenia|si","Islas Salomón|Solomon Islands|sb","Somalia|Somalia|so","Sudáfrica|South Africa|za","Sudán del Sur|South Sudan|ss","Sri Lanka|Sri Lanka|lk","Sudán|Sudan|sd","Surinam|Suriname|sr","Suiza|Switzerland|ch","Siria|Syria|sy","Tayikistán|Tajikistan|tj","Tanzania|Tanzania|tz","Tailandia|Thailand|th","Timor-Leste|Timor-Leste|tl","Togo|Togo|tg","Tonga|Tonga|to","Trinidad y Tobago|Trinidad & Tobago|tt","Túnez|Tunisia|tn","Turquía|Türkiye|tr","Turkmenistán|Turkmenistan|tm","Tuvalu|Tuvalu|tv","Uganda|Uganda|ug","Emiratos Árabes Unidos|United Arab Emirates|ae","Reino Unido|United Kingdom|gb","Estados Unidos|United States|us","Uruguay|Uruguay|uy","Uzbekistán|Uzbekistan|uz","Vanuatu|Vanuatu|vu","Ciudad del Vaticano|Vatican City|va","Venezuela|Venezuela|ve","Vietnam|Vietnam|vn","Yemen|Yemen|ye","Zambia|Zambia|zm","Zimbabue|Zimbabwe|zw"],["Mercurio|Mercury|8","Venus|Venus|7","Tierra|Earth|6","Marte|Mars|5","Júpiter|Jupiter|4","Saturno|Saturn|3","Urano|Uranus|2","Neptuno|Neptune|1","Sol|Sun|0"],["Cabeza|Head","Cuello|Neck","Hombro|Shoulder","Brazo|Arm","Mano|Hand","Pecho|Chest","Abdomen|Abdomen","Rodilla|Knee","Pierna|Leg","Pie|Foot","Ojo|Eye","Oreja|Ear","Nariz|Nose","Boca|Mouth","Ceja|Eyebrow","Frente|Forehead","Mejilla|Cheek","Barbilla|Chin","Pelo|Hair","Codo|Elbow","Muñeca|Wrist","Tobillo|Ankle","Muslo|Thigh","Cadera|Hip"],["Jirafa|Giraffe|0","Cebra|Zebra|1","Panda|Panda|2","Mono|Monkey|5","Zorro|Fox|9","Gato|Cat|12","Bicicleta|Bicycle|33","Coche|Car|34","Vehículo_lunar|Moon_rover|63","Sol|Sun|60","Luna|Moon|61","Árbol|Tree|75","Flor|Flower|76","Delfín|Dolphin|105","Tiburón|Shark|109","Calamar|Squid|119","Plátano|Banana|150","Pera|Pear|151","Uvas|Grapes|152","Robot|Robot|165","Pingüino|Penguin|476","Conejo|Rabbit|281","Lápiz|Pencil|286","Reloj|Clock|291","Hipopótamo|Hippo|3","Cocodrilo|Crocodile|4","Koala|Koala|6","Canguro|Kangaroo|7","Rinoceronte|Rhino|8","Perezoso|Sloth|10","Erizo|Hedgehog|11","Ardilla|Squirrel|13","Oso polar|Polar bear|14","Helicóptero|Helicopter|31","Tractor|Tractor|32","Submarino|Submarine|36","Globo|Balloon|37","Monopatín|Skateboard|39","Ambulancia|Ambulance|40","Barco|Boat|42","Corona|Crown|47","Rana|Frog|48","Vestido|Dress|51","Anillo|Ring|52","Caballo|Horse|53","Collar|Necklace|54","Cisne|Swan|57","Tierra|Earth|62","Telescopio|Telescope|64","Satélite|Satellite|65","Estrella|Star|68","Perro|Dog|72","Bota|Boot|74","Cactus|Cactus|77","Montaña|Mountain|78","Seta|Mushroom|79","Rosa|Rose|80","Abeto|Fir tree|81","Cascada|Waterfall|82","Arcoíris|Rainbow|83","Tulipán|Tulip|84","Bellota|Acorn|85","Palmera|Palm tree|86","Unicornio|Unicorn|93","Libro|Book|97","Fantasma|Ghost|98","Caballito de mar|Seahorse|107","Medusa|Jellyfish|108","Foca|Seal|111","Concha|Shell|115","Orca|Orca|116","Cangrejo|Crab|117","Raqueta|Racket|120","Guante|Glove|122","Medalla|Medal|127","Casco|Helmet|133","Fresa|Strawberry|153","Manzana|Apple|155","Kiwi|Kiwi|156","Aguacate|Avocado|160"],["Alegría|Joy","Tristeza|Sadness","Enfado|Anger","Sorpresa|Surprise","Miedo|Fear","Calma|Calm","Vergüenza|Embarrassment","Ilusión|Excitement","Duda|Doubt","Preocupación|Worry"],["Stop|Stop","Ceda_el_paso|Give_way","Entrada_prohibida|No_entry","Dirección_obligatoria|Go_straight","Giro_a_la_derecha|Turn_right","Límite_30|Speed_limit_30","Límite_50|Speed_limit_50","Prohibido_estacionar|No_parking","Sentido_giratorio|Roundabout","Peligro|Warning","Sentido obligatorio hacia la izquierda|Go left","Paso obligatorio por la derecha|Keep right","Paso obligatorio por la izquierda|Keep left","Circulación prohibida|No vehicles","Prohibido parar y estacionar|No stopping or parking","Estacionamiento|Parking","Calzada con prioridad|Priority road","Fin de prioridad|End of priority","Velocidad mínima 30|Minimum speed 30","Fin de prohibiciones|End of restrictions","Estrechamiento de calzada|Road narrows","Semáforos|Traffic lights","Curva a la derecha|Right bend","Curva a la izquierda|Left bend","Intersección con prioridad de la derecha|Give way to the right","Límite 20|Speed limit 20","Límite 40|Speed limit 40","Límite 60|Speed limit 60","Límite 80|Speed limit 80","Límite 90|Speed limit 90"],["Jirafa|Giraffe|0|Sabana|Savanna","Cebra|Zebra|1|Sabana|Savanna","Panda|Panda|2|Bambú|Bamboo","Koala|Koala|6|Eucaliptal|Eucalyptus_forest","Oso_polar|Polar_bear|14|Ártico|Arctic","Delfín|Dolphin|105|Océano|Ocean","Tiburón|Shark|109|Océano|Ocean","Calamar|Squid|119|Océano|Ocean","Zorro|Fox|9|Bosque|Forest","Mono|Monkey|5|Selva|Rainforest","Canguro|Kangaroo|7|Pradera|Grassland","Cocodrilo|Crocodile|4|Río|River"],["Casa|House","Estrella|Star","Pez|Fish","Barco|Boat","Árbol|Tree","Corona|Crown","Corazón|Heart","Cohete|Rocket","Mariposa|Butterfly","Flecha|Arrow","Montaña|Mountain","Flor|Flower"],[1,2,3,4,5,6,7,8,9,10,11,12,"Habitación 1|Room 1","Habitación 2|Room 2","Habitación 3|Room 3","Habitación 4|Room 4","Habitación 5|Room 5","Habitación 6|Room 6","Habitación 7|Room 7","Habitación 8|Room 8","Habitación 9|Room 9","Habitación 10|Room 10","Habitación 11|Room 11","Habitación 12|Room 12"]]:null,school:level===2?[["A","B","C","D","E","F","G","H","I","J","K","L","M","N","Ñ","O","P","Q","R","S","T","U","V","W","X","Y","Z"],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[0,1,2,3,4,5,6,7,8,9,10,11],["España|Spain|ryyr","Italia|Italy|gwR","Francia|France|bwR","Alemania|Germany|kry","Países_Bajos|Netherlands|rwb","Austria|Austria|rwr","Bélgica|Belgium|kyR","Irlanda|Ireland|gwO","Polonia|Poland|wr","Ucrania|Ukraine|by","Japón|Japan|J","Suecia|Sweden|S","Dinamarca|Denmark|D","Finlandia|Finland|F","Bulgaria|Bulgaria|wgr","Hungría|Hungary|rwg","Estonia|Estonia|bkw","Nigeria|Nigeria|gwG"],["Mercurio|Mercury|8","Venus|Venus|7","Tierra|Earth|6","Marte|Mars|5","Júpiter|Jupiter|4","Saturno|Saturn|3","Urano|Uranus|2","Neptuno|Neptune|1","Sol|Sun|0"],["Cabeza|Head","Cuello|Neck","Hombro|Shoulder","Brazo|Arm","Mano|Hand","Pecho|Chest","Abdomen|Abdomen","Rodilla|Knee","Pierna|Leg","Pie|Foot"],["Jirafa|Giraffe|0","Cebra|Zebra|1","Panda|Panda|2","Mono|Monkey|5","Zorro|Fox|9","Gato|Cat|12","Bicicleta|Bicycle|33","Coche|Car|34","Vehículo_lunar|Moon_rover|63","Sol|Sun|60","Luna|Moon|61","Árbol|Tree|75","Flor|Flower|76","Delfín|Dolphin|105","Tiburón|Shark|109","Calamar|Squid|119","Plátano|Banana|150","Pera|Pear|151","Uvas|Grapes|152","Robot|Robot|165","Pingüino|Penguin|476","Conejo|Rabbit|281","Lápiz|Pencil|286","Reloj|Clock|291"],["Alegría|Joy","Tristeza|Sadness","Enfado|Anger","Sorpresa|Surprise","Miedo|Fear","Calma|Calm","Vergüenza|Embarrassment","Ilusión|Excitement","Duda|Doubt","Preocupación|Worry"],["Stop|Stop","Ceda_el_paso|Give_way","Entrada_prohibida|No_entry","Dirección_obligatoria|Go_straight","Giro_a_la_derecha|Turn_right","Límite_30|Speed_limit_30","Límite_50|Speed_limit_50","Prohibido_estacionar|No_parking","Sentido_giratorio|Roundabout","Peligro|Warning"],["Jirafa|Giraffe|0|Sabana|Savanna","Cebra|Zebra|1|Sabana|Savanna","Panda|Panda|2|Bambú|Bamboo","Koala|Koala|6|Eucaliptal|Eucalyptus_forest","Oso_polar|Polar_bear|14|Ártico|Arctic","Delfín|Dolphin|105|Océano|Ocean","Tiburón|Shark|109|Océano|Ocean","Calamar|Squid|119|Océano|Ocean","Zorro|Fox|9|Bosque|Forest","Mono|Monkey|5|Selva|Rainforest","Canguro|Kangaroo|7|Pradera|Grassland","Cocodrilo|Crocodile|4|Río|River"],["Casa|House","Estrella|Star","Pez|Fish","Barco|Boat","Árbol|Tree","Corona|Crown","Corazón|Heart","Cohete|Rocket","Mariposa|Butterfly","Flecha|Arrow","Montaña|Mountain","Flor|Flower"],[1,2,3,4,5,6,7,8,9,10,11,12]]:null,ready,recovery,familyReady:!!(sessionData?.family&&env.BLOB_READ_WRITE_TOKEN),giftReady:inviteReady,owned,live,catalogue:!!catalogue,plates,freeMandala:level===1?catalogue?.[20]?.[0]:undefined,mandalasAvailable:mandalas.length===50,masterAvailable:master.length===20,master:level===2?master:[]});

   }

   if(req.method!=='POST'||req.headers.origin!==origin||!req.headers['content-type']?.startsWith('application/json'))return send(403,{});
   const {action,plan,adult,session,link,lang}=req.body||{};
   if(action==='funnel-event'){
    const event=req.body.event;
    if(!live||!access||!env.BLOB_READ_WRITE_TOKEN||!funnelEvents.includes(event)||req.body.consent!==true)return send(200,{enabled:false});
    await funnelMetric(event,sign);return send(200,{enabled:true});
   }
   if(action==='business-stats'){
    if(!live||!inviteReady||verify('gift-admin-session',read('pc_gift_admin'))!==true)return send(403,{});
    const fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}),today=fmt.format(new Date());
    const dates=Array.from({length:30},(_,i)=>new Date(Date.parse(today+'T12:00:00Z')-i*86400000).toISOString().slice(0,10));
    let checkout=null,funnel=null;
    try{
     if(ready){const totals={opened:0,paid:0,cents:0,plus:0,premium:0,upgrade:0};let cursor='';
      const from=Math.floor(Date.parse(dates.at(-1)+'T00:00:00+01:00')/1000)-3600;
      do{const batch=await stripe('checkout/sessions?limit=100&created[gte]='+from+'&expand[]=data.payment_intent.latest_charge'+cursor);
       for(const item of batch.data){if(item.metadata?.shop!=='pingu-v1'||item.livemode!==true||!dates.includes(fmt.format(new Date(item.created*1000))))continue;totals.opened++;if(valid(item,true)){totals.paid++;totals.cents+=item.amount_total;if(Object.hasOwn(totals,item.metadata.plan))totals[item.metadata.plan]++}}
       cursor=batch.has_more?'&starting_after='+encodeURIComponent(batch.data.at(-1).id):'';
      }while(cursor);checkout=totals;
     }
    }catch{console.warn('PinguColor aggregate checkout stats unavailable')}
    try{if(env.BLOB_READ_WRITE_TOKEN)funnel=await funnelTotals(sign,dates)}catch{console.warn('PinguColor aggregate funnel stats unavailable')}
    return send(200,{from:dates.at(-1),to:today,checkout,funnel});
   }
   if(action==='metric'){
    const {event,id}=req.body;
    if(env.VERCEL_ENV!=='preview'||!env.PINGU_ADMIN_KEY||!env.BLOB_READ_WRITE_TOKEN||secret.length<32)return send(200,{enabled:false});
    if(!['visit','png','pdf','draw'].includes(event)||(event==='draw'&&(!Number.isInteger(id)||id<0||id>319)))return send(400,{});
    await metric(event,id,sign);return send(200,{enabled:true});
   }
   if(action!=='admin'&&(!access||(!ready&&action==='checkout')))return send(503,{ready:false});
   if(action==='family-v1'){
    if(!env.BLOB_READ_WRITE_TOKEN||adult!==true||!sessionData?.family||!owned.some(p=>['plus','premium'].includes(p)))return send(403,{});
    return await familyVault({account:sessionData.family,sign,body:req.body,token:env.BLOB_READ_WRITE_TOKEN,loader:blobLoader,send})
   }
   if(action==='logout'){cookie('pc_access','',0);return send(200,{})}
   if(action==='gift-admin-start'&&inviteReady){
    const owner=gifts.normalizeEmail(env.PINGU_GIFT_OWNER);
    if(!owner)return send(503,{});
    await giftMail(origin,owner,'gift-admin',true,'/pingucolor/regalos.html#admin=','PinguColor · Acceso privado a regalos');
    return send(200,{});
   }
   if(action==='gift-admin-auth'&&inviteReady){
    if(verify('gift-admin',link)!==true)return send(403,{});
    cookie('pc_gift_admin',token('gift-admin-session',true,3600000),3600);
    return send(200,{});
   }
   if(action==='gift-admin-status')return send(200,{authorized:inviteReady&&verify('gift-admin-session',read('pc_gift_admin'))===true});
   if(action==='gift-admin-logout'){cookie('pc_gift_admin','',0);return send(200,{})}
   if(action==='gift-invite-issue'){
    if(!inviteReady||verify('gift-admin-session',read('pc_gift_admin'))!==true)return send(403,{});
    const email=gifts.normalizeEmail(req.body.email),owner=gifts.normalizeEmail(env.PINGU_GIFT_OWNER);
    if(!email||!owner||!['plus','premium'].includes(plan))return send(400,{});
    const data={email,plan,nonce:randomBytes(16).toString('hex')};
    const link=token('gift-invite',data,315360000000),code=inviteCode(data),url=home+'#gift='+link;
    const message=await request('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':sign('invite-mail:'+data.nonce)},body:JSON.stringify({from:env.YDG_BUDGET_FROM,to:[owner],subject:'PinguColor · Invitación '+plan,text:'Invitación personal para '+email+'\nPlan: '+plan+'\nEnlace: '+url+'\nCódigo fijo de esta invitación: '+code+'\nEnvíale ambos al destinatario. Deberá verificar su correo. Guarda esta invitación para recuperar el acceso en otros dispositivos.'})}).catch(()=>({ok:false}));
    return send(200,{code,url,emailed:message.ok});
   }
   if(action==='gift-invite-claim'){
    if(!inviteReady||adult!==true)return send(403,{});
    const inv=invitation(link),code=String(req.body.code||'').trim().toUpperCase();
    if(!inv||code!==inviteCode(inv)||gifts.normalizeEmail(req.body.email)!==inv.email)return send(400,{});
    await giftMail(origin,inv.email,'gift-invite-verified',link,'/pingucolor/#access=','PinguColor · Activa tu invitación');
    return send(200,{});
   }
   if(['gift-issue','gift-list','gift-revoke'].includes(action)){
    if(!giftReady||verify('gift-admin-session',read('pc_gift_admin'))!==true)return send(403,{});
    const email=gifts.normalizeEmail(req.body.email);
    if(!email)return send(400,{});
    const hash=gifts.emailHash(email);
    if(action==='gift-issue'){
     if(!['plus','premium'].includes(plan))return send(400,{});
     return send(200,{code:await gifts.issue(email,plan)});
    }
    if(action==='gift-revoke'&&!await gifts.decide(hash,req.body.id,'revoked'))return send(409,{});
    const list=await gifts.listGrants(hash);
    return send(200,{gifts:list.map(({id,plan,state})=>({id,plan,state}))});
   }
   if(action==='gift-redeem'){
    if(!giftReady||adult!==true)return send(403,{});
    const email=gifts.normalizeEmail(req.body.email);
    if(!email)return send(400,{});
    const grant=await gifts.identify(email,req.body.code);
    if(!grant)return send(400,{});
    await giftMail(origin,email,'gift-claim',{...grant,email},'/pingucolor/#access=','PinguColor · Confirma tu regalo');
    return send(200,{});
   }
   if(action==='checkout'){
    if(req.body.immediate!==true||req.body.waiver!==true||!['plus','premium','upgrade'].includes(plan)||(plan==='upgrade'&&!owned.includes('plus'))||(plan==='premium'&&owned.includes('plus'))||owned.includes('premium')||owned.includes(plan)||!Object.hasOwn(plans,plan)||typeof plan!=='string'||adult!==true)return send(400,{});
    const giftedUpgrade=plan==='upgrade'&&giftPlan==='plus'&&(!purchase||purchase.metadata.plan!=='plus'||!purchase.customer);
    if(plan==='upgrade'&&!giftedUpgrade&&(!purchase||purchase.metadata.plan!=='plus'||!purchase.customer))return send(403,{});
    const nonce=randomBytes(24).toString('hex');
    const base=home+(lang==='en'?'?lang=en':'');
    const item=live?{'line_items[0][price]':await cataloguePrice(plan,stripe)}:{
      'line_items[0][price_data][tax_behavior]':'inclusive',
      'line_items[0][price_data][product_data][tax_code]':env.PINGU_TAX_CODE||'txcd_10000000',
      'line_items[0][price_data][currency]':'eur','line_items[0][price_data][unit_amount]':plans[plan],
      'line_items[0][price_data][product_data][name]':'PinguColor · '+plan};
    const session=await stripe('checkout/sessions',{...item,'allowed_payment_method_types[0]':'card',
      'automatic_tax[enabled]':'true','billing_address_collection':'required','metadata[consent]':'adult-immediate-waiver-v2',
      mode:'payment',...(giftedUpgrade?{customer_creation:'always',customer_email:direct?.email||sessionData.giftEmail,...(direct?{'metadata[gift_invite]':sessionData.giftInvite}:{'metadata[gift]':gifts.emailHash(sessionData.giftEmail)})}:plan==='upgrade'?{customer:purchase.customer,'customer_update[address]':'auto','metadata[plus]':purchase.id}:{customer_creation:'always'}),
      'metadata[shop]':'pingu-v1','metadata[plan]':plan,client_reference_id:nonce,
      'line_items[0][quantity]':1,success_url:base+'#paid={CHECKOUT_SESSION_ID}',cancel_url:base+'#cancel'});
    if(session.livemode!==live||!session.url?.startsWith('https://checkout.stripe.com/'))throw Error();
    cookie('pc_order',token('order',nonce,86400000),86400);return send(200,{url:session.url});
   }
   if(action==='confirm'){
    const nonce=verify('order',read('pc_order'));
    if(!nonce||!(live?/^cs_live_[a-zA-Z0-9]+$/:/^cs_test_[a-zA-Z0-9]+$/).test(session))return send(403,{});
    const s=await receipt(session);
    if(s.client_reference_id!==nonce)return send(403,{});
    const plan=await verifiedPlan(s);
    if(!plan)return send(403,{});
    const rights=[plan];login(rights,s.id||session);return send(200,{owned:rights});
   }
   if(action==='recover'&&recovery&&adult===true){
    const email=String(req.body.email).trim().toLowerCase();
    if(email.length>180||!/^\S+@[^@\s]+\.\S+$/.test(email))return send(400,{});
    const gift=giftReady?await gifts.rights(gifts.emailHash(email)):null;
    const orders=await purchases(email).catch(error=>{if(gift)return [];throw error});
    if(orders.length||gift){
     const bucket=Math.floor(Date.now()/60000);
     const path=home+'#access='+tokenUntil('recover',email,(bucket+15)*60000);
     const mail=await request('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':sign('restore:'+home+email+bucket)},body:JSON.stringify({from:env.YDG_BUDGET_FROM,to:[email],subject:'PinguColor · Acceso',text:'Abre este enlace en el dispositivo donde quieras pintar. Es personal y caduca en un máximo de 15 minutos. No lo compartas.\n'+path})});
     if(!mail.ok)throw Error();
    }
    return send(200,{});
   }
   if(action==='restore'){
    const invitationLink=inviteReady?verify('gift-invite-verified',link):null;
    const inv=invitationLink?invitation(invitationLink):null;
    if(inv){
     const linked=await rememberInvite(invitationLink,inv).catch(()=>false);
     login([inv.plan],undefined,undefined,invitationLink,inv.email);return send(200,{owned:[inv.plan],linked});
    }
    const claim=giftReady?verify('gift-claim',link):null;
    const email=claim?.email||verify('recover',link);if(!gifts.normalizeEmail(email))return send(403,{});
    if(claim&&(!giftReady||gifts.emailHash(email)!==claim.hash||!await gifts.decide(claim.hash,claim.id,'active')))return send(403,{});
    const gift=giftReady?await gifts.rights(gifts.emailHash(email)):null;
    const orders=await purchases(email).catch(error=>{if(gift)return [];throw error});
    let purchase=null,paid=null;
    for(const order of orders.sort((a,b)=>Number(a.metadata.plan==='plus')-Number(b.metadata.plan==='plus'))){
     const plan=await verifiedPlan(order);
     if(!['plus','premium'].includes(plan))continue;
     purchase=order.id;paid=plan;break;
    }
    const plan=paid==='premium'||gift==='premium'?'premium':paid||gift;
    if(!plan)return send(403,{});
    login([plan],purchase,gift?email:undefined,undefined,email);return send(200,{owned:[plan]});
   }
   if(action==='admin'&&env.VERCEL_ENV==='preview'&&env.PINGU_ADMIN_KEY?.length>=32&&sign(String(req.body.key))===sign(env.PINGU_ADMIN_KEY)){
    const stats={};let cursor='';
    if(ready)do{
     const batch=await stripe('checkout/sessions?limit=100&expand[]=data.payment_intent.latest_charge'+cursor);
     for(const s of batch.data){
      if(s.metadata?.shop!=='pingu-v1'||s.livemode!==false)continue;
      const day=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(s.created*1000);
      const row=stats[day]??={opened:0,paid:0,cents:0};row.opened++;
      if(valid(s)){row.paid++;row.cents+=s.amount_total}
     }
     cursor=batch.has_more?'&starting_after='+batch.data.at(-1).id:'';
    }while(cursor);
    if(env.VERCEL_ENV==='preview'&&env.BLOB_READ_WRITE_TOKEN)await activity(stats,sign);
    return send(200,{stats,ready});
   }
   return send(403,{});
  }catch{return send(502,{error:'service'})}
 };
}
export default createShop(process.env);
