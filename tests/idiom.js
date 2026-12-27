// 問題の英文と選択肢から、熟語をまとめて単語に追加できること
const {chromium}=require('playwright'),A=require('assert'),fs=require('fs'),S=require('os').tmpdir()+'/';
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});p.on('pageerror',e=>{console.log(e);process.exit(1)});
const src=fs.readFileSync(__dirname+'/flow.js','utf8');await p.addInitScript('('+src.slice(src.indexOf('const mock=')+11,src.indexOf('(async()=>{const b=')).trim().replace(/;$/,'')+')()');
await p.addInitScript(()=>{const L='data/users/u1/lists/misses/',m=(id,o)=>__store[L+id]={at:1,box:1,due:'2099',ocr:true,cat:'前置詞・接続詞',sub:'前置詞の使い分け',key:'理由',sec:9,...o};
m('a',{no:'7',mine:'B',correct:'C',text:'_____ the heavy rain, staff may leave early on Friday.',ch:['Because','As far as','In light of','Except for'],ja:'訳'});m('b',{no:'8',mine:'C',correct:'B',text:'All team leaders _____ accountable for the results, and are paid well.',ch:['had held','were held','were holding','was held'],ja:'訳'})});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html')+'#m-a');await p.waitForTimeout(250);const W=(n=80)=>p.waitForTimeout(n),words=()=>p.evaluate(()=>Object.entries(__store).filter(([k])=>k.includes('/words/')).map(([,w])=>w.en)),t=(w,n=0)=>p.locator('#v-miss .en [data-a=tapw]').filter({hasText:new RegExp('^'+w+'$')}).nth(n).click(),bar=()=>p.textContent('#pickw');
// 選択肢から
await p.screenshot({path:S+'i-page.png',fullPage:true});await p.locator('.cw',{hasText:'In light of'}).locator('.add').click();await W();A.deepEqual(await words(),['in light of']);A.match(await p.locator('.cw',{hasText:'In light of'}).textContent(),/追加済み/);A.match(await p.textContent('#toast'),/in light of を追加しました.*意味を補う/);
await p.click('#toast button');await W(150);A.ok(await p.evaluate(()=>__prompts.some(x=>x.includes('単語カード')&&x.includes('in light of'))));
// 英文から: 1語、つなげる、やり直す、やめる
await t('staff');A.equal(await bar(),'staff');A.ok(await p.isVisible('#pickh'));await t('leave');A.equal(await bar(),'staff may leave');A.equal(await p.locator('.en .on').count(),3);await t('may');A.equal(await bar(),'may');await t('may');A.ok(await p.isHidden('#pick'));await t('Friday');A.equal(await bar(),'Friday');await p.click('[data-a=nopick]');A.equal((await words()).length,1);
// 空所は正解の語として含む
await p.evaluate(()=>location.hash='#m-b');await W();await t('_____');await t('for');A.equal(await bar(),'were held accountable for');await p.screenshot({path:S+'i-pick.png'});await p.evaluate(()=>claude.use('db').then(d=>d.doc('data/users/u1/advice').update({x:1}).catch(()=>{})));await W();A.equal(await p.locator('.en .on').count(),3);await p.click('[data-a=addpick]');await W();A.ok((await words()).includes('were held accountable for'));A.ok(await p.isHidden('#pick'));
// 離れすぎた単語は、つなげずに選び直す。画面を移ると選択は消える
await t('All');A.equal(await bar(),'all');await t('well');A.equal(await bar(),'well');await p.click('nav a[href="#words"]');await W();A.ok(await p.isHidden('#pick'));A.match(await p.textContent('#wlist'),/were held accountable for/);
for(const w of[320,1100]){await p.setViewportSize({width:w,height:800});await p.evaluate(()=>location.hash='#m-b');await W(60);await t('team');A.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await p.evaluate(()=>location.hash='#words');await W(40)}
console.log('idiom ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
