// 全画面で、押した所の部品が本当に反応すること、「戻る」が書いてある場所へ戻ること
const {chromium}=require('playwright'),A=require('assert'),fs=require('fs');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:664},reducedMotion:'reduce'});p.on('pageerror',e=>{console.log(e);process.exit(1)});
const src=fs.readFileSync(__dirname+'/flow.js','utf8');await p.addInitScript('('+src.slice(src.indexOf('const mock=')+11,src.indexOf('(async()=>{const b=')).trim().replace(/;$/,'')+')()');
await p.addInitScript(()=>{const B='data/users/u1/',L=B+'lists/',at=1798000000000,q=Array.from({length:30},(_,i)=>({no:String(i+1),sub:i%2?'時制':'副詞を入れる',ok:i<9?0:1,sec:10+i,rate:70,type:'語の形を選ぶ',clue:'前後の両方',mix:'',key:i<9?'理由':''}));
__store[L+'solved/a']={at,by:{},q,sec:9,timed:30,note:{sum:'まとめです。',at}};for(let i=0;i<9;i++)__store[L+'misses/m'+i]={at,no:String(i+1),mine:'A',correct:'B',cat:'動詞の形',sub:q[i].sub,mix:'goes と went'+i,key:'理由',sec:10+i,ocr:true,box:1,due:'2099',...(i%2?{text:'She _____ home early yesterday.',ch:['goes','went'+i,'gone','going'],ja:'訳'}:{})};
const e=i=>({no:String(i+1),sub:q[i].sub,ok:0,sec:10+i,src:'テキスト',at});for(let k=0;k<3;k++)__store[L+'trends/t'+k]={at:at+k,t:'傾向その'+k,cause:'原因',ex:'a(b) / c(d)',ev:'理由',n:2,how:'手順',make:'x',subs:['時制'],from:[e(k),e(k+3)],state:'maybe',streak:0,cleared:0};
__store[L+'words/w']={at,en:'reimburse',ja:'払い戻す',jd:['あ','い','う'],box:0,due:'2020-01-01',ex:'x'};__store[B+'advice']={at:at+9,good:'得意',qs:30,tier:'complex',seen:{a:29}};
const use=claude.use;claude.use=async n=>{const v=await use(n);if(n!=='sample')return v;const w=async(m,o)=>Array.isArray(m)?{text:'答えです。'.repeat(60)}:v(m,o);w.limits=v.limits;w.json=v.json;return w}});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(250);
const W=(n=70)=>p.waitForTimeout(n),hash=()=>p.evaluate(()=>location.hash||'#home'),tap=async s=>{await p.locator(s+':visible').first().click();await W()},tab=h=>tap(`nav a[href="#${h}"]`);let checked=0;
const hit=async name=>{const r=await p.evaluate(async()=>{const bad=[];let n=0;for(const e of document.querySelectorAll('a,button,label[for],summary,select,textarea,input:not([type=file])')){if(e.disabled||!e.checkVisibility({contentVisibilityAuto:true})||!e.getClientRects().length||e.closest('details:not([open])')&&!e.closest('summary')||e.closest('.pick')&&e.tagName==='INPUT')continue;const fixed=e.closest('nav,.talk,#busy,#toast');if(!fixed)e.scrollIntoView({block:'center'});const x=e.getBoundingClientRect();n++;
for(const[a,b]of[[.5,.5],[.1,.2],[.9,.2],[.1,.8],[.9,.8]]){const h=document.elementFromPoint(x.left+x.width*a,x.top+x.height*b);if(!(h&&(e.contains(h)||h.closest('label')===e||h.contains(e)&&e.tagName==='LABEL'))){bad.push([e.textContent.trim().slice(0,20)||e.id,a,b,h?.id||h?.className||h?.tagName]);break}}}
for(const f of document.querySelectorAll('input[type=file]')){const x=f.getBoundingClientRect();if(x.width&&x.right>0||getComputedStyle(f).pointerEvents!=='none')bad.push('写真の部品が画面内: '+f.id)}return{bad,n}});checked+=r.n;A.deepEqual(r.bad,[],name+JSON.stringify(r.bad))};
// 「○○に戻る」を押すと、本当にその画面へ行き、来た時の位置に戻る
const back=async(label,want)=>{const l=p.locator('main section:visible a',{hasText:/に戻る$/}).first();A.equal((await l.textContent()).trim(),label+'に戻る');await l.click();await W();A.equal(await hash(),want)};
for(const h of['home','train','words','record']){await tab(h);await hit(h)}await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));await hit('record 開いた状態');
// 傾向 → 問題 → 話す → 戻る3回
await tab('home');await p.evaluate(()=>scrollTo(0,200));const y=await p.evaluate(()=>scrollY);await p.locator('#v-home a.li[href="#t-t1"],#v-home a[href^="#t-"]').last().evaluate(e=>e.click());await W();const t=await hash();await hit('傾向');
await tap('#v-miss a.li[href^="#m-"]');const m=await hash();await hit('問題');await tap('[data-a=talkm]');await hit('話す');await tap('[data-a=say]');await W(150);A.ok(await p.evaluate(()=>{const r=document.querySelector('.log .me').getBoundingClientRect();return r.top>=0&&r.top<120}));await hit('話した後');
await back('問題',m);await back('傾向',t);A.equal(await p.locator('nav a[aria-current]').textContent(),'傾向');await back('傾向','#home');A.ok(Math.abs(await p.evaluate(()=>scrollY)-y)<5);
// 傾向 → くわしく聞く → 戻る(不具合の出た道)
await tap('#v-home a[href^="#t-"]');const t2=await hash();await tap('[data-a=talk]');await back('傾向',t2);await back('傾向','#home');
// 成績 → 回 → 問題 → 戻る。成績 → 分野、成績 → 質問
await tap('#v-home a[href="#score"]');await hit('成績');await tap('#v-miss a[href="#l-a"]');await hit('回');await tap('#v-miss a[href^="#m-"]');await back('この回','#l-a');await back('成績','#score');await tap('#v-miss .chart a');await hit('分野');await back('成績','#score');await tap('[data-a=talk]');await back('成績','#score');await back('傾向','#home');
// 端末の戻るボタンでも同じ
await tap('#v-home a[href="#score"]');await tap('#v-miss a[href="#l-a"]');await p.goBack();await W();A.equal(await hash(),'#score');await back('傾向','#home');
// 練習は、中断すると始めた画面へ戻る
await tap('#v-home a[href="#score"]');await tap('#v-miss a[href="#l-a"]');await p.click('[data-a=lotmake]');await p.waitForSelector('#v-quiz .ch');await hit('練習');await tap('.ch button');await hit('練習の答え');await tap('#v-quiz a:has-text("中断する")');A.equal(await hash(),'#l-a');await back('成績','#score');
await tab('home');await tap('#v-home [data-a=trend]');await p.waitForSelector('[data-a=begin]');await hit('見分け方');await tap('[data-a=begin]');for(let i=0;i<2;i++){await tap('.ch button');await tap('[data-a=qnext]')}await hit('結果');await tap('#v-quiz a[href="#home"]');A.equal(await hash(),'#home');
// 単語の復習は、始めた画面へ戻る
await tab('words');await tap('#wtop [data-a=drill]');await hit('単語の復習');await tap('#v-quiz a:has-text("中断する")');A.equal(await hash(),'#words');await tap('#wtop [data-a=drill]');await p.locator('.ch button',{hasText:'払い戻す'}).click();await tap('[data-a=dnext]');await tap('#v-quiz a:has-text("単語に戻る")');A.equal(await hash(),'#words');
// 記録を直すと元の問題へ、消すと来た画面へ
await tab('home');await tap('#v-home a[href^="#t-"]');const t3=await hash();await tap('#v-miss a.li[href^="#m-"]');const m3=await hash();await tap('[data-a=editm]');await hit('記録を直す');await tap('[data-a=savedrafts]');await W(100);A.equal(await hash(),m3);await tab('home');await tap('#v-home a[href="'+t3+'"]');await tap('#v-miss a.li[href^="#m-"]');await tap('[data-a=del]');A.equal(await hash(),t3);
// 部品を画面の外に置いても、ボタンからは写真を選べる
await tab('record');let c=p.waitForEvent('filechooser',{timeout:3000});await p.click('label[for=photo]');await c;await p.locator('#misses').evaluate(e=>e.open=true);c=p.waitForEvent('filechooser',{timeout:3000});await p.click('#hist label[for=qphoto]');await c;
console.log('nav ok 確かめた部品',checked);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
