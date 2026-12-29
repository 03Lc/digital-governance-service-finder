const grid=document.getElementById("serviceGrid"),filters=document.getElementById("categoryFilters"),search=document.getElementById("searchInput"),dialog=document.getElementById("serviceDialog"),dialogContent=document.getElementById("dialogContent");
let lang=localStorage.getItem("govfind-language")||"en",activeCategory="All",query="";
const t=(en,ne)=>lang==="ne"?ne:en,field=v=>typeof v==="object"?v[lang]:v;
const categories=["All",...new Set(SERVICES.map(s=>s.category.en))];
// Build bilingual searchable text once instead of serializing every service on each keystroke.
const SERVICE_SEARCH_INDEX=SERVICES.map(s=>JSON.stringify(s).toLocaleLowerCase());
const nepCategories={"All":"सबै","Identity & travel":"पहिचान तथा यात्रा","Tax & revenue":"कर तथा राजस्व","Transport":"यातायात","Business":"व्यवसाय","Education":"शिक्षा","Local services":"स्थानीय सेवा"};
const tasks=[
{id:"passport",short:"Passport Services",shortNe:"राहदानी सेवा",description:"Information about applying for or renewing a passport.",descriptionNe:"राहदानी बनाउन वा नवीकरण गर्न आवश्यक जानकारी।",icon:"📕"},
{id:"national-id",short:"National Identity Card (NID)",shortNe:"राष्ट्रिय परिचयपत्र",description:"Find information about National Identity Card.",descriptionNe:"राष्ट्रिय परिचयपत्रसम्बन्धी जानकारी पाउनुहोस्।",icon:"🪪"},
{id:"driving-licence",short:"Driving Licence Services",shortNe:"सवारी चालक अनुमतिपत्र",description:"Learn about driving licence applications and renewals.",descriptionNe:"सवारी चालक अनुमतिपत्र आवेदन र नवीकरणबारे जान्नुहोस्।",icon:"🚘"},
{id:"pan",short:"PAN / Tax",shortNe:"PAN / कर",description:"Information about PAN and taxpayer services.",descriptionNe:"PAN तथा करदाताका सेवाबारे जानकारी।",icon:"💰"},
{id:"citizenship-info",short:"Citizenship",shortNe:"नागरिकता",description:"Apply for and learn about citizenship services.",descriptionNe:"नागरिकता सेवाका लागि प्रक्रिया र जानकारी।",icon:"🏠"},
{id:"local-government",short:"Local Services",shortNe:"स्थानीय सेवा",description:"Find local government services in your area.",descriptionNe:"आफ्नो क्षेत्रका स्थानीय सरकारी सेवाहरू खोज्नुहोस्।",icon:"🏛️"}
]
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderTasks(){
 const el=document.getElementById("taskGrid");
 el.innerHTML="";
 tasks.forEach((task,index)=>{
  const b=document.createElement("button");
  b.className="task-card task-card-"+(index+1);
  b.type="button";
  b.setAttribute("aria-label",t(task.short,task.shortNe));
  b.innerHTML='<span class="task-art"><img src="assets/service-icons/'+task.id+'.svg?v=1.9.8-traditional" alt="" loading="lazy" decoding="async"><span class="task-icon-fallback" aria-hidden="true">'+task.icon+'</span></span><span class="task-label">'+escapeHtml(t(task.short,task.shortNe))+'</span><span class="task-description">'+escapeHtml(t(task.description,task.descriptionNe))+'</span><span class="task-arrow" aria-hidden="true">→</span>';
  const art=b.querySelector(".task-art img");
  if(art)art.addEventListener("error",()=>b.classList.add("art-fallback"));
  b.addEventListener("click",()=>openService(task.id));
  el.appendChild(b);
 });
}
function renderFilters(){filters.innerHTML="";categories.forEach(cat=>{const b=document.createElement("button");b.type="button";b.className="category-btn"+(activeCategory===cat?" active":"");b.textContent=lang==="ne"?(nepCategories[cat]||cat):cat;b.addEventListener("click",()=>{activeCategory=cat;renderFilters();renderServices();});filters.appendChild(b);});}
function renderServices(){
 const list=SERVICES.filter((s,i)=>(activeCategory==="All"||s.category.en===activeCategory)&&SERVICE_SEARCH_INDEX[i].includes(query));
 const hooks={
  passport:["Your next trip starts here","तपाईंको अर्को यात्रा यहीँबाट"],
  "national-id":["Your identity, made simpler","तपाईंको परिचय, अझ सहज"],
  pan:["Tax matters, made clearer","करसम्बन्धी जानकारी अब स्पष्ट"],
  "driving-licence":["Ready to get on the road?","सडक यात्राका लागि तयार?"],
  "company-registration":["Turn an idea into a business","विचारलाई व्यवसायमा बदल्नुहोस्"],
  "public-procurement":["Find the right public notices","सार्वजनिक सूचना सजिलै खोज्नुहोस्"],
  "citizenship-info":["Know the process before you go","जानुअघि प्रक्रिया बुझ्नुहोस्"],
  education:["Your education info, in one place","शिक्षासम्बन्धी जानकारी एकै ठाउँमा"],
  "local-government":["Your local services start here","स्थानीय सेवा यहीँबाट सुरु"]
 };
 grid.innerHTML="";
 list.forEach(s=>{
  const card=document.createElement("button");card.type="button";card.className="service-card";card.dataset.service=s.id;card.setAttribute("aria-label",field(s.name)+" — "+t("Open service guide","सेवा मार्गदर्शिका खोल्नुहोस्"));
  const hook=hooks[s.id]||["A clearer way to get started","सुरु गर्न अझ सहज तरिका"];
  const media=typeof SERVICE_MEDIA!=="undefined"?SERVICE_MEDIA[s.id]:null;
  const art=media
   ?'<div class="service-card-arch service-card-photo-arch"><img class="service-card-art-fallback" src="'+escapeHtml(media.fallback)+'" alt="" aria-hidden="true"><img class="service-card-photo" src="'+escapeHtml(media.src)+'" alt="'+escapeHtml(field(media.alt))+'" loading="lazy" decoding="async" referrerpolicy="no-referrer"></div>'
   :'<div class="service-card-arch"><span class="service-icon" aria-hidden="true">'+s.icon+'</span></div>';
  card.innerHTML=art+'<div class="card-body"><span class="service-kicker">'+t("YOUR SERVICE GUIDE","सेवा मार्गदर्शिका")+'</span><h3>'+escapeHtml(field(s.name))+'</h3><p class="service-summary">'+escapeHtml(field(s.summary))+'</p><div class="card-meta">'+t("EXPLORE THE GUIDE","विवरण हेर्नुहोस्")+' <span aria-hidden="true">→</span></div></div>';
  const photo=card.querySelector(".service-card-photo");
  if(photo)photo.addEventListener("error",()=>card.classList.add("media-fallback"));
  card.addEventListener("click",()=>openService(s.id));grid.appendChild(card);
 });
 document.getElementById("serviceCount").textContent=SERVICES.length;document.getElementById("emptyState").hidden=list.length!==0;
 document.getElementById("resultsLabel").textContent=lang==="ne"?list.length+" / "+SERVICES.length+" सेवा":"Showing "+list.length+" of "+SERVICES.length+" services";
 document.getElementById("emptyState").querySelector("h3").textContent=t("No services found","कुनै सेवा भेटिएन");
 document.getElementById("emptyState").querySelector("p").textContent=t("Try another keyword or category.","अर्को शब्द वा श्रेणी प्रयोग गर्नुहोस्।");
 document.getElementById("clearFilters").textContent=t("Clear filters","फिल्टर हटाउनुहोस्");
}
function openService(id){const s=SERVICES.find(x=>x.id===id);if(!s)return;dialogContent.dataset.service=id;dialogContent.innerHTML='<div class="dialog-service-icon">' + s.icon + '</div><div class="dialog-category">'+escapeHtml(field(s.category))+'</div><h2>'+escapeHtml(field(s.name))+'</h2><p class="dialog-desc">'+escapeHtml(field(s.description))+'</p><div class="detail-block"><h3>'+t("Before you start","सुरु गर्नुअघि")+'</h3><ul>'+s.requirements[lang].map(x=>'<li>'+escapeHtml(x)+'</li>').join("")+'</ul></div><div class="detail-block"><h3>'+t("Suggested steps","सुझाव गरिएका चरणहरू")+'</h3><ol>'+s.steps[lang].map(x=>'<li>'+escapeHtml(x)+'</li>').join("")+'</ol></div><a class="official-link" href="'+escapeHtml(s.actionUrl||s.url)+'"'+(s.actionUrl==="#locations"?"":" target=\"_blank\" rel=\"noopener noreferrer\"")+'>'+t(s.actionLabel?.[lang]||"Open this service","सम्बन्धित सेवा खोल्नुहोस्")+' ↗</a><p class="source-note">'+t("Confirm current details with the official authority. GovFind Nepal is an independent project.","हालको विवरण आधिकारिक निकायसँग पुष्टि गर्नुहोस्। GovFind Nepal स्वतन्त्र परियोजना हो।")+'</p>';dialog.showModal();}
function renderMinistries(){
 const el=document.getElementById("ministryGrid"),map=document.getElementById("governmentMap"),svg=document.getElementById("governmentConnectors"),q=(document.getElementById("ministrySearch").value||"").trim().toLowerCase(),detail=document.getElementById("ministryDetail");
 const icons={opmcm:"🏛️",finance:"💰",industry:"🏭",energy:"⚡",law:"⚖️",agriculture:"🌱",home:"🛡️",foreign:"🌐",infrastructure:"🛣️",land:"🗺️",women:"🤝",youth:"🎓",defence:"🛡️",science:"🔬",education:"📚",communication:"📡",culture:"🎭",health:"🏥"};
 const shortNames={opmcm:["Prime Minister's Office","प्रधानमन्त्री कार्यालय"],finance:["Finance","अर्थ"],industry:["Industry & Commerce","उद्योग तथा वाणिज्य"],energy:["Energy & Water","ऊर्जा तथा जलस्रोत"],law:["Law & Justice","कानून तथा न्याय"],agriculture:["Agriculture & Forests","कृषि तथा वन"],home:["Home Affairs","गृह"],foreign:["Foreign Affairs","परराष्ट्र"],infrastructure:["Infrastructure","पूर्वाधार"],land:["Land & Federal Affairs","भूमि तथा संघीय मामिला"],women:["Women & Social Security","महिला तथा सामाजिक सुरक्षा"],youth:["Youth & Labour","युवा तथा श्रम"],defence:["Defence","रक्षा"],science:["Science & Technology","विज्ञान तथा प्रविधि"],education:["Education & Sports","शिक्षा तथा खेलकुद"],communication:["Information & Communication","सूचना तथा सञ्चार"],culture:["Culture & Tourism","संस्कृति तथा पर्यटन"],health:["Health","स्वास्थ्य"]};
 const palette=["#62b6ff","#f5bd62","#67d5b2","#c19aff","#ff8e9c","#a5d66d","#78c9e8","#f19ac2","#9baaff"];
 const list=MINISTRIES.filter(m=>(m.en+" "+m.ne+" "+m.scope+" "+m.scopeNe).toLowerCase().includes(q)),total=MINISTRIES.length;
 const outer=list.filter((_,i)=>i%3===0),inner=list.filter((_,i)=>i%3!==0),positions=[];
 list.forEach((m,i)=>{const ring=i%3===0?"outer":"inner",items=ring==="outer"?outer:inner,index=items.indexOf(m),angle=(-90+(360/items.length)*index)*(Math.PI/180),rx=ring==="outer"?43:29,ry=ring==="outer"?40:27;positions.push({m,x:50+Math.cos(angle)*rx,y:50+Math.sin(angle)*ry,ring,color:palette[i%palette.length]});});
 el.innerHTML=positions.map(({m,x,y,color})=>{const names=shortNames[m.id]||[m.en,m.ne];return '<a class="ministry-node" href="'+escapeHtml(m.url)+'" target="_blank" rel="noopener noreferrer" title="'+escapeHtml(m.en)+'" style="--x:'+x+'%;--y:'+y+'%;--node-accent:'+color+'" aria-label="'+escapeHtml(lang==="ne"?m.ne:m.en)+' — '+t("Open official ministry website","आधिकारिक मन्त्रालय वेबसाइट खोल्नुहोस्")+'"><span class="node-icon" aria-hidden="true">'+(icons[m.id]||"🏛️")+'</span><span class="node-name">'+escapeHtml(lang==="ne"?names[1]:names[0])+'</span><span class="node-scope">'+escapeHtml(lang==="ne"?(m.scopeNe||m.scope):(m.scope||m.scopeNe||""))+'</span><span class="node-hint">'+t("Official website","आधिकारिक वेबसाइट")+' ↗</span></a>';}).join("");
 svg.innerHTML='<circle class="orbit orbit-outer" cx="50%" cy="50%" r="40%"/><circle class="orbit orbit-inner" cx="50%" cy="50%" r="27%"/>'+positions.map(p=>'<line class="connector '+p.ring+'" x1="50%" y1="50%" x2="'+p.x+'%" y2="'+p.y+'%" style="stroke:'+p.color+';opacity:.5"/>').join("");

 document.getElementById("ministryCount").textContent=list.length+" / "+total+" "+t("institutions","निकाय");
 map.classList.toggle("filtered",!!q);
 if(!list.length){detail.innerHTML='<div class="detail-placeholder"><span>⌕</span><div><strong>'+t("No institutions found","कुनै निकाय भेटिएन")+'</strong><p>'+t("Try a different name or responsibility.","अर्को नाम वा जिम्मेवारीबाट खोज्नुहोस्।")+'</p></div></div>';}
 else if(!detail.querySelector(".selected-institution")){detail.innerHTML='<div class="detail-placeholder"><span>👆</span><div><strong>'+t("Tap an institution","निकाय छान्नुहोस्")+'</strong><p>'+t("Every ministry card opens its official website directly.","हरेक मन्त्रालय कार्डले सिधै आधिकारिक वेबसाइट खोल्छ।")+'</p></div></div>';}
}


const DISTRICTS={
"Koshi":["Bhojpur","Dhankuta","Ilam","Jhapa","Khotang","Morang","Okhaldhunga","Panchthar","Sankhuwasabha","Solukhumbu","Sunsari","Taplejung","Terhathum","Udayapur"],
"Madhesh":["Bara","Dhanusha","Mahottari","Parsa","Rautahat","Saptari","Sarlahi","Siraha"],
"Bagmati":["Bhaktapur","Chitwan","Dhading","Dolakha","Kathmandu","Kavrepalanchok","Lalitpur","Makwanpur","Nuwakot","Ramechhap","Rasuwa","Sindhuli","Sindhupalchok"],
"Gandaki":["Baglung","Gorkha","Kaski","Lamjung","Manang","Mustang","Myagdi","Nawalpur","Parbat","Syangja","Tanahun"],
"Lumbini":["Arghakhanchi","Banke","Bardiya","Dang","Eastern Rukum","Gulmi","Kapilvastu","Parasi","Palpa","Pyuthan","Rolpa","Rupandehi"],
"Karnali":["Dailekh","Dolpa","Humla","Jajarkot","Jumla","Kalikot","Mugu","Salyan","Surkhet","Western Rukum"],
"Sudurpashchim":["Achham","Baitadi","Bajhang","Bajura","Dadeldhura","Darchula","Doti","Kailali","Kanchanpur"]
};
const PROVINCE_NE={"Koshi":"कोशी","Madhesh":"मधेश","Bagmati":"बागमती","Gandaki":"गण्डकी","Lumbini":"लुम्बिनी","Karnali":"कर्णाली","Sudurpashchim":"सुदूरपश्चिम"};
const DISTRICT_NE={"Kaski":"कास्की","Kathmandu":"काठमाडौं","Lalitpur":"ललितपुर","Bhaktapur":"भक्तपुर","Chitwan":"चितवन","Baglung":"बागलुङ","Gorkha":"गोरखा","Lamjung":"लमजुङ","Tanahun":"तनहुँ","Parbat":"पर्वत","Syangja":"स्याङ्जा","Myagdi":"म्याग्दी","Mustang":"मुस्ताङ","Manang":"मनाङ","Nawalpur":"नवलपुर","Morang":"मोरङ","Jhapa":"झापा","Sunsari":"सुनसरी","Rupandehi":"रुपन्देही","Banke":"बाँके","Dang":"दाङ","Kailali":"कैलाली","Kanchanpur":"कञ्चनपुर","Surkhet":"सुर्खेत"};
const PROVINCE_LICENCE={"Koshi":"https://edlvrs.koshi.gov.np/","Madhesh":"https://edlvrs.madhesh.gov.np/","Bagmati":"https://edlvrs.bagamati.gov.np/","Gandaki":"https://edlvrs.gandaki.gov.np/","Lumbini":"https://edlvrs.lumbini.gov.np/","Karnali":"https://edlvrs.karnali.gov.np/","Sudurpashchim":"https://edlvrs.sudurpashchim.gov.np/"};
const provinceSelect=document.getElementById("provinceSelect"),districtSelect=document.getElementById("districtSelect"),locationResults=document.getElementById("locationResults");
function fillSelect(el,items,placeholder){el.innerHTML='<option value="">'+placeholder+'</option>'+items.map(x=>'<option value="'+escapeHtml(x)+'">'+escapeHtml(lang==="ne"?(PROVINCE_NE[x]||DISTRICT_NE[x]||x):x)+'</option>').join("");}
function renderLocation(){const province=provinceSelect.value,district=districtSelect.value;if(!province||!district){locationResults.innerHTML='<div class="location-placeholder"><span>⌖</span><p>'+t("Select your province and district to see relevant offices.","सम्बन्धित कार्यालय हेर्न प्रदेश र जिल्ला छान्नुहोस्।")+'</p></div>';return;}
const daoName="District Administration Office, "+district;
const daoUrl=district==="Kaski"?"https://daokaski.moha.gov.np/en/services":"https://www.moha.gov.np/en/office-directory";
const daoMap="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(daoName+" Nepal");
const licenceUrl=PROVINCE_LICENCE[province];
const transportMap="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent("Transport Management Office "+district+" Nepal");
const kaskiExtra=district==="Kaski"?'<p class="office-contact">'+t("Passport section: 061-455936 · Citizenship records: 061-455075 · Pokhara-7, Pardi","राहदानी शाखा: 061-455936 · नागरिकता अभिलेख: 061-455075 · पोखरा-७, पार्दी")+'</p><a class="office-link" href="https://daokaski.moha.gov.np/en/page/ra-hatha-na-sama-bna-thha-sa-va" target="_blank" rel="noopener noreferrer">'+t("Kaski DAO passport service information","कास्की जिल्ला प्रशासन कार्यालयको राहदानी सेवा विवरण")+' ↗</a>':"";
locationResults.innerHTML='<article class="office-card"><div class="office-card-head"><span class="office-icon">🏢</span><span class="office-type">'+t("DISTRICT ADMINISTRATION","जिल्ला प्रशासन")+'</span></div><h3>'+t(daoName,"जिल्ला प्रशासन कार्यालय, "+(DISTRICT_NE[district]||district))+'</h3><p>'+t("For citizenship, passport enrolment guidance and other district-level administration services.","नागरिकता, राहदानी दर्ता तथा जिल्ला-स्तरीय प्रशासनिक सेवाका लागि।")+'</p>'+kaskiExtra+'<div class="office-actions"><a class="office-link primary" href="'+daoUrl+'" target="_blank" rel="noopener noreferrer">'+t(district==="Kaski"?"Open Kaski office service information":"Open official Home Affairs office directory","आधिकारिक गृह मन्त्रालयको कार्यालय निर्देशिका खोल्नुहोस्")+' ↗</a><a class="office-link" href="'+daoMap+'" target="_blank" rel="noopener noreferrer">'+t("Find on map","नक्सामा खोज्नुहोस्")+' ↗</a></div></article><article class="office-card"><div class="office-card-head"><span class="office-icon">🚘</span><span class="office-type">'+t("TRANSPORT / LICENCE","यातायात / अनुमतिपत्र")+'</span></div><h3>'+t("Driving licence — "+province+" Province",province+" प्रदेशको सवारी चालक अनुमतिपत्र")+'</h3><p>'+t("Open the official provincial driving-licence portal. Select the service and office available for your district inside that portal.","आधिकारिक प्रदेशस्तरीय चालक अनुमतिपत्र पोर्टल खोल्नुहोस्। त्यहाँ आफ्नो जिल्लाका लागि उपलब्ध सेवा र कार्यालय छान्नुहोस्।")+'</p><div class="office-actions"><a class="office-link primary" href="'+licenceUrl+'" target="_blank" rel="noopener noreferrer">'+t("Open "+province+" licence portal","प्रदेशको लाइसेन्स पोर्टल खोल्नुहोस्")+' ↗</a><a class="office-link" href="'+transportMap+'" target="_blank" rel="noopener noreferrer">'+t("Find transport office on map","यातायात कार्यालय नक्सामा खोज्नुहोस्")+' ↗</a></div></article><article class="office-card"><div class="office-card-head"><span class="office-icon">🏘️</span><span class="office-type">'+t("LOCAL GOVERNMENT","स्थानीय तह")+'</span></div><h3>'+t("Municipality / rural municipality","नगरपालिका / गाउँपालिका") +'</h3><p>'+t("Use the official Local Level Contact directory to find your municipality website, email and phone by district.","जिल्लाअनुसार आफ्नो पालिकाको वेबसाइट, इमेल र फोन खोज्न आधिकारिक स्थानीय तह सम्पर्क निर्देशिका प्रयोग गर्नुहोस्।")+'</p><div class="office-actions"><a class="office-link primary" href="https://mofaga.gov.np/local-contact" target="_blank" rel="noopener noreferrer">'+t("Find local government by district","जिल्लाअनुसार स्थानीय तह खोज्नुहोस्")+' ↗</a><a class="office-link" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent("Municipality office "+district+" Nepal")+'" target="_blank" rel="noopener noreferrer">'+t("Find on map","नक्सामा खोज्नुहोस्")+' ↗</a></div></article>';
}
Object.keys(DISTRICTS).forEach(p=>{const o=document.createElement("option");o.value=p;o.textContent=lang==="ne"?PROVINCE_NE[p]:p;provinceSelect.appendChild(o);});
provinceSelect.addEventListener("change",()=>{const p=provinceSelect.value;fillSelect(districtSelect,p?DISTRICTS[p]:[],t("Choose district","जिल्ला छान्नुहोस्"));districtSelect.disabled=!p;renderLocation();});
districtSelect.addEventListener("change",renderLocation);

function renderLanguage(){document.documentElement.lang=lang;const chosenProvince=provinceSelect.value,chosenDistrict=districtSelect.value;fillSelect(provinceSelect,Object.keys(DISTRICTS),t("Choose province","प्रदेश छान्नुहोस्"));provinceSelect.value=chosenProvince;fillSelect(districtSelect,chosenProvince?DISTRICTS[chosenProvince]:[],t("Choose district","जिल्ला छान्नुहोस्"));districtSelect.disabled=!chosenProvince;districtSelect.value=chosenDistrict;document.getElementById("languageButton").innerHTML=lang==="en"?"<strong>EN</strong><span aria-hidden=\"true\">|</span><span>नेपाली</span>":"<span>EN</span><span aria-hidden=\"true\">|</span><strong>नेपाली</strong>";document.getElementById("languageButton").setAttribute("aria-label",t("Switch language to Nepali","Switch language to English"));document.querySelectorAll("[data-en][data-ne]").forEach(el=>el.innerHTML=el.dataset[lang]);search.placeholder=t("Search services in English or नेपाली...","अङ्ग्रेजी वा नेपालीमा सेवा खोज्नुहोस्...");document.getElementById("ministrySearch").placeholder=t("Search ministries or responsibilities...","मन्त्रालय वा जिम्मेवारी खोज्नुहोस्...");renderTasks();renderFilters();renderServices();renderMinistries();if(provinceSelect.value){fillSelect(districtSelect,DISTRICTS[provinceSelect.value],t("Choose district","जिल्ला छान्नुहोस्"));districtSelect.disabled=false;}renderLocation();}
document.getElementById("heroSearchForm").addEventListener("submit",e=>{e.preventDefault();query=search.value.trim().toLowerCase();renderServices();document.getElementById("services").scrollIntoView({behavior:"smooth"});});
search.addEventListener("input",()=>{query=search.value.trim().toLowerCase();renderServices();});document.querySelectorAll("[data-search]").forEach(b=>b.addEventListener("click",()=>{search.value=b.dataset.search;query=search.value.toLowerCase();renderServices();document.getElementById("services").scrollIntoView({behavior:"smooth"});}));document.getElementById("ministrySearch").addEventListener("input",renderMinistries);
document.getElementById("clearFilters").addEventListener("click",()=>{activeCategory="All";query="";search.value="";renderFilters();renderServices();});
document.getElementById("dialogClose").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
document.getElementById("languageButton").addEventListener("click",()=>{lang=lang==="en"?"ne":"en";localStorage.setItem("govfind-language",lang);renderLanguage();});
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search.focus();}});
document.getElementById("footerYear").textContent=new Date().getFullYear();renderLanguage();