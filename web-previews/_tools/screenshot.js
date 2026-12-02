const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
 const d=await b.newPage({viewport:{width:1440,height:900},deviceScaleFactor:2});
 await d.goto('file:///home/user/Pomodoro-Timer/previews/irish-cafe/index.html');await d.waitForTimeout(2800);await d.screenshot({path:'d.png'});
 const m=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
 await m.goto('file:///home/user/Pomodoro-Timer/previews/irish-cafe/index.html');await m.waitForTimeout(2800);await m.screenshot({path:'m.png'});
 await b.close();})();
