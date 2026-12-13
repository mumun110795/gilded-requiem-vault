// Card pool: 144 cards across Ember / Gilt / Thorn / Glass suits.
const SUITS=[["Ember","🔥","linear-gradient(135deg,#e86a1a,#7a1408)"],["Gilt","🌿","linear-gradient(135deg,#c9a227,#5c4408)"],["Thorn","🍃","linear-gradient(135deg,#3a9a4a,#0d3a16)"],["Glass","◆","linear-gradient(135deg,#3a7ac9,#0d2a52)"]];
const HAND=[
 {name:"Ember Cascade+",cost:2,icon:"🔥✕",suit:0,type:"ATTACK · RARE",text:"Deal <b>11×2</b>. Bank 7 Ember.",dmg:22,rar:"RARE"},
 {name:"Gilt Cinder Fan",cost:1,icon:"🪭",suit:1,type:"ATTACK · UNCOMMON",text:"Deal <b>7 to ALL</b>. Bank 3 Ember.",dmg:7,all:true,rar:"UNCOMMON"},
 {name:"Compound Interest",cost:1,icon:"⚖️",suit:0,type:"POWER · UNCOMMON",text:"<b>+2 Strength.</b> Bank 1 Ember each turn.",rar:"UNCOMMON"},
 {name:"Glass House of Cards+",cost:1,icon:"🏠",suit:3,type:"SKILL · RARE",text:"Gain <b>11 Block</b>. Draw 3. +1 Energy.",block:11,rar:"RARE"},
 {name:"Ember Debt Collector",cost:2,icon:"💀",suit:0,type:"ATTACK · RARE",text:"Deal <b>13</b>. Bank 4 Ember. Kill: <b>+14g</b>.",dmg:13,rar:"RARE"},
 {name:"Thorn Briar Coat+",cost:1,icon:"🌵",suit:2,type:"SKILL · UNCOMMON",text:"Gain <b>13 Block</b>. 3 Thorns.",block:13,rar:"UNCOMMON"}];
const REWARDS=[
 {name:"Requiem Bell",cost:2,icon:"🔔",suit:1,type:"ATTACK · RARE",text:"Deal <b>18</b>. If Lethal, bank ALL Ember ×2.",rar:"RARE"},
 {name:"Vault of Dawn",cost:1,icon:"🌅",suit:3,type:"SKILL · RARE",text:"Gain <b>14 Block</b>. Heal 4 if Ember ≥ 40.",rar:"RARE"},
 {name:"Serpent's Tithe",cost:0,icon:"🐍",suit:2,type:"SKILL · UNCOMMON",text:"Apply <b>8 Poison</b>. Draw 2.",rar:"UNCOMMON"}];
function cardHTML(c,i){const s=SUITS[c.suit];return `<div class="card" data-i="${i}" onclick="playCard(${i},this)"><div class="cost">${c.cost}</div><h4>${c.name}</h4><div class="art" style="background:${s[2]}">${c.icon}</div><div class="type">${c.type}</div><p>${c.text}</p><div class="rar">◆ ${c.rar} ◆</div></div>`}
