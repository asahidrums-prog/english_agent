// 自分の答えが読めなかった時の1タップ入力と、まとめて正解
const {chromium}=require('playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});p.on('pageerror',e=>{throw e});
await p.addInitScript(()=>{const sample=async(p,o)=>{const r=await sample.json(p,o);return{text:[{count:r.count},...(r.items||[]),...(r.answers||[]),{words:r.words,marks:r.marks,unknown:r.unknown,end:true}].map(x=>JSON.stringify(x)).join('\n')}};sample.limits=async()=>({images:{maxCount:4}});const q=no=>({no,ch:['expire','expired','expiring','expiration'],mine:null,correct:'B',from:'page',marked:false,cat:'品詞',sub:'副詞を入れる',mix:''});
sample.json=async()=>({items:[1,2,3,4].map(q),answers:[],words:[],marks:'手書きの印は見当たらない'});window.claude={use:async n=>n==='sample'?sample:null}});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html')+'#record');await p.setInputFiles('#photo',{name:'a.png',mimeType:'image/png',buffer:Buffer.from('x')});await p.waitForSelector('[data-a=allright]');
const st=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('draft')).drafts.map(d=>[d.mine,d.on]));
assert.match(await p.textContent('#drafts'),/見当たら/);await p.waitForTimeout(4200);await p.screenshot({path:require('os').tmpdir()+'/unread.png'});
await p.locator('[data-a=mine][data-v=A]').first().click();await p.locator('[data-a=mine][data-v=B]').first().click();await p.locator('[data-a=wrong]').first().click();await p.click('[data-a=allright]');
assert.deepEqual(await st(),[['A',true],['B',false],['',true],['B',false]]);
await p.click('#toast button');assert.deepEqual((await st())[3],['',false]);
console.log('unread ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
