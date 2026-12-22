// غلاف استايل 1 (الورق الكريمي): node cover/make.js  ← بيطلع cover/cover.html وcover/cover.png
const fs = require('fs'), { chromium } = require('playwright'), D = __dirname + '/..';
const defs = fs.readFileSync(D + '/style/template.html', 'utf8').match(/<svg width="0"[\s\S]*?<\/svg>/)[0];
const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>غلاف</title>
<link href="../../../.claude/skills/eh-elhekaya-animation/engine/fonts/fonts.css" rel="stylesheet"><style>
html,body{margin:0} .c{position:relative;width:360px;height:640px;overflow:hidden;background-color:#ede4cf;background-image:linear-gradient(#ddd2ba 1px,transparent 1px),linear-gradient(90deg,#ddd2ba 1px,transparent 1px);background-size:20px 20px;font-family:"Noto Sans Arabic",sans-serif;color:#2a2622;text-align:center}
.t1{position:absolute;top:26px;left:0;right:0;font-weight:900;font-size:34px;line-height:46px}
.t2{position:absolute;top:80px;left:50%;transform:translateX(-50%) rotate(-2deg);background:#c4532c;color:#fff;border:2.5px solid #2a2622;box-shadow:4px 4px 0 #2a2622;border-radius:8px;font-weight:900;font-size:34px;line-height:52px;padding:0 18px;white-space:nowrap}
.fr{position:absolute;left:22px;top:156px;width:312px;height:390px;border:2.5px solid #2a2622;border-radius:14px;box-shadow:5px 5px 0 #2a2622;overflow:hidden}.fr svg{display:block;width:100%;height:100%}
.b{position:absolute;left:8px;top:404px;width:172px;height:172px}
.p{position:absolute;bottom:22px;right:22px;background:#f8f2e4;border:2.5px solid #2a2622;box-shadow:4px 4px 0 #2a2622;border-radius:24px;font-weight:900;font-size:21px;line-height:42px;padding:0 18px;white-space:nowrap}
</style></head><body><div class="c"><div class="t1">ليه لحس الشفايف</div><div class="t2">بينشفها أكتر؟</div>
<div class="fr"><svg id="m" viewBox="0 0 640 800"></svg></div><svg class="b" id="b" viewBox="-172 -172 344 344"></svg><div class="p">ريقك هو السبب!</div></div>${defs}
<script>window.TIMING={duration:1,lines:[{start:0,end:1}]}</script><script src="../style/helpers.js"></script><script src="../style/panel.js"></script><script src="../shots.js"></script>
<script>var t=3.1;
document.getElementById("m").innerHTML=street(t)+snow(t,26,1)+faceF(330,262,1.72,t,{look:[0,.5],brow:.6,lips:{lick:.36,wet:.75,dry:.35}})+snow(t+40,9,1);
document.getElementById("b").innerHTML=circle(6,8,154,INK,false,0)+circle(0,0,154,SKINB,true,7)+lipsF(0,-10,1.9,{dry:1,sw:1.8})+T("ناشفة!",0,118,44,ORANGE,900);
</script></body></html>`;
fs.writeFileSync(__dirname + '/cover.html', html);
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3 }); p.on('pageerror', e => console.log('ERR', e.message)); p.on('requestfailed', r => console.log('FAIL', r.url())); await p.goto('file://' + __dirname + '/cover.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); await p.screenshot({ path: __dirname + '/cover.png' }); await b.close(); })();
