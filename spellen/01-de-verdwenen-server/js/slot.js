// De twee laatste kamers delen het bestaande dossier en de centrale stemmen.
function naarSlot(n){
 close();held='';room.replaceChildren();room.className='';label.hidden=true;
 s.laat=n;s.slot??={};main.className=n===4?'onder':'kluis';
 if(n===4)donker();else{serverzaal();main.classList.toggle('verbonden',!!s.slot.kabel)}
 draw();
 if(s.opgelost&&n===5)rapport()
}
function stand(){
 const v=s.slot;
 return (s.laat===4?[v.brief,v.wagen,v.fotos,v.vak]:[v.rack,v.net,v.kabel,v.test,v.bel,s.opgelost]).filter(Boolean).length
}
const stap4=[
 ['Spreek de robot aan','Wie schreef het briefje?','Klik op de robot met de foto.'],
 ['Volg de blauwe ruit','Kijk naar het lege voertuig.','Klik op de transportkar rechts.'],
 ['Leg de foto’s op volgorde','Gebruik de tijden op de kar.','Klik op de foto’s. Kies Lekkage, Inladen en daarna Aankomst.'],
 ['Onderzoek de afdruk','Waar wordt een foto vergroot?','Klik op het apparaat onder het rode licht en kies de afdruk van 10.33.'],
 ['Open de kluis','De bestemming staat op je afdruk.','Klik op de stalen deur en kies B2.']
];
const stap5=[
 ['Vind SRV-17','Lees de afdruk in je boek.','Kies het middelste rek met de blauwe lampjes.'],
 ['Controleer de aansluiting','Gebruik de laptop links.','Klik op de laptop en vergelijk het werkplan met de meting.'],
 ['Herstel de verbinding','Welke poort is gereserveerd voor SRV-17?','Klik op de gele kabel en verbind die met poort 6.'],
 ['Test de server','Een lampje zegt nog niets over de bestanden.','Kies op de laptop eerst Aanmelden en daarna Proefbestand openen.'],
 ['Bel de servicedesk','Controleer of de oplossing ook boven werkt.','Klik op de rode telefoon rechts.'],
 ['Sluit de zaak af','Geef de feiten door aan sAArtje.','Kies de rode telefoon. Denk aan de lekkage, de leenpas en de losse kabel.'],
 ['Lees je eindrapport','Je hebt alle bewijzen.','Klik op Rapport.']
];
function slotTaak(){return (s.laat===4?stap4:stap5)[stand()][0]}
function slotHint(){
 const v=s.slot,k=s.laat+'-'+stand(),a=(s.laat===4?stap4:stap5)[stand()];
 if(v.laag!==k){v.laag=k;v.tip=1}
 const i=v.tip;v.tip=2;v.tips=(v.tips||0)+1;save();
 panel('Een tip van shAArlok','<p>'+a[i]+'</p>',[['Terug',close],...(i===1?[['Nog een tip',slotHint]]:[])],'Hint '+i+' van 2');voice(a[i])
}
function slotTas(btn){
 icons.Afdruk=icons.Foto||icons.Boek;icons.Rapport=icons.Boek;
 if(s.slot.vak)btn('Afdruk',afdruk);
 if(s.opgelost)btn('Rapport',rapport)
}
function slotBoek(){
 const v=s.slot;
 const lijst=['Za 10.26 • Een kar met een leenpas droeg mijn hoed.',v.wagen&&'10.31 • De blauwe kar nam SRV-17 mee. Om 10.34 was hij leeg.',v.fotos&&'Een lekkage boven het rek in ICTMCC. Spoedverhuizing!',v.vak&&'10.33 • SRV-17 naar B2, blauwe lampjes.',v.net&&'Werkplan • Gele kabel naar poort 6.',v.test&&'Aanmelden en bestand openen gelukt.',v.bel&&'sAArtje bevestigt het herstel.'];
 panel('Mijn notitieboek','<p>'+lijst.filter(Boolean).join('<br>')+'</p><small>Volgende stap</small><p>'+slotTaak()+'</p>',[['Terug',close]],'Zaak 01 • '+geheimen()+' van 5 geheimen')
}
function slotKaart(){
 const b=[['Balie',naarDesk],['Kelder B',()=>naarSlot(4)]];
 if(s.slot.vak)b.push(['Kluis',()=>naarSlot(5)]);
 panel('Onder ICTMCC','<p>Je bent in '+(s.laat===4?'de donkere kamer':'de serverkluis')+'. Via de balie kun je terug naar het plein en het kantoor. Je aanwijzingen blijven bewaard.</p>',[...b,['Terug',close]],'Kaart • Kelderverdieping')
}
function slotMenu(){
 panel('AchterhAAl','<p>Via de kaart kun je de andere kamers opnieuw bezoeken. Gebruik de loep om alle klikplekken te zien.</p>',[['Geluidstest',geluidTest],['Opnieuw',opnieuw],['Verder spelen',close]],'De verdwenen server • Hoofdstuk '+s.laat)
}
function zaken(){location.href='../../index.html'}
function opnieuw(){
 panel('Zaak 01 opnieuw spelen?','<p>Je wist alleen de aanwijzingen en voortgang van De verdwenen server. De andere zaken blijven bewaard.</p>',[['Annuleren',slotMenu],['Wis en begin',()=>{s={mute:s.mute,browser:s.browser};save();close();main.className='';room.replaceChildren();room.className='';kantoor();start()}]],'Nieuw onderzoek')
}
function nodig(){line('Eerst even mijn notities bekijken. '+slotTaak()+'.')}
function donker(){
 const v=s.slot;
 spot('Fotorobot',385,180,185,237,()=>dialogue([
 ['shAArlok','Jij schoof dat briefje onder de deur! Waarom zit je hier in het donker?'],
 ['Fotorobot','Ik ontwikkel foto’s. Wit licht verpest mijn afdrukken. Mijn laatste bezoeker drukte op alle knopjes tegelijk.'],
 ['shAArlok','Ik zoek een server. Zwart, zwaar en meestal nogal zwijgzaam.'],
 ['Fotorobot','Die kwam zaterdag op een kar binnen. Op de kar zit nog een bon. Mijn foto’s hangen aan de lijn.']],()=>{v.brief=true;draw();close()}));
 spot('Transportkar',667,225,172,192,()=>{
 if(!v.brief)return nodig();v.wagen=true;draw();
 panel('Onder de laadbak','<div class="logboek">◆ BLAUWE RUIT • SRV-17<br>10.31　Ingeladen bij overslagpunt B<br>10.33　Afgeleverd<br>10.34　Leeg retour</div><p>De bestemming is uitgelopen. Er zit een natte plek op het papier.</p>',[['Terug',close]],'Transportbon • Zaterdag')
 });
 spot('Foto’s aan de lijn',162,92,181,125,()=>{if(!v.wagen)return nodig();volgorde([])});
 spot('Vergroter',26,76,133,240,()=>{if(!v.fotos)return nodig();
 const mis=()=>line('Die foto is vóór de aflevering gemaakt. Op de transportbon staat hoe laat de kar aankwam.');
 panel('Welke foto vergroot je?','<p>Ik wil het nummer van de bestemming lezen. Kies het tijdstip waarop de kar de server afleverde.</p>',[['Terug',close],['10.18',mis],['10.33',()=>{v.vak=true;draw();afdruk()}],['10.31',mis]],'Donkere kamer • Vergroter')});
 spot('Stalen deur',842,84,150,266,()=>{if(!v.vak)return nodig();
 const fout=()=>line('Daar staat een ander apparaat. Pak de afdruk er nog eens bij.');
 panel('Naar welk vak?','<p>De deur heeft drie kijkvensters. Achter welk venster staat de verdwenen server?</p>',[['Terug',close],['B1',fout],['B2',()=>{sound(360);naarSlot(5)}],['B3',fout]],'Kelder B • Serverkluis')});
 spot('Badeend',297,317,67,61,()=>{v.eend=true;draw();line('Onder de eend staat: noodboot voor de robotmuis. Die muis is overal op voorbereid!')},'🦆');
 spot('Rode lamp',165,4,91,85,()=>line('Dit rode licht mag aanblijven. Ik zal hier maar geen flitsfoto maken.'));
 spot('Zandloper',4,263,38,61,()=>line('Eindelijk een klok die ik zelf gelijk kan zetten. Gewoon omdraaien.'))
}
function volgorde(rij){
 const namen=['Lekkage','Inladen','Aankomst'];
 const feiten=['10.18 • Water boven het rek in ICTMCC','10.31 • Server op de blauwe kar','10.33 • Blauwe kar bij een stalen deur'];
 function kies(i){
 if(i!==rij.length)return line('Kijk naar de tijden op de foto’s. Welke gebeurtenis kwam eerst?',()=>volgorde(rij));
 rij.push(i);sound(590+100*i);if(rij.length<3)return volgorde(rij);
 s.slot.fotos=true;draw();line('Een lek boven het serverrek! Dan is de server uit voorzorg verplaatst. De vergroter kan de laatste foto leesbaar maken.')
 }
 panel('Wat gebeurde er eerst?','<p>Kies de foto’s van vroeg naar laat.</p><div class="logboek">'+[2,0,1].map(i=>(rij.includes(i)?'✓ ':'○ ')+feiten[i]).join('<br>')+'</div><p>'+ (rij.length?rij.map(i=>namen[i]).join(' → '):'Nog geen foto gekozen.')+'</p>',[['Terug',close],...[2,0,1].filter(i=>!rij.includes(i)).map(i=>[namen[i],()=>kies(i)])],'Contactblad • Zaterdag')
}
function afdruk(){
 panel('De bestemming','<div class="bewijs"></div><p class="note">SRV-17 · Vak B2 · Blauwe lampjes</p>',[['Terug',close]],'Vergroting • Za 10.33')
}
function serverzaal(){
 const v=s.slot;
 for(const [i,n,id] of [[0,'Links','SRV-71'],[1,'Midden','SRV-17'],[2,'Rechts','SRV-12']]){
 spot(n+' · rek B'+(i+1),292+i*148,87,135,125,()=>{
 if(i!==1)return line('Hier staat '+id+'. Op de marktfoto stond een ander nummer.');
 v.rack=true;draw();line('SRV-17! De ventilatoren draaien. Het lampje bij de netwerkaansluiting is uit. Wat zegt de laptop?')})}
 spot('Gele kabel',439,210,120,165,kabel);
 spot('Laptop',34,209,127,99,laptop);
 spot('Rode telefoon',878,109,91,182,bellen);
 spot('Robotmuis',730,361,132,62,()=>{v.muis=true;draw();line('Daar is mijn muis! Ze heeft van het kaasje een reservesleutel gevijld. Dat is nog eens hergebruik.')},'🧀');
 spot('Koffie',160,253,47,55,()=>line('Koud. De enige storing die ik vandaag niet ga oplossen.'));
 spot('Drukmeter',790,151,82,80,()=>line('De druk is normaal. Die van mij ook, zodra iedereen weer kan inloggen.'))
}
function laptop(){
 const v=s.slot;if(!v.rack)return nodig();
 if(!v.kabel){v.net=true;draw();return panel('Werkplan voor B2','<div class="logboek">SRV-17　Voeding aan • Geen verbinding<br>04　Printer　● bezet<br>06　SRV-17　○ gereserveerd<br>08　Camera　○ reserve</div><p>De verhuizer heeft de voeding aangesloten. De gele netwerkkabel hangt nog los.</p>',[['Terug',close],['Naar de kabel',kabel]],'Onderhoudslaptop • Ticket 017')}
 function test(login){
 panel('Werkt alles weer?','<div class="logboek">Netwerk　● Verbonden<br>Aanmelden　'+(login?'✓ Gelukt':'Nog te testen')+'<br>Proefbestand　Nog te testen</div><p>Test met het oefenaccount of je ook bij de bestanden kunt.</p>',[['Terug',close],...(login?[]:[['Aanmelden',()=>test(true)]]),['Proefbestand openen',()=>{if(!login)return line('Meld je eerst aan met het oefenaccount.',()=>test(false));v.test=true;draw();sound(900);line('Het bestand opent! Nu even controleren of het bij sAArtje boven ook werkt.')}]],'Werkplek • Praktijktest')
 }
 test(false)
}
function kabel(){
 const v=s.slot;if(!v.net)return nodig();if(v.kabel)return line('De kabel zit vast in poort 6. De verbinding is actief.');
 panel('Waar hoort de gele kabel?','<p>Kies de poort uit het werkplan. Laat de andere aansluitingen zitten.</p><div class="poorten"></div>',[['Terug',close],['Werkplan',laptop]],'Patchpaneel • B2');
 for(const i of [4,6,8]){
 const b=document.createElement('button');b.textContent='Poort '+i;b.onclick=()=>{
 if(i!==6)return line(i===4?'De printer gebruikt deze poort. Die laten we met rust.':'Die poort is vrij, maar gereserveerd voor een camera.',kabel);
 v.kabel=true;draw();main.classList.add('verbonden');sound(970);line('Klik! De verbinding is actief. Op de laptop kan ik nu een echte test doen.')};$('.poorten').append(b)
 }
}
function bellen(){
 const v=s.slot;if(!v.test)return nodig();if(s.opgelost)return rapport();if(v.bel)return conclusie(0);
 dialogue([['sAArtje','Ik kan weer inloggen! De administratie kan ook bij de bestanden. Ik heb het werkbriefje van de verhuizer gevonden.'],['shAArlok','Wat staat erop?'],['sAArtje','Spoedverplaatsing wegens lekkage. De stroom was aangesloten, maar de netwerktest stond nog open. En je hoed is weer bij de garderobe.'],['shAArlok','Mooi. Tijd voor het eindrapport.']],()=>{v.bel=true;draw();conclusie(0)})
}
function conclusie(i){
 const vragen=[
 ['Waarom verdween SRV-17?', ['Diefstal','Lekkage','Een defecte schijf'],1,'Op de eerste foto zag je water boven het rek.'],
 ['Waarom stond mijn naam bij de ingang?', ['Een leenpas op mijn naam','De hoed op de kar','Een trage klok'],0,'Wat vertelde de transportcentrale over de pas van de kar?'],
 ['Waarom kon niemand inloggen?', ['De camera liep achter','De stroom was uit','De netwerkkabel hing los'],2,'De ventilatoren draaiden. Welke verbinding heb je hersteld?']];
 if(i===3){s.opgelost=true;draw();sound(880);sound(1100,.22,.17);return rapport()}
 const [q,a,goed,h]=vragen[i];panel(q,'<p>Kies wat je met de aanwijzingen kunt bewijzen.</p>',[['Terug',close],...a.map((x,j)=>[x,()=>j===goed?conclusie(i+1):line(h,()=>conclusie(i))])],'Eindrapport • '+(i+1)+' van 3')
}
function geheimen(){return [s.logo,s.duif,s.balie?.geheim,s.slot?.eend,s.slot?.muis].filter(Boolean).length}
function rapport(){
 const tips=(s.hints||0)+(s.tips||0)+(s.balie.tips||0)+(s.slot.tips||0);
 panel('De verdwenen server','<div class="stempel">OPGELOST</div><p>Een lekkage boven het rek in ICTMCC leidde tot een spoedverhuizing. De kar gebruikte een leenpas op naam van shAArlok. Zijn hoed liftte mee.</p><p>In kelder B sloot je SRV-17 aan op poort 6. Aanmelden en bestanden openen werken weer. sAArtje heeft de melding gesloten.</p><p class="note">“Nu alleen nog dat koffiezetapparaat…”</p><small>5 hoofdstukken · '+geheimen()+'/5 geheimen · '+tips+' hints</small>',[['Rondkijken',close],['Opnieuw',opnieuw],['Alle zaken',zaken]],'TerAAstad • Dossier 01');voice('Zaak opgelost! Iedereen kan weer aan het werk. Nu alleen nog dat koffiezetapparaat.')
}
