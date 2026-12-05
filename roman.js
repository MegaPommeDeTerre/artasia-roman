(function(){
var VOIX={
 "Draiden":{i:"DD",bg:"#10221c",d:true},
 "Maelis":{i:"MC",bg:"#1b1830"},
 "Maelia":{i:"MR",bg:"#2a1410"},
 "Monsieur":{i:"MM",bg:"#1a1916"},
 "Trame":{i:"T",bg:"#2a1022"}
};
var SERIF='"Palatino Linotype","Book Antiqua",Palatino,"URW Palladio L",Georgia,serif';
var CSS=
".ar{--or:#c9a227;--or-clair:#f3d36b;--or-pale:#f0e2b8;--encre:#e8e6df;--email:#0b0a08;--sourdine:rgba(232,230,223,.68);"+
"--filet:rgba(201,162,39,.75);--or22:rgba(201,162,39,.22);--or38:rgba(201,162,39,.38);--or55:rgba(201,162,39,.55);--or12:rgba(201,162,39,.12);"+
"color-scheme:dark;background:linear-gradient(180deg,#110f0b,#0b0a08);border:1px solid var(--or38);border-radius:2px;"+
"box-shadow:inset 0 0 0 1px #000,inset 0 0 0 2px var(--or12);padding:16px;color:var(--encre);font-family:"+SERIF+"}"+
".ar-tete{margin:0 0 2px;font-size:12px;letter-spacing:.06em;color:var(--sourdine)}"+
".ar-tete.c{font-size:17px;letter-spacing:.02em;color:var(--or-pale);margin:0 0 12px}"+
".ar-band{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:4px -16px 16px;padding:10px 18px;"+
"background:linear-gradient(180deg,#1c1810,#0b0a08);border-top:1px solid #000;border-bottom:1px solid #000;"+
"box-shadow:inset 0 -1px 0 var(--filet),inset 0 1px 0 var(--or22)}"+
".ar-band span:first-child{font-size:19px;letter-spacing:.02em;color:var(--or-clair);text-shadow:0 1px 2px #000}"+
".ar-band span:last-child{font-size:13px;color:var(--sourdine);white-space:nowrap}"+
".ar-nar{position:relative;margin:0 0 16px;padding:14px 18px;font-size:16px;line-height:1.75;color:var(--encre);"+
"background:linear-gradient(180deg,#130f0a,#0b0a08);border:1px solid var(--or55);border-radius:2px;"+
"box-shadow:inset 0 0 0 1px #000,inset 0 0 0 2px var(--or12),0 0 0 1px #000}"+
".ar-nar p{margin:0 0 10px}.ar-nar p:last-child{margin:0}"+
".ar-row{display:flex;gap:12px;align-items:flex-start;margin:0 0 14px}.ar-row.d{flex-direction:row-reverse}"+
".ar-pt{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;"+
"font-size:15px;letter-spacing:.04em;color:var(--or-clair);text-shadow:0 1px 1px #000;"+
"border:1px solid var(--or);box-shadow:0 0 0 1px #000,inset 0 0 0 2px rgba(0,0,0,.6),inset 0 0 0 3px var(--or22)}"+
".ar-bub{flex:1;padding:9px 14px;font-size:15px;line-height:1.6;color:var(--encre);"+
"background:linear-gradient(180deg,#130f0a,#0b0a08);border:1px solid var(--or22);border-radius:2px;box-shadow:inset 0 0 0 1px #000}"+
".ar-row.d .ar-bub{border-color:var(--or38);background:linear-gradient(180deg,#1a160e,#0d0b07)}"+
".ar-who{margin:0 0 3px;font-size:12px;letter-spacing:.04em;color:var(--or)}.ar-row.d .ar-who{text-align:right}"+
".ar-bar{margin-top:6px;padding-top:12px;border-top:1px solid var(--or22);display:flex;gap:8px;flex-wrap:wrap}"+
".ar button{display:inline-flex;align-items:center;gap:6px;padding:5px 14px;margin:0;font-family:"+SERIF+";font-size:13px;letter-spacing:.02em;"+
"color:var(--or-pale);background:linear-gradient(180deg,#1f1b12,#100e09);border:1px solid var(--or38);border-radius:2px;"+
"box-shadow:inset 0 1px 0 rgba(201,162,39,.08),0 0 0 1px #000;cursor:pointer;transition:border-color .12s,color .12s}"+
".ar button:hover{border-color:var(--or-clair);color:var(--or-clair)}"+
".ar button:focus-visible{outline:2px solid var(--or-clair);outline-offset:2px}"+
".ar button.p{color:#fff1c4;background:linear-gradient(180deg,#6b5418,#3a2d0c);border-color:var(--or);"+
"box-shadow:inset 0 1px 0 rgba(255,241,196,.25),0 0 0 1px #000;text-shadow:0 1px 1px #000}"+
".ar button.p:hover{border-color:var(--or-clair);box-shadow:inset 0 1px 0 rgba(255,241,196,.25),0 0 0 1px #000,0 0 8px rgba(201,162,39,.3)}"+
".ar-zone{margin-top:10px}.ar-zone textarea{width:100%;box-sizing:border-box;padding:8px 10px;font-family:"+SERIF+";font-size:14px;"+
"color:var(--encre);background:#0d0b07;border:1px solid var(--or22);border-radius:2px;resize:vertical}"+
".ar-zone textarea:focus{outline:none;border-color:var(--or-clair)}"+
".ar-cmds{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.ar-cmds button{font-size:12px;padding:4px 10px}"+
".ar-err{font-size:13px;color:#f08f7c;margin:4px 0 0}.ar-note{font-size:13px;color:var(--sourdine);margin:10px 0 0;font-style:italic}";

function voix(nom){
 for(var k in VOIX){if(nom.indexOf(k)===0)return VOIX[k];}
 var p=nom.split(/\s+/);
 return {i:(p[0][0]+(p[1]?p[1][0]:"")).toUpperCase(),bg:"#1a1916"};
}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
function propre(s){return s.replace(/\*\*|\*|_/g,"").trim();}

function render(root,txt,opt){
 opt=opt||{};
 root.classList.add("ar");
 if(!document.getElementById("ar-css")){var st=el("style");st.id="ar-css";st.textContent=CSS;document.head.appendChild(st);}
 var L=txt.replace(/\r/g,"").split("\n"),nar=null,para=[],m;
 function finPara(){if(para.length){if(!nar){nar=el("div","ar-nar");root.appendChild(nar);}nar.appendChild(el("p",null,propre(para.join(" "))));para=[];}}
 function coupe(){finPara();nar=null;}
 for(var i=0;i<L.length;i++){
  var l=L[i].trim();
  if(!l){finPara();continue;}
  if(m=l.match(/^###\s+(.*)$/)){
   coupe();var t=m[1].replace(/^\S*📍\S*\s*/u,"").replace("📍","").trim();
   var parts=t.split(/\s+—\s+/),b=el("div","ar-band");
   b.appendChild(el("span",null,parts[0]));if(parts[1])b.appendChild(el("span",null,parts.slice(1).join(" — ")));
   root.appendChild(b);continue;
  }
  if(m=l.match(/^(#{1,2})\s+(.*)$/)){coupe();root.appendChild(el("p","ar-tete"+(m[1]==="##"?" c":""),m[2]));continue;}
  if(m=l.match(/^\*\*(.+?)\s*—\s*\*\*$/)){
   coupe();var nom=m[1].trim(),v=voix(nom),rep=[];
   while(i+1<L.length&&L[i+1].trim()){i++;rep.push(L[i].trim());}
   var row=el("div","ar-row"+(v.d?" d":"")),pt=el("div","ar-pt",v.i);
   pt.style.background=v.bg;
   var bub=el("div","ar-bub");bub.appendChild(el("p","ar-who",nom));bub.appendChild(document.createTextNode(propre(rep.join(" "))));
   row.appendChild(pt);row.appendChild(bub);root.appendChild(row);continue;
  }
  para.push(l);
 }
 finPara();
 if(opt.boutons!==false)barre(root,opt);
}

function barre(root,opt){
 var note=el("p","ar-note"),bar=el("div","ar-bar"),zone=el("div","ar-zone");zone.style.display="none";
 function envoie(msg){if(opt.test){note.textContent="En jeu, ceci partirait comme ton message : « "+msg+" »";}else{sendPrompt(msg);}}
 var bc=el("button","p","Continuer le récit"),bi=el("button",null,"Intervenir");
 bc.onclick=function(){envoie(opt.continuer||"Continue.");};
 bi.onclick=function(){zone.style.display=zone.style.display==="none"?"block":"none";};
 bar.appendChild(bc);bar.appendChild(bi);
 var tx=el("textarea");tx.rows=2;tx.placeholder="Draiden fait ou dit…";
 var err=el("p","ar-err","Écris d'abord ton intervention.");err.style.display="none";
 tx.oninput=function(){err.style.display="none";};
 var cm=el("div","ar-cmds");
 [["Rayer","(raye : )"],["Je reprends la main","(je reprends la main)"],["Hors scène","( )"]].forEach(function(c){
  var b=el("button",null,c[0]);b.onclick=function(){tx.value=c[1];err.style.display="none";tx.focus();};cm.appendChild(b);});
 var go=el("button",null,"Envoyer");go.style.marginLeft="auto";
 go.onclick=function(){var v=tx.value.trim();if(!v){err.style.display="block";return;}envoie(v);};
 cm.appendChild(go);zone.appendChild(tx);zone.appendChild(err);zone.appendChild(cm);
 root.appendChild(bar);root.appendChild(zone);root.appendChild(note);
}
window.ArtasiaRoman={render:render,VOIX:VOIX};
})();
