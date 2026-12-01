'use strict';
const Career=(()=>{
const ranks=[['E-1','Private',0],['E-2','Private (PV2)',250],['E-3','Private First Class',500],['E-4','Specialist',1000],['E-4','Corporal',1500],['E-5','Sergeant',2500],['E-6','Staff Sergeant',4000],['E-7','Sergeant First Class',6000],['E-8','Master Sergeant',8500],['E-8','First Sergeant',11000],['E-9','Sergeant Major',14000],['E-9','Command Sergeant Major',18000],['E-9','Sergeant Major of the Army',25000],['O-1','Second Lieutenant',30000],['O-2','First Lieutenant',35000],['O-3','Captain',45000],['O-4','Major',60000],['O-5','Lieutenant Colonel',80000],['O-6','Colonel',100000],['O-7','Brigadier General',150000],['O-8','Major General',200000],['O-9','Lieutenant General',300000],['O-10','General',500000],['Special','General of the Army',1000000]];
const perks=['Basic operations','Profile badge','Territory colour','Battle statistics','Squad planning','Squad leadership','Senior squad leadership','Platoon planning','Senior enlisted planning','Company planning','Enlisted command','Battalion advisory','Senior enlisted title','Platoon command','Senior platoon command','Company command','Battalion planning','Battalion command','Brigade command','Senior command','Division command','Corps command','Army command','Supreme command'];
let p={xp:0,captures:0,wins:0};try{const s=JSON.parse(localStorage.getItem('wd-career-v1'));if(s&&Number.isFinite(s.xp)&&s.xp>=0)p={...p,...s}}catch{};
const rank=()=>ranks.reduce((a,r,i)=>p.xp>=r[2]?i:a,0);
function award(x){p.xp+=x;try{localStorage.setItem('wd-career-v1',JSON.stringify(p))}catch{}draw()}
function capture(){p.captures++;award(2)}
function win(){p.wins++;award(1000)}
function draw(){const i=rank(),r=ranks[i],next=ranks[i+1],el=document.getElementById('career');if(!el)return;el.innerHTML=`<strong>${r[0]} · ${r[1]}</strong><div>${p.xp.toLocaleString()} XP</div><progress max="${next?next[2]-r[2]:1}" value="${next?p.xp-r[2]:1}"></progress><div>${next?'Next: '+next[1]:'Maximum rank'}</div><div>Reward: ${perks[i]}</div><div>Captured tiles: ${p.captures} · Wins: ${p.wins}</div>`;const cmd=document.getElementById('command');if(cmd)cmd.disabled=i<4;}
return {capture,win,draw,rank};})();
