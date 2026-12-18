const grid=document.getElementById("serviceGrid");
const filters=document.getElementById("categoryFilters");
const search=document.getElementById("searchInput");
const dialog=document.getElementById("serviceDialog");
const dialogContent=document.getElementById("dialogContent");
let activeCategory="All",query="";
const categories=["All",...new Set(SERVICES.map(s=>s.category))];
document.getElementById("serviceCount").textContent=SERVICES.length;
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderFilters(){filters.innerHTML="";categories.forEach(category=>{const b=document.createElement("button");b.type="button";b.className="category-btn"+(activeCategory===category?" active":"");b.textContent=category;b.addEventListener("click",()=>{activeCategory=category;renderFilters();renderServices()});filters.appendChild(b)})}
function renderServices(){const list=SERVICES.filter(s=>(activeCategory==="All"||s.category===activeCategory)&&(`${s.name} ${s.category} ${s.summary} ${s.description}`.toLowerCase().includes(query)));grid.innerHTML="";list.forEach(s=>{const card=document.createElement("button");card.type="button";card.className="service-card";card.innerHTML=`<div class="card-top"><span class="service-icon">${escapeHtml(s.icon)}</span><span class="tag">${escapeHtml(s.category)}</span></div><h3>${escapeHtml(s.name)}</h3><p>${escapeHtml(s.summary)}</p><div class="card-meta">VIEW SERVICE DETAILS <span class="arrow">↗</span></div>`;card.addEventListener("click",()=>openService(s.id));grid.appendChild(card)});document.getElementById("emptyState").hidden=list.length!==0;document.getElementById("resultsLabel").textContent=`Showing ${list.length} of ${SERVICES.length} services`}
function openService(id){const s=SERVICES.find(x=>x.id===id);if(!s)return;dialogContent.innerHTML=`<div class="dialog-category">${escapeHtml(s.category)}</div><h2>${escapeHtml(s.name)}</h2><p class="dialog-desc">${escapeHtml(s.description)}</p><div class="detail-block"><h3>Before you start</h3><ul>${s.requirements.map(x=>`<li>${escapeHtml(x)}</li>`).join("")}</ul></div><div class="detail-block"><h3>Suggested steps</h3><ol>${s.steps.map(x=>`<li>${escapeHtml(x)}</li>`).join("")}</ol></div><a class="official-link" href="${s.url}" target="_blank" rel="noopener noreferrer">Visit ${escapeHtml(s.urlLabel)} ↗</a><p class="source-note">External link opens an official government website. This directory is independent and does not process applications.</p>`;dialog.showModal()}
search.addEventListener("input",()=>{query=search.value.trim().toLowerCase();renderServices()});
document.querySelectorAll("[data-search]").forEach(b=>b.addEventListener("click",()=>{search.value=b.dataset.search;query=search.value.toLowerCase();renderServices();document.getElementById("services").scrollIntoView({behavior:"smooth"})}));
document.getElementById("clearFilters").addEventListener("click",()=>{activeCategory="All";query="";search.value="";renderFilters();renderServices()});
document.getElementById("dialogClose").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
document.getElementById("languageButton").addEventListener("click",()=>alert("Nepali language support is planned for a future version."));
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search.focus()}});
renderFilters();renderServices();