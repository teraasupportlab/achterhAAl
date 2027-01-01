const $=q=>document.querySelector(q),key='achterhaal.zaak'+zaak.nr+'.v1',paneel=$('article');
let s={gelezen:[],stap:0,tips:0},vorig=null;
try{Object.assign(s,JSON.parse(localStorage.getItem(key))||{})}catch{}
function bewaar(){try{localStorage.setItem(key,JSON.stringify(s))}catch{}}
function pas(){const z=Math.min(1,innerWidth/1000,innerHeight/500);$('main').style.transform='scale('+z+')';$('#frame').style.cssText='width:'+1000*z+'px;height:'+500*z+'px'}
onresize=pas;pas();$('h1').textContent=zaak.titel;$('header small').textContent='Zaak '+zaak.nr;
function knop(el,t,fn,cls=''){let b=document.createElement('button');b.textContent=t;b.onclick=fn;b.className=cls;el.append(b);return b}
function stopStem(){window.speechSynthesis?.cancel()}
function teken(i=null){
 stopStem();vorig=i;bewaar();$('aside').innerHTML='<div class="cover"></div>';
 zaak.bron.forEach(([naam],j)=>{let b=knop($('aside'),(j+1)+'   '+naam,()=>teken(j),j===i?'active':'');if(s.gelezen.includes(j))b.innerHTML+='<span>✓</span>'});
 $('footer').innerHTML='<small>'+s.gelezen.length+'/3 bronnen　·　'+s.stap+'/3 stappen　·　'+s.tips+' hints</small>';
 knop($('footer'),'Voorlezen',()=>{stopStem();if(!window.speechSynthesis)return;let u=new SpeechSynthesisUtterance(paneel.innerText.replaceAll('shAArlok','Sjarlok'));u.lang='nl-NL';speechSynthesis.speak(u)});
 knop($('footer'),'Opnieuw',reset);
 knop($('footer'),s.stap===3?'Eindrapport':s.gelezen.length===3?'Naar de vragen':'Opdracht',()=>teken(),'gold');
 if(i!==null){
 if(!s.gelezen.includes(i)){s.gelezen.push(i);return teken(i)}
 let [naam,tekst]=zaak.bron[i];
 paneel.innerHTML='<small>Bewijsstuk 0'+(i+1)+'</small><h2>'+naam+'</h2><p>'+tekst+'</p><div class="row"></div>';
 const n=zaak.bron.findIndex((a,k)=>!s.gelezen.includes(k));
 knop($('.row'),n>=0?'Volgend bewijsstuk →':s.stap===3?'Eindrapport':'Verder met het onderzoek →',()=>teken(n>=0?n:null))
 }else if(s.stap===3){
 paneel.innerHTML='<small>Eindrapport • Zaak '+zaak.nr+'</small><h2>'+zaak.titel+'</h2><p>'+zaak.einde+'</p><div class="stamp">OPGELOST</div><div class="row"></div>';
 knop($('.row'),'Alle zaken',()=>location.href='../../index.html')
 }else if(s.gelezen.length<3){
 paneel.innerHTML='<small>Opdracht van shAArlok</small><h2>'+zaak.kop+'</h2><p>'+zaak.intro+'</p><p>Onderzoek de drie bewijsstukken. Trek daarna je conclusie.</p><div class="row"></div>';
 knop($('.row'),'Onderzoek starten →',()=>teken(zaak.bron.findIndex((v,k)=>!s.gelezen.includes(k))))
 }else{
 const [vraag,keuzes,goed,hint]=zaak.vragen[s.stap];
 paneel.innerHTML='<small>Stap '+(s.stap+1)+' van 3</small><h2>'+vraag+'</h2><div id="opties"></div><p class="info" role="status"></p><div class="row"></div>';
 keuzes.forEach((antwoord,j)=>knop($('#opties'),antwoord,()=>{if(j!==goed){$('.info').textContent=hint;return}s.stap++;teken()}));
 knop($('.row'),'Hint',()=>{s.tips++;teken();$('.info').textContent=hint})
 }
 paneel.focus({preventScroll:true})
}
function reset(){stopStem();paneel.innerHTML='<small>Zaak '+zaak.nr+'</small><h2>Opnieuw beginnen?</h2><p>Je wist alleen de voortgang van deze zaak.</p><div class="row"></div>';knop($('.row'),'Annuleren',()=>teken(vorig));knop($('.row'),'Begin opnieuw',()=>{s={gelezen:[],stap:0,tips:0};teken()})}
window.addEventListener('pagehide',stopStem);teken()
