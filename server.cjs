const http=require('http'),fs=require('fs'),path=require('path'),os=require('os');
const PORT=8791, root=__dirname;
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css',
  '.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.md':'text/plain; charset=utf-8'};
const server=http.createServer((req,res)=>{
  let p=decodeURIComponent(req.url.split('?')[0]); if(p==='/')p='/index.html';
  const f=path.join(root,p);
  if(!f.startsWith(root)){res.writeHead(403);return res.end()}
  fs.readFile(f,(e,d)=>{
    if(e){res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});return res.end('404 not found')}
    res.writeHead(200,{'Content-Type':MIME[path.extname(f).toLowerCase()]||'application/octet-stream'});
    res.end(d);
  });
});
server.on('error',e=>{
  if(e.code==='EADDRINUSE')console.log('\n⚠ 端口已被占用——可能服务器已经在另一个窗口运行着,直接用之前显示的地址即可。');
  else console.log('\n⚠ 启动失败:',e.message);
  process.exit(1);
});
server.listen(PORT,()=>{
  const lan=Object.values(os.networkInterfaces()).flat()
    .find(i=>i.family==='IPv4'&&!i.internal)?.address;
  console.log('\n==============================================');
  console.log('  AI 发展时间轴 · 已启动(保持此窗口开着)');
  console.log('==============================================');
  console.log('  电脑访问 : http://localhost:'+PORT);
  if(lan){
    console.log('  手机访问 : http://'+lan+':'+PORT);
    console.log('             (手机连同一个Wi-Fi,用浏览器输入上面地址)');
  }else{
    console.log('  ⚠ 未检测到局域网IP,请确认电脑已连Wi-Fi后重启本程序');
  }
  console.log('  手机打不开?在弹出的Windows防火墙提示里点「允许访问」');
  console.log('  停止共享 : 关闭本窗口或按 Ctrl+C');
  console.log('==============================================\n');
});
