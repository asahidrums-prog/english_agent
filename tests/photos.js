// 複数枚の読み取り: 実例と同じ6枚(見開き3枚と解答画面3枚)、途中失敗と読み落としからの再開
const {chromium}=require('playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});p.on('pageerror',e=>{throw e});
await p.addInitScript(()=>{window.calls=[];let live=0;window.peak=0;const sample=()=>{};sample.limits=async()=>({images:{maxCount:4}});
const q=no=>({no,ch:['a'+no,'b','c','d'],mine:null,correct:'A',from:'ai',cat:'品詞',sub:'副詞を入れる',trap:[]}),R=(a,n)=>Array.from({length:n},(_,i)=>a+i),wrong={6:'D',12:'C',29:'D'};
sample.json=async(_,o)=>{const name=o.images[0].name;calls.push([o.images.length,name]);peak=Math.max(peak,++live);await new Promise(r=>setTimeout(r,15));live--;const nth=calls.filter(c=>c[1]===name).length,[k,a]=name.split('.')[0].split('-');
if(name==='q-11.png'&&nth===1)return{count:10,items:R(11,3).map(q),answers:[]}; // cut short
if(name==='a-1.png'&&nth===1)throw{code:'rate_limited'};
return k==='q'?{count:10,items:R(+a,10).map(q),answers:[]}:{count:0,items:[],answers:R(+a,10).map(no=>({no,mine:wrong[no]||'B',correct:'B',sec:10}))}};
window.claude={use:async n=>n==='sample'?sample:null}});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html')+'#record');
await p.setInputFiles('#photo',['q-1','a-21','a-11','q-21','q-11','a-1'].map(n=>({name:n+'.png',mimeType:'image/png',buffer:Buffer.from('x')})));
await p.waitForSelector('[data-a=readmore]');assert.match(await p.textContent('#drafts'),/2枚あります/);
await p.click('[data-a=readmore]');await p.waitForFunction(()=>calls.length===8);await p.waitForSelector('[data-a=readmore]',{state:'detached'});
assert.ok(await p.evaluate(()=>calls.every(c=>c[0]===1)&&peak===2));
const d=await p.evaluate(()=>JSON.parse(localStorage.getItem('draft')).drafts.map(d=>[+d.no,d.on]));
assert.deepEqual(d.map(x=>x[0]),Array.from({length:30},(_,i)=>i+1));assert.deepEqual(d.filter(x=>x[1]).map(x=>x[0]),[6,12,29]);
assert.equal(await p.locator('[data-a=orphans]').count(),0);
console.log('photos ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
