const {chromium}=require('playwright');
const S=process.argv[2], mode=process.argv[3];
(async()=>{
 const b=await chromium.launch();
 const mob=mode==='mobile';
 const vp=mob?{width:390,height:844}:{width:1440,height:900};
 const ctx=await b.newContext({viewport:vp,deviceScaleFactor:mob?2:1,isMobile:mob,hasTouch:mob,
   recordVideo:{dir:S+'/vid/'+mode,size:vp}});
 const p=await ctx.newPage();
 await p.goto('file:///home/user/Pomodoro-Timer/previews/irish-cafe/index.html');
 await p.waitForTimeout(3200);
 const glide=async(to,ms)=>{await p.evaluate(([to,ms])=>new Promise(r=>{const s=scrollY,t0=performance.now();const f=n=>{const k=Math.min(1,(n-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;scrollTo(0,s+(to-s)*e);k<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)}),[to,ms]);};
 const y=async sel=>p.evaluate(s=>document.querySelector(s).getBoundingClientRect().top+scrollY,sel);
 await glide(await y('#room')-120,2200); await p.waitForTimeout(600);
 await glide(await y('.ticker')-160,1800); await p.waitForTimeout(1800);
 await glide(await y('#words')-200,2600); await p.waitForTimeout(500);
 await glide(await y('#fan')-140,1600); await p.waitForTimeout(1200);
 await glide(await y('#favs')-70,1600); await p.waitForTimeout(700);
 for(let i=1;i<=3;i++){await p.evaluate(i=>{const c=document.getElementById('carousel');const k=c.children[i];c.scrollTo({left:k.offsetLeft-(c.clientWidth-k.offsetWidth)/2,behavior:'smooth'})},i);await p.waitForTimeout(1100);}
 await glide(await y('#pizza')-60,2600); await p.waitForTimeout(400);
 await glide(await y('#pizza')+300,2200); await p.waitForTimeout(300);
 await glide(await y('#menu-h')-80,1800); await p.waitForTimeout(900);
 await p.click('#tab-burgers'); await p.waitForTimeout(1400);
 await p.click('label.vegtoggle'); await p.waitForTimeout(1500);
 await p.click('#tab-dessert'); await p.waitForTimeout(1300);
 await glide(await y('#visit')-60,2400); await p.waitForTimeout(1600);
 await ctx.close(); await b.close();
})();
