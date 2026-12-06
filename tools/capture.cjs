// Development only. Install playwright-core separately and start node serve.ts.
// Drives the real game using mouse and keyboard; no state injection or image editing.
const {chromium}=require('playwright-core');
const root=require('node:path').join(__dirname,'../screenshots/');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome',headless:true,args:['--no-sandbox']});const page=await browser.newPage({viewport:{width:1280,height:800},deviceScaleFactor:1});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.clock.install();await page.goto('http://localhost:8080');await page.clock.runFor(500);await page.screenshot({path:'/tmp/lumen-intro.png'});await page.click('#launch');
const telemetry=async()=>page.locator('aside').innerText();
async function go(name,x,y){const box=await page.locator('#minimap').boundingBox();await page.mouse.click(box.x+x/3400*box.width,box.y+y/2400*box.height);for(let i=0;i<90;i++){await page.clock.runFor(1000);if((await page.locator('#status').innerText())==='ORBIT')break;}console.log(name,await page.locator('#status').innerText(),await page.locator('#fuel').innerText(),await page.locator('#time').innerText());}
async function scan(choice){await page.keyboard.down('e');await page.clock.runFor(3500);await page.keyboard.up('e');if(!await page.locator('#discovery').isVisible())throw Error('No discovery: '+await telemetry());await page.locator('#choices button').nth(choice).click();await page.clock.runFor(300);}
await go('Glass',1050,1280);await scan(0);
await go('Garden',690,650);await scan(0);
await go('Salt',1880,550);await scan(0);
await page.keyboard.press('m');await page.clock.runFor(500);await page.screenshot({path:root+'02-sector-chart.jpg',type:'jpeg',quality:90});await page.keyboard.press('m');
await go('Archive',1930,1740);await scan(0);
await go('Bloom',2820,1090);await page.keyboard.down('e');await page.clock.runFor(1200);await page.screenshot({path:root+'01-cover.jpg',type:'jpeg',quality:92});await page.clock.runFor(1500);await page.keyboard.up('e');if(!await page.locator('#discovery').isVisible()){await page.keyboard.down('e');await page.clock.runFor(2000);await page.keyboard.up('e');}await page.screenshot({path:root+'03-last-voice.jpg',type:'jpeg',quality:90});await page.locator('#choices button').first().click();
await go('Lantern',520,1540);await page.keyboard.down('e');await page.clock.runFor(500);await page.keyboard.up('e');await page.screenshot({path:root+'04-homecoming.jpg',type:'jpeg',quality:90});console.log('END',await page.locator('#endTitle').innerText(),await page.locator('#endStats').innerText());console.log('ERRORS',errors);await browser.close();})();
