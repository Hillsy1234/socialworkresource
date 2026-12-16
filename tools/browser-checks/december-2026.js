async page=>{
const errors=[];page.on('pageerror',e=>errors.push(e.message));
for(const [j,r,term] of [['england','children','31 January 2027'],['england','dols','Sheffield Teaching Hospitals'],['england','sources','EWCOP 66'],['wales','children','step-siblings'],['scotland','children','SSI 2026/335'],['ireland','mha','Standard 2.1'],['ireland','mca','within 12 months'],['canada-british-columbia','sources','later appeal'],['england','flashcards','41 revision cards']]){
await page.goto('http://127.0.0.1:8765/?jurisdiction='+j+'&resource='+r);
await page.waitForFunction(()=>document.querySelector('#learningWorkspace').getAttribute('aria-busy')==='false' && document.documentElement.dataset.jurisdiction,undefined,{timeout:15000});
let a=await page.locator('#sourceStatus').innerText(), b=await page.locator('#contentView').innerText();
if(!a.includes('16 December 2026')||!b.includes(term))throw Error(j+' '+r+' '+a+' '+b.slice(0,100));
}
await page.setViewportSize({width:320,height:800});await page.locator('[data-flashcard-filter="children"]').click();
if(await page.locator('[data-flip-card]').count()!==6)throw Error('cards');
await page.locator('[data-flip-card]').last().click();
if(await page.locator('.flashcard-face').evaluateAll(es=>es.some(e=>e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2)))throw Error('overflow');
if(errors.length)throw Error(errors.join(' '));return 'December 2026 lesson and mobile checks passed'
}
