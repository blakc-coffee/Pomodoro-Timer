const {chromium,devices}=require('playwright');
(async()=>{
 const b=await chromium.launch();
 const S=process.argv[2];
 const p=await b.newPage({...devices['iPhone 13'],deviceScaleFactor:1});
 p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()==='error'&&console.log('CON',m.text()));
 await p.goto('file:///home/user/Pomodoro-Timer/previews/irish-cafe/index.html');await p.waitForTimeout(2600);
 const H=await p.evaluate(()=>document.body.scrollHeight);console.log('H',H, await p.evaluate(()=>document.documentElement.scrollWidth));
 const marks=[0,600,1150,1600,2300,2900,3500,4300];
 for(const [i,y] of marks.entries()){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(700);await p.screenshot({path:`${S}/m${i}.png`});}
 await b.close();
})();
