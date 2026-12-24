// 分析について質問するチャット: 資料の受け渡し、続きの会話、失敗と中止、会話から出題
const {chromium}=require('playwright'),assert=require('assert'),fs=require('fs');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});p.on('pageerror',e=>{throw e});
const src=fs.readFileSync(__dirname+'/flow.js','utf8');await p.addInitScript('('+src.slice(src.indexOf('const mock=')+11,src.indexOf('(async()=>{const b=')).trim().replace(/;$/,'')+')()');
await p.addInitScript(()=>{const L='data/users/u1/lists/';__store[L+'solved/a']={at:1,by:{},q:[{no:'6',sub:'分詞',ok:0,sec:56.5,mix:'AとB',key:'理由です。'},{no:'7',sub:'分詞',ok:1,sec:10}]};__store[L+'misses/m']={no:'6',mine:'D',correct:'B',cat:'動詞の形',sub:'分詞',sec:56.5,at:1,ocr:true,due:'9999-12-31'};
__store[L+'trends/t']={t:'人と物の取り違え',cause:'原因',ex:'例',ev:'根拠',how:'手順',make:'作り方',subs:['分詞'],n:2,state:'maybe',streak:0,cleared:0,at:1,from:[{no:'6',sub:'分詞',ok:0,sec:57,src:'テキスト',at:1}]};
window.talked=[];const use=claude.use;claude.use=async n=>{const v=await use(n);if(n!=='sample')return v;const w=async(q,o)=>{if(!Array.isArray(q))return v(q,o);talked.push(q);o.onText({text:'**はい'});if(window.hang)await new Promise((_,j)=>o.signal.addEventListener('abort',()=>j({code:'cancelled'})));await new Promise(r=>setTimeout(r,30));if(window.bad)throw{code:'rate_limited'};return{text:'**はい**、そうです。<img src=x onerror=window.__x=1>'}};w.limits=v.limits;w.json=v.json;return w}});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(200);
await p.click('#v-home a[href="#t-t"]');await p.waitForTimeout(80);await p.click('#v-miss [data-a=talk]');assert.match(await p.textContent('#v-chat'),/人と物の取り違え.*保存しません/s);await p.click('[data-a=say]');await p.waitForSelector('[data-a=talkmake]');await p.waitForFunction(()=>document.querySelectorAll('#log p').length===2&&document.getElementById('talkb').textContent==='送る');
assert.equal(await p.locator('#log p').last().textContent(),'はい、そうです。<img src=x onerror=window.__x=1>');assert.equal(await p.evaluate(()=>window.__x),undefined);
const rules=await p.evaluate(()=>talked[0][0].content);for(const k of [/人と物の取り違え/,/"番号":"6"/,/"自分の答え":"D"/,/AとB/,/日本語の書き方/])assert.match(rules,k);assert.doesNotMatch(rules,/undefined|\$\{/);
await p.fill('#talkq','もっと例を');await p.press('#talkq','Enter');assert.equal(await p.evaluate(()=>talked.length),1);await p.press('#talkq','Control+Enter');await p.waitForFunction(()=>document.querySelectorAll('#log p').length===4&&document.getElementById('talkb').textContent==='送る');
assert.deepEqual(await p.evaluate(()=>talked[1].map(m=>m.role)),['user','user','assistant','user']);await p.screenshot({path:require('os').tmpdir()+'/chat.png'});
// 失敗と中止では、書いた質問が入力欄に戻る
await p.evaluate(()=>window.bad=1);await p.fill('#talkq','失敗する質問');await p.click('#talkb');await p.waitForFunction(()=>document.getElementById('talkq').value==='失敗する質問');assert.equal(await p.locator('#log p').count(),4);
await p.evaluate(()=>{window.bad=0;window.hang=1});await p.click('#talkb');await p.waitForFunction(()=>document.getElementById('talkb').textContent==='止める');await p.click('#talkb');await p.waitForFunction(()=>document.getElementById('talkb').textContent==='送る');assert.equal(await p.inputValue('#talkq'),'失敗する質問');assert.equal(await p.locator('#log p').count(),4);
// 会話は保存せず、開いている間は続きから話せる
assert.ok(!(await p.evaluate(()=>JSON.stringify(__store))).includes('もっと例を'));await p.evaluate(()=>window.hang=0);await p.click('nav a[href="#home"]');await p.click('#v-home a[href="#t-t"]');await p.waitForTimeout(80);await p.click('#v-miss [data-a=talk]');assert.equal(await p.locator('#log p').count(),4);
assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await p.click('[data-a=talkmake]');await p.waitForSelector('[data-a=begin]');assert.match(await p.evaluate(()=>__prompts.find(x=>x.includes('新しい短文'))),/学習者: もっと例を/);
console.log('chat ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
