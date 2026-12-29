const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const mt={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
(async()=>{const s=http.createServer((q,a)=>{const f=path.join(__dirname,q.url.split('?')[0]);fs.readFile(f,(e,b)=>{if(e){a.writeHead(404);return a.end()}a.writeHead(200,{'content-type':mt[path.extname(f)]||'application/octet-stream'});a.end(b)})}).listen(0);
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('console',m=>console.log(m.text()));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(`http://localhost:${s.address().port}/index.html`);await p.waitForFunction('window.ready',null,{timeout:90000});
const a=process.argv.slice(2);
if(a[0]=='video'){const D=8,F=30,ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',F,'-c:v','mjpeg','-i','-','-c:v','libx264','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart','silent.mp4'],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<D*F;i++){await p.evaluate(t=>at(t),i/F);const j=await p.screenshot({type:'jpeg',quality:96});if(!ff.stdin.write(j))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))}
else{console.log(JSON.stringify(await p.evaluate('info()')));for(const t of a){const k=Date.now();await p.evaluate(t=>at(t),+t);await p.screenshot({path:`s_${t}.png`});console.log(t,Date.now()-k)}}
await b.close();s.close()})()
