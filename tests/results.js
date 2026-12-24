// アプリの解答一覧: 問題ページとの突き合わせ、後から追加、一覧だけの場合
const {chromium}=require('playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});p.on('pageerror',e=>{throw e});
await p.addInitScript(()=>{const sample=async(p,o)=>{const r=await sample.json(p,o);return{text:[{count:r.count},...(r.items||[]),...(r.answers||[]),{words:r.words,marks:r.marks,unknown:r.unknown,end:true}].map(x=>JSON.stringify(x)).join('\n')}};sample.limits=async()=>({images:{maxCount:4}});const q=no=>({no,ch:['a'+no,'b','c','d'],mine:null,correct:'A',from:'ai',marked:false,cat:'品詞',sub:'副詞を入れる',mix:''});
const t=[[1,'D','D',14.5],[2,'B','B',26.7],[3,'D','B',56.5],[4,'A','C',9],[3,'D','B',56.5]].map(([no,mine,correct,sec])=>({no,mine,correct,sec}));
sample.json=async()=>(sessionStorage.k=+(sessionStorage.k||0)+1)===1?{items:[1,2,3].map(q),answers:[],words:[],marks:''}:{items:[],answers:t,words:[]};window.claude={use:async n=>n==='sample'?sample:null}});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html')+'#record');const f={name:'a.png',mimeType:'image/png',buffer:Buffer.from('x')};
await p.setInputFiles('#photo',f);await p.waitForSelector('[data-a=allright]');await p.reload();await p.waitForSelector('[data-a=allright]');
await p.setInputFiles('#photo',f);await p.waitForSelector('[data-a=orphans]');
const st=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('draft')).drafts.map(d=>[d.no,d.mine,d.correct,d.from,d.on,d.sec]));
console.log(JSON.stringify(await st()));
assert.equal(await p.locator('[data-a=allright]').count(),0);assert.match(await p.textContent('#drafts'),/間違いは1問\(問4\)/);assert.match(await p.textContent('[data-fold=right] summary'),/2問/);
await p.waitForTimeout(4200);await p.screenshot({path:require('os').tmpdir()+'/results.png'});
await p.click('[data-a=orphans]');assert.deepEqual((await st()).map(x=>x[4]),[false,false,true,true]);

// 紙: 自分の答えのメモ、正解表、○×が別々の画像
const run=async(n,items,answers,unknown)=>{const q=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});q.on('pageerror',e=>{throw e});
await q.addInitScript(([i,a,u])=>{localStorage.clear();const sample=async(p,o)=>{const r=await sample.json(p,o);return{text:[{count:r.count},...(r.items||[]),...(r.answers||[]),{words:r.words,marks:r.marks,unknown:r.unknown,end:true}].map(x=>JSON.stringify(x)).join('\n')}};sample.limits=async()=>({images:{maxCount:4}});sample.json=async()=>({items:i.map(no=>({no,ch:['a'+no,'b','c','d'],mine:null,correct:'A',from:'ai',cat:'品詞',sub:'副詞を入れる'})),answers:a,words:[],unknown:u});window.claude={use:async n=>n==='sample'?sample:null}},[items,answers,unknown]);
await q.goto('file://'+require('path').resolve(__dirname,'../index.html')+'#record');await q.setInputFiles('#photo',f);await q.waitForSelector('#drafts .card');return q};
const get=q=>q.evaluate(()=>JSON.parse(localStorage.getItem('draft')).drafts.map(d=>[d.no,d.mine,d.correct,d.on]));
let q=await run(1,[1,2,3,4,5],[{no:1,mine:'A'},{no:2,mine:'C'},{no:1,correct:'A'},{no:2,correct:'B'},{no:3,correct:'D',ok:true},{no:4,correct:'B',ok:false},{no:5,mine:'A',correct:'A'},{no:5,mine:'B',correct:'A'}]);
assert.deepEqual(await get(q),[['1','A','A',false],['2','C','B',true],['3','D','D',false],['4','','B',true],['5','','A',false]]);
q=await run(2,[1,2],[{no:1,mine:'B'},{no:2,mine:'C'}],true);await q.click('[data-a=sideswap]');assert.deepEqual(await get(q),[['1','','B',false],['2','','C',false]]);
q=await run(3,[],[{no:1,ok:true},{no:2,ok:false},{no:3,mine:'A'}]);assert.match(await q.textContent('#drafts'),/間違いは1問\(問2\).*1問は正解がまだ/);
// 答えがどの画像にも無い時だけ、その問題をAIが解く
q=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});q.on('pageerror',e=>{throw e});
await q.addInitScript(()=>{window.asked=[];const sample=async(p,o)=>{const r=await sample.json(p,o);return{text:[{count:r.count},...(r.items||[]),...(r.answers||[]),{words:r.words,marks:r.marks,unknown:r.unknown,end:true}].map(x=>JSON.stringify(x)).join('\n')}};sample.limits=async()=>({images:{maxCount:4}});sample.json=async(p,o)=>{asked.push([/解いて/.test(p),o.effort||'']);return /問題を解いて/.test(p)?{answers:[{no:2,correct:'B'}]}:{count:2,items:[{no:1,ch:['a','b','c','d'],mine:'A',correct:'A',sub:'副詞を入れる'},{no:2,ch:['e','f','g','h'],mine:'C',sub:'動名詞'}]}};window.claude={use:async n=>n==='sample'?sample:null}});
await q.goto('file://'+require('path').resolve(__dirname,'../index.html')+'#record');await q.setInputFiles('#photo',f);await q.waitForFunction(()=>asked.length===2);await q.waitForTimeout(100);
assert.deepEqual(await get(q),[['1','A','A',false],['2','C','B',true]]);assert.equal(await q.evaluate(()=>JSON.parse(localStorage.getItem('draft')).drafts[1].sub),'不定詞・動名詞');assert.match(await q.textContent('#drafts'),/AIの推定/);assert.deepEqual(await q.evaluate(()=>asked.map(x=>x[1])),['low','']);
console.log('results ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
