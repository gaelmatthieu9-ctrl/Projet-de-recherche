const DOCS={r:["Attestation de résidence","Justificatif de domicile"],n:["Acte de naissance","Déclaration"],m:["Certificat de bonne vie et mœurs","Photo"],t:["Certificat de nationalité","Acte de naissance"],a:["Acte de mariage","Déclaration des époux"],c:["Certificat de célibat","Justificatif de domicile"],d:["Acte de décès","Certificat médical de décès"]};
const $=s=>document.querySelector(s),P=new URLSearchParams(location.search);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const all=()=>get("demandes",[{ref:"DEM-000123",nom:"[Nom]",doc:"r",statut:"À compléter",motif:"Justificatif de domicile illisible.",paye:1},{ref:"DEM-000118",nom:"[Nom]",doc:"n",statut:"Disponible",paye:1}]);
const one=()=>all().find(d=>d.ref==P.get("ref"))||all()[0];
const save=d=>{const l=all(),i=l.findIndex(x=>x.ref==d.ref);i<0?l.unshift(d):l[i]=d;set("demandes",l)};
const badge=s=>`<span class="badge ${{Disponible:"ok","À compléter":"warn",Rejetée:"bad"}[s]||""}">${esc(s)}</span>`;