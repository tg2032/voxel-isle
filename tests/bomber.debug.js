window.__debug={play:function(){locked=true;syncOverlay();},
 setTime:function(t){dayElapsed=t*DAY_LENGTH;updateSky(0);},
 arena:function(){worldRuins.forEach(function(r){for(var dx=-2;dx<=2;dx++)for(var dz=-2;dz<=2;dz++)for(var y=r[1];y<r[1]+4;y++)if(blockAt.has(key(r[0]+dx,y,r[2]+dz)))removeBlock(r[0]+dx,y,r[2]+dz);});var best=null;for(var x=8;x<34&&!best;x++)for(var z=14;z<36&&!best;z++){var ok=true,hmax=0;for(var dx=-5;dx<=5;dx++)for(var dz=-10;dz<=2;dz++){var h=terrainHeightAt(x+dx,z+dz);if(h<SEA_LEVEL+1)ok=false;if(h>hmax)hmax=h;}if(ok)best=[x,z,hmax];}
  if(!best)return null;var X=best[0],Z=best[1],H=best[2];
  for(var dx=-5;dx<=5;dx++)for(var dz=-10;dz<=2;dz++){var top=terrainHeightAt(X+dx,Z+dz);for(var y=top;y<H;y++){if(!blockAt.has(key(X+dx,y,Z+dz)))addBlock('stone',X+dx,y,Z+dz);}
   for(var y2=H;y2<H+3;y2++){if(blockAt.has(key(X+dx,y2,Z+dz)))removeBlock(X+dx,y2,Z+dz);}}
  return best;},
 tp:function(x,y,z){player.pos.set(x,y,z);player.vel.set(0,0,0);},
 bomber:function(x,y,z){monsters.slice().forEach(removeMob);var m=createMob(9600,x,y,z,BOMBER_HP,'crawler');m.speed=2.6;m.dmg=0;ensureBomber(m);return {bomber:!!m.bomber,scale:m.group.scale.x,own:m.group.children[0].userData.ownMat===true};},
 mob:function(){var m=monsters.filter(function(q){return q.id===9600;})[0];return m?{x:m.x,z:m.z,fuse:!!m.fuseStart,scale:m.group.scale.x}:null;},
 pp:function(){return [player.pos.x,player.pos.z];}, hp:function(){return player.hp;}, setHp:function(h){player.maxHp=Math.max(player.maxHp,h);player.hp=h;invulnUntil=0;}, booms:function(){return booms.length;},
 hurt:function(n){var m=monsters.filter(function(q){return q.id===9600;})[0];if(m)damageMob(m,n,0,0,null);return !!monsters.filter(function(q){return q.id===9600;})[0];},
 hpRange:function(){var bad=[];for(var n=1;n<120;n++){var save=dayNumber;dayNumber=n;for(var k=0;k<=10;k++){var h=crawlerHp(k/10);if(h===BOMBER_HP||h===ARCHER_HP)bad.push([n,k,h]);}dayNumber=save;}return JSON.stringify(bad);},
 setDay:function(n){dayNumber=n;}, spawnMany:function(){var out={bomber:0,total:0};for(var r=0;r<20;r++){monsters.slice().forEach(removeMob);for(var i=0;i<200;i++)spawnMob();out.bomber+=monsters.filter(function(m){return m.bomber;}).length;out.total+=monsters.length;}return JSON.stringify(out);}, nf:function(){return difficulty().nf;}};
