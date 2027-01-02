const $=q=>document.querySelector(q),main=$('main'),nav=$('nav'),room=$('section'),shade=$('#shade'),label=$('#label'),key='achterhaal.zaak01.v1';
function resize(){let z=Math.min(1,innerWidth/1000,innerHeight/500);main.style.transform='scale('+z+')';$('#frame').style.cssText='width:'+1000*z+'px;height:'+500*z+'px'}
onresize=resize;resize();
for(let i=0;i<42;i++)$('#rain').innerHTML+='<i style="left:'+Math.random()*100+'%;animation-delay:-'+Math.random()+'s"></i>';
let s={},held='',ctx,ringTimer,previous;
try{s=JSON.parse(localStorage.getItem(key) ?? localStorage.getItem('achterhaal.kantoor.v1'))||{}}catch{}
function save(){delete s.browser;try{localStorage.setItem(key,JSON.stringify(s))}catch{}}
function sound(freq,dur=.15,delay=0){
 if(s.mute||!window.AudioContext)return;ontgrendel();if(!ctx)return;let a=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+delay;a.frequency.value=freq;a.connect(g);g.connect(ctx.destination);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);a.start(t);a.stop(t+dur)
}
function ring(){for(let i=0;i<6;i++)sound(i%2?1080:833,.11,i*.085)}
function close(){stop();shade.hidden=true;room.inert=nav.inert=false;previous?.focus({preventScroll:true});previous=null}
function panel(title,body,buttons=[],tag='Detectivebureau  •  08.07 uur',talk=false){
 stop();if(shade.hidden)previous=document.activeElement;label.hidden=true;room.inert=nav.inert=true;shade.hidden=false;shade.className=talk?'talk':'';
 $('article').innerHTML=(tag?'<small>'+tag+'</small>':'')+'<h1 id="heading">'+title+'</h1>'+body+'<footer></footer>';
 if(title==="AchterhAAl"||buttons.some(([name])=>name==="Zonder geluid")){const link=document.createElement("a");link.href="../../index.html";link.textContent="← Zaken";link.style.cssText="float:right;color:#ffdf96;font:bold 16px system-ui";$("article").prepend(link)}
 if(!buttons.length)buttons=[['Verder',close]];
 buttons.forEach(([name,fn])=>{let b=document.createElement('button');b.textContent=name;b.onclick=fn;$('footer').append(b)});$('footer').lastChild.focus({preventScroll:true})
}
function line(t,fn=close,who='shAArlok',next='Verder',skip){
 panel(who,'<p>'+t+'</p>',[[s.mute?'Geluid aan':'Geluid uit',()=>{s.mute=!s.mute;draw();line(t,fn,who,next,skip)}],...(s.mute?[]:[['Herhaal',()=>voice(t,who)]]),...(skip?[['Overslaan',skip]]:[]),[next,fn]],'',true);voice(t,who)
}
function dialogue(lines,end,i=0){let [who,t]=lines[i];line(t,()=>i+1<lines.length?dialogue(lines,end,i+1):end(),who,'Verder',end);if(!s.mute&&lines[i+1])RobotSpraak.vooraf(...lines[i+1])}
function begin(){s.started=true;draw();dialogue([['shAArlok','Maandagochtend. Het regent, mijn koffie is warm en er is nog geen enkele zaak binnengekomen. Heerlijk.'],['shAArlok','Dat had ik natuurlijk nooit moeten zeggen.']],()=>{close();ring()})}
function phone(){
 if(s.call)return line('De lijn is bezet. Ik hoor alleen maar wachtmuziek van de koffieautomaat.');
 clearInterval(ringTimer);$('#pulse').hidden=true;
 dialogue([['sAArtje','shAArlok! Je moet onmiddellijk naar de servicedesk komen. We hebben een enorm probleem!'],['shAArlok','Is het koffiezetapparaat weer kapot?'],['sAArtje','Dat ook! Niemand kan inloggen en we kunnen niet bij onze bestanden. De hele administratie ligt stil!'],['shAArlok','Hebben jullie de server al gecontroleerd?'],['sAArtje','Dat is nu juist het probleem. De server is weg!'],['shAArlok','Weg? Een server heeft toch geen benen?'],['sAArtje','Kom alsjeblieft kijken!'],['shAArlok','Ik kom eraan! Even mijn toegangspas pakken… Waar heb ik die nou gelaten?']],()=>{close();s.call=true;draw()})
}
function task(){if(s.laat)return slotTaak();if(s.desk)return deskTaak();if(s.plein)return pleinTaak();return !s.call?'Neem de telefoon op':s.pass?'Vertrek via de deur':s.fed?'Pak de toegangspas':s.cheese?'Geef de muis het kaasje':s.mouse?'Zoek iets voor de muis':s.note?'Zoek bij de oude zaken':'Vind je toegangspas'}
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
function draw(){
 voorbereid();
 save();clearInterval(ringTimer);$('#pulse').hidden=!s.started||s.call;$('#slip').hidden=!s.note;
 if(s.started&&!s.call)ringTimer=setInterval(()=>{if(shade.hidden)ring()},3100);
 nav.innerHTML='<div id="task"><small>'+(s.laat?(s.laat===4?'04 / Donkere kamer':'05 / Serverkluis'):s.desk?'03 &nbsp; / &nbsp; ICT-servicedesk':s.plein?'02 &nbsp; / &nbsp; Stadsplein':'01 &nbsp; / &nbsp; Detectivebureau')+'</small>'+task()+'</div>';
 function btn(n,f){let b=document.createElement('button');b.innerHTML='<svg viewBox="0 0 28 28"><path d="'+icons[n]+'"/></svg>'+n;b.onclick=f;b.classList.toggle('active',n===held);nav.append(b)}
 btn('Boek',book);btn('Kaart',map);btn('Loep',()=>{room.classList.toggle('show');draw()});nav.lastChild.classList.toggle('active',room.classList.contains('show'));
 if(s.laat)slotTas(btn);else if(s.desk)deskTas(btn);else if(s.plein)pleinTas(btn);else if(s.cheese)btn('Kaasje',()=>{held=held?'':'Kaasje';draw();if(held)$('#task').lastChild.textContent='Klik nu op de robotmuis'});else if(s.pass)btn('Pas',()=>line('Inspecteur shAArlok. Toegang tot Ter AA. De foto is van vóór mijn laatste poetsbeurt.'));
 if(!s.cheese&&!s.pass){nav.insertAdjacentHTML('beforeend','<div class="slot">+</div>')}
 nav.insertAdjacentHTML('beforeend','<div style="flex:1"></div>');
 btn('Hint',hint);btn(s.mute?'Stil':'Geluid',()=>{if(s.mute)return geluidTest();stop();s.mute=true;draw()});btn('Menu',menu)
}
function book(){if(s.laat)return slotBoek();if(s.desk)return deskBoek();if(s.plein)return pleinBoek();panel('Mijn notitieboek','<p>'+[s.call?'sAArtje meldt dat de centrale server weg is. Niemand kan inloggen.':'Maandag, 08.07 uur. Een rustige ochtend in TerAAstad.',s.note?'Briefje onder de lamp gevonden. “Pas opgeborgen bij de oude zaken.”':'',s.mouse?'Een robotmuis bewaakt het archief.':'',s.fed?'De muis heeft het metalen kaasje aangenomen.':'',s.pass?'Toegangspas op zak.':''].filter(Boolean).join('<br>')+'</p><small>Volgende stap</small><p>'+task()+'</p>',[['Terug',close]],'Zaak 01  •  '+(s.logo?1:0)+'/1 verborgen merkteken')}
function map(){if(s.laat)return slotKaart();if(s.desk)return deskKaart();if(s.plein)return pleinKaart();panel('TerAAstad','<p>Je bent in het detectivebureau. Vanaf de voordeur loop je naar het stadsplein. Daar vind je de wegwijzer naar de ICT-servicedesk.</p><p>Het stadsplein hoort bij hoofdstuk 2.</p>',[['Terug',close]],'Route • Bureau → Stadsplein → Servicedesk')}
function menu(){if(s.laat)return slotMenu();if(s.desk)return deskMenu();if(s.plein)return pleinMenu();panel('AchterhAAl','<p>Onderzoek het kantoor. De loep laat alle klikplekken zien. Met de knop Hint krijg je steeds iets meer hulp.</p><p>Je voortgang wordt waar mogelijk in deze browser bewaard. Druk op M voor geluid en op L voor de loep.</p>',[['Geluidstest',geluidTest],['Opnieuw',()=>panel('Opnieuw beginnen?','<p>Je wist je voortgang in alle hoofdstukken.</p>',[['Annuleren',menu],['Wis en begin',()=>{s={mute:s.mute};held='';room.className='';close();start()}]])],['Notitieboek',book],['Verder spelen',close]],'De verdwenen server • Hoofdstuk 1')}
function hint(){if(s.laat)return slotHint();if(s.desk)return deskHint();if(s.plein)return pleinHint();
 let h=!s.call?['Er rinkelt iets.','Kijk links op het bureau.','Klik op de rode telefoon.']:s.pass?['Je hebt alles bij je.','Je kunt nu naar buiten.','Klik op de houten deur links.']:s.fed?['De muis heeft plaatsgemaakt.','Kijk nog eens in de open archieflade.','Klik op de archiefkast en kies Pak de pas.']:s.cheese?['Wie heeft er trek?','Het muisje zit in de groene kast.','Kies Kaasje onderaan en klik op de muis.']:s.mouse?['Waar zou ik een snack bewaren?','Ik bewaar kleine spullen in mijn bureau.','Klik op het houten front onder de telefoon en pak het kaasje.']:s.note?['Waar bewaar ik dossiers?','Zoek de kast met laden.','Klik op de groene archiefkast links.']:['Ik schrijf mezelf vaak briefjes.','Een beetje licht kan helpen.','Klik op de groene bureaulamp.'];
 if(s.last!==task()){s.last=task();s.level=0}let i=s.level;s.level=Math.min(2,i+1);s.hints=(s.hints||0)+1;save();panel('Een tip van shAArlok','<p>'+h[i]+'</p>',[['Terug',close],...(i<2?[['Nog een tip',hint]]:[])],'Hint '+(i+1)+' van 3');voice(h[i])
}
function lamp(){s.note=true;draw();sound(750);panel('Onder de lamp','<p class="note">Pas opgeborgen bij de oude zaken.</p><p>Dat is mijn handschrift. Zo te zien schreef ik dit vóór mijn eerste kop koffie.</p>',[['Naar het kantoor',close]],'Aanwijzing • Opgenomen in je boek');voice('Pas opgeborgen bij de oude zaken.')}
function drawer(){
 if(s.cheese||s.fed)return line('Alleen nog wat metaalkruimels.');
 panel('De bureaulade','<div style="background:#412819;text-align:center;padding:15px;box-shadow:inset 0 0 18px black;border:5px solid #82512a"><svg viewBox="0 0 28 28" style="width:100px;height:80px;fill:#d89943;stroke:#fff1b2"><path d="'+icons.Kaasje+'"/></svg></div><p>Een kaasje van messing. Wie zou daar nou zijn tanden in zetten?</p>',[['Laat liggen',close],['Pak het kaasje',()=>{s.cheese=true;draw();sound(920);line('Het kaasje zit in mijn tas. Ik kan het onderaan kiezen en aan de muis geven.')}]],'Bureau • Linkerlade')
}
function feed(){s.cheese=false;s.fed=true;s.mouse=true;held='';draw();sound(1300);sound(1680,.14,.12);line('Piep! Nou ja, graag gedaan. Kijk eens wat er onder zijn staart lag!',archive)}
function archive(){
 if(s.pass)return line('De muis heeft inmiddels een dossier geopend over de verdwijning van zijn lunch.');
 s.mouse=true;draw();if(held&&s.cheese)return feed();
 panel('Oude zaken','<div class="detail"><div class="card">Ter AA<br>shAArlok</div></div><p>'+(s.fed?'Het muisje laat de pas los. Ik kan hem pakken!':'Het muisje zit op mijn toegangspas. Zijn metalen tanden klapperen van de honger.')+'</p>',[['Terug',close],s.fed?['Pak de pas',()=>{s.pass=true;draw();sound(800);line('Gevonden! Nu kan ik via de deur naar het stadsplein.')}]:s.cheese?['Geef het kaasje',feed]:['Bekijk de muis',()=>line('Een robotmuis eet vast graag metaal. Heb ik nog iets in mijn bureaulade?')]],'Archiefkast • Lade 3')
}
function door(){
 if(!s.pass)return line('Zonder mijn toegangspas kom ik de serverruimte niet in.');
 s.done=true;save();panel('De verdwenen server','<p>Met de pas op zak stapt shAArlok de regen in. Op het plein richt ReporterAA haar camera op hem.</p><p>“Inspecteur! Wilt u de foto zien die ik zaterdag op de markt maakte?”</p><small>Hoofdstuk 1 voltooid</small><p>Toegangspas gevonden &nbsp; · &nbsp; Hints '+(s.hints||0)+' &nbsp; · &nbsp; Geheim '+(s.logo?1:0)+'/1</p>',[['Terug naar het bureau',close],['Naar het stadsplein',naarPlein]],'AchterhAAl • Hoofdstuk 1');voice('Op naar het stadsplein! Wat zou ReporterAA op die foto hebben staan?')
}
function pop(x,y,txt){let e=document.createElement('div');e.className='fx';e.style.cssText='left:'+x+'px;top:'+y+'px';e.textContent=txt;main.append(e);setTimeout(()=>e.remove(),2100)}
function spot(n,x,y,w,h,fn,emoji){
 let b=document.createElement('button');b.className='hit';b.ariaLabel=n;b.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px';
 b.onmouseenter=b.onfocus=()=>{label.textContent=n;label.style.left=Math.max(94,Math.min(905,x+w/2))+'px';label.style.top=Math.max(5,y-37)+'px';label.hidden=false};
 b.onmouseleave=b.onblur=()=>label.hidden=true;
 b.onclick=()=>{label.hidden=true;if(!s.call&&fn!==phone)return line('Eerst maar eens opnemen. Straks belt er iemand met een échte zaak!');if(!s.plein&&held&&fn!==archive){held='';draw();return line('Hier heb ik geen kaasje voor nodig. Het gaat terug in mijn tas.')}if(emoji)pop(x+w/2-18,y+20,emoji);fn()};room.append(b)
}
function kantoor(){
spot('Telefoon',205,267,116,75,phone);
spot('Voordeur',5,52,146,332,door);
spot('Archiefkast',181,113,102,152,archive);
spot('Bureaulamp',287,211,105,56,lamp);
spot('Lampvoet',324,277,42,66,lamp);
spot('Bureaulade',194,350,240,74,drawer);
spot('Prikbord',362,50,318,80,book);
spot('shAArlok',403,134,193,179,()=>line('Ik ben mijn eigen beste getuige. Helaas weet ik ook niet meer wat ik gisteren gedaan heb.'),'🧐');
spot('Wereldbol',215,45,65,66,()=>line('Ho, stop! TerAAstad is al drie keer voorbijgekomen.'),'🌍');
spot('Koffie',615,269,51,63,()=>line('Sinds wanneer zit er een duiker in mijn koffie? Hé, dat suikerklontje is van mij!'),'🤿');
spot('Cactus',810,211,58,66,()=>line('Mijn cactus heeft vandaag een vrije dag. Hij heeft zijn stekels ingetrokken.'),'🌵');
spot('Raam',761,50,216,133,()=>line('Die duif houdt mij in de gaten. Met míjn reservevergrootglas!'),'🐦🔍');
spot('Computer',674,216,127,116,()=>{let e=document.createElement('div');e.style.cssText='position:absolute;left:705px;top:237px;width:62px;height:43px;background:#08222c;color:cyan;pointer-events:none';e.textContent='AA';main.append(e);e.animate([{paddingLeft:'0'},{paddingLeft:'35px',paddingTop:'19px'},{paddingLeft:'0'}],{duration:1200,iterations:3});setTimeout(()=>e.remove(),3600);line('Mijn schermbeveiliging werkt. Nu de rest van de stad nog.')});
spot('Ventilator',873,185,101,110,()=>{$('#fan').style.animationDuration='.25s';for(let i=0;i<8;i++){let p=document.createElement('span');p.className='fx';p.textContent='📄';main.append(p);p.animate([{transform:'translate(800px,280px)'},{transform:'translate('+Math.random()*490+'px,'+Math.random()*150+'px) rotate(520deg)'}],{duration:1600+i*70,fill:'forwards'});setTimeout(()=>p.remove(),2300)}setTimeout(()=>$('#fan').style.animationDuration='4s',2100);line('Zo. Mijn dossiers zijn weer keurig door elkaar gesorteerd.')});
spot('Zakhorloge',444,315,68,31,()=>line('Zeven over acht. Dat zegt hij al sinds vorige week. Tijd voor een nieuwe batterij.'),'⌚');
spot('Embleem',447,371,106,52,()=>{s.logo=true;save();line('Onder het embleem staat Ter AA gegraveerd. Geheim van het kantoor gevonden!')},'🏅');
spot('Boeken',368,311,74,35,()=>line('Hoe vind ik alles terug? Deel twee. Deel één ben ik kwijt.'),'📚');
}
function start(){if(!s.mute)RobotSpraak.vooraf('shAArlok','Maandagochtend. Het regent, mijn koffie is warm en er is nog geen enkele zaak binnengekomen. Heerlijk.');draw();panel('De verdwenen server','<p>Het regent in TerAAstad. Inspecteur shAArlok heeft eindelijk een rustige ochtend. Voor zolang het duurt…</p>',[['Zonder geluid',()=>{s.mute=true;begin()}],['Start onderzoek  →',()=>{s.mute=false;sound(660,.25);begin()}]],'AchterhAAl  •  Hoofdstuk 1',true);$('article').querySelector('small').style.display='block'}
onkeydown=e=>{if(!s.started)return;if(e.key.toLowerCase()==='m'){if(!shade.hidden&&shade.className==='talk'&&s.started)$('footer button').click();else{stop();s.mute=!s.mute;draw()}}if(shade.hidden&&e.key.toLowerCase()==='l'){room.classList.toggle('show');draw()}if(e.key==='Escape'&&shade.hidden){held='';draw()}}
if(s.laat)naarSlot(s.laat);else if(s.desk&&s.binnen)naarDesk();else if(s.plein&&s.pass)naarPlein();else{kantoor();if(!s.started)start();else draw();}
