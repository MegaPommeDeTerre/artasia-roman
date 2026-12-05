(function(){
var VOIX={
 "Draiden":{i:"DD",bg:"#E1F5EE",fg:"#085041",d:true},
 "Maelis":{i:"MC",bg:"#EEEDFE",fg:"#3C3489"},
 "Maelia":{i:"MR",bg:"#FAECE7",fg:"#712B13"},
 "Monsieur":{i:"MM",bg:"#F1EFE8",fg:"#444441"},
 "Trame":{i:"T",bg:"#FBEAF0",fg:"#72243E"}
};
var CSS=".ar-band{background:#444441;color:#F1EFE8;border-radius:8px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;margin:0 0 14px;font-weight:500;font-size:15px}"+
".ar-band span:last-child{color:#D3D1C7;font-weight:400;font-size:13px}"+
".ar-tete{font-size:12px;color:var(--text-secondary);margin:0 0 6px}"+
".ar-nar{background:var(--surface-2);border:0.5px solid var(--border-strong);border-radius:12px;padding:12px 18px;margin:0 0 14px;font-family:var(--font-voice);font-size:16px;line-height:1.7}"+
".ar-nar p{margin:0 0 8px}.ar-nar p:last-child{margin:0}"+
".ar-row{display:flex;gap:12px;align-items:flex-start;margin:0 0 14px}.ar-row.d{flex-direction:row-reverse}"+
".ar-pt{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:500;font-size:14px;flex-shrink:0}"+
".ar-bub{flex:1;background:var(--surface-2);border:0.5px solid var(--border);border-radius:12px;padding:10px 14px;font-size:15px;line-height:1.6}"+
".ar-row.d .ar-bub{background:var(--bg-neutral)}"+
".ar-who{font-size:12px;color:var(--text-secondary);margin:0 0 4px}.ar-row.d .ar-who{text-align:right}"+
".ar-bar{border-top:0.5px solid var(--border);padding-top:12px;display:flex;gap:8px;flex-wrap:wrap}"+
".ar-zone{margin-top:10px}.ar-zone textarea{width:100%;box-sizing:border-box}"+
".ar-cmds{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.ar-cmds button{font-size:13px;padding:4px 10px}"+
".ar-err{font-size:13px;color:var(--text-danger);margin:4px 0 0}.ar-note{font-size:13px;color:var(--text-secondary);margin:10px 0 0}";

function voix(nom){
 for(var k in VOIX){if(nom.indexOf(k)===0)return VOIX[k];}
 var p=nom.split(/\s+/);
 return {i:(p[0][0]+(p[1]?p[1][0]:"")).toUpperCase(),bg:"#F1EFE8",fg:"#444441"};
}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
function propre(s){return s.replace(/\*\*|\*|_/g,"").trim();}

function render(root,txt,opt){
 opt=opt||{};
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
  if(m=l.match(/^#{1,2}\s+(.*)$/)){coupe();root.appendChild(el("p","ar-tete",m[1]));continue;}
  if(m=l.match(/^\*\*(.+?)\s*—\s*\*\*$/)){
   coupe();var nom=m[1].trim(),v=voix(nom),rep=[];
   while(i+1<L.length&&L[i+1].trim()){i++;rep.push(L[i].trim());}
   var row=el("div","ar-row"+(v.d?" d":"")),pt=el("div","ar-pt",v.i);
   pt.style.background=v.bg;pt.style.color=v.fg;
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
 var bc=el("button",null,"Continuer le récit"),bi=el("button",null,"Intervenir");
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
