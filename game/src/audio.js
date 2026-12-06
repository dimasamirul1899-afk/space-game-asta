let context,enabled=false;
export function toggleAudio(){enabled=!enabled;if(enabled){context??=new AudioContext();context.resume();tone(220,.15);}return enabled;}
export function tone(frequency=440,duration=.25,type='sine'){
 if(!enabled||!context)return;
 const oscillator=context.createOscillator(),gain=context.createGain();oscillator.type=type;oscillator.frequency.setValueAtTime(frequency,context.currentTime);oscillator.frequency.exponentialRampToValueAtTime(frequency*.75,context.currentTime+duration);gain.gain.setValueAtTime(.07,context.currentTime);gain.gain.exponentialRampToValueAtTime(.001,context.currentTime+duration);oscillator.connect(gain);gain.connect(context.destination);oscillator.start();oscillator.stop(context.currentTime+duration);
}
