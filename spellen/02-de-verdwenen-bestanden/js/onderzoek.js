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
const $=q=>document.querySelector(q),main=$('main'),nav=$('nav'),room=$('section'),shade=$('#shade'),label=$('#label');
const key='achterhaal.zaak02.avontuur.v1';
const locaties=['Detectivebureau','Redactie','Digitaal archief','Fotostudio','Drukkerij'];
const beelden=['bureau','redactie','archief','foto','pers'];
const rollen=['ReporterAA','ReporterAA','sAArtje','CamerAA','ReporterAA'];
const tijden=['09.18','09.21','09.29','09.37','09.42','09.56','10.03','10.11','10.27','10.34','10.42','10.49','11.02','11.12','11.25','11.34','11.46','11.52','11.56','11.58'];
const vers=()=>({started:false,stap:0,plek:0,geheim:[],hints:0,mute:false});
let s=vers(),ctx,ringTimer,focus,loep=false;
try{Object.assign(s,JSON.parse(localStorage.getItem(key))||{})}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{}}
function resize(){const z=Math.min(1,innerWidth/1000,innerHeight/500);main.style.transform='scale('+z+')';$('#frame').style.cssText='width:'+1000*z+'px;height:'+500*z+'px'}
onresize=resize;resize();
function toon(f=740,d=.19,na=0){
 if(s.mute)return;try{ctx=RobotSpraak.open();let a=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+na;a.frequency.value=f;a.connect(g);g.connect(ctx.destination);g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);a.start(t);a.stop(t+d)}catch{}
}
function bel(){for(let i=0;i<6;i++)toon(i%2?1080:810,.12,i*.09)}
function knop(parent,naam,actie){const b=document.createElement('button');b.textContent=naam;b.onclick=actie;parent.append(b);return b}
function sluit(){RobotSpraak.stop();shade.hidden=true;room.inert=nav.inert=false;focus?.focus({preventScroll:true});focus=null;label.hidden=true}
function venster(titel,tekst,acties=[],kop=locaties[s.plek],stijl=''){
 RobotSpraak.stop();if(shade.hidden)focus=document.activeElement;
 room.inert=nav.inert=true;label.hidden=true;shade.hidden=false;shade.className=stijl;
 $('article').innerHTML='<small>'+kop+'</small><h1 id="heading">'+titel+'</h1>'+tekst+'<footer></footer>';
 for(const [naam,fn] of acties.length?acties:[['Terug',sluit]])knop($('footer'),naam,fn);
 $('footer').lastChild.focus({preventScroll:true})
}
function stem(naam,t){
 if(s.mute)return;
 let el=$('#spraak');if(!el){el=document.createElement('span');el.id='spraak';$('h1').append(el)}
 RobotSpraak.spreek(naam,t,f=>el.textContent=({laden:'Stem laden…',speelt:'▶ sprAAk',klaar:'',fout:location.protocol==='file:'?'Stem via GitHub Pages':'Stem niet geladen'})[f])
}
function praat(regels,klaar=sluit,i=0){
 const [naam,t]=regels[i],volgende=regels[i+1];
 venster(naam,'<p>'+t+'</p>',[[s.mute?'Geluid aan':'Geluid uit',()=>{s.mute=!s.mute;teken();praat(regels,klaar,i)}],...(!s.mute?[['Herhaal',()=>stem(naam,t)]]:[]),...(volgende?[['Overslaan',klaar]]:[]),['Verder',volgende?()=>praat(regels,klaar,i+1):klaar]],'','talk');
 stem(naam,t);if(volgende&&!s.mute)RobotSpraak.vooraf(...volgende)
}
const zeg=(t,fn=sluit,wie='shAArlok')=>praat([[wie,t]],fn);
function plek(naam,x,y,w,h,fn){
 const b=knop(room,'',()=>{label.hidden=true;fn()});b.className='hit';b.ariaLabel=naam;
 b.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px';
 b.onfocus=b.onmouseenter=()=>{label.textContent=naam;label.hidden=false;label.style.left=Math.max(100,Math.min(900,x+w/2))+'px';label.style.top=Math.max(6,y-38)+'px'};
 b.onblur=b.onmouseleave=()=>label.hidden=true
}
function geheim(tekst){
 const nieuw=!s.geheim.includes(s.plek);
 if(nieuw){s.geheim.push(s.plek);save();toon(920);toon(1270,.25,.13)}
 zeg(tekst+(nieuw?' Geheim gevonden!':''))
}
function actueel(){return stappen[s.stap]}
function maxPlek(){return s.opgelost?4:actueel()[0]}
function taak(){return s.opgelost?'Lees de krant':s.plek!==maxPlek()?'Ga naar '+locaties[maxPlek()]:actueel()[1]}
function teken(){
 save();clearInterval(ringTimer);$('#pulse').hidden=!(s.started&&s.stap===0);
 if(s.started&&!s.stap)ringTimer=setInterval(()=>{if(shade.hidden)bel()},3400);
 if(!s.mute){RobotSpraak.vooraf('shAArlok');RobotSpraak.vooraf(rollen[s.plek])}
 $('#tijd').textContent=(tijden[s.stap]||'11.59')+'  /  12.00';
 nav.innerHTML='<div id="task"><small>0'+(s.plek+1)+' · '+locaties[s.plek]+'</small>'+taak()+'</div>';
 function ico(n,fn,p=n){const b=knop(nav,n,fn);b.innerHTML='<svg viewBox="0 0 28 28"><path d="'+icons[p]+'"/></svg>'+n;return b}
 ico('Boek',boek);ico('Kaart',kaart);ico('Loep',wisselLoep).classList.toggle('active',loep);
 if(s.opgelost)ico('Krant',krant,'Boek');else if(s.stap>=2)ico('Drukbon',bon,'Pas');
 nav.insertAdjacentHTML('beforeend','<div style="flex:1"></div>');
 ico('Hint',hint);ico(s.mute?'Stil':'Geluid',geluid);ico('Menu',menu)
}
function geluid(){RobotSpraak.stop();s.mute=!s.mute;teken();toon()}
function wisselLoep(){loep=!loep;room.classList.toggle('show',loep);teken()}
function ga(n){
 sluit();s.plek=n;room.replaceChildren();room.className='';loep=false;
 main.style.backgroundImage='url(afbeeldingen/'+beelden[n]+'.png)';
 kamers[n]();teken()
}
function verder(n){
 if(s.stap!==n)return;
 s.stap++;s.tip=0;toon();teken()
}
function overgang(n){
 verder(n);const doel=maxPlek();
 venster('Op naar '+locaties[doel].toLowerCase(),'<p>'+stappen[n][4]+'</p>',[['Nog even kijken',sluit],['Naar '+locaties[doel].toLowerCase(),()=>ga(doel)]],'Hoofdstuk '+doel+' voltooid')
}
function kaart(){
 venster('De route door TerAAstad','<div class="lijst"></div>',[], 'Kaart • Kies een locatie');
 locaties.forEach((n,i)=>{const b=knop($('.lijst'),'0'+(i+1)+'　'+n+(i===s.plek?'　• hier ben je':i>maxPlek()?'　• gesloten':''),()=>ga(i));b.disabled=i>maxPlek()})
}
function boek(){
 const lijst=stappen.slice(0,s.stap).map(x=>x[4]).filter(Boolean);
 venster('Mijn notitieboek','<p>'+(lijst.join('<br>')||'De ochtend begint met een telefoontje.')+'</p><small>Volgende stap</small><p>'+taak()+'</p>',[],s.geheim.length+' / 5 geheimen　·　'+s.hints+' hints')
}
function hint(){
 if(s.opgelost)return krant();
 if(s.plek!==maxPlek())return kaart();
 const i=s.tip||0,t=actueel()[2+i];s.tip=1;s.hints++;save();
 venster('Een tip van shAArlok','<p>'+t+'</p>',[['Terug',sluit],...(!i?[['Nog een tip',hint]]:[])],'Hint '+(i+1)+' van 2');stem('shAArlok',t)
}
const zaken=()=>location.href='../../index.html',kort=()=>location.href='kort.html';
function menu(){
 venster('De verdwenen bestanden','<p>Speur naar voorwerpen. De loep toont de klikplekken. Je boek bewaart aanwijzingen en via de kaart reis je naar een andere locatie.</p><p>De klok loopt mee met je onderzoek. Je kunt rustig lezen. De korte versie heeft een eigen voortgang.</p>',[['Alle zaken',zaken],['Kort dossier',kort],['Opnieuw',reset],['Verder spelen',sluit]],'Zaak 02 • Menu')
}
function reset(){
 venster('Opnieuw beginnen?','<p>Je wist alleen de voortgang van dit avontuur. Het korte dossier en de overige zaken blijven bewaard.</p>',[['Annuleren',menu],['Begin opnieuw',()=>{s=vers();ga(0);start()}]])
}
function start(){if(!s.mute)RobotSpraak.vooraf('shAArlok','Sinds de server terug is, heb ik eindelijk tijd om de krant te lezen.');
 function begin(mute){s.started=true;s.mute=mute;teken();praat([['shAArlok','Sinds de server terug is, heb ik eindelijk tijd om de krant te lezen.'],['shAArlok','Tenminste… als er vandaag een krant verschijnt.']],()=>{sluit();bel()})}
 venster('De verdwenen bestanden','<p>De schoolkrant moet vóór twaalf uur naar de drukker. Maar wie heeft alle twintig pagina’s laten verdwijnen?</p>',[['Alle zaken',zaken],['Kort dossier',kort],['Zonder geluid',()=>begin(true)],['Start onderzoek',()=>begin(false)]],'AchterhAAl • Zaak 02')
}
onkeydown=e=>{if(!shade.hidden)return;if(e.key.toLowerCase()==='l')wisselLoep();if(e.key.toLowerCase()==='m')geluid()};
