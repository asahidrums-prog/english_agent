const {chromium}=require('playwright');const S=require('os').tmpdir()+'/';
const mock=()=>{const store={},subs=[];window.__store=store;let c=0;const snapD=p=>({id:p.split('/').pop(),exists:p in store,data:()=>store[p],metadata:{fromCache:false}});
const fire=()=>setTimeout(()=>subs.forEach(f=>f()),5);
const doc=p=>({id:p.split('/').pop(),path:p,get:async()=>snapD(p),set:async d=>{store[p]=JSON.parse(JSON.stringify(d));fire()},update:async d=>{if(!store[p])throw{code:'invalid_argument'};store[p]={...store[p],...JSON.parse(JSON.stringify(d))};fire()},delete:async()=>{delete store[p];fire()},onSnapshot:f=>{const g=()=>f(snapD(p));subs.push(g);g()}});
const coll=p=>{if(p.split('/').length%2==0)throw TypeError(p);const q={doc:i=>doc(p+'/'+(i||'x'+c++)),orderBy:()=>q,limit:()=>q,onSnapshot:f=>{const g=()=>f({docs:Object.keys(store).filter(k=>k.startsWith(p+'/')&&k.split('/').length==p.split('/').length+1).map(snapD).sort((a,b)=>b.data().at-a.data().at),metadata:{fromCache:false}});subs.push(g);g()}};return q};
const L=a=>({modelTierApplied:'complex',text:a.map(x=>typeof x==='string'?x:JSON.stringify(x)).join('\n')});
const sample=async(p,o)=>{window.__prompts.push(p);await new Promise(r=>setTimeout(r,20));if(window.__fail)throw{code:'upstream_error'};if(window.__once){window.__once=0;throw{code:'upstream_error'}}if(p.includes('画像1枚')){const r=await sample.json(p,o);return L([{count:2},...r.items,...(r.answers||[]),{words:r.words,end:true}])}
if(p.includes('答えを知らない'))return L(JSON.parse(p.split('\n')[1]).map(q=>({i:q.i,a:q.c.indexOf('right'),ok:q.i!==0})));
if(p.includes('新しい短文')){const n=JSON.parse(p.match(/各問の指定\(JSON\): (.*)/)[1]).length;return L(['はい',...Array.from({length:n},(_,i)=>({i,q:'The manager _____ reviewed the quarterly report before the meeting.',c:['right','w1','w2','w3'],a:0,w:['正','誤1','誤2','誤3'],ja:'訳文',tip:'空所の後ろは動詞'}))])}
window.__tier=o.modelTier;if(!window.__img)window.__img=o.images?.length;
return L(['分析です','{"t":"壊れ"行"}',{row:0,mix:'形容詞と副詞',key:'動詞を説明するからです。'},{row:1,mix:'x',key:'x'},{id:'',t:'形の似た語の取り違え',ex:'bored(人) / boring(物)',cause:'語尾だけで選んでいる',ev:'3問中2問',n:2,rows:[0,1,99],how:'前後を見てから語尾を見る',make:'派生語を並べる',subs:['副詞を入れる','名詞を入れる','存在しない分類']},{id:'',t:'1問だけの話',cause:'x',ev:'x',n:1,how:'x',make:'x',subs:['副詞を入れる']},{good:'語彙は安定'}])};sample.limits=async()=>({images:{maxCount:5}});window.__prompts=[];
sample.json=async(p,o)=>{window.__prompts.push(p);await new Promise(r=>setTimeout(r,20));
if(o.images)return{items:[{no:12,ch:['quick','quickly','quicken','quickness'],mine:'A',correct:'B',from:'page',sub:3,type:1,clue:2},{no:13,ch:['a','b','c','d'],mine:'C',correct:'C',from:'ai',cat:'語彙',sub:'動詞の語彙',mix:''}],words:['reimburse','<img src=x onerror=window.__x=1>']};
if(p.includes('単語カード')){const ws=JSON.parse(p.split('\n')[1]);return ws.map(w=>({i:w.i,en:w.en,ja:'払い戻す',pos:'動詞',s:'We will _____ you.',a:'reimburse',d:['x','y','z'],sj:'訳',fam:'f',col:'c',jd:['あ','い','う']}))}
throw{code:'invalid_json'}};
window.claude={use:async n=>({db:{doc,collection:coll},user:{id:async()=>'u1'},sample})[n]||null}};
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});const p=await x.newPage();p.on('pageerror',e=>{console.log('ERR',e.message);process.exit(1)});p.on('console',m=>m.type()=='error'&&!/ERR_/.test(m.text())&&console.log('C',m.text()));
await p.addInitScript(mock);await p.goto('file://'+require('path').resolve(__dirname,'../index.html')+'');await p.waitForTimeout(300);await p.screenshot({path:S+'a.png',fullPage:true});
await p.click('nav a[href="#record"]');await p.setInputFiles('#photo',{name:'a.png',mimeType:'image/png',buffer:Buffer.from('x')});await p.waitForSelector('.card');
await p.check('#cand-0',{force:true});await p.screenshot({path:S+'b.png',fullPage:true});await p.click('[data-a=savedrafts]');await p.waitForFunction(()=>__store['data/users/u1/advice'],null,{timeout:8000});await p.waitForTimeout(100);
const A=require('assert'),D=()=>p.evaluate(()=>window.__store),find=async k=>Object.entries(await D()).filter(([x])=>x.includes('/'+k+'/')).map(x=>x[1]);
const m=(await find('misses'))[0],q=(await find('solved'))[0].q;A.equal(m.mix,'形容詞と副詞');A.equal(m.key,'動詞を説明するからです。');A.equal(q[0].mix,'形容詞と副詞');A.equal(q[1].mix,'');A.equal(await p.evaluate(()=>__img),1);A.deepEqual(q.map(x=>[x.no,x.ok,x.type]),[['12',0,'語の形を選ぶ'],['13',1,'']]);
A.match(await p.evaluate(()=>location.hash),/#l-/);await p.click('nav a[href="#home"]');let T=await find('trends');A.equal(T.length,1);A.equal(T[0].state,'maybe');A.deepEqual(T[0].subs,['副詞を入れる','名詞を入れる']);A.equal(await p.evaluate(()=>__tier),'complex');
A.match(await p.textContent('#v-home h1'),/形の似た語/);A.match(await p.textContent('#v-home'),/2問中1問正解/);A.doesNotMatch(await p.textContent('#v-home'),/bored|quickly/);
// 傾向のページ → もとになった問題 → 傾向 と行き来できる
const W=()=>p.waitForTimeout(80);await p.click('#v-home a:has-text("くわしく見る")');await W();const tt=await p.textContent('#v-miss');A.match(tt,/傾向に戻る.*まだ可能性の段階.*形の似た語.*bored.*人.*あと2問続けて.*もとになった問題.*quick と quickly.*不正解/s);
await p.click('#v-miss a.li:has-text("quickly")');await W();A.match(await p.textContent('#v-miss'),/この問題から見つかった傾向.*形の似た語/s);await p.click('#v-miss a:has-text("傾向に戻る")');await W();A.match(await p.textContent('#v-miss h1'),/形の似た語/);await p.goBack();await W();await p.goBack();await W();await p.click('nav a[href="#home"]');await W();
await p.click('#v-home a[href="#score"]');await W();A.match(await p.textContent('#v-miss'),/2問中1問正解.*得意なところ.*最上位のAIモデル/s);await p.click('#v-miss [data-a=misses]');A.ok(await p.locator('#hist a.li').first().isVisible());await p.click('nav a[href="#home"]');await p.locator('#v-record #misses').evaluate(e=>e.open=false);
await p.click('#v-home .chart a:has-text("品詞")');await W();A.match(await p.textContent('#v-miss'),/品詞.*1問間違い.*くわしい項目.*関係する傾向.*間違えた問題.*quickly/s);await p.click('nav a[href="#home"]');await W();
A.match(await p.evaluate(()=>__prompts.find(x=>x.includes('講師'))),/quickly/);await p.screenshot({path:S+'d.png',fullPage:true});
await p.click('nav a[href="#words"]');await p.click('#wtop [data-a=drill]');await p.locator('.ch button',{hasText:'払い戻す'}).click();await p.click('[data-a=dnext]');A.match(await p.textContent('#v-quiz h1'),/単語の復習が終わりました/);
const solve=async ans=>{for(const a of ans){await p.locator('.ch button',{hasText:a==='x'?'w1':'right'}).click();await p.click(a==='f'?'[data-a=flag]':a==='u'?'[data-a=qunsure]':'[data-a=qnext]')}await p.waitForTimeout(80)};
// 仮の傾向: 2問で確認。間違えるとはっきりした傾向になる
await p.click('nav a[href="#home"]');await p.click('#v-home [data-a=trend]');await p.waitForSelector('[data-a=begin]');A.match(await p.textContent('#v-quiz'),/前後を見てから/);await p.screenshot({path:S+'e.png'});await p.click('[data-a=begin]');
A.match(await p.textContent('#v-quiz'),/1\/2問/);await p.locator('.ch button',{hasText:'right'}).click();await p.click('.en [data-w=quarterly]');await p.click('[data-a=addpick]');await p.waitForTimeout(100);await p.screenshot({path:S+'c.png',fullPage:true});await p.click('[data-a=qnext]');await solve(['x']);
T=await find('trends');A.deepEqual([T[0].state,T[0].streak,T[0].cleared],['sure',0,0]);A.match(await p.textContent('#v-quiz'),/あと4問続けて/);await p.screenshot({path:S+'f.png'});
// 勘は数えず、4問連続でクリア
await p.click('#v-quiz [data-a=trend]');await p.click('[data-a=begin]');await solve(['r','r','u','r','f']);T=await find('trends');A.equal(T[0].streak,3);
await p.click('#v-quiz [data-a=trend]');await p.click('[data-a=begin]');await solve(['r','r','r','r','r']);T=await find('trends');A.ok(T[0].cleared);A.match(await p.textContent('#v-quiz h1'),/クリアしました/);
await p.click('nav a[href="#home"]');A.doesNotMatch(await p.textContent('#v-home h1'),/形の似た語/);
// 好きな内容で作る
await p.click('nav a[href="#train"]');await p.selectOption('#c-what','cat:関係詞');await p.selectOption('#c-n','5');await p.click('#v-train [data-a=make]');await p.waitForSelector('.ch');A.match(await p.textContent('#v-quiz'),/1\/5問/);await p.click('nav a[href="#train"]');A.match(await p.textContent('#v-train'),/まだ解いていない問題/);await p.screenshot({path:S+'g.png',fullPage:true});
await p.click('nav a[href="#home"]');await p.evaluate(()=>window.__fail=1);await p.click('[data-a=advise]');await p.waitForSelector('[data-a=reanalyze]',{timeout:8000});A.match(await p.textContent('#v-home'),/分析が終わっていません.*upstream_error.*もう一度分析する/s);await p.evaluate(()=>{window.__fail=0;window.__once=1});await p.click('[data-a=reanalyze]');await p.waitForSelector('[data-a=reanalyze]',{state:'detached',timeout:8000});A.doesNotMatch(await p.textContent('#v-home'),/終わっていません/);
// 裏の記録を消しても正答率は変わらない
const bar=()=>p.locator('#v-home .chart').last().textContent(),b0=await bar();
await p.click('nav a[href="#record"]');await p.locator('#v-record summary',{hasText:'間違えた問題の一覧(1問)'}).click();await p.click('#hist a.li');await p.click('#v-miss [data-a=del]');await p.waitForTimeout(60);A.equal(await bar(),b0);A.match(b0,/品詞/);await p.click('#toast button');await p.waitForTimeout(60);A.equal(await p.locator('#hist .li').count(),1);A.equal(await p.evaluate(()=>window.__x),undefined);
for(const w of[360,1200]){await p.setViewportSize({width:w,height:800});for(const h of['home','train','record','words']){await p.click(`nav a[href="#${h}"]`);A.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),w+h)}}
await p.click('nav a[href="#home"]');await p.screenshot({path:S+'h.png',fullPage:true});await p.emulateMedia({colorScheme:'dark'});await p.screenshot({path:S+'i.png'});// 人が読む日本語を書かせる指示は、共通の書き方を持ち、字数で詰め込ませない
const P=await p.evaluate(()=>__prompts);for(const k of ['単語カード','講師','新しい短文']){const x=P.find(y=>y.includes(k));A.ok(x,k);A.match(x,/日本語の書き方/,k);A.doesNotMatch(x,/字以内|字くらい|undefined|\$\{/,k)}
A.doesNotMatch(P.find(y=>y.includes('画像1枚')),/字以内|undefined|\$\{|key:|trap/);console.log('flow ok');await b.close()})().catch(e=>{console.log(e);process.exit(1)});
