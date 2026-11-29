'use strict';
// Same-origin read-only bridge. The Edge Function validates Firebase tokens.
const endpoint='https://pokoeanuojxpuaujnmzh.supabase.co/functions/v1/nexus-license';
module.exports=async function(req,res){
 res.setHeader('Cache-Control','private, no-store');
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Método no permitido'});}
 const token=req.headers.authorization;
 if(typeof token!=='string'||!/^Bearer [A-Za-z0-9._-]{1,8192}$/.test(token))return res.status(401).json({error:'Sesión requerida'});
 try{const r=await fetch(endpoint,{method:'POST',headers:{Authorization:token,'Content-Type':'application/json'},body:JSON.stringify({action:'status'}),signal:AbortSignal.timeout(18000),redirect:'error'});
 if(!r.ok)return res.status(r.status===401?401:503).json({error:'No se pudo verificar la licencia'});
 const j=await r.json();if(j.active===true&&['pro','premium'].includes(j.plan))return res.status(200).json({plan:j.plan,expiresAt:j.expiresAt??null});
 if(j.active===false&&j.plan==='free')return res.status(200).json({plan:'free',expiresAt:null});
 return res.status(503).json({error:'Respuesta de licencia no reconocida'});
 }catch{return res.status(503).json({error:'Servicio de licencia temporalmente no disponible'});}
};
