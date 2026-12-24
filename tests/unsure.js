// 正解した問題は、本人が選んだ時だけ記録対象になる
const {chromium}=require('playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});p.on('pageerror',e=>{throw e});
await p.addInitScript(()=>{const sample=async(p,o)=>{const r=await sample.json(p,o);return{text:[{count:r.count},...(r.items||[]),...(r.answers||[]),{words:r.words,marks:r.marks,unknown:r.unknown,end:true}].map(x=>JSON.stringify(x)).join('\n')}};sample.limits=async()=>({images:{maxCount:4}});const q=(no,mine,marked)=>({no,ch:['a'+no,'b','c','d'],mine,correct:'B',from:'page',marked,cat:'品詞',sub:'副詞を入れる',mix:''});
sample.json=async()=>({items:[q(1,'B',true),q(2,'A',false),q(3,'B',false),q(4,'C',false)],answers:[],words:[]});window.claude={use:async n=>n==='sample'?sample:null}});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html')+'#record');await p.setInputFiles('#photo',{name:'a.png',mimeType:'image/png',buffer:Buffer.from('x')});await p.waitForSelector('summary');
const on=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('draft')).drafts.map(d=>d.on));
assert.deepEqual(await on(),[false,true,false,true]);assert.match(await p.textContent('[data-fold=right] summary'),/2問/);assert.match(await p.textContent('#drafts h2'),/4問中2問正解/);
await p.screenshot({path:require('os').tmpdir()+'/unsure.png',fullPage:true});
await p.click('[data-fold=wrong] summary');await p.click('[data-fold=right] summary');await p.locator('[data-fold=right] .card').first().locator('[data-f=on]').check({force:true});assert.deepEqual(await on(),[true,true,false,true]);
const card=n=>p.locator('#drafts .card[id]',{hasText:'問'+n});
await card(4).locator('[data-a=openc]').click();await card(4).locator('[data-f=mine][value=B]').check({force:true});assert.deepEqual(await on(),[true,true,false,false]); // misread fixed
await card(1).locator('[data-a=openc]').click();await card(1).locator('[data-f=mine][value=B]').check({force:true});assert.equal((await on())[0],true); // own choice is kept
console.log('unsure ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
