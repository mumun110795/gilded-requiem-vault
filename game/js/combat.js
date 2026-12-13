// Combat: hero vs 3 named foes with intent bubbles, bank-or-burn ember.
let S={hp:54,max:86,block:11,energy:3,ember:47,turn:4,disc:0,sel:-1};
let FOES=[
 {name:"Mira the Auditor",icon:"🧑‍⚖️",hp:54,max:86,hero:true,intent:"🛡 Block 11",cls:"block",status:"Str 3 · Dex 4"},
 {name:"Thorn Knight Yara",icon:"🛡️",hp:76,max:123,intent:"⚔ 12×2",cls:"",status:"Vuln 2"},
 {name:"Madam Compound",icon:"🧮",hp:97,max:129,intent:"☠ Hex + Vuln",cls:"poison",status:"Hexes you"},
 {name:"Vault Serpent",icon:"🐍",hp:50,max:129,intent:"☠ Poison 6 · LETHAL",cls:"lethal",status:"Poison 6"}];
function render(){
 document.getElementById('fighters').innerHTML=FOES.map((f,i)=>`<div class="fighter ${f.hero?'hero':''}" onclick="target(${i})"><span class="intent ${f.cls}">${f.intent}</span><div class="sprite">${f.icon}</div><div class="fname">${f.name}</div><div class="hpbar"><em style="width:${Math.max(0,f.hp/f.max*100)}%"></em><b>${Math.max(0,f.hp)} / ${f.max} HP</b></div><div class="status">${f.status}</div></div>`).join('');
 document.getElementById('hand').innerHTML=HAND.map(cardHTML).join('');
 document.getElementById('en').textContent=S.energy;document.getElementById('ember').textContent=S.ember;
 document.getElementById('ember2').textContent=S.ember;document.getElementById('disc').textContent=S.disc;
 document.getElementById('turn').textContent=S.turn;document.getElementById('php').textContent=S.hp+"/"+S.max;
}
function log(t){const ul=document.getElementById('log');ul.innerHTML=`<li>${t}</li>`+ul.innerHTML}
function playCard(i,el){const c=HAND[i];if(S.energy<c.cost){log("Not enough Energy for "+c.name);return}
 if(c.dmg&&!c.all){S.sel=i;document.querySelectorAll('.card').forEach(x=>x.classList.remove('sel'));el.classList.add('sel');log("Choose a target for "+c.name);return}
 applyCard(i,0)}
function target(i){if(S.sel>=0&&i>0)applyCard(S.sel,i)}
function applyCard(i,t){const c=HAND[i];S.energy-=c.cost;S.sel=-1;S.disc++;
 if(c.all)FOES.slice(1).forEach(f=>f.hp-=c.dmg);else if(c.dmg)FOES[t].hp-=c.dmg;
 if(c.block)S.block+=c.block;S.ember+=7;log(`Played ${c.name}. Ember ${S.ember}.`);
 if(FOES.slice(1).every(f=>f.hp<=0))showScene('reward');render()}
function endTurn(){let inc=24;let taken=Math.max(0,inc-S.block);S.hp-=taken;S.block=0;S.energy=3;S.turn++;
 log(`Turn ${S.turn}: took ${taken} of ${inc} incoming.`);if(S.hp<=0)showScene('defeat');render()}
function bank(){log(`Banked ${S.ember} Ember: +${S.ember*2}g, heal 11.`);S.hp=Math.min(S.max,S.hp+11);S.ember=0;render()}
function pushDeeper(){S.ember+=12;log("Pushed deeper: +12 Ember, foes +12%.");render()}
document.addEventListener('keydown',e=>{if(e.key==='e'||e.key==='E'||e.key===' ')endTurn();
 const n=parseInt(e.key);if(n>=1&&n<=6)playCard(n-1,document.querySelectorAll('.card')[n-1])});
render();
