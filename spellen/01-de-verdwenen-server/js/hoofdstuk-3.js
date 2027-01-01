// Hoofdstuk 3 • De man met de hoed
function naarDesk(){
 delete s.laat;main.classList.remove('onder','kluis');
 close();held='';room.replaceChildren();room.className='';label.hidden=true;
 s.plein=true;s.desk=true;s.balie??={};main.classList.remove('plein');main.classList.add('desk');
 spot('sAArtje',145,131,212,169,saar);
 spot('Cameramonitor',387,173,222,151,monitor);
 spot('Toetsenbord',406,340,187,40,monitor);
 spot('Bewakingscamera',538,56,70,62,klok);
 spot('Printer',671,226,147,137,printer);
 spot('Blauwe deur',834,59,158,296,blauweDeur);
 spot('Telefoon',113,303,111,76,centrale);
 spot('Baliebel',48,318,65,66,()=>{sound(1260,.7);line('U bent nummer één in de wachtrij. Dat was u vóór het bellen ook al.',close,'sAArtje')});
 spot('Koffiemok',337,305,64,69,()=>line('Een koude koffie met een vel erop. Ik zal hem bij de gevonden voorwerpen zetten.'));
 spot('Schilderij',616,96,157,102,()=>{s.balie.geheim=true;save();line('In de weerspiegeling van de brug staat mijn robotmuis in een roeiboot. Mysterie van de verdwenen kaas opgelost!')},'🐭');
 spot('Ordners',386,75,97,88,()=>line('Een hele map met als titel: Waarom we papierloos werken. Deel acht.'));
 spot('Raam',6,63,131,221,()=>kastFoto(close));
 draw()
}
function fase(){
 const d=s.balie;
 return [d.start,d.klok,d.spore,d.bon,d.rit,d.toegang,d.klaar,false].findIndex(x=>!x)
}
function deskTaak(){return ['Praat met sAArtje','Controleer de cameraklok','Vind de juiste opname','Haal de rittenlijst op','Koppel de rit aan de server','Bel de transportcentrale','Open de blauwe deur','Ga door de blauwe deur'][fase()]}
function deskTas(btn){
 btn('Pas',()=>line('Deze pas lag zaterdag onder een muis. Hoe kan de deur mij dan herkend hebben?'));
 if(s.balie.spore){icons.Beeld='M2 5H26V21H2ZM10 25H18M14 21V25M11 9L18 13L11 17Z';btn('Beeld',beeld)}
 if(s.balie.bon){icons.Bon=icons.Boek;btn('Bon',printer)}
}
function deskBoek(){
 const d=s.balie;
 const regels=['Za 10.26 • De paslezer meldt mijn naam bij de ingang.',d.klok&&'De camera loopt vier minuten achter op de paslezer.',d.spore&&'Beeld 10.22 • Een kar met een gele bliksem en mijn hoed.',d.bon&&'Opdracht van sAArtje • Zoek SRV-17 op de rittenlijst.',d.rit&&'Rit 63 • Gele bliksem • SRV-17 • Transport, toestel 263.',d.toegang&&'De kar gebruikte een leenpas. De blauwe deur is vrijgegeven.',d.klaar&&'De kar kwam leeg terug uit de kelder.'];
 panel('Mijn notitieboek','<p>'+regels.filter(Boolean).join('<br>')+'</p><small>Volgende stap</small><p>'+deskTaak()+'</p>',[['Foto serverkast',()=>kastFoto(deskBoek)],['Terug',close]],'Servicedesk • '+Number(!!d.geheim)+'/1 geheim')
}
function deskMenu(){
 panel('AchterhAAl','<p>Onderzoek de balie. Met de loep zie je alle klikplekken. Je aanwijzingen staan in het boek.</p><p>Hoor je niets? Kies Geluidstest om de piepjes en de stem te controleren.</p>',[['Geluidstest',geluidTest],['Opnieuw',()=>panel('Hoofdstuk 3 opnieuw?','<p>Je behoudt je voortgang in het bureau en op het plein.</p>',[['Annuleren',deskMenu],['Begin opnieuw',()=>{s.balie={};naarDesk()}]],'ICT-servicedesk')],['Verder spelen',close]],'De verdwenen server • Hoofdstuk 3')
}
function deskKaart(){
 panel('TerAAstad','<p>Je staat bij de ICT-servicedesk. Via de glazen deur op het plein kom je hier terug. Je aantekeningen blijven bewaard.</p>',[['Naar het plein',naarPlein],['Hier blijven',close]],'Bureau → Stadsplein → ICT-servicedesk')
}
function deskHint(){
 const d=s.balie,n=fase(),h=[
 ['Wie heeft de beelden gezien?','Ze staat achter de balie.','Klik op sAArtje.'],
 ['Niet alle klokken lopen gelijk.','Kijk boven de monitor.','Klik op de bewakingscamera aan de muur.'],
 ['Vergelijk de tijden van de camera en de paslezer.','De camera loopt vier minuten achter. Trek vier minuten af van 10.26.','Kies 10.22 op de monitor en klik op de gele bliksem op de kar.'],
 ['De lijst is al afgedrukt.','Kijk rechts op de balie.','Klik op de printer en kies Pak de lijst.'],
 ['Vergelijk de foto van de markt met het camerabeeld.','Zoek SRV-17 én een gele bliksem.','Open Bon en kies rit 63.'],
 ['Je hebt een toestelnummer gekregen.','Gebruik de rode telefoon en kijk in je boek.','Kies 2, 6, 3 en druk op Bellen.'],
 ['De toegang is vrijgegeven.','Kijk rechts van de printer.','Klik op de blauwe deur.'],
 ['Klik op de blauwe deur om het einde opnieuw te bekijken.']
 ][n];
 if(n!==d.stap){d.stap=n;d.tip=0}
 const i=d.tip;d.tip=Math.min(i+1,h.length-1);d.tips=(d.tips||0)+1;save();
 panel('Een tip van shAArlok','<p>'+h[i]+'</p>',[['Terug',close],...(i<h.length-1?[['Nog een tip',deskHint]]:[])],'Hint '+(i+1)+' van '+h.length);voice(h[i])
}
function saar(){
 if(s.balie.start)return line(['','Controleer de tijd op de camera boven de monitor.','Zoek het juiste beeld. Kijk ook naar het merkteken op het voertuig.','De rittenlijst ligt op de printer.','Het nummer op de marktfoto was SRV-17. Welk teken zag je op de kar?','Bel het toestel op de bon.','De blauwe deur is open. Ga jij voorop?','Ik blijf hier om de meldingen bij te houden.'][fase()],close,'sAArtje');
 dialogue([['sAArtje','Daar ben je! Ik zag je hoed op de beelden van zaterdag. Maar die hoed kwam amper boven de balie uit.'],['shAArlok','Ik ben dit weekend geen centimeter gekrompen. Hoe laat was dat?'],['sAArtje','De paslezer zegt 10.26 uur. Onze camera heeft een eigen klok. Die loopt sinds de stroomstoring verkeerd.'],['shAArlok','Dan vergelijk ik eerst de klokken. Anders zoek ik straks naar mezelf op het verkeerde tijdstip.']],()=>{s.balie.start=true;draw();close()})
}
function klok(){
 if(!s.balie.start)return saar();
 s.balie.klok=true;draw();
 panel('Twee klokken','<div class="logboek">NU • DEZELFDE MINUUT<br>Paslezer　　 08.24<br>Camera　　　 08.20</div><p>Sinds vrijdag is het verschil gelijk gebleven. Zaterdag ging de deur volgens de paslezer om <b>10.26 uur</b> open.</p><p>Welke tijd stond toen op de camera?</p>',[['Terug',close],['Naar de monitor',monitor]],'Camera 01 • Controle')
}
function monitor(){
 if(!s.balie.klok)return line('Ik wil eerst weten of de cameraklok klopt. Even naar de camera boven het scherm kijken.');
 panel('Kies een opname','<div class="logboek">Paslezer nu　08.24　 |　 Camera nu　08.20</div><p>De paslezer registreerde mijn naam zaterdag om <b>10.26 uur</b>. Welk beeld hoort daarbij?</p>',[['Terug',close],['10.26',()=>line('Een lege gang. De cameraklok loopt niet gelijk met de paslezer.',monitor)],['10.22',beeld],['10.30',()=>line('Nu komt de schoonmaker al terug. De klok van de camera loopt achter, dus ik moet eerder zoeken.',monitor)]],'Cameramonitor • Zaterdag')
}
function beeld(){
 panel('Wie draagt mijn hoed?','<div class="opname"><button aria-label="Hoed"></button><button aria-label="Lading"></button><button aria-label="Gele bliksem"></button></div><p id="bijschrift">Klik op het teken waaraan je deze kar kunt herkennen.</p>',[['Terug',close],['Andere tijd',monitor]],'Camera 01 • Za 10.22 • Ingang');
 shade.className='camera';
 const [hoed,kist,flits]=document.querySelectorAll('.opname button');
 hoed.onclick=()=>$('#bijschrift').textContent='Mijn reservehoed! Die heb ik vrijdag bij de garderobe laten liggen.';
 kist.onclick=()=>$('#bijschrift').textContent='Een server, maar het nummer zit aan de andere kant. Kijk onder de lading.';
 flits.onclick=()=>{s.balie.spore=true;draw();sound(780);line(s.balie.bon?'De gele bliksem staat ook op de rittenlijst.':'Een gele bliksem! Dat is een transportkar. Ik heb de rittenlijst voor je geprint.',close,'sAArtje')}
}
function printer(){
 const d=s.balie;
 if(!d.spore)return line('Een vel met de tekst: Deze pagina is opzettelijk leeg gelaten. Nou, dat is dan mislukt.');
 if(!d.bon)return panel('Een warme afdruk','<p class="note">Intern transport • Zaterdag</p><p>Zoek de kar van de camerabeelden én het nummer op de server van de marktfoto.</p>',[['Terug',close],['Pak de lijst',()=>{d.bon=true;draw();printer()}]],'Printer • Uitvoerlade');
 if(d.rit)return bon();
 panel('Welke rit hoort erbij?','<p>Marktfoto • <b>SRV-17</b>　 Camera • <b>gele bliksem</b></p><div class="lijst"><small>Rit　　 Tijd　　　 Nummer　　　 Teken</small></div>',[['Terug',close]],'Intern transport • Zaterdag');
 for(const [nr,tijd,id,teken] of [[61,'10.24','SRV-71','⚡ Gele bliksem'],[63,'10.26','SRV-17','⚡ Gele bliksem'],[67,'10.31','SRV-17','◆ Blauwe ruit']]){
 const b=document.createElement('button');b.innerHTML=[nr,tijd,id,teken].map(x=>'<span>'+x+'</span>').join('');
 b.onclick=()=>{if(nr!==63)return line(nr===61?'Het teken klopt. Vergelijk ook de laatste twee cijfers van het servernummer.':'Dit is dezelfde server, maar een andere kar. Kijk naar het teken op de zijkant.',printer);
 d.rit=true;draw();bon()};$('.lijst').append(b)}
}
function bon(){
 panel('Rit 63','<div class="logboek">10.26　SRV-17　Gele bliksem<br>Van　 Ingang<br>Naar　Overslagpunt B<br>Contact　Transport • toestel 263</div><p>Om 10.31 uur reed een andere kar met dezelfde server verder. Wie weet waarheen?</p>',[['Terug',close],['Naar de telefoon',centrale]],'Transportbon • Opgeslagen in je boek')
}
function centrale(){
 if(!s.balie.rit)return line('Eerst de juiste transportbon vinden. Anders bel ik straks weer de kantine.');
 if(s.balie.toegang)return line('Transport heeft de blauwe deur vrijgegeven.');
 panel('Intern bellen','<div class="toestel"><output aria-live="polite">– – –</output><div class="cijfers"></div></div><p id="belinfo">Voer het toestelnummer van de transportbon in.</p>',[['Terug',close],['Wis',()=>{nummer="";toon()}],['Bellen',bel]],'ICT-servicedesk • Telefoon');
 let nummer='';
 function toon(){$('output').textContent=nummer.padEnd(3,'–').split('').join(' ');$('#belinfo').textContent='Voer het toestelnummer van de transportbon in.'}
 for(const n of '1234567890'){const b=document.createElement('button');b.textContent=n;b.onclick=()=>{if(nummer.length<3){nummer+=n;sound(400+Number(n)*45);toon()}};$('.cijfers').append(b)}
 function bel(){
 if(nummer!=='263'){nummer='';toon();$('#belinfo').textContent='Geen verbinding. Kijk op de bon bij Contact en probeer opnieuw.';return}
 sound(630);dialogue([['sAArtje','Ik hoor de transportcentrale ook. De kar had een leenpas. In het systeem stond die nog op jouw naam!'],['shAArlok','Dus mijn eigen pas lag gewoon onder de muis. En die tweede kar met de blauwe ruit?'],['sAArtje','Die bracht de server naar de kelder. Transport geeft de blauwe deur nu voor ons vrij.']],()=>{s.balie.toegang=true;draw();close()})
 }
}
function blauweDeur(){
 if(!s.balie.toegang)return line('De deur zit dicht. Alleen de transportcentrale kan hem voor ons openen.');
 const d=s.balie;d.klaar=true;draw();sound(410);sound(650,.3,.2);
 panel('De lege kar','<div class="logboek">10.31　◆　SRV-17 naar kelder B<br>10.34　◆　Kar leeg terug<br>10.35　　 Licht in kelder B uit</div><p>Achter de deur klinkt een zacht gezoem. Dan schuift er een briefje onder de deur door.</p><p class="note">Laat het licht uit. Ik ben nog bezig.</p><small>Hoofdstuk 3 voltooid · Hints '+(d.tips||0)+' · Geheim '+Number(!!d.geheim)+'/1</small><p>Achter de blauwe deur loopt een trap naar beneden.</p>',[['Terug naar de balie',close],['Naar kelder B',()=>naarSlot(4)]],'De verdwenen server • ICT-servicedesk');voice('Laat het licht uit. Ik ben nog bezig. Wie zit daar beneden?')
}

function kastFoto(terug){
 panel('De lege serverkast','<img class="kastfoto" src="afbeeldingen/ictmcc.png" alt="Links achter het glas hangen losse kabels in een leeg serverrek.">',[['Terug',terug]],'Zaak 01 • Bewijsfoto van ICTMCC');
 shade.className='kastbeeld'
}
