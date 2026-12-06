import {sites,WIDTH,HEIGHT,storm,distance,orbitPoint} from './sector.js';
import {tone} from './audio.js';
export class Expedition {
 constructor(onDiscovery,onEnd){this.onDiscovery=onDiscovery;this.onEnd=onEnd;this.reset();}
 reset(){this.ship={x:700,y:1490,vx:0,vy:0,angle:-.45};this.fuel=100;this.hull=100;this.time=240;this.elapsed=0;this.echoes=0;this.score=0;this.visited=new Set();this.upgrades=new Set();this.log=[{name:'Lantern control',text:'The wake is closing. Bring back three echoes. Start at Vesper Glass.'}];this.state='ready';this.target=null;this.scan=0;this.scanSite=null;this.pulse=0;this.trail=[];this.message='';this.messageTime=0;this.thrust=false;this.chart=false;this.near=null;this.stormWarning=0;}
 launch(){this.state='flight';tone(330,.4);}
 notify(text){this.message=text;this.messageTime=4;}
 setCourse(site){if(this.state!=='flight')return;this.target={site,...orbitPoint(this.ship,site)};this.chart=false;this.notify(`Course set: ${site.name}`);tone(460,.15);}
 update(dt,keys){
  if(this.state!=='flight')return;
  this.elapsed+=dt;this.time-=dt;this.messageTime-=dt;this.pulse=Math.max(0,this.pulse-dt);this.stormWarning-=dt;
  const s=this.ship;let ax=0,ay=0;this.thrust=false;
  const manual=keys.has('w')||keys.has('a')||keys.has('s')||keys.has('d')||[...keys].some(k=>k.startsWith('Arrow'));
  if(manual||keys.has(' '))this.target=null;
  if(manual){ax=(keys.has('d')||keys.has('ArrowRight')?1:0)-(keys.has('a')||keys.has('ArrowLeft')?1:0);ay=(keys.has('s')||keys.has('ArrowDown')?1:0)-(keys.has('w')||keys.has('ArrowUp')?1:0);const n=Math.hypot(ax,ay)||1;ax/=n;ay/=n;}
  if(this.target){const dx=this.target.x-s.x,dy=this.target.y-s.y,d=Math.hypot(dx,dy);const speed=this.upgrades.has('drive')?290:230;const desired=Math.min(speed,d*1.9);ax=(dx/(d||1)*desired-s.vx)/90;ay=(dy/(d||1)*desired-s.vy)/90;const n=Math.hypot(ax,ay);if(n>1){ax/=n;ay/=n;}if(d<8&&Math.hypot(s.vx,s.vy)<14){s.vx=0;s.vy=0;this.notify(`Orbit stable · Hold E to ${this.target.site.kind==='home'?'dock':'scan'}`);this.target=null;}}
  if(this.fuel>0&&(ax||ay)){const power=this.upgrades.has('drive')?175:140;s.vx+=ax*power*dt;s.vy+=ay*power*dt;this.fuel=Math.max(0,this.fuel-Math.hypot(ax,ay)*1.65*dt);this.thrust=true;s.angle=Math.atan2(ay,ax);}
  if(keys.has(' ')){s.vx*=Math.exp(-4*dt);s.vy*=Math.exp(-4*dt);}
  const speed=Math.hypot(s.vx,s.vy),max=this.upgrades.has('drive')?330:260;if(speed>max){s.vx*=max/speed;s.vy*=max/speed;}
  s.vx*=Math.exp(-.09*dt);s.vy*=Math.exp(-.09*dt);s.x+=s.vx*dt;s.y+=s.vy*dt;
  s.x=Math.max(20,Math.min(WIDTH-20,s.x));s.y=Math.max(20,Math.min(HEIGHT-20,s.y));
  for(const site of sites){const d=distance(s,site),minimum=site.r+28;if(d<minimum){const nx=(s.x-site.x)/(d||1),ny=(s.y-site.y)/(d||1);s.x=site.x+nx*minimum;s.y=site.y+ny*minimum;const dot=s.vx*nx+s.vy*ny;if(dot<0){s.vx-=dot*nx*1.4;s.vy-=dot*ny*1.4;if(speed>100){this.hull-=speed*.025;this.notify('Atmospheric shear · Brake before close approach');tone(80,.2,'triangle');}}}}
  if(distance(s,storm)<storm.r){this.hull-=dt*(this.upgrades.has('shield')?1:5);if(this.stormWarning<=0){this.notify(this.upgrades.has('shield')?'Storm shielding active · Keep moving':'ION STORM · Hull damage! Route around the amber cloud.');this.stormWarning=4;}}
  this.near=sites.find(site=>distance(s,site)<site.r+130);
  if(keys.has('e')){if(this.near&&Math.hypot(s.vx,s.vy)<70){if(this.near.kind==='home'){if(this.echoes===3){this.finish(true);return;}else this.notify(`Lantern needs all three echoes · ${this.echoes}/3 recovered`);}else if(!this.visited.has(this.near.id)){this.target=null;s.vx*=Math.exp(-5*dt);s.vy*=Math.exp(-5*dt);this.scanSite=this.near;this.scan+=dt*(this.upgrades.has('scanner')?1.5:1);this.pulse=1;if(this.scan>=3.1){this.state='discovery';this.onDiscovery(this.near);tone(880,.6);}}}else if(!this.near){if(this.pulse<=0){this.pulse=1;this.notify('No signal in range · Approach a world to scan');}}}else this.scan=Math.max(0,this.scan-dt*.5);
  if(this.scanSite&&this.near!==this.scanSite){this.scan=0;this.scanSite=null;}
  this.trail.push({x:s.x,y:s.y});if(this.trail.length>65)this.trail.shift();
  if(this.time<=0||this.hull<=0)this.finish(false);
  if(this.fuel<=0&&Math.hypot(s.vx,s.vy)<3&&!this.near){this.finish(false,'Out of propellant, the Wayfarer falls silent between the stars.');}
 }
 choose(site,effect){this.visited.add(site.id);this.scan=0;this.scanSite=null;if(site.kind==='echo')this.echoes++;
  const bonus={scanner:400,fuel:250,fuel45:150,repair:250,shield:400,drive:250,stores:150,final:600};this.score+=bonus[effect];
  const fuel={fuel:35,fuel45:45,drive:20,stores:45,final:30};this.fuel=Math.min(100,this.fuel+(fuel[effect]||0));if(effect==='repair'||effect==='stores')this.hull=Math.min(100,this.hull+(effect==='repair'?35:20));if(['scanner','shield','drive'].includes(effect))this.upgrades.add(effect);
  this.log.unshift({name:site.name,text:{scanner:'Glass forest heard. Resonance array upgraded.',fuel:'Echo preserved. Reactor light distilled into fuel.',fuel45:'Sun-seeds gathered. Propellant reserves restored.',repair:'Vacuum roots woven into the hull.',shield:'Desert memory recovered. Ion shielding online.',drive:'Sail drive fitted. The Wayfarer flies faster.',stores:'Emergency stores recovered. Fuel and hull restored.',final:'“We were here.” The last voice joins the song.'}[effect]});
  this.state='flight';this.notify(this.echoes===3?'ALL ECHOES RECOVERED · Return to the Lantern':`Discovery recorded · ${this.echoes}/3 echoes`);tone(660,.4);
 }
 finish(won,reason){this.state=won?'won':'lost';if(won)this.score+=Math.floor(this.time)*5+Math.round(this.hull)*2;this.onEnd(won,reason);tone(won?990:110,1);}
}
