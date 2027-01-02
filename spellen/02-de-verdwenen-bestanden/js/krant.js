// Locatie, opdracht, twee hints en eventueel een notitie voor het boek.
const stappen=[
 [0,'Neem de telefoon op','Het geluid komt van links.','Klik op de rode telefoon.'],
 [0,'Zoek de drukbon','Waar hangen mijn afspraken?','Klik op het prikbord achter shAArlok.'],
 [0,'Ga via de deur naar de redactie','Je hebt de bon bij je.','Klik op de deur links.','Drukbon • Editie 12, 20 pagina’s, vóór 12.00 uur.'],
 [1,'Praat met ReporterAA','Wie was als laatste bij de map?','Klik op ReporterAA.'],
 [1,'Onderzoek het notitieblok','Zoek de laatste wijziging.','Open het gele boek op het bureau.'],
 [1,'Bekijk de computer','Open het activiteitenlog.','Klik op het scherm met de gele map.'],
 [1,'Zet het log op volgorde','Begin bij de vroegste tijd.','Kies Opslaan, Verplaatsen en dan Openen.','09.14 • De archiefregel verplaatste de hele map.'],
 [2,'Raadpleeg sAArtje','Wie beheert het archief?','Klik op de robot met de roze headset.'],
 [2,'Controleer de archiefregel','Wanneer had de regel moeten lopen?','Klik op de kalender en kies Morgen.','De archiefregel liep een dag te vroeg.'],
 [2,'Zoek de juiste archieflade','Vergelijk jaar, aantal pagina’s en tijd.','Open de rode lade met 20 pagina’s van vandaag.'],
 [2,'Maak een veilige werkkopie','Gebruik de groene terminal links.','Kies Kopiëren en dan Redactie / Herstel.','Werkkopie • Archief 2027, 20 pagina’s. Origineel bewaard.'],
 [3,'Vraag CamerAA om hulp','Wie bewaart de originelen?','Klik op de robot met de koperen bril.'],
 [3,'Lees het rugnummer','Kijk naar het rode shirt.','Klik op het shirt met nummer 12.'],
 [3,'Zoek de juiste sportfoto','Vergelijk het nummer en de sport.','Kies op de lichtbak de voetballer met rugnummer 12.'],
 [3,'Herstel de fotokoppeling','Gebruik het paarse apparaat rechts.','Kies bij de scanner de originele foto van 3000 × 2000.','Sport.pdf • Originele foto van speler 12 gekoppeld.'],
 [4,'Controleer de drukproef','Begin bij het scherm met de kleuren.','Kies editie 12 met 20 pagina’s en een scherpe foto.'],
 [4,'Vraag de redactie om akkoord','De drukker wacht op een telefoontje.','Bel ReporterAA met de rode telefoon rechts.','ReporterAA heeft de drukproef goedgekeurd.'],
 [4,'Start de drukpers','Welke knop is groen?','Klik op de groene knop.'],
 [4,'Pak de eerste krant','Kijk onder de grote rollen.','Klik op de stapel papier onderaan de pers.','De eerste krant ligt klaar.']
];
function nodig(){zeg(s.opgelost?'De krant is al klaar. Ik kan hem onderaan openen.':'Eerst nog even dit. '+taak()+'.')}
function bon(){
 venster('TerAAkrant','<div class="papier"><b>DRUKBON　•　EDITIE 12</b><br>20 pagina’s　/　Vandaag vóór 12.00 uur<br>Laatste pagina　•　Sport.pdf<br>Vrijgave　•　ReporterAA</div>',[], 'Drukkerij • Opdracht 012')
}
function bureau(){
 plek('Telefoon',202,263,120,82,()=>{if(s.stap)return zeg('De drukker heeft inmiddels vier keer gebeld. Ik zal voorlopig maar niet opnemen.');
 praat([['ReporterAA','shAArlok, de schoolkrant is verdwenen! Ik open de map en er staat niets meer in.'],['shAArlok','Een krant zonder nieuws. Dat lijkt me op zich groot nieuws.'],['ReporterAA','Om twaalf uur begint de drukker aan de volgende opdracht. Jij hebt de drukbon nog. Kun je die meenemen?'],['shAArlok','Ik prik belangrijke papieren altijd op een veilige plek. Nu nog bedenken welke.']],()=>{verder(0);sluit()})});
 plek('Prikbord',361,52,318,80,()=>{
 if(!s.stap)return nodig();if(s.stap>1)return bon();
 venster('Drie briefjes','<p>Welke afspraak hoort bij de schoolkrant?</p><div class="lijst"></div>',[],'Prikbord');
 for(const [i,t] of ['08.00　Reparatie koffieautomaat','12.00　TerAAkrant • Drukbon 012','16.30　Vergadering van de kaascommissie'].entries())
 knop($('.lijst'),t,()=>{if(i!==1)return zeg('Dit is een andere afspraak. Ik zoek de drukbon.');verder(1);bon()})
 });
 plek('Voordeur',5,52,146,332,()=>s.stap<2?nodig():s.stap===2?overgang(2):ga(1));
 plek('shAArlok',403,134,193,179,()=>zeg('Waar ik mijn hoed heb gelaten? Dit keer zit hij op mijn eigen hoofd.'));
 plek('Zakhorloge',443,313,72,37,()=>geheim('Mijn horloge loopt weer! Onder het klepje zit een bedankbriefje van de horlogemaker.'));
 plek('Koffie',615,269,51,63,()=>zeg('De koffie is vers. De krant hopelijk straks ook.'));
 plek('Archiefkast',181,112,102,149,()=>zeg('De muis leest de krant van gisteren. Ze slaat het kaasnieuws nooit over.'))
}
function redactie(){
 plek('ReporterAA',131,93,193,228,()=>praat([['ReporterAA','Ik was om twaalf over negen klaar met Sport.pdf. Toen ben ik even naar de printer gelopen.'],['shAArlok','En toen je terugkwam?'],['ReporterAA','De map Editie 12 was weg. Ik heb de laatste wijzigingen opgeschreven in mijn gele boek.']],()=>{verder(3);sluit()}));
 plek('Notitieblok',425,326,135,76,()=>{
 if(s.stap<4)return nodig();verder(4);
 venster('De laatste wijziging','<div class="papier">09.10 • Sport.pdf opgeslagen<br>09.12 • Laatste controle klaar<br>09.16 • Redactiemap leeg!</div><p>Wat gebeurde er tussen de controle en het openen van de map? De computer houdt een logboek bij.</p>',[], 'ReporterAA • Werknotities')});
 plek('Computer',412,143,194,152,()=>{
 if(s.stap<5)return nodig();if(s.stap>6)return ga(2);
 venster('Redactie / Vandaag','<pre>Deze map is leeg.\nPrullenbak     0 bestanden\nActiviteiten   3 meldingen</pre><p>Welke gegevens vertellen wat er met de map is gebeurd?</p>',[['Terug',sluit],['Prullenbak',()=>zeg('Leeg. Misschien zijn de bestanden alleen verplaatst.')],['Activiteitenlog',()=>{verder(5);logboek([])}]],'Computer • Bestandsbeheer')});
 plek('Prullenmand',907,288,86,125,()=>geheim('Een afgekeurde kop. “Plaatselijke detective zoekt vergrootglas met vergrootglas.”'));
 plek('Printer',726,199,177,116,()=>zeg('Alleen een oude proefdruk. In de voettekst staat vorig jaar.'));
 plek('Klok',813,11,124,122,()=>zeg('Die klok staat stil. Gelukkig houd ik zelf de tijd bij.'));
 plek('Camera',259,276,66,65,()=>zeg('ReporterAA heeft zelfs een foto van haar eigen camera. Hoe heeft ze dat gedaan?'))
}
function logboek(rij){
 const acties=['09.10　Opslaan • Sport.pdf','09.14　Verplaatsen • Archiefregel','09.16　Openen • Redactie'];
 venster('Zet de meldingen op tijd','<p>Kies eerst de oudste melding.</p><div class="lijst"></div><small>Reeds gekozen</small><p>'+(rij.map(i=>acties[i].slice(0,5)).join(' → ')||'Nog geen meldingen')+'</p>',[['Terug',sluit]],'Activiteitenlog');
 for(const i of [1,2,0]){
 const b=knop($('.lijst'),acties[i],()=>{
 if(i!==rij.length)return zeg('Kijk nog eens naar de minuten. Er is een eerdere melding.',()=>logboek(rij));
 rij.push(i);toon();if(rij.length<3)return logboek(rij);
 praat([['shAArlok','Om veertien over negen heeft de archiefregel de map verplaatst. De prullenbak kon dus rustig leeg blijven.'],['ReporterAA','Dan moet je bij sAArtje zijn. Zij beheert het digitale archief.']],()=>overgang(6))
 });b.disabled=rij.includes(i)}
}
function archief(){
 plek('sAArtje',708,131,199,193,()=>praat([['sAArtje','Ik zie twee mappen met de naam Editie 12. Eén van vorig jaar en één van dit jaar.'],['shAArlok','Waarom is die van vandaag al opgeborgen?'],['sAArtje','De regel hoort pas de dag ná de druk te lopen. Kijk op mijn kalender. De laden eronder zijn de index van het archief.']],()=>{verder(7);sluit()}));
 plek('Kalender',334,62,132,174,()=>{
 if(s.stap<8)return nodig();
 venster('Een vakje verschoven','<pre>Drukdatum         Vandaag om 12.00\nArchiefregel      Vandaag om 09.14\nAfspraak          Eén dag na de druk</pre><p>Welke dag had de archiefregel moeten starten?</p>',[['Terug',sluit],['Vandaag',()=>zeg('Dan ligt de krant nog niet bij de drukker.')],['Morgen',()=>{verder(8);zeg('Precies. Ik zet de regel weer goed. Zoek jij de juiste lade? Op de drukbon staat het aantal pagina’s.',sluit,'sAArtje')}]],'Planning • Automatisch archiveren')});
 for(const [i,kleur] of ['Groene','Rode','Blauwe'].entries()){
 plek(kleur+' lade',463,264+i*43,129,39,()=>{
 if(s.stap<9)return nodig();
 const d=['2026 / Editie 12　•　16 pagina’s<br>Vorige winter','2027 / Editie 12　•　20 pagina’s<br>Vandaag 09.14　•　Sport.pdf aanwezig','2027 / Editie 11　•　20 pagina’s<br>Vorige maand'][i];
 venster('Archief / '+kleur.toLowerCase()+' lade','<div class="papier">'+d+'</div><p>Drukbon • Editie 12, 20 pagina’s, vandaag.</p>',[['Terug',sluit],['Selecteer map',()=>{if(i!==1)return zeg(i?'Het aantal pagina’s klopt, maar dit is de vorige editie.':'Dit is de wintereditie van vorig jaar. Die heeft maar zestien pagina’s.');verder(9);zeg('Gevonden! Ik gebruik de groene terminal om een werkkopie te maken.')}]],'Archiefindex')})}
 plek('Terminal',47,151,248,255,()=>{if(s.stap<10)return nodig();if(s.stap>10)return ga(3);
 venster('De originelen bewaren','<pre>Archief / 2027 / Editie 12\n20 pagina’s • 09.14</pre><p>Je wilt in een aparte map werken. De inhoud van het archief moet intact blijven.</p>',[['Terug',sluit],['Verplaatsen',()=>zeg('Dan is de originele map uit het archief weg. Ik wil het origineel bewaren.')],['Kopiëren',kopie]],'Terminal • Bestandsbeheer')});
 plek('Messing uil',630,220,66,87,()=>geheim('Onder de uil ligt een piepkleine bibliotheekpas op naam van Meneer Oehoe.'));
 plek('Rol papier',606,382,95,40,()=>zeg('Een handleiding om minder papier te gebruiken. Zes meter lang.'))
}
function kopie(){
 venster('Kies de doelmap','<div class="lijst"></div>',[],'Kopiëren • Kies een lege werkmap');
 ['Archief / 2027 / Editie 12　•　bron','Redactie / Herstel　•　leeg','Redactie / Vorige editie　•　16 bestanden'].forEach((t,i)=>knop($('.lijst'),t,()=>{
 if(i!==1)return zeg('Ik heb een lege werkmap nodig. Zo raken de twee edities niet door elkaar.',kopie);
 praat([['sAArtje','Twintig pagina’s gekopieerd. De originelen staan nog veilig in het archief. Maar kijk eens naar de melding op de laatste pagina.'],['shAArlok','“Foto niet gevonden.” Het bestand met de opmaak verwijst naar de oude locatie. Ik ga langs bij CamerAA.']],()=>overgang(10))
 }))
}
function foto(){
 plek('CamerAA',650,156,200,257,()=>praat([['CamerAA','Een sportfoto? Ik heb er vandaag drie gemaakt. De redactie wil de winnende voetballer.'],['shAArlok','Wat is zijn rugnummer?'],['CamerAA','Zijn shirt hangt hier te drogen. Kijk daarna op de lichtbak. De foto voor de krant moet minstens 2400 pixels breed zijn.']],()=>{verder(11);sluit()}));
 plek('Rood shirt',342,58,150,179,()=>{if(s.stap<12)return nodig();verder(12);zeg('Nummer twaalf. Dezelfde cijfers als de editie. Dat kan zelfs ik onthouden.')});
 plek('Lichtbak',249,245,316,110,()=>{
 if(s.stap<13)return nodig();
 venster('Welke foto hoort bij Sport.pdf?','<p>De redactie zoekt de voetballer met het nummer van het rode shirt.</p><div class="vak"></div>',[],'Lichtbak • Contactblad');
 ['🏀|Basketbal|Nummer 12','⚽|Voetbal|Nummer 21','⚽|Voetbal|Nummer 12'].forEach((x,i)=>{
 const b=knop($('.vak'),'',()=>{if(i!==2)return zeg(i?'De sport klopt. Lees het rugnummer van links naar rechts.':'Het nummer klopt, maar de winnaar speelde voetbal.');verder(13);zeg('Juist! Bij de paarse scanner staan twee versies. Kies de versie voor drukwerk.',sluit,'CamerAA')});
 const [ico,sport,nr]=x.split('|');b.innerHTML='<span style="font-size:38px">'+ico+'</span><b>'+sport+'</b>'+nr})
 });
 plek('Scanner',855,171,134,144,()=>{
 if(s.stap<14)return nodig();if(s.stap>14)return ga(4);
 venster('Koppel de foto opnieuw','<p>De foto moet minstens <b>2400 pixels breed</b> zijn. Het eerste getal is de breedte.</p><div class="lijst"></div>',[],'Sport.pdf • Foto ontbreekt');
 ['12_web.jpg　•　800 × 600','12_origineel.jpg　•　3000 × 2000','12_staand.jpg　•　1600 × 2600'].forEach((t,i)=>knop($('.lijst'),t,()=>{
 if(i!==1)return zeg(i?'De hoogte is groot genoeg. Kijk naar het eerste getal.':'Die versie is bedoeld voor een klein scherm. De drukker heeft meer pixels nodig.');
 praat([['CamerAA','De foto is gekoppeld. Ik heb de twintig pagina’s samen in één drukbestand gezet, met de foto erin.'],['shAArlok','Dan kan de foto onderweg niet meer verdwalen. Op naar de drukker!']],()=>overgang(14))}))
 });
 plek('Beker',497,54,76,113,()=>geheim('De eerste prijs voor de snelste sluitertijd. CamerAA staat er tot zijn eigen verbazing scherp op.'));
 plek('Camera op statief',25,150,160,169,()=>zeg('Het vogeltje is gevlogen. Er ligt nog één veertje achter de lens.'))
}
function pers(){
 plek('Kleurenscherm',64,160,140,104,()=>{
 if(s.stap<15)return nodig();if(s.stap>15)return zeg('Drukproef B is gecontroleerd. De sportfoto is scherp.');
 venster('Kies de juiste drukproef','<p>Vergelijk de drukbon met de drie proefbestanden.</p><div class="lijst"></div>',[],'Eindcontrole • Drukkerij');
 ['A　 Editie 12　•　16 pagina’s　•　foto scherp','B　 Editie 12　•　20 pagina’s　•　foto scherp','C　 Editie 12　•　20 pagina’s　•　foto ontbreekt'].forEach((t,i)=>knop($('.lijst'),t,()=>{
 if(i!==1)return zeg(i?'Hier ontbreekt de sportfoto nog.':'Zestien pagina’s? Dat is de oude wintereditie.');
 verder(15);zeg('Alles klopt. Ik bel ReporterAA voor het laatste akkoord.')}))
 });
 plek('Rode telefoon',923,103,71,172,()=>{
 if(s.stap<16)return nodig();if(s.stap>16)return zeg('De krant is goedgekeurd. Laat die pers maar draaien!',sluit,'ReporterAA');
 praat([['ReporterAA','Ik heb proef B voor me. Twintig pagina’s, de foto staat erin. En ik heb nog net een klein berichtje over jou kunnen toevoegen.'],['shAArlok','Zolang je mijn goede kant maar hebt gefotografeerd.'],['ReporterAA','Je stond met je rug naar de camera. De krant mag gedrukt worden!']],()=>{verder(16);sluit()})
 });
 plek('Groene knop',725,212,105,95,()=>{
 if(s.stap<17)return nodig();if(s.stap>17)return zeg('Eén oplage is genoeg. Straks moet ik zelf alle kranten bezorgen.');
 verder(17);for(let i=0;i<5;i++)toon(145+25*i,.2,i*.22);
 main.classList.add('druk');setTimeout(()=>main.classList.remove('druk'),1600);
 zeg('Hoor je dat? De eerste krant komt van de pers. Pak hem snel van de stapel!')
 });
 plek('Stapel kranten',459,335,295,89,()=>{if(s.stap<18)return nodig();s.stap=19;s.opgelost=true;teken();krant()});
 plek('Papieren vliegtuig',604,8,105,65,()=>geheim('Een gevouwen bestelling voor twintig peperkoeken. Dat is pas luchtpost.'));
 plek('Inktpotten',63,269,170,57,()=>zeg('Cyaan, magenta, geel en zwart. Vier potjes voor alle kleuren in de krant.'));
 plek('Drukrollen',368,122,299,180,()=>zeg('De rollen bekijk ik op afstand. Mijn jas heeft al genoeg kreukels.'))
}
function krant(){
 venster('TerAAkrant','<h2>Schoolkrant op tijd gered door shAArlok</h2><div class="kolom"><div><img src="afbeeldingen/redactie.png" alt="ReporterAA op de redactie"><p>Een archiefregel verplaatste de twintig pagina’s een dag te vroeg. Het team maakte een werkkopie en herstelde de sportfoto.</p></div><div><b>VAN ONZE VERSLAGGEVER</b><p>Om 11.58 uur rolde de eerste krant van de pers. “Eindelijk kan ik de krant lezen”, zei de inspecteur. Hij begon meteen op pagina drie, bij het artikel over zichzelf.</p><span class="stempel">ZAAK OPGELOST</span><p>'+s.geheim.length+'/5 geheimen　·　'+s.hints+' hints</p></div></div>',[['Rondkijken',sluit],['Afdrukken',()=>print()],['Opnieuw',reset],['Alle zaken',zaken]],'Editie 12　•　TerAAstad　•　20 pagina’s　•　11.58 uur','krant')
}
const kamers=[bureau,redactie,archief,foto,pers];
ga(s.plek);if(!s.started)start();else if(s.opgelost)krant()
