// Gebruik uitsluitend de Piper-uitvoer van sprAAk. Bewaar de laatste 20 zinnen.
window.RobotSpraak=(()=>{
 const modellen=new Map(),zinnen=new Map();
 let init,context,bron,nummer=0;
 const camera={voice:'nl_NL-pim-medium',rate:1.04,pitch:2,expression:'expressive',effect:'clean',volume:1,replacements:{CamerAA:'Camera'}};
 function laad(){
  if(!init)init=(async()=>{
   if(!/^https?:$/.test(location.protocol))throw Error('Open via GitHub Pages');
   if(!window.SprAAk)await new Promise((ok,fout)=>{
    const script=document.createElement('script');
    script.src='https://teraasupportlab.github.io/sprAAk/sprAAk.js?v=8';
    script.onload=ok;script.onerror=()=>{script.remove();fout(Error('sprAAk niet bereikbaar'))};document.head.append(script)
   });
   return SprAAk.getPublishedProfiles()
  })().catch(e=>{init=null;throw e});
  return init
 }
 function model(naam){
  if(modellen.has(naam)){
   const oud=modellen.get(naam);modellen.delete(naam);modellen.set(naam,oud);return oud
  }
  const klaar=(async()=>{
   const profielen=await laad();
   const id=Object.keys(profielen).find(k=>profielen[k].name?.toLowerCase()===naam.toLowerCase()&&profielen[k].approved);
   if(!id&&naam!=='CamerAA')throw Error('Profiel ontbreekt');
   const opties={...(id?{profile:id,published:true}:camera),browserVoice:null};
   const client=SprAAk.create();
   const info=await client.preload(opties);
   if(info.backend!=='piper')throw Error('Geen Piper-stem');
   return {client,opties}
  })();
  modellen.set(naam,klaar);
  klaar.catch(()=>{if(modellen.get(naam)===klaar)modellen.delete(naam)});
  // Eén verteller en ruimte voor twee gesprekspartners.
  if(modellen.size>3){
   const oud=[...modellen.keys()].find(n=>n!=='shAArlok'&&n!==naam);
   const vrij=modellen.get(oud);modellen.delete(oud);
   vrij.then(({client})=>client.serial?.finally(()=>client.killWorker?.('Hoofdstuk gewisseld'))).catch(()=>{})
  }
  return klaar
 }
 function maak(naam,tekst){
  const k=naam+'|'+tekst;
  if(!zinnen.has(k)){
   const p=model(naam).then(({client,opties})=>client.generate(tekst,opties));
   zinnen.set(k,p);
   p.catch(()=>{if(zinnen.get(k)===p)zinnen.delete(k)});
   if(zinnen.size>20)zinnen.delete(zinnen.keys().next().value)
  }
  return zinnen.get(k)
 }
 function vooraf(naam,tekst){(tekst?maak(naam,tekst):model(naam)).catch(()=>{})}
 function stop(){
  nummer++;
  if(bron){bron.onended=null;try{bron.stop()}catch{}bron.disconnect();bron=null}
 }
 function open(){
  context??=new AudioContext();
  if(context.state!=='running')context.resume().catch(()=>{});
  return context
 }
 async function spreek(naam,tekst,status){
  stop();const id=nummer;
  try{
   const ctx=open();status('laden');
   const a=await maak(naam,tekst);
   if(id!==nummer)return;
   if(ctx.state!=='running')throw Error('Geluid gepauzeerd');
   const b=ctx.createBuffer(1,a.samples.length,a.sampleRate);b.copyToChannel(a.samples,0);
   bron=ctx.createBufferSource();bron.buffer=b;bron.connect(ctx.destination);
   bron.onended=()=>{if(id===nummer){bron.disconnect();bron=null;status('klaar')}};
   bron.start();status('speelt')
  }catch(e){if(id===nummer){console.warn('sprAAk',naam,e);status('fout')}}
 }
 addEventListener('pagehide',stop);
 return {vooraf,spreek,stop,open}
})();
