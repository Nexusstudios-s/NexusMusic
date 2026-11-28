'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, 'public');
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.zip':'application/zip','.webp':'image/webp'};
http.createServer((req,res)=>{
 try {
  const url = new URL(req.url,'http://localhost');
  const pathname = decodeURIComponent(url.pathname);
  if (pathname.startsWith('/api/')) {res.writeHead(503,{'Content-Type':'application/json'});return res.end(JSON.stringify({error:'Vista previa estática. Usa el despliegue Vercel para las API.'}));}
  let file = path.resolve(root,'.'+pathname);
  if (file !== root && !file.startsWith(root+path.sep)) {res.writeHead(403);return res.end();}
  if (file===root) file=path.join(root,'index.html');
  else if (!path.extname(file)) file += '.html';
  if (!fs.existsSync(file)||!fs.statSync(file).isFile()) {res.writeHead(404,{'Content-Type':'text/plain'});return res.end('No encontrado');}
  res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
  if(req.method==='HEAD')return res.end();fs.createReadStream(file).pipe(res);
 } catch {res.writeHead(400);res.end('Solicitud incorrecta');}
}).listen(Number(process.env.PORT)||8000,'127.0.0.1',()=>console.log('Vista previa: http://127.0.0.1:'+(Number(process.env.PORT)||8000)+'/ (Ctrl+C para cerrar).'));
