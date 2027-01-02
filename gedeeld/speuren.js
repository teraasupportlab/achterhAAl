const icons={
 Boek:'M4 3H21V25H4Q1 23 4 21H21M7 3V21M11 9H17M11 13H16',
 Kaart:'M2 5L10 2L18 5L26 2V22L18 25L10 22L2 25ZM10 2V22M18 5V25',
 Loep:'M19 11A8 8 0 1 1 3 11A8 8 0 1 1 19 11M17 17L25 25',
 Kaasje:'M2 13L16 3Q25 5 26 13H2V24H26V13M8 17h1M19 20h1M16 9h1',
 Pas:'M2 5H26V23H2ZM2 10H26M6 15H11V19H6ZM15 15H22M15 19H20',
 Hint:'M10 19C10 15 5 15 5 9A9 8 0 1 1 23 9C23 15 18 15 18 19ZM11 23H17M13 26H15',
 Geluid:'M2 10H7L14 4V24L7 18H2ZM18 9Q22 14 18 19M22 5Q30 14 22 23',
 Stil:'M2 10H7L14 4V24L7 18H2ZM19 10L26 17M26 10L19 17',
 Menu:'M3 6H25M3 14H25M3 22H25'}
const $=q=>document.querySelector(q),m=$('main'),nav=$('nav'),veld=$('section'),scherm=$('#shade'),label=$('#label');
const key='achterhaal.zaak'+zaak.nr+'.avontuur.v1';
const nieuw=()=>({started:false,plek:0,bereikt:0,sporen:[0,0,0,0,0],tips:0,geheimen:[],mute:false,opgelost:false,gehoord:[]});
let s=nieuw(),loep=false,vorige,geluidNummer=0,scene;
try{Object.assign(s,JSON.parse(localStorage.getItem(key))||{})}catch{}
const bewaar=()=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{}};
function schaal(){const z=Math.min(1,innerWidth/1000,innerHeight/500);m.style.transform='scale('+z+')';$('#frame').style.cssText='width:'+1000*z+'px;height:'+500*z+'px'}
onresize=schaal;schaal();
function url(n){return '../../gedeeld/beelden/'+(n<4?zaak.nr:avontuur.finale[0])+'.webp'}
function beeld(n){const k=n<4?n:avontuur.finale[1];return '<div class="beeld" style="background-image:url('+url(n)+');background-position:'+((k%2)*100)+'% '+(k>1?100:0)+'%"></div>'}
function knop(el,naam,fn){const b=document.createElement('button');b.textContent=naam;b.onclick=fn;el.append(b);return b}
function stop(){geluidNummer++;RobotSpraak.stop()}
function tik(f=800){
 if(s.mute)return;try{const c=RobotSpraak.open(),a=c.createOscillator(),g=c.createGain();a.frequency.value=f;a.connect(g);g.connect(c.destination);g.gain.setValueAtTime(.055,c.currentTime);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.17);a.start();a.stop(c.currentTime+.18)}catch{}
}
const vooraf=(n,t)=>{if(!s.mute)RobotSpraak.vooraf(n,t)};
function warm(){
 const c=scene;
 vooraf(c.wie,c.zin);vooraf('shAArlok',c.react);
 const i=s.sporen[s.plek];
 if(i<2)vooraf('shAArlok',c.plek[i][1]);else vooraf('shAArlok',c.vraag);
 if(s.plek===3){let foto=new Image();foto.src=url(4)}
}
function sluit(){stop();scherm.hidden=true;veld.inert=nav.inert=false;vorige?.focus({preventScroll:true});vorige=null;label.hidden=true}
function venster(kop,html,acties=[],tag=scene.naam,stijl=''){
 stop();if(scherm.hidden)vorige=document.activeElement;label.hidden=true;veld.inert=nav.inert=true;
 scherm.className=stijl;scherm.hidden=false;
 $('article').innerHTML='<small>'+tag+'</small><h1 id="kop">'+kop+'</h1>'+html+'<footer></footer>';
 for(const [t,f] of acties.length?acties:[['Terug',sluit]])knop($('footer'),t,f);
 $('footer').lastChild.focus({preventScroll:true})
}
function stem(naam,t){
 stop();if(s.mute)return;
 const id=geluidNummer;
 let el=$('#status');
 if(!el){el=document.createElement('span');el.id='status';el.role='status';$('#kop').append(el)}
 RobotSpraak.spreek(naam,t,st=>{if(id===geluidNummer)el.textContent=({laden:'Stem laden…',speelt:'▶ sprAAk',klaar:'',fout:location.protocol==='file:'?'Stem via GitHub Pages':'Stem niet geladen'})[st]})
}
function praat(regels,klaar=sluit,i=0){
 const [wie,t]=regels[i],volg=regels[i+1];
 venster(wie,'<img alt="" src="../../gedeeld/robots/'+wie.toLowerCase()+'.webp"><p>'+t+'</p>',[
 [s.mute?'Geluid aan':'Geluid uit',()=>{s.mute=!s.mute;teken();warm();praat(regels,klaar,i)}],
 ...(!s.mute?[['Herhaal',()=>stem(wie,t)]]:[]),...(volg?[['Overslaan',klaar]]:[]),['Verder',volg?()=>praat(regels,klaar,i+1):klaar]],'','dialoog');
 stem(wie,t);if(volg)vooraf(...volg)
}
function intro(){praat([[scene.wie,scene.zin],['shAArlok',scene.react]],()=>{if(!s.gehoord.includes(s.plek))s.gehoord.push(s.plek);bewaar();sluit()})}
function knopPlek(i){
 const [naam,t,x,y,w,h]=scene.plek[i];
 const b=knop(veld,'',()=>onderzoek(i));b.className='hit';b.ariaLabel=naam;
 b.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px';
 b.onmouseenter=b.onfocus=()=>{label.textContent=naam;label.hidden=false;label.style.left=Math.max(112,Math.min(888,x+w/2))+'px';label.style.top=Math.max(5,y-37)+'px'};
 b.onmouseleave=b.onblur=()=>label.hidden=true
}
function ga(i){
 sluit();s.plek=i;scene=avontuur.kamers[i];loep=false;veld.className='';veld.replaceChildren();$('#land').innerHTML=beeld(i);
 $('#nr').textContent='ZAAK '+zaak.nr;$('strong').textContent=zaak.titel;$('#loc').textContent='0'+(i+1)+' · '+scene.naam;
 scene.plek.forEach((v,j)=>knopPlek(j));warm();teken();
 if(!s.started)start();else if(!s.gehoord.includes(i))intro()
}
function taak(){
 if(s.opgelost)return 'Lees het eindrapport';
 if(s.plek<s.bereikt)return 'Ga naar '+avontuur.kamers[s.bereikt].naam;
 if(s.sporen[s.plek]===1)return 'Bekijk '+scene.plek[1][0];
 return s.sporen[s.plek]<2?scene.doel:'Los de opdracht op'
}
function teken(){
 bewaar();nav.innerHTML='<div id="taak"><small>Hoofdstuk '+(s.plek+1)+' / 5　 ·　 '+s.sporen[s.plek]+'/2 sporen</small>'+taak()+'</div>';
 function ico(n,f,p=n,on=false){const b=knop(nav,n,f);b.innerHTML='<svg viewBox="0 0 28 28"><path d="'+icons[p]+'"/></svg>'+n;b.classList.toggle('on',on)}
 ico('Boek',boek);ico('Kaart',kaart);ico('Loep',wissel,'Loep',loep);
 const open=s.sporen[s.plek]===2;
 ico(s.opgelost?'Rapport':s.plek<s.bereikt?'Verder':open?'Opdracht':'Gesprek',s.opgelost?rapport:s.plek<s.bereikt?()=>ga(s.bereikt):open?puzzel:intro,'Pas',open);
 ico('Hint',hint);ico(s.mute?'Stil':'Geluid',geluid);ico('Menu',menu);
 [...veld.children].forEach((b,i)=>b.classList.toggle('gevonden',i===2?s.geheimen.includes(s.plek):i<s.sporen[s.plek]))
}
function wissel(){loep=!loep;veld.classList.toggle('loep',loep);teken()}
function geluid(){stop();s.mute=!s.mute;teken();warm();tik()}
function onderzoek(i){
 const [naam,t]=scene.plek[i];let aantal=s.sporen[s.plek];
 if(i===2){
  if(!s.geheimen.includes(s.plek)){s.geheimen.push(s.plek);tik(1150);teken()}
  return praat([['shAArlok',t+' Geheim gevonden!']])
 }
 if(i>aantal)return praat([['shAArlok','Ik mis nog een aanwijzing. '+scene.doel+'.']]);
 if(i===aantal){s.sporen[s.plek]++;tik();teken()}
 const tekst=()=>stem('shAArlok',t);
 venster(naam,'<div class="papier">'+t+'</div>',[['Terug',sluit],...(!s.mute?[['Herhaal',tekst]]:[]),...(s.sporen[s.plek]===2&&s.plek===s.bereikt&&!s.opgelost?[['Opdracht',puzzel]]:[])],'Bewijsstuk 0'+(i+1)+' • '+scene.naam);
 tekst();const j=s.sporen[s.plek];vooraf('shAArlok',j===2?scene.vraag:scene.plek[j][1])
}
function hint(){
 if(s.opgelost)return rapport();if(s.plek<s.bereikt)return kaart();
 const n=s.sporen[s.plek];s.tips++;bewaar();
 const t=n<2?'Klik op '+scene.plek[n][0]+'. Met de loep zie je alle klikplekken.':scene.hint;
 venster('Een tip van shAArlok','<p>'+t+'</p>',[['Terug',sluit],...(n===2?[['Opdracht',puzzel]]:[])],'Hulp • '+scene.naam);stem('shAArlok',t)
}
function puzzel(){
 const c=scene;
 const rij=c.soort==='rij',code=c.soort==='code',meer=c.soort==='meer';
 const keuze=rij?'Kies in de juiste volgorde':code?'Voer de cijfers in':meer?'Selecteer alle juiste antwoorden':'Kies één antwoord';
 venster(c.vraag,'<div class="lijn"></div><div id="spel"></div><div id="uitleg" role="status">'+keuze+'</div>',[['Terug',sluit],['Tip',()=>{s.tips++;bewaar();feedback(c.hint)}],...(code||rij||meer?[['Wis',puzzel]]:[]),...(code||meer?[['Controleer',controle]]:[])],'Onderzoek • '+c.naam);
 let select=[],invoer='';
 const zone=$('#spel');
 function feedback(t){$('#uitleg').textContent=t;tik(230)}
 function controle(){
  if(code?invoer===c.goed:select.slice().sort().join('')===c.goed)gewonnen();
  else feedback(c.hint)
 }
 if(code){
  zone.innerHTML='<output></output><div class="cijfers"></div>';
  function vul(){$('output').textContent=invoer.padEnd(c.goed.length,'–')}
  vul();for(const n of '1234567890')knop($('.cijfers'),n,()=>{if(invoer.length<c.goed.length){invoer+=n;tik(330+Number(n)*37);vul()}})
 }else{
  zone.className='keus';
  c.opties.forEach((t,i)=>{
   const b=knop(zone,t,()=>{
    if(meer){
     if(select.includes(i))select=select.filter(x=>x!==i);else select.push(i);
     b.classList.toggle('ok',select.includes(i));b.setAttribute('aria-pressed',select.includes(i));return
    }
    if(i!==Number(c.goed[select.length])){b.classList.add('fout');setTimeout(()=>b.classList.remove('fout'),600);return feedback(c.hint)}
    select.push(i);b.classList.add('ok');b.disabled=true;b.textContent=(rij?select.length+'. ':'✓ ')+t;
    if(select.length===c.goed.length)gewonnen();else{tik(600+100*select.length);$('#uitleg').textContent=select.length+' van '+c.goed.length+' gekozen'}
   })
  })
 }
 stem('shAArlok',c.vraag);vooraf('shAArlok',c.uitkomst)
}
function gewonnen(){
 tik(985);const c=scene,laatste=s.plek===4;
 if(laatste)s.opgelost=true;else s.bereikt=s.plek+1;
 teken();
 const volgende=avontuur.kamers[s.plek+1];
 venster(laatste?'Zaak opgelost!':'Spoor bevestigd','<div class="papier">'+c.uitkomst+'</div>',[['Rondkijken',sluit],laatste?['Eindrapport',rapport]:['Naar '+volgende.naam,()=>ga(s.bereikt)]],'Hoofdstuk 0'+(s.plek+1)+' voltooid');
 stem('shAArlok',c.uitkomst);if(volgende)vooraf(volgende.wie,volgende.zin)
}
function kaart(){
 venster('De route','<div class="kaart"></div><p>Bezoek een eerdere locatie om gemiste geheimen te zoeken.</p>',[],'Kaart • '+zaak.titel);
 avontuur.kamers.forEach((c,i)=>{const b=knop($('.kaart'),'',()=>ga(i));b.innerHTML='<div class="thumb">'+beeld(i)+'</div>'+c.naam;b.disabled=i>s.bereikt})
}
function boek(){
 const lijst=scene.plek.slice(0,s.sporen[s.plek]).map(([n,t])=>'<p><b>'+n+'</b> · '+t+'</p>').join('');
 venster('Mijn notitieboek',lijst+'<small>Volgende stap</small><p>'+taak()+'</p>',[['Terug',sluit],['Gesprek',intro],...(s.opgelost?[['Rapport',rapport]]:[])],scene.naam+' • '+s.geheimen.length+'/5 geheimen')
}
const zaken=()=>location.href='../../index.html',kort=()=>location.href='kort.html';
function menu(){
 venster('AchterhAAl','<p>Open per locatie twee bewijsstukken en los de opdracht op. De loep toont de klikplekken. Elke locatie heeft ook een geheim.</p><p>Gebruik het boek om je sporen terug te lezen. Via de kaart kom je terug op eerdere locaties.</p>',[['Alle zaken',zaken],['Kort dossier',kort],['Opnieuw',reset],['Verder spelen',sluit]],'Zaak '+zaak.nr+' • Menu')
}
function reset(){venster('Opnieuw beginnen?','<p>Alleen de voortgang van dit avontuur wordt gewist. Het korte dossier en de andere zaken blijven bewaard.</p>',[['Annuleren',s.opgelost?rapport:menu],['Begin opnieuw',()=>{s=nieuw();ga(0)}]])}
function rapport(){
 venster(zaak.titel,'<div class="stempel">OPGELOST</div><p>'+avontuur.einde+'</p><small>Vijf ontdekkingen</small><ol class="boek">'+avontuur.kamers.map(x=>'<li>'+x.uitkomst+'</li>').join('')+'</ol><small>'+s.geheimen.length+'/5 geheimen　 ·　 '+s.tips+' hints</small>',[['Rondkijken',sluit],['Afdrukken',()=>print()],['Opnieuw',reset],['Alle zaken',zaken]],'TerAAstad • Eindrapport '+zaak.nr,'rapport')
}
function start(){
 function begin(mute){s.started=true;s.mute=mute;teken();intro()}
 venster(zaak.titel,'<p>'+avontuur.intro+'</p><p>Zoek de sporen op vijf locaties. Je voortgang wordt automatisch bewaard.</p>',[['Alle zaken',zaken],['Kort dossier',kort],['Zonder geluid',()=>begin(true)],['Start onderzoek',()=>begin(false)]],'AchterhAAl • Zaak '+zaak.nr)
}
document.addEventListener('keydown',e=>{if(!scherm.hidden)return;if(e.key.toLowerCase()==='l')wissel();if(e.key.toLowerCase()==='m')geluid()});
ga(s.plek);if(s.opgelost)rapport()
