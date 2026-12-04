window.__debug={play:function(){locked=true;syncOverlay();},
 give:function(t,n){inventory[t]=n;}, setKills:function(n){stats.kills=n;}, setBuilt:function(n){stats.built=n;}, setDay:function(n){dayNumber=n;}, setFood:function(k,n){food[k]=n;},
 tier:function(a,b){armorTier=a;pickTier=b;}, tick:function(){achT=0;checkAchievements(0);}, done:function(){return Object.keys(achDone).sort();}, total:function(){return ACH.length;}, toast:function(){return toastEl.hidden?null:toastEl.textContent;}, pill:function(){return myStatsEl.textContent;},
 save:function(){savePlayer();}, bossKill:function(){var m=createMob(9700,20.5,8,20.5,160,'crawler');m.maxHealth=160;ensureBoss(m);damageMob(m,999,0,0,null);}, clearToast:function(){toastEl.hidden=true;}};
