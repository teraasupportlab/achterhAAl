// Houd laden en afspelen apart. Verder klikken mag de stemdownload niet annuleren.
let klaar,bron,spraakMotor,bezig=false,volgende,laatsteZin,spraakStatus,spraakTimer;
const stemmen=new Map(),basis='https://teraasupportlab.github.io/sprAAk/';
if(location.protocol.startsWith('http')){
 const script=document.createElement('script');script.src=basis+'sprAAk.js?v=8';
 klaar=new Promise(resolve=>{script.onerror=()=>resolve();script.onload=async()=>{try{
 const profielen=await SprAAk.getPublishedProfiles();
 for(const [id,p] of Object.entries(profielen))stemmen.set(p.name.toLowerCase(),id);
 spraakMotor=SprAAk.create();
 }catch{}finally{resolve()}}});
 document.head.append(script)
}
function ontgrendel(){
 try{ctx??=new AudioContext();if(ctx.state!=='running')ctx.resume().catch(()=>{})}catch{}
}
document.addEventListener('click',()=>{if(!s.mute)ontgrendel()},true);
function stop(){
 serial++;clearTimeout(spraakTimer);volgende=null;
 try{window.speechSynthesis?.cancel()}catch{}
 if(bron){try{bron.stop()}catch{}bron=null}
 document.getElementById('spraakstatus')?.remove()
}
function melding(t){
 spraakStatus=t;
 if(shade.hidden)return;
 let el=$('#spraakstatus');if(!el){el=document.createElement('span');el.id='spraakstatus';el.role='status';$('h1').append(el)}
 el.textContent=t
}
function reserve(job){
 if(job.id!==serial||job.gesproken||job.poging)return;
 job.poging=true;
 try{
 const engine=window.speechSynthesis;
 const u=new SpeechSynthesisUtterance(job.t.replaceAll('shAArlok','Sjarlok').replaceAll('sAArtje','Saartje').replaceAll('ReporterAA','Reporter Aa'));
 u.lang='nl-NL';u.rate=.96;u.pitch=job.who==='shAArlok'?.86:1.13;
 const nl=engine.getVoices().find(v=>v.lang.toLowerCase().startsWith('nl'));if(nl)u.voice=nl;
 u.onstart=()=>{if(job.id===serial&&!job.gesproken){job.gesproken=true;melding('Browserstem')}};
 u.onerror=()=>{if(job.id===serial&&!job.centraal){job.gesproken=false;melding(job.wacht?'Robotstem laden…':'Stem niet beschikbaar')}};
 engine.resume();engine.speak(u)
 }catch{melding(job.wacht?'Robotstem laden…':'Stem niet beschikbaar')}
}
async function verwerk(){
 if(bezig||!volgende)return;
 bezig=true;const j=volgende;volgende=null;
 try{
 const a=await spraakMotor.generate(j.t,{profile:j.profiel,published:true});
 if(j.id!==serial||j.gesproken)return;
 if(!ctx||ctx.state!=='running')throw Error('Geluid gepauzeerd');
 const b=ctx.createBuffer(1,a.samples.length,a.sampleRate);b.copyToChannel(a.samples,0);
 bron=ctx.createBufferSource();bron.buffer=b;bron.connect(ctx.destination);
 window.speechSynthesis?.cancel();bron.start();j.centraal=j.gesproken=true;clearTimeout(spraakTimer);melding('sprAAk')
 }catch{j.wacht=false;if(j.id===serial&&!j.gesproken){melding('Browserstem proberen…');reserve(j)}}
 finally{bezig=false;verwerk()}
}
function voice(t,who='shAArlok',browser=false){
 stop();laatsteZin=[t,who];if(s.mute)return;ontgrendel();
 const j={id:serial,t,who,profiel:stemmen.get(who.toLowerCase())};
 if(browser||s.browser||!spraakMotor||!j.profiel){
   melding('Browserstem');reserve(j);
   if(!browser&&!s.browser&&!spraakMotor&&klaar)klaar.then(()=>{
    if(serial!==j.id||j.gesproken||!spraakMotor)return;
    j.profiel=stemmen.get(who.toLowerCase());
    if(j.profiel){j.wacht=true;volgende=j;melding('Robotstem laden…');verwerk()}
   });
   return
 }
 j.wacht=true;melding('Robotstem laden…');volgende=j;
 spraakTimer=setTimeout(()=>reserve(j),1700);verwerk()
}
function geluidTest(){
 stop();s.mute=false;ontgrendel();draw();
 panel('Geluid testen','<p>Je hoort twee piepjes en daarna een stem. Hoor je geen piepjes? Controleer het volume, de luidspreker en het geluid van dit tabblad.</p><p>Wel piepjes maar geen stem? Probeer de browserstem. Je keuze blijft bewaard.</p>',[['Terug',close],['Browserstem',()=>{s.browser=true;save();proef()}],['Robotstem',()=>{s.browser=false;save();proef()}]],'Geluid aan • Kies een stem');
 proef()
}
function proef(){sound(520,.27);sound(780,.3,.2);voice('Hallo, ik ben shAArlok. Kun je mij horen?')}
