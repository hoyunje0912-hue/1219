'use strict';
// Render Web Service 會提供 PORT，首頁及 NFC 連結沿用網站的相對路徑。
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const files = require('./build.js');
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.wav': 'audio/wav',
  '.mp4': 'video/mp4', '.m4a': 'audio/mp4', '.ogg': 'audio/ogg'
};

function sendFile(req,res) {
  res.setHeader('X-Content-Type-Options','nosniff');
  if (!['GET','HEAD'].includes(req.method)) {
    res.writeHead(405,{'Allow':'GET, HEAD'}).end();
    return;
  }
  let file;
  try {
    file = decodeURIComponent(new URL(req.url,'http://localhost').pathname.slice(1)) || 'index.html';
  } catch {
    res.writeHead(400).end();
    return;
  }
  if (file==='healthz') {
    res.writeHead(200,{'Content-Type':'text/plain'}).end('OK');
    return;
  }
  if (!files.has(file)) {
    res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'}).end('找不到這個頁面');
    return;
  }
  const absolute = path.join(__dirname,file);
  fs.stat(absolute,(err,stat)=>{
    if (err || !stat.isFile()) { res.writeHead(404).end(); return }
    const size=stat.size;
    const mime=types[path.extname(file).toLowerCase()] || 'application/octet-stream';
    const headers={
      'Content-Type':mime, 'Content-Length':size, 'Accept-Ranges':'bytes',
      'Cache-Control':mime.startsWith('text/')?'no-cache':'public, max-age=300'
    };
    // 支援行動裝置分段讀取未來的客語音檔。
    const range=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range||'');
    let start=0, end=size-1, status=200;
    if(range && (range[1]||range[2]) && req.method==='GET') {
      start=range[1]? Number(range[1]):Math.max(0,size-Number(range[2]));
      if(range[1] && range[2]) end=Math.min(end,Number(range[2]));
      if(start>end || start>=size) {
        res.writeHead(416,{'Content-Range':'bytes */'+size}).end();
        return;
      }
      status=206;
      headers['Content-Range']='bytes '+start+'-'+end+'/'+size;
      headers['Content-Length']=end-start+1;
    }
    res.writeHead(status,headers);
    if(req.method==='HEAD'||!size){ res.end(); return }
    const input = fs.createReadStream(absolute,{start,end});
    input.on('error',()=>res.destroy());
    res.on('close',()=>input.destroy());
    input.pipe(res);
  });
}
const server=http.createServer(sendFile);
server.listen(Number(process.env.PORT||10000),'0.0.0.0',()=>{
  console.log('SHI KE listening on port '+server.address().port);
});
process.on('SIGTERM',()=>server.close());
