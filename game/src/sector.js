export const WIDTH = 3400;
export const HEIGHT = 2400;
export const sites = [
 {id:'home',name:'The Lantern',kind:'home',x:520,y:1540,r:65,color:'#c2eed7',label:'HOME / RETURN POINT',description:'A little light, kept burning for you.'},
 {id:'glass',name:'Vesper Glass',kind:'echo',x:1050,y:1280,r:122,color:'#70cfc4',label:'01 / GLASS OCEAN',description:'Under the glass sea, a forest sings in pulses of blue. The first voice is not a warning. It is a welcome.',choices:[['Listen to the forest','Echo +1 · Survey +400 · Scan speed +50%','scanner'],['Harvest the light','Echo +1 · Survey +250 · Fuel +35','fuel']]},
 {id:'garden',name:'The Pale Garden',kind:'supply',x:690,y:650,r:92,color:'#b2c48c',label:'BIOLOGICAL SIGNAL',description:'Flowers bloom in a vacuum, rooted in the bones of a forgotten observatory. Their seeds burn like tiny suns.',choices:[['Gather sun-seeds','Fuel +45 · Survey +150','fuel45'],['Study the roots','Hull +35 · Survey +250','repair']]},
 {id:'choir',name:'Choir of Salt',kind:'echo',x:1880,y:550,r:146,color:'#f1b58b',label:'02 / RESONANT DESERT',description:'Dunes rise and fall without wind. Beneath them, a machine remembers every footstep ever taken here. Its final memory points east.',choices:[['Recover the memory','Echo +1 · Survey +400 · Storm shielding','shield'],['Siphon the old reactor','Echo +1 · Survey +250 · Fuel +35','fuel']]},
 {id:'wreck',name:'The Drifting Archive',kind:'supply',x:1930,y:1740,r:60,color:'#b5b2e0',label:'DERELICT / SALVAGE',description:'An empty ship. A table still set for two. Its engines are intact, and a handwritten star chart marks a path around the storm.',choices:[['Fit the sail drive','Thrust +30% · Survey +250 · Fuel +20','drive'],['Recover emergency stores','Fuel +45 · Hull +20 · Survey +150','stores']]},
 {id:'bloom',name:'The Last Bloom',kind:'echo',x:2820,y:1090,r:166,color:'#a89de4',label:'03 / LIVING WORLD',description:'It is not a planet. It is a seed, waiting a million years for someone to carry its song. Three voices become one: “We were here.”',choices:[['Carry their song home','Echo +1 · Survey +600 · Fuel +30','final']]}
];
export const storm = {x:2230,y:1050,r:290};
export function seededRandom(seed=7193){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
export function distance(a,b){return Math.hypot(a.x-b.x,a.y-b.y);}
export function orbitPoint(ship,site){const a=Math.atan2(ship.y-site.y,ship.x-site.x);return{x:site.x+Math.cos(a)*(site.r+78),y:site.y+Math.sin(a)*(site.r+78)};}
