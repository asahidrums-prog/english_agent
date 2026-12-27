// 間違えた問題の一覧(題名)から1問のページへ移れること、写真から問題文を正しい問題にだけ入れること
const {chromium}=require('playwright'),A=require('assert'),fs=require('fs'),S=require('os').tmpdir()+'/';
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});p.on('pageerror',e=>{console.log(e);process.exit(1)});
const src=fs.readFileSync(__dirname+'/flow.js','utf8');await p.addInitScript('('+src.slice(src.indexOf('const mock=')+11,src.indexOf('(async()=>{const b=')).trim().replace(/;$/,'')+')()');
await p.addInitScript(()=>{const put=(id,o)=>__store['data/users/u1/lists/misses/'+id]={at:1798123582692,box:1,cat:'動詞の形',due:'2026-12-25',ocr:true,unsure:false,sec:14.8,key:'文の中にほかの動詞がないので、be 動詞の付いた形が必要です。',...o};
put('m1',{no:'26',mine:'D',correct:'C',sub:'時制',mix:'leavingとis leaving'});put('m2',{no:'26',mine:'C',correct:'A',sub:'前置詞の使い分け',mix:'from と about',at:5});put('m3',{no:'7',mine:'A',correct:'B',sub:'関係代名詞',mix:'',key:'',at:4});
for(let i=0;i<12;i++)put('z'+i,{no:String(40+i),mine:'A',correct:'B',sub:'時制',mix:'goes と went',at:3});
// 同じ日の2つのセット。m1は新しいほう、m2は古いほうに入る(m1とm2は番号が同じ)
__store['data/users/u1/lists/solved/s1']={at:new Date(2026,10,24,23,46).getTime(),by:{},q:[{no:'26',sub:'時制',ok:0,sec:14.8},{no:'1',sub:'時制',ok:1,sec:9}],sec:24,timed:2};
__store['data/users/u1/lists/solved/s2']={at:new Date(2026,10,24,17,5).getTime(),by:{},q:[{no:'26',sub:'前置詞の使い分け',ok:0,sec:30}],sec:30,timed:1};__store['data/users/u1/lists/misses/m2'].sec=30;
const use=claude.use;claude.use=async n=>{const v=await use(n);if(n!=='sample')return v;const w=async(q,o)=>{if(!q.includes('書き写す対象'))return v(q,o);__prompts.push(q);await new Promise(r=>setTimeout(r,30));return{text:[{no:26,q:'The 9:00 train to Oak City ------- from platform four this morning.',ch:['leave','to leave','is leaving','leaving'],ja:'オークシティー行きの9時の列車は、今朝は4番線から出ます。'},{no:7,q:'The clerk _____ helped us was kind.',ch:['which','who','whose','whom'],ja:'訳'},{no:12,q:'Please respond _____ to the client.',ch:['quick','quickly','quicken','quickness'],ja:'訳'},{end:true}].map(x=>JSON.stringify(x)).join('\n')}};w.limits=v.limits;w.json=v.json;return w}});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(250);
const M=id=>p.evaluate(i=>__store['data/users/u1/lists/misses/'+i],id),pic={name:'a.png',mimeType:'image/png',buffer:Buffer.from('x')};
await p.click('#v-home a[href="#score"]');await p.waitForTimeout(80);await p.click('#v-miss [data-a=misses]');await p.waitForTimeout(80);A.ok(await p.evaluate(()=>scrollY>100));A.match(await p.textContent('#hist'),/15問は、問題文がまだ/);A.doesNotMatch(await p.textContent('#hist'),/問26|直す|削除/);A.match(await p.textContent('#hist'),/11\/24 23:46の記録 ›2問中1問正解.*leaving と is leaving時制　11\/24 23:46.*11\/24 17:05の記録 ›1問中0問正解.*from と about前置詞の使い分け　11\/24 17:05/s);await p.screenshot({path:S+'m-list.png'});
// まとめて入れる: 番号が同じでも、語が違う問題には入れない。取り違えの記録が無い問題も、番号だけでは入れない
await p.setInputFiles('#qphoto',pic);await p.waitForTimeout(250);A.match((await M('m1')).text,/City _____ from/);A.ok(!(await M('m2')).text);A.ok(!(await M('m3')).text);A.match(await p.textContent('#toast'),/1問に/);
A.doesNotMatch(await p.evaluate(()=>__prompts.at(-1)),/字以内|undefined|\$\{/);
// 1問のページ
const row=p.locator('#hist a.li',{hasText:'leaving と is leaving'});await row.scrollIntoViewIfNeeded();await p.evaluate(()=>scrollTo(0,300));const y=await p.evaluate(()=>scrollY);await row.evaluate(e=>e.click());await p.waitForTimeout(80);
A.equal(await p.textContent('#v-miss h1'),'leaving と is leaving');const t=await p.textContent('#v-miss');A.match(t,/11\/24 23:46の記録.*_____.*is leaving \(正解\).*leaving \(自分の答え\).*訳.*4番線.*正解の理由.*be 動詞/s);A.equal(await p.evaluate(()=>scrollY),0);await p.screenshot({path:S+'m-page.png',fullPage:true});
await p.click('#v-miss .en [data-w=platform]');await p.click('[data-a=addpick]');await p.waitForTimeout(60);A.ok(await p.evaluate(()=>__store['data/users/u1/lists/words/platform']));
await p.click('#v-miss a:has-text("一覧に戻る")');await p.waitForTimeout(80);A.ok(y>0);A.ok(Math.abs(await p.evaluate(()=>scrollY)-y)<5);A.ok(await row.isVisible());
// 問題文が無いページから、その問題を指定して入れる
await p.locator('#hist a.li',{hasText:'関係代名詞'}).first().click();await p.waitForTimeout(80);A.match(await p.textContent('#v-miss'),/問題文はまだ/);await p.screenshot({path:S+'m-none.png'});await p.setInputFiles('#qphoto',pic);await p.waitForTimeout(250);A.equal(await p.textContent('#v-miss h1'),'which と who');
// 記録を直しても問題文は残る。端末の戻るでも移れる
await p.click('#v-miss [data-a=editm]');A.match(await p.evaluate(()=>location.hash),/record/);await p.waitForSelector('[data-a=savedrafts]');await p.click('[data-a=savedrafts]');await p.waitForTimeout(150);A.match((await M('m3')).text,/The clerk/);
await p.evaluate(()=>{location.hash='#m-m3'});await p.waitForTimeout(50);await p.click('#v-miss [data-a=del]');await p.waitForTimeout(80);A.ok(!(await M('m3')));A.ok(await p.locator('#hist').isVisible());
await p.evaluate(()=>{location.hash='#m-m1'});for(const w of[360,1200]){await p.setViewportSize({width:w,height:800});await p.waitForTimeout(40);A.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))}
await p.setViewportSize({width:390,height:844});await p.click('[data-a=submake]');await p.waitForSelector('#v-quiz .ch');
// 写真から保存した間違いには、分析と並んで問題文も自動で入る。正解した問題は残さない
await p.click('nav a[href="#record"]');await p.setInputFiles('#photo',pic);await p.waitForSelector('[data-a=savedrafts]');await p.click('[data-a=savedrafts]');await p.waitForTimeout(700);
const n=await p.evaluate(()=>Object.values(__store).filter(x=>x.no==='12'||x.no==='13'));A.equal(n.length,1);A.match(n[0].text,/respond _____/);A.equal(n[0].key,'動詞を説明するからです。');
// 苦手な分野は、間違えた割合の高い順。間違いの無い分野は最後
await p.click('nav a[href="#home"]');await p.waitForTimeout(80);A.deepEqual(await p.evaluate(()=>{const k=[...document.querySelectorAll('#v-home .chart a')].map(a=>parseInt(a.children[2].textContent));return k.slice().sort((a,b)=>b-a).join()===k.join()&&k.length>1&&!k.includes(0)}),true);
await p.click('#v-home a[href="#score"]');await p.waitForTimeout(80);const e=await p.evaluate(()=>[...document.querySelectorAll('#v-miss .chart .r')].map(a=>parseInt(a.children[2].textContent)));A.ok(!e.includes(0)||e.slice(e.indexOf(0)).every(x=>x===0));console.log('miss ok');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
