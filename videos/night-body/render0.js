// node render0.js stills|video <out-dir>
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
(async()=>{const [mode,out]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+path.join(__dirname,'scene0.html'));await p.evaluate(()=>Promise.all([document.fonts.load('800 74px "Noto Sans Arabic"','ليه'),document.fonts.load('900 74px "Noto Sans Arabic"','؟'),document.fonts.load('800 74px "Noto Sans Arabic"','Z')]));
const ts=mode=='stills'?[.3,1.8,2.7,3.7,4.8,6.6]:Array.from({length:210},(_,i)=>i/30);
for(let i=0;i<ts.length;i++){const d=await p.evaluate(t=>{draw(t);return document.getElementById('c').toDataURL('image/jpeg',.95)},ts[i]);fs.writeFileSync(`${out}/${String(i).padStart(4,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'))}
await b.close();
if(mode=='stills')execFileSync('ffmpeg',['-v','error','-y','-i',out+'/%04d.jpg','-vf','scale=540:-1,tile=3x2','-frames:v','1',out+'/sheet.jpg']);
else execFileSync('ffmpeg',['-v','error','-y','-framerate','30','-i',out+'/%04d.jpg','-c:v','libx264','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart',out+'/scene0.mp4']);})()
