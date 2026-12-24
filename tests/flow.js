const {chromium}=require('playwright');const S=require('os').tmpdir()+'/';
const mock=()=>{const store={},subs=[];window.__store=store;let c=0;const snapD=p=>({id:p.split('/').pop(),exists:p in store,data:()=>store[p],metadata:{fromCache:false}});
const fire=()=>setTimeout(()=>subs.forEach(f=>f()),5);
const doc=p=>({id:p.split('/').pop(),path:p,get:async()=>snapD(p),set:async d=>{store[p]=JSON.parse(JSON.stringify(d));fire()},update:async d=>{if(!store[p])throw{code:'invalid_argument'};store[p]={...store[p],...JSON.parse(JSON.stringify(d))};fire()},delete:async()=>{delete store[p];fire()},onSnapshot:f=>{const g=()=>f(snapD(p));subs.push(g);g()}});
const coll=p=>{if(p.split('/').length%2==0)throw TypeError(p);const q={doc:i=>doc(p+'/'+(i||'x'+c++)),orderBy:()=>q,limit:()=>q,onSnapshot:f=>{const g=()=>f({docs:Object.keys(store).filter(k=>k.startsWith(p+'/')&&k.split('/').length==p.split('/').length+1).map(snapD).sort((a,b)=>b.data().at-a.data().at),metadata:{fromCache:false}});subs.push(g);g()}};return q};
const sample=async p=>{window.__prompts.push(p);if(window.__fail)throw{code:'upstream_error'};
return{text:'分析です\n{"i":0,"reason":"勘違い・読み違い","why":"後ろの動詞を見落とした"}\n{"head":"癖"}\n{"t":"壊れ"行","body":"x"}\n{"t":"副詞","body":"本文"}\n{"next":"副詞を5問"}'}};sample.limits=async()=>({images:{maxCount:5}});window.__prompts=[];
sample.json=async(p,o)=>{window.__prompts.push(p);await new Promise(r=>setTimeout(r,20));
if(o.images)return{items:[{no:12,ch:['quick','quickly','quicken','quickness'],mine:'A',correct:'B',from:'page',cat:'品詞',sub:'副詞を入れる',trap:['形容詞と副詞','','',''],key:'動詞を修飾'},{no:13,ch:['a','b','c','d'],mine:'C',correct:'C',from:'ai',cat:'語彙',sub:'動詞の語彙',mix:''}],words:['reimburse','<img src=x onerror=window.__x=1>']};
if(p.includes('単語カード')){const ws=JSON.parse(p.split('\n')[1]);return ws.map(w=>({i:w.i,en:w.en,ja:'払い戻す',pos:'動詞',s:'We will _____ you.',a:'reimburse',d:['x','y','z'],sj:'訳',fam:'f',col:'c',jd:['あ','い','う']}))}
if(p.includes('答えを知らない'))return JSON.parse(p.split('\n')[1]).map(q=>({i:q.i,a:q.c.indexOf('right'),ok:q.i!==0}));
if(p.includes('新しい短文'))return Array.from({length:12},(_,i)=>({i,q:'The manager _____ reviewed the quarterly report before the meeting.',c:['right','w1','w2','w3'],a:0,w:['正','誤1','誤2','誤3'],ja:'訳文',tip:'空所の後ろは動詞'}));
throw{code:'invalid_json'}};
window.claude={use:async n=>({db:{doc,collection:coll},user:{id:async()=>'u1'},sample})[n]||null}};
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});const p=await x.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&!/ERR_/.test(m.text())&&console.log('C',m.text()));
await p.addInitScript(mock);await p.goto('file://'+require('path').resolve(__dirname,'../index.html')+'');await p.waitForTimeout(300);await p.screenshot({path:S+'a.png',fullPage:true});
await p.click('nav a[href="#record"]');await p.setInputFiles('#photo',{name:'a.png',mimeType:'image/png',buffer:Buffer.from('x')});await p.waitForSelector('.card');
await p.check('#cand-0',{force:true});await p.screenshot({path:S+'b.png',fullPage:true});await p.click('[data-a=savedrafts]');await p.waitForTimeout(700);
const A=require('assert'),D=await p.evaluate(()=>window.__store),m=Object.entries(D).find(([k])=>k.includes('misses'))[1];
A.equal(m.mix,'形容詞と副詞');A.equal(m.reason,'勘違い・読み違い');A.equal(m.why,'後ろの動詞を見落とした');A.ok(Object.values(D).some(d=>d.head==='癖'));
A.match(await p.evaluate(()=>location.hash),/stats/);A.match(await p.textContent('#v-stats'),/副詞を5問/);A.match(await p.evaluate(()=>__prompts.find(x=>x.includes('講師'))),/quickly/);
await p.click('nav a[href="#words"]');await p.click('#wtop [data-a=drill]');await p.locator('.ch button',{hasText:'払い戻す'}).click();await p.click('[data-a=dnext]');console.log(await p.textContent('#v-quiz h1'));
await p.click('nav a[href="#home"]');await p.click('#v-home [data-a=make]');await p.waitForSelector('.ch');
for(let i=0;i<10;i++){await p.locator('.ch button',{hasText:i?'right':'w1'}).click();if(i==0){await p.click('.en [data-w=quarterly]');await p.waitForTimeout(100);await p.screenshot({path:S+'c.png',fullPage:true})}await p.click(i==2?'[data-a=flag]':'[data-a=qnext]')}
await p.waitForTimeout(100);console.log(await p.textContent('#v-quiz h1'));
await p.click('nav a[href="#stats"]');await p.evaluate(()=>window.__fail=1);await p.click('[data-a=advise]');await p.waitForTimeout(200);require('assert').match(await p.textContent('#v-stats'),/分析が終わっていません.*upstream_error/s);await p.evaluate(()=>window.__fail=0);await p.click('[data-a=advise]');await p.waitForTimeout(200);require('assert').doesNotMatch(await p.textContent('#v-stats'),/終わっていません/);await p.screenshot({path:S+'d.png',fullPage:true});
await p.click('nav a[href="#record"]');await p.click('#hist [data-a=del]');await p.waitForTimeout(60);await p.click('#toast button');await p.waitForTimeout(60);console.log('hist',await p.locator('#hist .li').count(),'xss',await p.evaluate(()=>window.__x));
for(const w of[360,1200]){await p.setViewportSize({width:w,height:800});for(const h of['home','record','words','stats']){await p.click(`nav a[href="#${h}"]`);const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>0)console.log('overflow',w,h,o)}}
await p.click('nav a[href="#home"]');await p.emulateMedia({colorScheme:'dark'});await p.screenshot({path:S+'e.png'});await b.close()})().catch(e=>{console.log(e);process.exit(1)});
