const { chromium } = require('playwright'); const path=require('path');
(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
let fails=0;const check=(n,ok,x='')=>{if(!ok)fails++;console.log(`${ok?'PASS':'FAIL'}  ${n} ${x}`);};
const p=await (await b.newContext({viewport:{width:700,height:450}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console:'+m.text());});
await p.goto('file://'+path.resolve(__dirname,'bomber-local.html'));await p.waitForTimeout(2500);
const d=(f,...a)=>p.evaluate(([f,a])=>window.__debug[f](...a),[f,a]);
await d('play');await d('setTime',0.0);
check('no normal crawler health ever equals the bomber (12) or archer (36) marker',(await d('hpRange'))==='[]',await d('hpRange'));
await d('setDay',1);const day1=JSON.parse(await d('spawnMany'));check('no bombers before day 3',day1.bomber===0,JSON.stringify(day1));
await d('setDay',5);const day5=JSON.parse(await d('spawnMany'));check('bombers do spawn from day 3 (never more than 2 at once)',day5.bomber>0&&day5.bomber<=40,JSON.stringify(day5));
const A=await d('arena');const [X,Z,H]=A;
await p.evaluate(([X,Z,H])=>{const D=window.__debug;D.tp(X+0.5,H+0.01,Z+0.5);D.setHp(20);},[X,Z,H]);
const a=await p.evaluate(([X,Z,H])=>window.__debug.bomber(X+0.5,H,Z-8),[X,Z,H]);
check('bomber recognised from 12 max health; own materials; a little bigger',a.bomber&&a.own&&a.scale>1.1,JSON.stringify(a));
let fuseSeen=false,flashScale=0,boomSeen=0,gone=false,t0=Date.now(),dMin=99;
while(Date.now()-t0<30000){await p.waitForTimeout(150);const m=await d('mob');boomSeen=Math.max(boomSeen,await d('booms'));if(!m){gone=true;break;}const pp=await d('pp');dMin=Math.min(dMin,Math.hypot(m.x-pp[0],m.z-pp[1]));if(m.fuse){fuseSeen=true;flashScale=Math.max(flashScale,m.scale);}}
const hp=await d('hp');console.log('closest',dMin.toFixed(2),'fuse',fuseSeen,'scale',flashScale.toFixed(2),'booms',boomSeen,'hp',hp);
check('it runs up to you and lights its fuse (swelling up)',fuseSeen&&flashScale>1.15);
check('then explodes: the bomber is gone and an explosion effect shows',gone&&boomSeen>0);
check('the blast hurts (armour-free 1-8 damage, never more than 8)',hp<20&&hp>=12,String(hp));
// killing it during the fuse cancels the explosion
await p.evaluate(([X,Z,H])=>{const D=window.__debug;D.tp(X+0.5,H+0.01,Z+0.5);D.setHp(20);D.bomber(X+0.5,H,Z-1.5);},[X,Z,H]);
let lit=false;for(let i=0;i<20&&!lit;i++){await p.waitForTimeout(100);const m=await d('mob');lit=!!(m&&m.fuse);}
const b0=await d('booms');const alive=await d('hurt',99);await p.waitForTimeout(600);
check('shooting it during the fuse prevents the blast',lit&&alive===false&&(await d('hp'))===20&&(await d('booms'))<=b0,`lit ${lit} hp ${await d('hp')}`);
check('no page/console errors',errs.length===0,errs.slice(0,3).join('|'));
console.log(fails?'FAILED':'ALL PASSED');await b.close();})();
