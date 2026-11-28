'use strict';
const http=require('node:http');
const RPC=require('discord-rpc');
const APP_ID='1574721846249525328', SITE='https://nexusmusicx.vercel.app', VISIT=SITE+'/listen?web=1';
const PORT=17845, HOST='127.0.0.1';
let rpc=null,ready=false,connecting=false,retry=null,closing=false,active=false,owner='',lastSeen=0,last=0,lastKey='',lastPosition=0,lastArtwork='none',work=Promise.resolve();
function connect(){if(closing||connecting||ready)return;connecting=true;const client=new RPC.Client({transport:'ipc'});rpc=client;
 const lost=()=>{if(rpc!==client)return;rpc=null;ready=false;connecting=false;active=false;owner='';lastKey='';Promise.resolve().then(()=>client.destroy()).catch(()=>{});if(!closing){clearTimeout(retry);retry=setTimeout(connect,5000);}};
 client.on('ready',()=>{if(rpc!==client)return;ready=true;connecting=false;console.log('Discord conectado · listo para NexusMusic (sin código).');});
 client.on('disconnected',lost);client.on('error',lost);
 client.login({clientId:APP_ID}).catch(lost);
}
function safeUrl(value){try{const u=new URL(value);return u.origin===SITE&&u.pathname==='/listen'&&u.href.length<=512&&!u.searchParams.has('audio')&&!u.searchParams.has('url')?u.href:VISIT;}catch{return VISIT;}}
function safeCover(value){try{const u=new URL(value);const host=u.hostname.toLowerCase();const trustedHost=/^(i[0-9]*\.ytimg\.com|yt3\.ggpht\.com|yt3\.googleusercontent\.com|lh[0-9]+\.googleusercontent\.com|is[0-9]+-ssl\.mzstatic\.com)$/.test(host)||host==='audius.co'||host.endsWith('.audius.co');if(u.protocol!=='https:'||u.username||u.password||u.port||!trustedHost)return '';u.hash='';if(/(?:googleusercontent\.com|ggpht\.com)$/.test(host)){u.pathname=u.pathname.replace(/=(?:[ws]\d+|[wh]\d+-[wh]\d+)(?:-[\w-]+)?$/,'=w512-h512');}return u.href.length<=313?u.href:'';}catch{return '';}}
function covers(d){const candidates=[safeCover(d.artwork)];if(d.provider==='youtube'&&/^[A-Za-z0-9_-]{11}$/.test(d.id||''))candidates.push('https://i.ytimg.com/vi/'+d.id+'/hqdefault.jpg');return [...new Set(candidates.filter(Boolean))];}
async function clear(tab){if(tab&&owner!==tab)return;if(active&&ready&&rpc)await rpc.clearActivity();active=false;owner='';lastKey='';}
async function apply(d){if(!ready||!rpc)return [503,{error:'Discord de escritorio no está conectado'}];if(typeof d.tab!=='string'||!/^[\w-]{8,100}$/.test(d.tab))return [400,{error:'Sesión inválida'}];if(d.clear===true){await clear(d.tab);return [200,{ok:true}];}
 if(typeof d.title!=='string'||typeof d.artist!=='string'||!d.title.trim())return [400,{error:'Datos de canción inválidos'}];
 const now=Date.now(),images=covers(d),pos=Math.max(0,Number(d.position)||0),dur=Math.max(0,Number(d.duration)||0),rate=Math.min(2,Math.max(.5,Number(d.rate)||1));
 const key=JSON.stringify([d.title,d.artist,d.album||'',safeUrl(d.url),images,rate]);lastSeen=now;
 if(active&&owner===d.tab&&key===lastKey&&now-last<20000&&Math.abs(pos-(lastPosition+(now-last)*rate/1000))<4)return [200,{ok:true,artwork:lastArtwork}];
 const title=d.title.trim().slice(0,128),artist=(d.artist.trim()||'NexusMusic Web').slice(0,128),album=typeof d.album==='string'?d.album.trim().slice(0,128):'';
 const activity={type:2,details:title,state:artist,instance:false,buttons:[{label:'Visitar NexusMusic',url:VISIT},{label:'Escuchar en NexusMusic',url:safeUrl(d.url)}]};
 if(dur>pos&&dur<36000)activity.timestamps={start:Math.floor((now-pos*1000/rate)/1000),end:Math.floor((now+(dur-pos)*1000/rate)/1000)};
 let accepted=false,artwork='none';
 for(const image of [...images,SITE+'/assets/Nexus-logo.png','']){
  if(!ready||!rpc)throw Error('Discord desconectado');
  const assets=image?{large_image:image,large_text:(album||title)}:undefined;
  try{await rpc.request('SET_ACTIVITY',{pid:process.pid,activity:{...activity,...(assets?{assets}:{})}});accepted=true;artwork=images.includes(image)?'track':image?'fallback':'none';break;}catch(e){if(!ready)throw e;}
 }
 if(!accepted)throw Error('Discord no aceptó la actividad');
 owner=d.tab;last=now;lastPosition=pos;lastKey=key;lastArtwork=artwork;active=true;return [200,{ok:true,artwork}];
}
const server=http.createServer((req,res)=>{
 const reply=(status,data)=>{if(!res.destroyed&&!res.writableEnded){res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(data));}};
 // Loopback only, exact origin and Host, no generic RPC proxy, no shared secret in public JS.
 if(req.headers.host!==HOST+':'+PORT||req.headers.origin!==SITE)return reply(403,{error:'Origen no autorizado'});
 res.setHeader('Access-Control-Allow-Origin',SITE);res.setHeader('Vary','Origin');res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS');res.setHeader('Access-Control-Allow-Headers','Content-Type, X-Nexus-Client');res.setHeader('Access-Control-Allow-Private-Network','true');res.setHeader('Cache-Control','no-store');
 if(req.url!=='/presence')return reply(404,{});if(req.method==='OPTIONS'){res.writeHead(204);return res.end();}
 if(req.method!=='POST'||req.headers['x-nexus-client']!=='web-v2'||!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type']||''))return reply(403,{error:'Cliente no autorizado; actualiza el asistente'});
 let body='',size=0;req.on('data',c=>{size+=c.length;if(size>5000){req.destroy();return;}body+=c;});req.on('end',()=>{let d;try{d=JSON.parse(body);if(!d||typeof d!=='object'||Array.isArray(d))throw Error();}catch{return reply(400,{error:'JSON inválido'});}work=work.then(async()=>{try{const [status,data]=await apply(d);reply(status,data);}catch{reply(502,{error:'Discord no aceptó la presencia'});}}).catch(()=>{});});
});
server.on('error',e=>{console.error('No se pudo iniciar el asistente:',e.message);process.exit(1);});
server.listen(PORT,HOST,()=>{console.log('NexusMusic · asistente local activo. Abre '+VISIT+' y pulsa Activar presencia.');connect();});
const expiry=setInterval(()=>{if(active&&Date.now()-lastSeen>45000)work=work.then(()=>clear()).catch(()=>{});},5000);
async function shutdown(){if(closing)return;closing=true;clearTimeout(retry);clearInterval(expiry);try{await clear();}catch{}process.exit(0);}
process.on('SIGINT',shutdown);process.on('SIGTERM',shutdown);
