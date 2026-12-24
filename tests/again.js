// 前の版の記録(文字列)を読めること、同じ解答画面を読み直しても二重に数えないこと
const {chromium}=require('playwright'),assert=require('assert'),fs=require('fs');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});p.on('pageerror',e=>{throw e});
const src=fs.readFileSync(__dirname+'/flow.js','utf8');await p.addInitScript('('+src.slice(src.indexOf('const mock=')+11,src.indexOf('(async()=>{const b=')).trim().replace(/;$/,'')+')()');
await p.addInitScript(()=>{const base='data/users/u1/lists/',secs=[14.5,26.7,8.9,11.3,18,56.5];__store[base+'solved/old']={at:1,by:{'品詞':6},rows:secs.map((x,i)=>['名詞を入れる',i===5?0:1,x].join('|')),sec:136,timed:6};
const use=claude.use;claude.use=async n=>{const v=await use(n);if(n==='sample'){const w=(q,o)=>q.includes('画像1枚')?v.json(q,o).then(r=>({text:[{count:r.count},...r.items,...r.answers,{end:true}].map(x=>JSON.stringify(x)).join('\n')})):v(q,o);w.limits=v.limits;v.json=async(q,o)=>({count:6,items:secs.map((_,i)=>({no:i+1,ch:['a'+i,'b','c','d'],mine:null,correct:'A',from:'ai',cat:'品詞',sub:'名詞を入れる',type:'語の形を選ぶ',clue:'空所の直前',trap:[]})),answers:secs.map((x,i)=>({no:i+1,mine:i===5?'D':'B',correct:'B',sec:x,rate:68}))});return w}return v}});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(200);
assert.match(await p.textContent('#v-home'),/6問の記録がたまっています/);assert.match(await p.textContent('#v-home'),/6問中5問正解/);
await p.click('nav a[href="#record"]');await p.setInputFiles('#photo',{name:'a.png',mimeType:'image/png',buffer:Buffer.from('x')});await p.waitForSelector('[data-a=savedrafts]');await p.click('[data-a=savedrafts]');await p.waitForTimeout(500);
const s=await p.evaluate(()=>Object.entries(__store).filter(([k])=>k.includes('/solved/')).map(x=>x[1]));assert.equal(s.length,1);assert.equal(s[0].q.length,6);assert.equal(s[0].q[5].rate,68);
assert.match(await p.textContent('#v-home'),/6問中5問正解/);console.log('again ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
