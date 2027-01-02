function ontgrendel(){try{ctx=RobotSpraak.open()}catch{}}
document.addEventListener('click',()=>{if(!s.mute)ontgrendel()},true);
function stop(){RobotSpraak.stop();document.getElementById('spraakstatus')?.remove()}
function melding(t){
 if(shade.hidden)return;
 let el=$('#spraakstatus');if(!el){el=document.createElement('span');el.id='spraakstatus';el.role='status';$('h1').append(el)}
 el.textContent=t
}
function voorbereid(){
 if(s.mute)return;
 RobotSpraak.vooraf('shAArlok');
 if(s.laat===4)RobotSpraak.vooraf('CamerAA');
 else if(s.plein&&!s.desk&&!s.route)RobotSpraak.vooraf('ReporterAA');
 else if(!s.call||s.route||s.desk)RobotSpraak.vooraf('sAArtje')
}
function voice(t,who='shAArlok'){
 stop();if(s.mute)return;
 RobotSpraak.spreek(who,t,fase=>melding({
  laden:who+' laden…',speelt:'▶ '+who,klaar:'✓ '+who,
  fout:location.protocol==='file:'?'Open via GitHub Pages':'Stem niet geladen · probeer opnieuw'
 }[fase]))
}
function geluidTest(){
 stop();s.mute=false;ontgrendel();draw();
 const tests={
 shAArlok:'Hallo, ik ben shAArlok. Er wacht een nieuwe zaak!',
 sAArtje:'Hallo, ik ben sAArtje van de ICT-servicedesk. Kan ik je helpen?',
 ReporterAA:'Hier is ReporterAA, live vanaf het stadsplein.',
 CamerAA:'Ik ben CamerAA. Houd het licht nog even uit. Mijn foto is bijna klaar!'
 };
 panel('Geluid testen','<p>Kies een robot om de stem te horen. De eerste keer kan het laden even duren.</p><p>Hoor je ook de twee piepjes niet? Controleer het volume en het geluid van dit tabblad.</p>',[['Terug',close],...Object.entries(tests).map(([naam,t])=>[naam,()=>voice(t,naam)])],'sprAAk • Vier robotstemmen');
 sound(520,.27);sound(780,.3,.2);voice(tests.shAArlok)
}
