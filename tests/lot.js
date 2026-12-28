// 1回分のまとめと、増えた分だけを読む差分の分析
const {chromium}=require('playwright'),A=require('assert'),fs=require('fs'),S=require('os').tmpdir()+'/';
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});p.on('pageerror',e=>{console.log(e);process.exit(1)});
const src=fs.readFileSync(__dirname+'/flow.js','utf8');await p.addInitScript('('+src.slice(src.indexOf('const mock=')+11,src.indexOf('(async()=>{const b=')).trim().replace(/;$/,'')+')()');
await p.addInitScript(()=>{const B='data/users/u1/',L=B+'lists/',at=1798000000000;
const q=Array.from({length:300},(_,i)=>({no:String(i+1),sub:i%2?'副詞を入れる':'時制',ok:i===6||i===8?0:1,sec:10+i/10,rate:70,type:'語の形を選ぶ',clue:'前後の両方',mix:i===6?'つながっている間違い':i===8?'まだどこにも入っていない間違い':'',key:i===6||i===8?'理由':''}));
__store[L+'solved/old']={at,by:{},q,sec:9,timed:300};__store[L+'misses/o9']={at,no:'9',mine:'A',correct:'B',cat:'動詞の形',sub:'時制',mix:'go と went',key:'理由',sec:10.8,ocr:true,box:1,due:'2099'};
// 前の版が残した分析の記録(どこまで読んだかの控えが無い)
__store[B+'advice']={at:at+9000,good:'前から得意',qs:300,tier:'complex'};
__store[L+'trends/t']={at,t:'形の似た語を取り違えている',cause:'原因',ex:'a(b) / c(d)',ev:'理由',n:2,how:'x',make:'x',subs:['副詞を入れる'],from:[{no:'7',sub:'時制',ok:0,sec:11,src:'テキスト',at},{no:'20',sub:'副詞を入れる',ok:1,sec:12,src:'テキスト',at}],state:'maybe',streak:1,cleared:0};
window.lotPrompts=[];const use=claude.use;claude.use=async n=>{const v=await use(n);if(n!=='sample')return v;const w=async(q,o)=>{if(!/講師です/.test(q))return v(q,o);lotPrompts.push([q,o]);do await new Promise(r=>setTimeout(r,60));while(window.wait);if(window.cutOff){window.cutOff=0;throw{code:'network',text:'{"lot":"L0","sum":"途中まで届いたまとめです。"}'}}
return{modelTierApplied:o.modelTier,text:[...(q.includes('1回分の解答')?[{lot:'L0',sum:'前の版の回のまとめです。'}]:q.includes('前の分析の後に増えた')?[{id:'t0',rows:[0,0,99]},{row:0,mix:'quick と quickly',key:'動詞を説明するからです。'},{lot:'L0',sum:'副詞の問題で間違えました。前の回より少し時間がかかっています。'},{good:''}]:[{good:'全部から見た得意'}])].map(x=>JSON.stringify(x)).join('\n')}};w.limits=v.limits;w.json=v.json;return w}});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(250);const W=(n=80)=>p.waitForTimeout(n),D=k=>p.evaluate(k=>__store['data/users/u1/'+k],k),find=async k=>(await p.evaluate(k=>Object.entries(__store).filter(([x])=>x.includes('/'+k+'/')),k)),txt=s=>p.textContent(s);
A.doesNotMatch(await txt('#v-home'),/新しい\d+問/);const save=async()=>{await p.click('nav a[href="#record"]');await p.setInputFiles('#photo',{name:'a.png',mimeType:'image/png',buffer:Buffer.from('x')});await p.waitForSelector('[data-a=savedrafts]');await p.click('[data-a=savedrafts]')};
// 保存すると、その回のページで結果を見られる
await p.evaluate(()=>window.wait=1);await save();await p.waitForSelector('#v-miss:has-text("分析しています")');A.match(await txt('#v-miss'),/2問中1問正解.*正答率は50%で、前の回は99%でした.*分析しています/s);await p.evaluate(()=>window.wait=0);await p.waitForSelector('#v-miss:has-text("副詞の問題で間違えました")');await W(200);
const page=await txt('#v-miss');A.match(page,/この回のまとめ副詞の問題で間違えました.*この回で間違えた分野.*品詞.*この回に出た傾向形の似た語.*間違えた問題.*quick と quickly/s);await p.screenshot({path:S+'l-page.png',fullPage:true});
// 渡すのは増えた2問と、まだ傾向に入っていない間違いだけ。写真は渡さない
const [q,o]=await p.evaluate(()=>[lotPrompts[0][0],!!lotPrompts[0][1].images]);A.equal(o,false);A.match(q,/増えた2問だけ/);A.match(q,/まだどこにも入っていない間違い/);A.doesNotMatch(q,/つながっている間違い|字以内|undefined|\$\{/);A.match(q,/全302問/);
let t=await D('lists/trends/t');A.deepEqual([t.from.length,t.n,t.streak,t.state,t.t],[3,3,0,'maybe','形の似た語を取り違えている']);
let a=await D('advice');A.equal(a.good,'前から得意');A.equal(a.seen.old,300);A.equal(Object.keys(a.seen).length,2);A.equal((await find('misses')).filter(([,m])=>m.key==='動詞を説明するからです。').length,1);
await p.click('nav a[href="#home"]');A.doesNotMatch(await txt('#v-home'),/新しい\d+問/);A.match(await txt('#v-home'),/いちばん新しい回　2問中1問正解/);await p.screenshot({path:S+'l-home.png',fullPage:true});
// 練習で解いた分も、増えた分として数える
await p.click('#v-home [data-a=trend]');await p.click('[data-a=begin]');await p.locator('.ch button',{hasText:'right'}).click();await p.click('[data-a=qnext]');await p.click('nav a[href="#home"]');A.match(await txt('#v-home'),/新しい1問を分析する/);
await p.evaluate(()=>window.cutOff=1);await p.click('#v-home [data-a=advise]');await W(300);A.match(await txt('#v-home'),/途中で切れました/);A.match(await txt('#v-home'),/新しい1問を/);await p.click('[data-a=reanalyze]');await W(300);A.doesNotMatch(await txt('#v-home'),/新しい\d+問|切れました/);
// 練習で間違えた問題は、何と何を取り違えたかまで分析に渡す
await p.click('#v-home [data-a=open]');await p.waitForSelector('.ch button');const bad=await p.evaluate(()=>{const b=[...document.querySelectorAll('.ch button')].find(b=>!/right/.test(b.textContent));b.click();return(Object.entries(__store).find(([k,v])=>k.includes('/sets/')&&v.ans?.length)[1].items[1].c).find(c=>b.textContent.includes(c))});await p.click('[data-a=qnext]');await p.click('nav a[href="#home"]');await p.click('#v-home [data-a=advise]');await W(300);const pr=await p.evaluate(()=>lotPrompts.at(-1)[0]);A.match(pr,/増えた1問だけ/);A.ok(pr.includes('"不正解"')&&pr.includes(bad+' と right'),pr.slice(0,1500));A.match(pr,/"練習"\]/);
// 前の版で保存した回も、あとからまとめられる。その回の苦手で問題も作れる
await p.click('#v-home a[href="#score"]');await W();A.match(await txt('#v-miss'),/回ごとの成績/);await p.click('#v-miss a[href="#l-old"]');await W();await p.click('[data-a=lotana]');await W(300);A.match(await txt('#v-miss'),/前の版の回のまとめ/);A.equal(await p.evaluate(()=>lotPrompts.at(-1)[1].modelTier),'default');
await p.click('#v-miss a:has-text("成績に戻る")');await W();await p.screenshot({path:S+'l-score.png',fullPage:true});await p.click('[data-a=anaall]');await W(400);const all=await p.evaluate(()=>lotPrompts.at(-1)[0]);A.match(all,/つながっている間違い/);A.ok((await D('advice')).good==='全部から見た得意');
console.log('文字数 差分',q.length,'全部',all.length);
await p.click('#v-miss a[href="#l-old"]');await W();await p.click('[data-a=lotmake]');await p.waitForSelector('#v-quiz .ch');
for(const w of[340,1100]){await p.setViewportSize({width:w,height:800});await p.evaluate(()=>location.hash='#l-old');await W(50);A.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))}
console.log('lot ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
