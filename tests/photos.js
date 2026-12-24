// 複数枚の読み取り: 実例と同じ6枚(見開き3枚と解答画面3枚)、途中失敗と読み落としからの再開
const {chromium}=require('playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});p.on('pageerror',e=>{throw e});
await p.addInitScript(()=>{window.calls=[];let live=0;window.peak=0;const sample=async(p,o)=>{const r=await sample.json(p,o);return{text:[{count:r.count},...(r.items||[]),...(r.answers||[]),{words:r.words,marks:r.marks,unknown:r.unknown,end:true}].map(x=>JSON.stringify(x)).join('\n')}};sample.limits=async()=>({images:{maxCount:4}});
const q=no=>({no,ch:['a'+no,'b','c','d'],sub:'副詞を入れる',type:1,clue:2}),R=(a,n)=>Array.from({length:n},(_,i)=>a+i),wrong={6:'D',12:'C',29:'D'};
sample.json=async(_,o)=>{const name=o.images[0].name;calls.push([o.images.length,name]);peak=Math.max(peak,++live);await new Promise(r=>setTimeout(r,15));live--;const nth=calls.filter(c=>c[1]===name).length,[k,a]=name.split('.')[0].split('-');
if(name==='q-11.png'&&nth===1)return{count:10,items:R(11,3).map(q),answers:[]}; // cut short
if(name==='a-1.png'&&nth===1)throw{code:'rate_limited'};
return k==='q'?{count:10,items:R(+a,10).map(q),answers:[]}:{count:0,items:[],answers:R(+a,10).map(no=>({no,mine:wrong[no]||'B',correct:'B',sec:10}))}};
window.claude={use:async n=>n==='sample'?sample:null}});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html')+'#record');
await p.setInputFiles('#photo',['q-1','a-21','a-11','q-21','q-11','a-1'].map(n=>({name:n+'.png',mimeType:'image/png',buffer:Buffer.from('x')})));
await p.waitForSelector('[data-a=readmore]');assert.match(await p.textContent('#drafts'),/あと[12]枚、読み取りが終わっていません.*利用上限か混雑/s);assert.equal(await p.locator('[data-a=orphans]').count(),0);
await p.click('[data-a=readmore]');await p.waitForSelector('[data-a=readmore]',{state:'detached'});await p.waitForSelector('#busy',{state:'hidden'});
assert.ok(await p.evaluate(()=>calls.every(c=>c[0]===1)&&peak===2&&calls.filter(c=>c[1]==='q-11.png').length>=2&&calls.length<=9));
const d=await p.evaluate(()=>JSON.parse(localStorage.getItem('draft')).drafts.map(d=>[+d.no,d.on]));
assert.deepEqual(d.map(x=>x[0]),Array.from({length:30},(_,i)=>i+1));assert.deepEqual(d.filter(x=>x[1]).map(x=>x[0]),[6,12,29]);
assert.equal(await p.locator('[data-a=orphans]').count(),0);

// 返事が途中で切れても、読めた行は残し、足りない分だけを自動で1回読み直す
const z=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});z.on('pageerror',e=>{throw e});
await z.addInitScript(()=>{localStorage.clear();window.asked=[];const line=no=>JSON.stringify({no,ch:['a'+no,'b','c','d'],mine:'A',correct:'A',sub:'副詞を入れる'}),R=(a,b)=>Array.from({length:b-a+1},(_,i)=>line(a+i)).join('\n');
const sample=async p=>{asked.push(p.split('\n\n').pop());if(asked.length===1)throw{code:'upstream_error',text:'{"count":10}\n'+R(1,6)+'\n{"no":7,"ch":["a7","b'};return{text:'{"count":10}\n'+R(7,10)+'\n{"end":true}'}};sample.limits=async()=>({images:{maxCount:4}});window.claude={use:async n=>n==='sample'?sample:null}});
await z.goto('file://'+require('path').resolve(__dirname,'../index.html')+'#record');await z.setInputFiles('#photo',{name:'a.png',mimeType:'image/png',buffer:Buffer.from('x')});await z.waitForSelector('#drafts h2');
assert.match(await z.textContent('#drafts h2'),/10問中10問正解/);assert.equal(await z.evaluate(()=>asked.length),2);assert.match(await z.evaluate(()=>asked[1]),/"1","2","3","4","5","6"\]/);assert.equal(await z.locator('[data-a=readmore]').count(),0);

// 2026-12-24の実例: 解答画面の1枚が問17で切れ、1枚は何も届かなかった。自動の読み直しで30問そろう。だめなら1枚の案内だけを出す
for(const dead of[false,true]){const y=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});y.on('pageerror',e=>{throw e});
await y.addInitScript(dead=>{localStorage.clear();window.calls=[];window.dead=dead;const J=a=>a.map(x=>JSON.stringify(x)).join('\n'),R=(a,n)=>Array.from({length:n},(_,i)=>a+i),Qs=a=>J([{count:10},...R(a,10).map(no=>({no,ch:['a'+no,'b','c','d'],sub:'副詞を入れる'})),{end:true}]),An=(a,n)=>J(R(a,n).map(no=>({no,mine:no===18?'B':'D',correct:'D',sec:9})));
const sample=async(p,o)=>{const f=o.images[0].name,[k,a]=f.split('.')[0].split('-');calls.push([f,p]);const nth=calls.filter(c=>c[0]===f).length;await new Promise(r=>setTimeout(r,10));if(k==='q')return{text:Qs(+a)};
if(f==='a-11.png'&&nth===1)throw{code:'upstream_error',text:An(11,7)+'\n{"no":18,"mi'};if(f==='a-11.png')return{text:An(18,3)+'\n{"end":true}'};if(f==='a-1.png'&&(nth===1||window.dead))throw{code:'upstream_error'};return{text:An(+a,10)+'\n{"end":true}'}};
sample.limits=async()=>({images:{maxCount:4}});window.claude={use:async n=>n==='sample'?sample:null}},dead);
await y.goto('file://'+require('path').resolve(__dirname,'../index.html')+'#record');await y.setInputFiles('#photo',['a-21','a-11','a-1','q-21','q-11','q-1'].map(n=>({name:n+'.png',mimeType:'image/png',buffer:Buffer.from('x')})));
if(dead){await y.waitForSelector('[data-a=readmore]');const T=await y.textContent('#drafts');assert.match(T,/あと1枚.*問1〜10です/s);assert.equal(await y.locator('[data-a=savedrafts]').count(),0);await y.screenshot({path:require('os').tmpdir()+'/rest.png'});await y.evaluate(()=>window.dead=false);await y.click('[data-a=readmore]')}
await y.waitForSelector('[data-a=savedrafts]');assert.match(await y.textContent('#drafts h2'),/30問中29問正解/);assert.equal(await y.locator('[data-a=allright]').count(),0);
assert.match(await y.evaluate(()=>calls.filter(c=>c[0]==='a-11.png')[1][1]),/"17"\]/);assert.equal(await y.evaluate(()=>calls.length),dead?9:8)}
console.log('photos ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
