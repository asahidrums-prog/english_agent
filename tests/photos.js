// 複数枚の読み取り: 分割、解答ページとの突き合わせ、途中失敗からの再開
const {chromium}=require('playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});p.on('pageerror',e=>{throw e});
await p.addInitScript(()=>{window.calls=[];const sample=()=>{};sample.limits=async()=>({images:{maxCount:4}});
sample.json=async(_,o)=>{const k=calls.push(o.images.length);if(k===2)throw{code:'rate_limited'};
const q=(no,ch,mine)=>({no,ch,mine,correct:'B',from:'ai',cat:'品詞',sub:'副詞を入れる',mix:''});
if(k===1)return{items:[q(1,['a','b','c','d'],'A'),q(2,['e','f','g','h'],'B')],answers:[],words:[]};
if(k===3)return{items:[q(1,['a','b','c','d'],'A'),q(3,['i','j','k','l'],null)],answers:[],words:[]};
return{items:[],answers:[{no:1,correct:'A'},{no:2,correct:'D'},{no:3,correct:'C'}],words:[]}};
window.claude={use:async n=>n==='sample'?sample:null}});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html')+'#record');
await p.setInputFiles('#photo',Array.from({length:10},(_,i)=>({name:i+'.png',mimeType:'image/png',buffer:Buffer.from('x')})));
await p.waitForSelector('[data-a=readmore]');assert.match(await p.textContent('#drafts'),/6枚/);assert.equal(await p.locator('#drafts [id$="-no"]').count(),2);
await p.click('[data-a=readmore]');await p.waitForFunction(()=>calls.length===4);await p.waitForTimeout(100);
assert.deepEqual(await p.evaluate(()=>calls),[4,4,4,2]);
const d=await p.evaluate(()=>JSON.parse(localStorage.getItem('draft')).drafts.map(d=>[d.no,d.correct,d.from,d.on]));
assert.deepEqual(d,[['1','A','page',false],['2','D','page',true],['3','C','page',false]]);
assert.equal(await p.locator('[data-a=readmore]').count(),0);
console.log('photos ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
