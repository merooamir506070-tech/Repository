// node make.js → out/styleN.png (المشهدين جنب بعض) + out/all.png
const {chromium}=require('playwright'),fs=require('fs');(async()=>{fs.mkdirSync(__dirname+'/out',{recursive:true});const b=await chromium.launch();
await Promise.all([1,2,3,4,5,6].map(async k=>{const p=await b.newPage({viewport:{width:1500,height:1440}});await p.goto('file://'+__dirname+'/page.html');
await p.evaluate(k=>{document.body.innerHTML=`<div class=h><b>${k}</b> ${ST[k].n}</div><div class=r><div>${build(k,0)}</div><div>${build(k,1).replace(/(id="|url\(#)/g,'$1z')}</div></div>`;document.querySelectorAll('.st').forEach(e=>{const q=e.getBBox(),m=22,sx=1-2*m/q.width,sy=1-2*m/q.height;if(q.width<150){e.remove();return}e.setAttribute('transform',`translate(${q.x+q.width/2} ${q.y+q.height/2}) scale(${sx} ${sy}) translate(${-q.x-q.width/2} ${-q.y-q.height/2})`)})},k);
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);await p.screenshot({path:`${__dirname}/out/style${k}.png`})}));await b.close()})()
