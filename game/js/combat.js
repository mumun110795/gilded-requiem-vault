
// Painted SVG sprites (no emoji actors).
const SPRITES={
hero:`<svg viewBox="0 0 120 150"><ellipse cx="60" cy="142" rx="42" ry="7" fill="#0009"/><path d="M28 142 L38 78 Q60 62 82 78 L92 142Z" fill="#2a4a7a" stroke="#ffd98a" stroke-width="3"/><path d="M42 142 L52 84 L60 142 L68 84 L78 142Z" fill="#16283f"/><circle cx="60" cy="46" r="27" fill="#f2c49b" stroke="#7a4a2a" stroke-width="2"/><path d="M32 44 Q34 12 60 14 Q88 12 88 46 L78 34 Q60 24 42 34Z" fill="#3a2410"/><circle cx="50" cy="46" r="3" fill="#221108"/><circle cx="70" cy="46" r="3" fill="#221108"/><path d="M52 60 Q60 65 68 60" stroke="#8a4a3a" fill="none" stroke-width="3"/><path d="M84 84 Q100 96 104 116" stroke="#2a4a7a" stroke-width="11" fill="none" stroke-linecap="round"/><rect x="98" y="104" width="7" height="30" rx="3" fill="#ffd98a" transform="rotate(18 101 119)"/><circle cx="60" cy="92" r="9" fill="#ffd98a" stroke="#7a4a08" stroke-width="2"/><text x="60" y="97" text-anchor="middle" font-size="12" font-weight="bold" fill="#5a3200">§</text><circle cx="60" cy="12" r="9" fill="#3a2410"/><path d="M44 74 L60 88 L76 74 L70 66 L60 76 L50 66Z" fill="#ffd98a"/><path d="M36 88 Q18 104 24 122" stroke="#2a4a7a" stroke-width="11" fill="none" stroke-linecap="round"/><g transform="rotate(-10 26 124)"><rect x="8" y="108" width="36" height="30" rx="3" fill="#7a1020" stroke="#ffd98a" stroke-width="3"/><line x1="26" y1="108" x2="26" y2="138" stroke="#ffd98a" stroke-width="2"/><text x="26" y="128" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffe9b0">§</text></g><rect x="40" y="104" width="40" height="7" fill="#c9973f"/></svg>`,
knight:`<svg viewBox="0 0 120 150"><ellipse cx="60" cy="142" rx="44" ry="7" fill="#0009"/><path d="M60 18 L96 34 L92 92 Q88 126 60 142 Q32 126 28 92 L24 34Z" fill="#9fc4d8" stroke="#ffd98a" stroke-width="4"/><path d="M60 18 L96 34 L92 92 Q88 126 60 142Z" fill="#6a94ac"/><path d="M60 30 V128 M34 62 H86" stroke="#3a5a6e" stroke-width="5"/><path d="M20 44 Q6 78 22 108 M100 44 Q114 78 98 108" stroke="#2a7a3a" fill="none" stroke-width="7"/><circle cx="18" cy="66" r="7" fill="#e84a6a"/><circle cx="102" cy="66" r="7" fill="#e84a6a"/><circle cx="60" cy="62" r="13" fill="#ffd98a" stroke="#7a4a08" stroke-width="3"/><text x="60" y="68" text-anchor="middle" font-size="15" font-weight="bold" fill="#5a3200">✦</text></svg>`,
madam:`<svg viewBox="0 0 120 150"><ellipse cx="60" cy="142" rx="44" ry="7" fill="#0009"/><rect x="18" y="34" width="84" height="104" rx="8" fill="#5a2a10" stroke="#ffd98a" stroke-width="4"/><g>${[0,1,2,3,4,5].map(r=>`<line x1="24" y1="${52+r*14}" x2="96" y2="${52+r*14}" stroke="#d8b070" stroke-width="2"/>`+[0,1,2,3,4,5,6].map(c=>`<circle cx="${32+c*9+((r+c)%3)*2}" cy="${52+r*14}" r="5" fill="${['#e84a3a','#f5a623','#3a9a4a','#3a7ac9','#c93a6a'][ (r+c)%5 ]}"/>`).join('')).join('')}</g><circle cx="60" cy="24" r="17" fill="#f2c49b" stroke="#7a4a2a" stroke-width="2"/><path d="M42 22 Q46 4 60 5 Q76 4 78 22 L68 15 Q60 11 52 15Z" fill="#222"/><circle cx="54" cy="24" r="2.4" fill="#221108"/><circle cx="66" cy="24" r="2.4" fill="#221108"/></svg>`,
serpent:`<svg viewBox="0 0 120 150"><ellipse cx="60" cy="142" rx="46" ry="7" fill="#0009"/><path d="M24 138 Q10 104 44 100 Q84 96 78 70 Q74 48 92 38" fill="none" stroke="#3a9a4a" stroke-width="24" stroke-linecap="round"/><path d="M24 138 Q10 104 44 100 Q84 96 78 70 Q74 48 92 38" fill="none" stroke="#7fe8a8" stroke-width="7" stroke-linecap="round" stroke-dasharray="4 14"/><ellipse cx="94" cy="34" rx="20" ry="15" fill="#2a7a3a" stroke="#ffd98a" stroke-width="3"/><circle cx="100" cy="30" r="4" fill="#ffe94a"/><circle cx="101" cy="30" r="1.8" fill="#000"/><path d="M112 38 L126 34 M112 42 L124 48" stroke="#e84a6a" stroke-width="3"/><path d="M82 22 L76 8 L90 16 L96 4 L102 18" fill="#ffd98a"/></svg>`};
// Combat: hero vs 3 named foes with intent bubbles, bank-or-burn ember.
let S={hp:54,max:86,block:11,energy:3,ember:47,turn:4,disc:0,sel:-1};
let FOES=[
 {name:"Mira the Auditor",icon:SPRITES.hero,hp:54,max:86,hero:true,intent:"🛡 Block 11",cls:"block",status:"Str 3 · Dex 4"},
 {name:"Thorn Knight Yara",icon:SPRITES.knight,hp:76,max:123,intent:"⚔ 12×2",cls:"",status:"Vuln 2"},
 {name:"Madam Compound",icon:SPRITES.madam,hp:97,max:129,intent:"☠ Hex + Vuln",cls:"poison",status:"Hexes you"},
 {name:"Vault Serpent",icon:SPRITES.serpent,hp:50,max:129,intent:"☠ Poison 6 · LETHAL",cls:"lethal",status:"Poison 6"}];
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
