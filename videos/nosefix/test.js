const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const F=path.resolve(__dirname,'../../.claude/skills/eh-elhekaya-animation/engine/fonts');
const font=fs.readdirSync(F).filter(f=>/\.(ttf|woff2?)$/.test(f));
const face=font.map(f=>`@font-face{font-family:N;font-weight:100 900;src:url(data:font/ttf;base64,${fs.readFileSync(path.join(F,f)).toString('base64')})}`).join('');
eval(fs.readFileSync(__dirname+'/face_lib.js','utf8')+`;globalThis.S=[
 side({nose:1})+shirtS('#7fa6cf')+pill('مناخيرك كبيرة؟')+cap('مناخيرك <i>كبيرة؟</i>'),
 side({nose:.25,beard:1})+shirtS('#7fa6cf')+pill('ربّي دقنك',1)+cap('متحلقش دقنك <i>على الزيرو</i>')+spark(318,400,13)+spark(300,430,7)+spark(40,330,9),
 front({wide:1,glasses:'tiny'})+shirtF('#8d3f45')+pill('مناخيرك عريضة؟')+cap('مناخيرك <i>عريضة؟</i>'),
 front({wide:.35,glasses:'big'})+shirtF('#8d3f45')+pill('إطار أكبر',1)+cap('بلاش النضارة <i>الصغيرة</i>')+spark(306,250,13)+spark(44,330,9)
];globalThis.D=DEFS`);
(async()=>{const b=await chromium.launch(),dir=__dirname+'/stills';fs.mkdirSync(dir,{recursive:true});
const p=await b.newPage({viewport:{width:1440,height:640},deviceScaleFactor:2});
const css=face+`body{margin:0;display:flex;font-family:N}iframe{border:0;width:360px;height:640px}.pw{text-align:center}.pill{display:inline-block;background:#fff;color:#111;font-weight:900;padding:3px 16px 6px;border-radius:10px;box-shadow:0 3px 8px #0004}.ok{background:#2fd07c}.cap{display:inline-block;background:#222c;color:#fff;font-weight:800;font-size:17px;padding:2px 12px 5px;border-radius:7px}.cap i{font-style:normal;opacity:.5}`;
await p.setContent('<style>body{margin:0;display:flex}iframe{border:0;width:360px;height:640px}</style>'+S.map(s=>`<iframe srcdoc="${(`<html dir=rtl><style>${css}</style><body><svg direction=ltr width=360 height=640 viewBox='0 0 360 640'>${D}<rect width=360 height=640 fill='#c9b79c'/>${s}</svg>`).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}"></iframe>`).join(''));
await p.waitForTimeout(700);await p.screenshot({path:dir+'/style_test.png'});await b.close()})();
