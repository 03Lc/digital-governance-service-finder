// Federal ministry structure based on Schedule 1 of the Government of Nepal
// (Allocation of Business) Rules, 2083. Includes the Office of the PM and Council
// of Ministers in the 18-body total. This page shows institutions, not individual
// minister assignments.
const ministries=[
{id:"opmcm",en:"Office of the Prime Minister and Council of Ministers",ne:"प्रधानमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",icon:"🏛️",scope:"Government coordination, Cabinet decisions, national policy coordination and e-governance functions.",scopeNe:"सरकारको समन्वय, मन्त्रिपरिषद्का निर्णय, राष्ट्रिय नीति समन्वय तथा विद्युतीय शासनसम्बन्धी काम।"},
{id:"finance",en:"Ministry of Finance",ne:"अर्थ मन्त्रालय",icon:"💰",scope:"Public finance, budget, revenue and economic management.",scopeNe:"सार्वजनिक वित्त, बजेट, राजस्व तथा आर्थिक व्यवस्थापन।"},
{id:"industry",en:"Ministry of Industry, Commerce and Supplies",ne:"उद्योग, वाणिज्य तथा आपूर्ति मन्त्रालय",icon:"🏭",scope:"Industry development, commerce, trade and supply-related policy.",scopeNe:"औद्योगिक विकास, वाणिज्य, व्यापार तथा आपूर्तिसम्बन्धी नीति।"},
{id:"energy",en:"Ministry of Energy, Water Resources and Irrigation",ne:"ऊर्जा, जलस्रोत तथा सिँचाइ मन्त्रालय",icon:"⚡",scope:"Energy development, water resources and irrigation policy.",scopeNe:"ऊर्जा विकास, जलस्रोत तथा सिँचाइसम्बन्धी नीति।"},
{id:"law",en:"Ministry of Law, Justice and Parliamentary Affairs",ne:"कानून, न्याय तथा संसदीय मामिला मन्त्रालय",icon:"⚖️",scope:"Legal affairs, justice-sector coordination and parliamentary matters.",scopeNe:"कानुनी मामिला, न्याय क्षेत्रको समन्वय तथा संसदीय मामिला।"},
{id:"agriculture",en:"Ministry of Agriculture, Forest and Environment",ne:"कृषि, वन तथा वातावरण मन्त्रालय",icon:"🌱",scope:"Agriculture, forests, biodiversity and environmental policy.",scopeNe:"कृषि, वन, जैविक विविधता तथा वातावरणसम्बन्धी नीति।"},
{id:"home",en:"Ministry of Home Affairs",ne:"गृह मन्त्रालय",icon:"🏠",scope:"Internal administration, public security and disaster-related coordination.",scopeNe:"आन्तरिक प्रशासन, सार्वजनिक सुरक्षा तथा विपद्सम्बन्धी समन्वय।"},
{id:"foreign",en:"Ministry of Foreign Affairs",ne:"परराष्ट्र मन्त्रालय",icon:"🌐",scope:"Foreign relations, diplomacy and consular affairs.",scopeNe:"वैदेशिक सम्बन्ध, कूटनीति तथा कन्सुलर मामिला।"},
{id:"infrastructure",en:"Ministry of Infrastructure Development",ne:"पूर्वाधार विकास मन्त्रालय",icon:"🛣️",scope:"Integrated infrastructure, construction, urban development and water-supply functions under the restructured portfolio.",scopeNe:"पुनर्संरचित कार्यक्षेत्रअन्तर्गत एकीकृत पूर्वाधार, निर्माण, सहरी विकास तथा खानेपानीसम्बन्धी काम।"},
{id:"land",en:"Ministry of Land Management, Cooperatives, Federal Affairs and General Administration",ne:"भूमि व्यवस्था, सहकारी, संघीय मामिला तथा सामान्य प्रशासन मन्त्रालय",icon:"🏢",scope:"Land management, cooperatives, federal affairs and general administration.",scopeNe:"भूमि व्यवस्था, सहकारी, संघीय मामिला तथा सामान्य प्रशासन।"},
{id:"women",en:"Ministry of Women, Children, Gender and Sexual Minorities, and Social Security",ne:"महिला, बालबालिका, लैङ्गिक तथा यौनिक अल्पसङ्ख्यक र सामाजिक सुरक्षा मन्त्रालय",icon:"🤝",scope:"Women and children's affairs, gender and sexual-minority inclusion, and social security.",scopeNe:"महिला तथा बालबालिका, लैङ्गिक तथा यौनिक अल्पसङ्ख्यकको समावेशिता र सामाजिक सुरक्षा।"},
{id:"youth",en:"Ministry of Youth, Labour and Employment",ne:"युवा, श्रम तथा रोजगार मन्त्रालय",icon:"🧰",scope:"Youth affairs, labour policy, employment and workforce matters.",scopeNe:"युवा मामिला, श्रम नीति, रोजगार तथा श्रमशक्तिसम्बन्धी विषय।"},
{id:"defence",en:"Ministry of Defence",ne:"रक्षा मन्त्रालय",icon:"🛡️",scope:"National defence policy and related administration.",scopeNe:"राष्ट्रिय रक्षा नीति तथा सम्बन्धित प्रशासन।"},
{id:"science",en:"Ministry of Science, Technology and Innovation",ne:"विज्ञान, प्रविधि तथा नवप्रवर्तन मन्त्रालय",icon:"🔬",scope:"Science, technology, research and innovation policy.",scopeNe:"विज्ञान, प्रविधि, अनुसन्धान तथा नवप्रवर्तनसम्बन्धी नीति।"},
{id:"education",en:"Ministry of Education and Sports",ne:"शिक्षा तथा खेलकुद मन्त्रालय",icon:"🎓",scope:"Education policy, learning institutions and sports development.",scopeNe:"शिक्षा नीति, शैक्षिक संस्था तथा खेलकुद विकास।"},
{id:"communication",en:"Ministry of Information and Communication",ne:"सूचना तथा सञ्चार मन्त्रालय",icon:"📡",scope:"Information, communication, media and related public policy.",scopeNe:"सूचना, सञ्चार, सञ्चारमाध्यम तथा सम्बन्धित सार्वजनिक नीति।"},
{id:"culture",en:"Ministry of Culture, Tourism and Civil Aviation",ne:"संस्कृति, पर्यटन तथा नागरिक उड्डयन मन्त्रालय",icon:"🏔️",scope:"Culture, tourism promotion and civil aviation policy.",scopeNe:"संस्कृति, पर्यटन प्रवर्द्धन तथा नागरिक उड्डयन नीति।"},
{id:"health",en:"Ministry of Health and Food Hygiene",ne:"स्वास्थ्य तथा खाद्य स्वच्छता मन्त्रालय",icon:"✚",scope:"Public health, healthcare services and food hygiene.",scopeNe:"जनस्वास्थ्य, स्वास्थ्य सेवा तथा खाद्य स्वच्छता।"}
];
let lang="en",selected=null,filter="";
const stage=document.getElementById("ministryStage"),nodes=document.getElementById("ministryNodes"),mobile=document.getElementById("ministryMobileList"),lines=document.getElementById("ministryLines");
const tx=(en,ne)=>lang==="ne"?ne:en;
const label=m=>lang==="ne"?m.ne:m.en;
function nodeMarkup(m){return '<span class="node-emblem" aria-hidden="true">'+m.icon+'</span><span class="node-name">'+label(m)+'</span>';}
function showDetail(m){selected=m.id;document.querySelectorAll(".ministry-node").forEach(n=>n.classList.toggle("selected",n.dataset.id===selected));const d=document.getElementById("ministryDetail");d.innerHTML='<h3>'+label(m)+'</h3><p>'+tx("Main area of responsibility:","मुख्य जिम्मेवारी:")+' '+(lang==="ne"?m.scopeNe:m.scope)+'</p><span class="detail-meta">'+tx("Federal government institution","संघीय सरकारी निकाय")+'</span>';}
function render(){
 const shown=ministries.filter(m=>(m.en+" "+m.ne+" "+m.scope+" "+m.scopeNe).toLowerCase().includes(filter));
 document.getElementById("ministryCount").textContent=ministries.length;
 nodes.innerHTML="";mobile.innerHTML="";lines.innerHTML="";
 const cx=500,cy=425,rx=405,ry=345;
 shown.forEach((m,i)=>{
  const angle=(-Math.PI/2)+(2*Math.PI*i/shown.length),x=cx+Math.cos(angle)*rx,y=cy+Math.sin(angle)*ry;
  const line=document.createElementNS("http://www.w3.org/2000/svg","line");line.setAttribute("x1",cx);line.setAttribute("y1",cy);line.setAttribute("x2",x);line.setAttribute("y2",y);lines.appendChild(line);
  const make=()=>{const b=document.createElement("button");b.type="button";b.className="ministry-node";b.dataset.id=m.id;b.setAttribute("aria-label",label(m));b.innerHTML=nodeMarkup(m);b.addEventListener("click",()=>showDetail(m));return b;};
  const desktop=make();desktop.style.left=(x/10)+"%";desktop.style.top=(y/8.5)+"%";nodes.appendChild(desktop);mobile.appendChild(make());
 });
 if(!shown.length){mobile.innerHTML='<p class="empty-state">'+tx("No matching ministries found.","मिल्दो मन्त्रालय भेटिएन।")+'</p>';stage.style.display="none";}else stage.style.display="";
 if(selected){const match=shown.find(m=>m.id===selected);if(match)showDetail(match);else{selected=null;document.getElementById("ministryDetail").innerHTML='<div class="detail-placeholder"><span>◎</span><p>'+tx("Select a ministry in the diagram to view its details.","विवरण हेर्न चित्रमा कुनै मन्त्रालय छान्नुहोस्।")+'</p></div>';}}
}
function setLanguage(){document.documentElement.lang=lang;document.querySelectorAll("[data-en][data-ne]").forEach(el=>el.textContent=el.dataset[lang]);document.getElementById("ministryLanguage").textContent=lang==="en"?"नेपाली":"English";document.getElementById("ministrySearch").placeholder=tx("Search ministries...","मन्त्रालय खोज्नुहोस्...");render();}
document.getElementById("ministryLanguage").addEventListener("click",()=>{lang=lang==="en"?"ne":"en";setLanguage();});
document.getElementById("ministrySearch").addEventListener("input",e=>{filter=e.target.value.trim().toLowerCase();render();});
document.getElementById("footerYear").textContent=new Date().getFullYear();
render();
