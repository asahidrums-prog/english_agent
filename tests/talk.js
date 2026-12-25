// 1問について話し合い、説明を直せること。直した説明が、集計・分析・読み直しでも守られること
const {chromium}=require('playwright'),A=require('assert'),fs=require('fs'),S=require('os').tmpdir()+'/';
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});p.on('pageerror',e=>{console.log(e);process.exit(1)});
const src=fs.readFileSync(__dirname+'/flow.js','utf8');await p.addInitScript('('+src.slice(src.indexOf('const mock=')+11,src.indexOf('(async()=>{const b=')).trim().replace(/;$/,'')+')()');
await p.addInitScript(()=>{const B='data/users/u1/',L=B+'lists/',at=1798000000000,secs=[14.5,26.7,8.9,11.3,18,18.9];
__store[L+'solved/a']={at,by:{},q:secs.map((sec,i)=>({no:String(i+1),sub:'能動態と受動態',ok:i===5||i===0?0:1,sec,rate:41,type:'語の形を選ぶ',clue:'前後の両方',mix:'',key:i===5||i===0?'前の理由':''})),sec:98,timed:6};
__store[L+'misses/m']={at,no:'6',mine:'C',correct:'B',cat:'動詞の形',sub:'能動態と受動態',mix:'leading と led',key:'前の理由',sec:18.9,ocr:true,box:1,due:'2099',text:'Team members _____ to believe the figures were final.',ch:['had led','were led','were leading','was led'],ja:'前の訳'};
__store[B+'advice']={at:at+9,good:'x',qs:6,tier:'complex',seen:{a:6}};const e=i=>({no:String(i+1),sub:'能動態と受動態',ok:0,sec:Math.round(secs[i]),src:'テキスト',at});
__store[L+'trends/t']={at,t:'目的語を見ていない',cause:'c',ex:'a(b)',ev:'e',n:2,how:'x',make:'x',subs:['時制'],from:[e(5),e(0)],state:'maybe',streak:0,cleared:0};
window.T=[];const use=claude.use;claude.use=async n=>{const v=await use(n);if(n!=='sample')return v;const w=async(q,o)=>{const s=Array.isArray(q)?q[0].content:q;T.push(s);await new Promise(r=>setTimeout(r,30));const R=a=>({modelTierApplied:'default',text:a.map(x=>JSON.stringify(x)).join('\n')});
if(Array.isArray(q)){o.onText({text:'そうですね'});return{text:'そのとおりです。決まった言い方です。'}}
if(s.includes('話し合いました'))return R([window.none?{none:'今の説明で合っています。'}:{key:'lead A to believe の受け身で、be led to believe という決まった言い方です。',sub:27,mix:'leading と led',ja:''}]);
if(s.includes('画像1枚'))return R([{count:6},...secs.map((_,i)=>({no:i+1,ch:i===5?['had led','were led','were leading','was led']:['a'+i,'b','c','d'],sub:9,type:1,clue:3})),...secs.map((x,i)=>({no:i+1,mine:i===5||i===0?'C':'B',correct:'B',sec:x,rate:41})),{end:true}]);
if(s.includes('講師です'))return R([...(s.includes('話し合って説明を直した問題')?[{id:'t0',out:[0]}]:[]),{good:''}]);return R([{end:true}])};w.limits=v.limits;w.json=v.json;return w}});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html')+'#m-m');await p.waitForTimeout(250);const W=(n=100)=>p.waitForTimeout(n),D=k=>p.evaluate(k=>__store['data/users/u1/'+k],k),txt=s=>p.textContent(s);
await p.click('#v-miss [data-a=talkm]');await W();A.match(await txt('#v-chat'),/leading と were led.*Team members.*今の説明: 前の理由/s);await p.click('[data-a=say]');await p.waitForSelector('[data-a=fix]');await W();
const r=await p.evaluate(()=>T[0]);A.match(r,/Team members/);A.match(r,/合わせずに理由を言う/);A.doesNotMatch(r,/undefined|\$\{|字以内/);await p.click('#v-chat a:has-text("問題に戻る")');await W();await p.click('#v-miss [data-a=talkm]');await W();A.equal(await p.locator('#log p').count(),2);
// 直す案を見てから決める。直すところが無ければ、そう答える
await p.evaluate(()=>window.none=1);await p.click('[data-a=fix]');await W(150);A.match(await txt('#log'),/今の説明で合っています/);await p.evaluate(()=>window.none=0);
await p.click('[data-a=fix]');await p.waitForSelector('#fix');A.match(await txt('#fix'),/be led to believe/);A.doesNotMatch(await txt('#fix'),/訳/);A.equal((await D('lists/misses/m')).key,'前の理由');await p.screenshot({path:S+'t-fix.png',fullPage:true});
A.doesNotMatch(await p.evaluate(()=>T.at(-1)),/undefined|\$\{|字以内/);const sub=await p.evaluate(()=>document.querySelector('#fix').textContent.match(/から (\S+?)こ/)[1]);
await p.click('[data-a=fixok]');await W();A.match(await txt('#v-miss'),/be led to believe/);A.match(await txt('#v-miss'),/前の訳/);let m=await D('lists/misses/m'),row=(await D('lists/solved/a')).q[5];A.equal(m.sub,sub);A.equal(row.sub,sub);A.equal(row.key,m.key);A.ok(row.fx>0);A.equal(row.ok,0);A.ok(m.text);await p.screenshot({path:S+'t-page.png',fullPage:true});
await p.click('#toast button');await W();A.equal((await D('lists/misses/m')).key,'前の理由');A.equal((await D('lists/solved/a')).q[5].sub,'能動態と受動態');
await p.click('#v-miss [data-a=talkm]');await W();await p.click('[data-a=fix]');await p.waitForSelector('#fix');await p.click('[data-a=fixok]');await W();
// 次の分析では、直した1問だけを読み直し、合わなくなった傾向から外す
await p.click('nav a[href="#home"]');A.match(await txt('#v-home'),/新しい1問を分析する/);await p.click('#v-home [data-a=advise]');await W(250);A.match(await p.evaluate(()=>T.at(-1)),/テキスト\(説明を直した\)/);A.equal(await D('lists/trends/t'),undefined);A.doesNotMatch(await txt('#v-home'),/新しい\d+問/);
// 同じ回を読み直しても、直した説明は消えない
await p.click('nav a[href="#record"]');await p.setInputFiles('#photo',{name:'a.png',mimeType:'image/png',buffer:Buffer.from('x')});await p.waitForSelector('[data-a=savedrafts]');await p.click('[data-a=savedrafts]');await W(500);
m=await D('lists/misses/m');row=(await D('lists/solved/a')).q[5];A.match(m.key,/be led to believe/);A.equal(m.sub,sub);A.match(row.key,/be led to believe/);A.equal(row.sub,sub);A.ok(m.fx);
console.log('talk ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
