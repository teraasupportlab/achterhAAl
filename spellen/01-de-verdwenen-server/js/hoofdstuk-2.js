// Zaak 01 • Hoofdstuk 2. Het dossier blijft bewaard als je terugloopt.
function wissel(plein){
 close();held='';room.replaceChildren();room.className='';label.hidden=true;
 s.desk=false;main.classList.remove('desk');s.plein=plein;main.classList.toggle('plein',plein);
 if(plein)pleinPlekken();else kantoor();
 draw()
}
function naarPlein(){wissel(true)}
function pleinTaak(){
 return !s.foto?'Praat met ReporterAA':!s.label?'Onderzoek de foto':!s.rit?'Zoek de juiste rit':!s.route?'Zoek de ingang':!s.binnen?(held?'Klik op de paslezer':'Gebruik je toegangspas'):'Open de glazen deur'
}
function pleinTas(btn){
 btn('Pas',()=>{held=held?'':'Pas';draw();if(held&&!s.route){held='';draw();line('Eerst uitzoeken waar ik moet zijn.')}})
 if(s.foto){icons.Foto='M2 8H8L10 4H18L20 8H26V24H2ZM20 16A6 6 0 1 1 8 16A6 6 0 1 1 20 16';btn('Foto',foto)}
}
function pleinBoek(){
 let clues=['De centrale server is weg. Ik heb mijn toegangspas bij me.',s.foto&&'Zaterdag 10.14 uur • ReporterAA fotografeert de markt.',s.label&&'Op de foto staat SRV-17 nog buiten de bus.',s.rit&&'Rit 42 • SRV-17 vertrok om 10.20 uur naar de ICT-servicedesk.',s.route&&'ICT-servicedesk • glazen ingang rechts.',s.binnen&&'Mijn pas is zaterdag om 10.26 uur al gebruikt!'];
 panel('Mijn notitieboek','<p>'+clues.filter(Boolean).join('<br>')+'</p><small>Volgende stap</small><p>'+pleinTaak()+'</p>',[['Terug',close]],'Stadsplein • '+Number(!!s.duif)+'/1 geheim')
}
function pleinKaart(){
 panel('TerAAstad','<p>Je staat op het stadsplein. De wegwijzer wijst je naar de juiste ingang.</p><p>Je kunt terug naar het bureau. Via de voordeur kom je weer op het plein. Je aanwijzingen blijven bewaard.</p>',[['Naar het bureau',()=>wissel(false)],['Op het plein blijven',close]],'Bureau → Stadsplein → Servicedesk')
}
function pleinMenu(){
 panel('AchterhAAl','<p>Klik op voorwerpen en praat met ReporterAA. Gebruik de loep om alle klikplekken te zien. Je boek bewaart de aanwijzingen.</p><p>Met de kaart kun je terug naar het bureau.</p>',[['Geluidstest',geluidTest],['Opnieuw',()=>panel('Hoofdstuk 2 opnieuw?','<p>Je houdt je toegangspas en alle voortgang uit hoofdstuk 1.</p>',[['Annuleren',pleinMenu],['Begin opnieuw',()=>{for(const k of ['foto','label','rit','route','binnen','duif','tips','stap','niveau'])delete s[k];naarPlein()}]],'Stadsplein')],['Notitieboek',pleinBoek],['Verder spelen',close]],'De verdwenen server • Hoofdstuk 2')
}
function pleinHint(){
 let h=!s.foto?['Iemand wil je iets laten zien.','Zoek de robot met de camera.','Klik op ReporterAA.']:!s.label?['Kijk achter de marktkraam.','Wat staat er bij de bus?','Open Foto en klik op de zwarte server.']:!s.rit?['Zoek de vertrektijden op het plein.','Kijk op het bord bij de klok. Vergelijk nummer én tijd.','Kies rit 42. SRV-17 stond om 10.14 uur nog op het plein.']:!s.route?['Waar ging rit 42 heen?','Kijk op de wegwijzer.','Kies ICT-servicedesk op de wegwijzer.']:s.binnen?['Klik op de glazen deur en ga naar de ICT-servicedesk.']:['De deur heeft geen sleutelgat.','Kies Pas in de balk onderaan.','Klik met je pas op de lezer bij de glazen deur.'];
 if(s.stap!==pleinTaak()){s.stap=pleinTaak();s.niveau=0}
 let i=s.niveau||0;s.niveau=Math.min(h.length-1,i+1);s.tips=(s.tips||0)+1;save();
 panel('Een tip van shAArlok','<p>'+h[i]+'</p>',[['Terug',close],...(i<h.length-1?[['Nog een tip',pleinHint]]:[])],'Stadsplein • Hint '+(i+1)+' van '+h.length);voice(h[i])
}
function reporter(){
 if(s.foto)return s.rit?line('Ik blijf hier. Als er nóg een server voorbijrijdt, vraag ik hem om een interview.',close,'ReporterAA'):foto();
 dialogue([['ReporterAA','Inspecteur! Zaterdag maakte ik een foto voor mijn artikel over de duurste appels van TerAAstad.'],['shAArlok','Laat me raden. De appels hadden een eigen beveiliging?'],['ReporterAA','Kijk eens achter de kraam. Vlak na deze foto laadden ze iets in de bus. De chauffeur prikte de rittenlijst op het bord bij de klok.'],['shAArlok','Mag ik de foto even lenen? Ik beloof dat ik van de appels afblijf.']],()=>{s.foto=true;draw();foto()})
}
function ritten(){
 if(!s.label)return line('Een lijst met ritten van zaterdag. Ik heb een apparaatnummer en een tijd nodig. Misschien heeft ReporterAA iets gezien.');
 panel('Welke rit was het?','<p>Om <b>10.14 uur</b> stond <b>SRV-17</b> nog op het plein. Welke rit bracht de server daarna weg?</p><div class="lijst"><small>Rit　　 Vertrek　　 Apparaat　　 Bestemming</small></div>',[['Terug',close]],'Prikbord • Zaterdag');
 for(const [nr,tijd,id,plek] of [[41,'10.05','SRV-17','Markthal'],[42,'10.20','SRV-17','ICT-servicedesk'],[43,'10.25','SRV-71','Werkplaats']]){
 let b=document.createElement('button');b.innerHTML=[nr,tijd,id,plek].map(x=>'<span>'+x+'</span>').join('');
 b.onclick=()=>{if(nr!==42)return line(nr===41?'Die rit was al vertrokken toen de foto werd gemaakt. Zoek een latere tijd.':'Kijk nog eens naar de laatste twee cijfers. 71 en 17 zijn verschillende apparaten.',ritten);
 s.rit=true;draw();sound(750);line('Rit 42 ging naar de ICT-servicedesk. De server is dus zaterdag teruggebracht. Hoe kan hij dan vandaag weg zijn?')};
 $('.lijst').append(b)}
}
function richting(){
 if(!s.rit)return line('Drie richtingen. Ik wil eerst weten waar de bus heen ging.');
 const fout=()=>line('Daar ging een andere rit heen. Kijk in mijn boek bij rit 42.',richting);
 panel('De wegwijzer','<p>Welke bestemming stond op de rittenlijst bij onze server?</p>',[['Markthal',fout],['Werkplaats',fout],['ICT-servicedesk',()=>{s.route=true;draw();line('Rechts, door de glazen deur. Gelukkig heb ik mijn pas bij me.')}],['Terug',close]],'Stadsplein • Kies je route')
}
function lezer(){
 if(s.binnen)return eindePlein();
 if(!s.route)return line('Even op de wegwijzer kijken of dit de goede ingang is.');
 if(!held)return line('Een paslezer. Ik moet eerst mijn pas onderaan kiezen.');
 held='';s.binnen=true;draw();sound(880);sound(1220,.2,.16);
 dialogue([['shAArlok','Groen licht! Hé, op het scherm staat wanneer mijn pas hier voor het laatst is gebruikt.'],['shAArlok','Zaterdag om tien uur zesentwintig? Toen zat ik thuis een kruiswoordpuzzel op te lossen. Zes letters, begint met een S…'],['sAArtje','shAArlok? Kom snel binnen. Op de camerabeelden zie ik iemand met precies jouw hoed!']],eindePlein)
}
function eindePlein(){
 stop();panel('Twee keer shAArlok?','<div class="logboek">PAS • INSPECTEUR SHAARLOK<br>Za 10.26　Toegang verleend<br>Ma 08.19　Toegang verleend</div><p>Zes minuten na het vertrek van rit 42 ging de deur open met jouw pas. Wie droeg jouw hoed?</p><small>Hoofdstuk 2 voltooid · Hints '+(s.tips||0)+' · Geheim '+Number(!!s.duif)+'/1</small><p>sAArtje wacht op je bij de ICT-servicedesk.</p>',[['Terug naar het plein',close],['Naar de ICT-servicedesk',naarDesk]],'De verdwenen server • Paslezer')
}
function pleinPlekken(){
 spot('ReporterAA',120,108,177,315,reporter);
 spot('Pleinklok',384,10,116,158,()=>line('Die klok loopt al een uur achter. Gelukkig zet de camera van ReporterAA zelf de tijd op iedere foto.'));
 spot('Prikbord',405,175,155,140,ritten);
 spot('Wegwijzer',633,96,103,271,richting);
 spot('Glazen deur',783,60,158,297,lezer);
 spot('Paslezer',943,205,45,73,lezer);
 spot('Duif',512,355,74,67,()=>{s.duif=true;save();line('Onder haar vleugel zit mijn reservevergrootglas! Dus jíj was het bij mijn raam. Geheim van het plein gevonden!')},'🔍');
 spot('Lantaarn',64,51,70,100,()=>line('Zo vroeg al aan het werk. Die lantaarn krijgt vast een stroomvergoeding.'));
 spot('Terras',298,228,86,99,()=>line('Een koffie graag! O, het terras is gesloten. Zelfs de stoelen zijn doorweekt.'));
 spot('Bloemen',3,213,83,199,()=>line('De bloemen krijgen vandaag gratis water. Mijn sokken ook.'))
}
function foto(){
 stop();panel('De zaterdagmarkt','<div class="foto"><button aria-label="Fruitkraam"></button><button aria-label="Bestelbus"></button><button aria-label="Server op kar"><b>SRV-17</b></button></div><p id="bijschrift">Klik op een detail om het te onderzoeken.</p>',[['Terug naar het plein',close]],'Camera ReporterAA • Zaterdag • 10.14 uur');
 shade.className='camera';
 const [fruit,bus,kar]=document.querySelectorAll('.foto button');
 fruit.onclick=()=>{$('#bijschrift').textContent='Vier euro per appel? Dat is ook een zaak voor de politie.'};
 bus.onclick=()=>{$('#bijschrift').textContent='De laadruimte staat open. Wat staat er klaar om in te laden?'};
 kar.onclick=()=>{
 s.label=true;draw();sound(790);
 $('.foto').classList.add('zoom');$('#bijschrift').textContent='SRV-17 stond om 10.14 uur nog buiten de bus. Kijk op het prikbord bij de klok.';
 $('footer').innerHTML='<button>Hele foto</button><button>Terug naar het plein</button>';
 $('footer').firstChild.onclick=foto;$('footer').lastChild.onclick=close;
 voice('Server zeventien. Het nummer en de tijd staan nu in mijn boek.')
 }
}
