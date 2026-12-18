const ministries=[
{id:"defence",en:"Ministry of Defence",ne:"रक्षा मन्त्रालय",icon:"🛡️",group:"Prime Minister",groupNe:"प्रधानमन्त्री",joint:false},
{id:"finance",en:"Ministry of Finance",ne:"अर्थ मन्त्रालय",icon:"💰",group:"Finance Minister",groupNe:"अर्थमन्त्री",joint:false},
{id:"foreign",en:"Ministry of Foreign Affairs",ne:"परराष्ट्र मन्त्रालय",icon:"🌐",group:"Foreign Affairs Minister",groupNe:"परराष्ट्रमन्त्री",joint:false},
{id:"energy",en:"Ministry of Energy, Water Resources and Irrigation",ne:"ऊर्जा, जलस्रोत तथा सिँचाइ मन्त्रालय",icon:"⚡",group:"Energy Minister",groupNe:"ऊर्जामन्त्री",joint:false},
{id:"home",en:"Ministry of Home Affairs",ne:"गृह मन्त्रालय",icon:"🏛️",group:"Home Affairs Minister",groupNe:"गृहमन्त्री",joint:false},
{id:"law",en:"Ministry of Law, Justice and Parliamentary Affairs",ne:"कानून, न्याय तथा संसदीय मामिला मन्त्रालय",icon:"⚖️",group:"Law Minister",groupNe:"कानूनमन्त्री",joint:false},
{id:"physical",en:"Ministry of Physical Infrastructure and Transport",ne:"भौतिक पूर्वाधार तथा यातायात मन्त्रालय",icon:"🛣️",group:"Joint portfolio with Urban Development",groupNe:"सहरी विकाससँग संयुक्त जिम्मेवारी",joint:true},
{id:"urban",en:"Ministry of Urban Development",ne:"सहरी विकास मन्त्रालय",icon:"🏙️",group:"Joint portfolio with Physical Infrastructure and Transport",groupNe:"भौतिक पूर्वाधार तथा यातायातसँग संयुक्त जिम्मेवारी",joint:true},
{id:"science",en:"Ministry of Science, Technology and Innovation",ne:"विज्ञान, प्रविधि तथा नवप्रवर्तन मन्त्रालय",icon:"🔬",group:"Science, Technology and Innovation Minister",groupNe:"विज्ञान, प्रविधि तथा नवप्रवर्तनमन्त्री",joint:false},
{id:"women",en:"Ministry of Women, Children and Senior Citizens",ne:"महिला, बालबालिका तथा ज्येष्ठ नागरिक मन्त्रालय",icon:"👥",group:"Women, Children and Senior Citizens Minister",groupNe:"महिला, बालबालिका तथा ज्येष्ठ नागरिकमन्त्री",joint:false},
{id:"federal",en:"Ministry of Federal Affairs and General Administration",ne:"सङ्घीय मामिला तथा सामान्य प्रशासन मन्त्रालय",icon:"🏢",group:"Joint portfolio with Land Management, Cooperatives and Poverty Alleviation",groupNe:"भूमि व्यवस्था, सहकारी तथा गरिबी निवारणसँग संयुक्त जिम्मेवारी",joint:true},
{id:"land",en:"Ministry of Land Management, Cooperatives and Poverty Alleviation",ne:"भूमि व्यवस्था, सहकारी तथा गरिबी निवारण मन्त्रालय",icon:"🌱",group:"Joint portfolio with Federal Affairs and General Administration",groupNe:"सङ्घीय मामिला तथा सामान्य प्रशासनसँग संयुक्त जिम्मेवारी",joint:true},
{id:"health",en:"Ministry of Health and Population",ne:"स्वास्थ्य तथा जनसङ्ख्या मन्त्रालय",icon:"✚",group:"Joint portfolio with Water Supply",groupNe:"खानेपानीसँग संयुक्त जिम्मेवारी",joint:true},
{id:"water",en:"Ministry of Water Supply",ne:"खानेपानी मन्त्रालय",icon:"💧",group:"Joint portfolio with Health and Population",groupNe:"स्वास्थ्य तथा जनसङ्ख्यासँग संयुक्त जिम्मेवारी",joint:true},
{id:"education",en:"Ministry of Education, Science and Technology",ne:"शिक्षा, विज्ञान तथा प्रविधि मन्त्रालय",icon:"🎓",group:"Joint portfolio with Youth and Sports",groupNe:"युवा तथा खेलकुदसँग संयुक्त जिम्मेवारी",joint:true},
{id:"youth",en:"Ministry of Youth and Sports",ne:"युवा तथा खेलकुद मन्त्रालय",icon:"🏅",group:"Joint portfolio with Education, Science and Technology",groupNe:"शिक्षा, विज्ञान तथा प्रविधिसँग संयुक्त जिम्मेवारी",joint:true},
{id:"culture",en:"Ministry of Culture, Tourism and Civil Aviation",ne:"संस्कृति, पर्यटन तथा नागरिक उड्डयन मन्त्रालय",icon:"🏔️",group:"Culture, Tourism and Civil Aviation Minister",groupNe:"संस्कृति, पर्यटन तथा नागरिक उड्डयनमन्त्री",joint:false},
{id:"communication",en:"Ministry of Communication and Information Technology",ne:"सञ्चार तथा सूचना प्रविधि मन्त्रालय",icon:"📡",group:"Communication and Information Technology Minister",groupNe:"सञ्चार तथा सूचना प्रविधिमन्त्री",joint:false},
{id:"agriculture",en:"Ministry of Agriculture and Livestock Development",ne:"कृषि तथा पशुपन्छी विकास मन्त्रालय",icon:"🌾",group:"Agriculture and Livestock Development Minister",groupNe:"कृषि तथा पशुपन्छी विकासमन्त्री",joint:false},
{id:"industry",en:"Ministry of Industry, Commerce and Supplies",ne:"उद्योग, वाणिज्य तथा आपूर्ति मन्त्रालय",icon:"🏭",group:"Industry, Commerce and Supplies Minister",groupNe:"उद्योग, वाणिज्य तथा आपूर्तिमन्त्री",joint:false},
{id:"labour",en:"Ministry of Labour, Employment and Social Security",ne:"श्रम, रोजगार तथा सामाजिक सुरक्षा मन्त्रालय",icon:"🧰",group:"Labour, Employment and Social Security Minister",groupNe:"श्रम, रोजगार तथा सामाजिक सुरक्षामन्त्री",joint:false}
];
let lang="en",selected=null,filter="";
const stage=document.getElementById("ministryStage"),nodes=document.getElementById("ministryNodes"),mobile=document.getElementById("ministryMobileList"),lines=document.getElementById("ministryLines");
const tx=(en,ne)=>lang==="ne"?ne:en;
function label(m){return lang==="ne"?m.ne:m.en}
function nodeMarkup(m){return `<span class="node-emblem" aria-hidden="true">${m.icon}</span><span class="node-name">${label(m)}</span>${m.joint?`<span class="node-joint">${tx("Joint portfolio","संयुक्त जिम्मेवारी")}</span>`:""}`}
function showDetail(m){selected=m.id;document.querySelectorAll(".ministry-node").forEach(n=>n.classList.toggle("selected",n.dataset.id===selected));const d=document.getElementById("ministryDetail");d.innerHTML=`<h3>${label(m)}</h3><p>${tx("Portfolio allocation:","कार्यविभाजन:")} ${lang==="ne"?m.groupNe:m.group}</p><span class="detail-meta">${m.joint?tx("Shared ministerial responsibility","संयुक्त मन्त्रीस्तरीय जिम्मेवारी"):tx("Separate portfolio listing","छुट्टै कार्यक्षेत्र")}</span>`}
function render(){
 const shown=ministries.filter(m=>(m.en+" "+m.ne+" "+m.group+" "+m.groupNe).toLowerCase().includes(filter));
 document.getElementById("ministryCount").textContent=ministries.length;
 nodes.innerHTML="";mobile.innerHTML="";lines.innerHTML="";
 const cx=500,cy=425,rx=405,ry=345;
 shown.forEach((m,i)=>{
  const angle=(-Math.PI/2)+(2*Math.PI*i/shown.length),x=cx+Math.cos(angle)*rx,y=cy+Math.sin(angle)*ry;
  const line=document.createElementNS("http://www.w3.org/2000/svg","line");line.setAttribute("x1",cx);line.setAttribute("y1",cy);line.setAttribute("x2",x);line.setAttribute("y2",y);lines.appendChild(line);
  const make=()=>{const b=document.createElement("button");b.type="button";b.className="ministry-node";b.dataset.id=m.id;b.setAttribute("aria-label",label(m));b.innerHTML=nodeMarkup(m);b.addEventListener("click",()=>showDetail(m));return b};
  const desktop=make();desktop.style.left=(x/10)+"%";desktop.style.top=(y/8.5)+"%";nodes.appendChild(desktop);mobile.appendChild(make());
 });
 if(!shown.length){mobile.innerHTML=`<p class="empty-state">${tx("No matching ministries found.","मिल्दो मन्त्रालय भेटिएन।")}</p>`;stage.style.display="none"}else{stage.style.display=""}
 if(selected){const match=shown.find(m=>m.id===selected);if(match)showDetail(match);else{selected=null;document.getElementById("ministryDetail").innerHTML=`<div class="detail-placeholder"><span>◎</span><p>${tx("Select a ministry in the diagram to view its details.","विवरण हेर्न चित्रमा कुनै मन्त्रालय छान्नुहोस्।")}</p></div>`}} 
}
function setLanguage(){document.documentElement.lang=lang;document.querySelectorAll("[data-en][data-ne]").forEach(el=>el.textContent=el.dataset[lang]);document.getElementById("ministryLanguage").textContent=lang==="en"?"नेपाली":"English";document.getElementById("ministrySearch").placeholder=tx("Search ministries...","मन्त्रालय खोज्नुहोस्...");render()}
document.getElementById("ministryLanguage").addEventListener("click",()=>{lang=lang==="en"?"ne":"en";setLanguage()});
document.getElementById("ministrySearch").addEventListener("input",e=>{filter=e.target.value.trim().toLowerCase();render()});
document.getElementById("footerYear").textContent=new Date().getFullYear();
render();
