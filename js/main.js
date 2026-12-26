const translations = {
  ml: {
    topNote:"നിങ്ങളുടെ നാടിന്റെ വാർത്തകൾ",navHome:"ഹോം",navLatest:"പുതിയ വാർത്തകൾ",navCategories:"വിഭാഗങ്ങൾ",navAbout:"ഞങ്ങളെക്കുറിച്ച്",
    breaking:"പ്രധാന വാർത്ത",breakingDefault:"തിരൂരിലെയും പരിസര പ്രദേശങ്ങളിലെയും വാർത്തകൾ ഇവിടെ വായിക്കാം.",
    heroEyebrow:"നിങ്ങളുടെ നാട്ടിൽ നിന്ന്, നിങ്ങൾക്കായി",heroTitle:"തിരൂരിന്റെ<br><em>ഓരോ വാർത്തയും.</em>",
    heroDescription:"തിരൂരിലെയും സമീപ പ്രദേശങ്ങളിലെയും വിശ്വസനീയമായ പ്രാദേശിക വാർത്തകൾ ഒരിടത്ത്.",readNews:"വാർത്തകൾ വായിക്കാം",heroCaption:"മലപ്പുറം • കേരളം",
    latestKicker:"അറിയേണ്ട വാർത്തകൾ",latestTitle:"പുതിയ വാർത്തകൾ",searchPlaceholder:"വാർത്ത തിരയുക...",allNews:"എല്ലാം",catLocal:"പ്രാദേശികം",catKerala:"കേരളം",catEducation:"വിദ്യാഭ്യാസം",catSports:"കായികം",catNational:"ദേശീയം",
    emptyTitle:"വാർത്തകൾ കണ്ടെത്താനായില്ല",emptyDescription:"മറ്റൊരു വാക്ക് ഉപയോഗിച്ച് തിരയൂ.",loadMore:"കൂടുതൽ വാർത്തകൾ",
    communityKicker:"നാടിന്റെ ശബ്ദം",communityTitle:"നിങ്ങളുടെ ചുറ്റുപാടിലെ വാർത്തകളും പ്രധാനമാണ്.",communityDescription:"വാർത്തകളും വിവരങ്ങളും ഞങ്ങളുമായി പങ്കുവെക്കൂ.",shareTip:"വാർത്ത പങ്കുവെക്കൂ",
    footerText:"തിരൂരിലെയും പരിസര പ്രദേശങ്ങളിലെയും വാർത്തകൾ അറിയാനുള്ള നിങ്ങളുടെ ഡിജിറ്റൽ ഇടം.",footerDisclaimer:"വാർത്തകൾ പ്രസിദ്ധീകരിക്കുന്നതിന് മുമ്പ് പരിശോധിക്കുക.",
    readMore:"വായിക്കാം",today:"ഇന്ന്",source:"അവലംബം"
  },
  en: {
    topNote:"News from your neighbourhood",navHome:"Home",navLatest:"Latest News",navCategories:"Categories",navAbout:"About",
    breaking:"BREAKING",breakingDefault:"Read the latest updates from Tirur and nearby areas.",
    heroEyebrow:"From your neighbourhood, for you",heroTitle:"Every story<br><em>from Tirur.</em>",
    heroDescription:"Local updates and important stories from Tirur and nearby areas, all in one place.",readNews:"Explore the news",heroCaption:"Malappuram • Kerala",
    latestKicker:"Stay informed",latestTitle:"Latest News",searchPlaceholder:"Search news...",allNews:"All",catLocal:"Local",catKerala:"Kerala",catEducation:"Education",catSports:"Sports",catNational:"National",
    emptyTitle:"No stories found",emptyDescription:"Try searching with another word.",loadMore:"Load more stories",
    communityKicker:"Your neighbourhood voice",communityTitle:"Stories around you matter.",communityDescription:"Share news tips and useful information with us.",shareTip:"Share a news tip",
    footerText:"Your digital space for news from Tirur and nearby areas.",footerDisclaimer:"Please verify information before publication.",
    readMore:"Read story",today:"Today",source:"Source"
  }
};

const sampleNews = [
  {id:"demo-1",language:"ml",category:"local",title:"തിരൂരിലെ പ്രാദേശിക വാർത്തകൾക്കായുള്ള പുതിയ ഡിജിറ്റൽ ഇടം",summary:"തിരൂരിലെയും സമീപ പ്രദേശങ്ങളിലെയും പ്രധാന വിവരങ്ങളും വാർത്തകളും ഒരിടത്ത് എത്തിക്കാനുള്ള സംരംഭം.",content:"ഇത് വെബ്സൈറ്റിന്റെ രൂപകൽപ്പന കാണിക്കുന്നതിനുള്ള മാതൃകാ വാർത്തയാണ്. യഥാർത്ഥ വാർത്ത പ്രസിദ്ധീകരിക്കുന്നതിന് മുമ്പ് തലക്കെട്ടും ഉള്ളടക്കവും ചിത്രവും പരിശോധിച്ച് സ്ഥിരീകരിക്കുക.",image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",date:"2026-12-26",source:"തിരൂർ വാർത്തകൾ",published:true},
  {id:"demo-2",language:"en",category:"education",title:"A new digital space for local updates",summary:"A sample English story card showing how bilingual news will appear on the portal.",content:"This is placeholder content for the website preview. Replace it with a verified report before publishing.",image:"https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",date:"2026-12-25",source:"Tirur Varthakal",published:true},
  {id:"demo-3",language:"ml",category:"sports",title:"കായിക വാർത്തകൾ ഇനി ഒരൊറ്റ ക്ലിക്കിൽ",summary:"കായികമേഖലയിലെ പ്രാദേശിക വിശേഷങ്ങൾ വായനക്കാർക്ക് എളുപ്പത്തിൽ കണ്ടെത്താം.",content:"ഇത് ഒരു മാതൃകാ കാർഡാണ്. ഔദ്യോഗിക മത്സരഫലങ്ങളോ സ്ഥിരീകരിക്കാത്ത വിവരങ്ങളോ യഥാർത്ഥ വാർത്തയായി ഉപയോഗിക്കരുത്.",image:"https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=80",date:"2026-12-24",source:"തിരൂർ വാർത്തകൾ",published:true},
  {id:"demo-4",language:"en",category:"kerala",title:"Community stories deserve a wider audience",summary:"The portal is designed to make useful local information simple to find and share.",content:"Sample article text. Replace this with a complete, fact-checked report from an identified source.",image:"https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80",date:"2026-12-23",source:"Tirur Varthakal",published:true},
  {id:"demo-5",language:"ml",category:"education",title:"വിദ്യാഭ്യാസ മേഖലയിലെ പുതിയ അറിയിപ്പുകൾ",summary:"വിദ്യാർത്ഥികൾക്കും രക്ഷിതാക്കൾക്കും ഉപകാരപ്പെടുന്ന അറിയിപ്പുകൾ ഈ വിഭാഗത്തിൽ പ്രസിദ്ധീകരിക്കും.",content:"മാതൃകാ ഉള്ളടക്കം മാത്രം. ബന്ധപ്പെട്ട സ്ഥാപനത്തിന്റെ ഔദ്യോഗിക അറിയിപ്പ് പരിശോധിച്ച ശേഷം മാത്രം പ്രസിദ്ധീകരിക്കുക.",image:"https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=900&q=80",date:"2026-12-22",source:"തിരൂർ വാർത്തകൾ",published:true},
  {id:"demo-6",language:"en",category:"national",title:"Important updates, explained simply",summary:"A sample national-news item showing the English version of the news card layout.",content:"Sample content for demonstration. Use a reliable source and include attribution when publishing a real report.",image:"https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=900&q=80",date:"2026-12-21",source:"Tirur Varthakal",published:true}
];

let currentLanguage = "ml";
let activeCategory = "all";
let visibleCount = 6;
let allNews = [...sampleNews];

const $ = (selector) => document.querySelector(selector);
const categoryLabels = {
  ml:{local:"പ്രാദേശികം",kerala:"കേരളം",education:"വിദ്യാഭ്യാസം",sports:"കായികം",national:"ദേശീയം"},
  en:{local:"Local",kerala:"Kerala",education:"Education",sports:"Sports",national:"National"}
};

function safeText(value=""){return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
function formatDate(dateValue){
  const date = new Date(dateValue || Date.now());
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(currentLanguage === "ml" ? "ml-IN" : "en-IN",{day:"numeric",month:"short",year:"numeric"}).format(date);
}
function visibleNews(){
  const query = ($("#search-input").value || "").trim().toLocaleLowerCase();
  return allNews.filter(item => item.published !== false)
    .filter(item => activeCategory === "all" || item.category === activeCategory)
    .filter(item => !query || [item.title,item.summary,item.content].join(" ").toLocaleLowerCase().includes(query))
    .sort((a,b)=>new Date(b.date || 0)-new Date(a.date || 0));
}
function renderNews(){
  const grid=$("#news-grid"), items=visibleNews().slice(0,visibleCount);
  grid.innerHTML = items.map(item => `
    <article class="news-card" tabindex="0" role="button" data-id="${safeText(item.id)}" aria-label="${safeText(item.title)}">
      <div class="card-image" style="background-image:url('${safeText(item.image || "")}')">
        <span class="card-category">${safeText(categoryLabels[currentLanguage][item.category] || item.category || "")}</span>
      </div>
      <div class="card-content">
        <div class="card-meta"><span>${formatDate(item.date)}</span><i class="meta-dot"></i><span>${safeText(item.source || "Tirur Varthakal")}</span></div>
        <h3>${safeText(item.title)}</h3>
        <p>${safeText(item.summary || "")}</p>
        <span class="card-read">${translations[currentLanguage].readMore} <span>↗</span></span>
      </div>
    </article>`).join("");
  $("#empty-state").classList.toggle("hidden",items.length>0);
  $("#load-more").classList.toggle("hidden",visibleNews().length<=visibleCount);
}
function applyLanguage(){
  document.documentElement.lang=currentLanguage;
  document.body.lang=currentLanguage;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    if(translations[currentLanguage][key]) el.innerHTML=translations[currentLanguage][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{
    el.placeholder=translations[currentLanguage][el.dataset.i18nPlaceholder] || "";
  });
  $("#language-toggle").textContent=currentLanguage==="ml"?"EN":"മലയാളം";
  renderNews();
}
function openArticle(id){
  const item=allNews.find(news=>String(news.id)===String(id));
  if(!item)return;
  const t=translations[currentLanguage];
  $("#article-detail").innerHTML=`
    <div class="article-detail-image" style="background-image:url('${safeText(item.image || "")}')"></div>
    <div class="article-detail-body">
      <div class="card-meta"><span>${safeText(categoryLabels[currentLanguage][item.category] || item.category || "")}</span><i class="meta-dot"></i><span>${formatDate(item.date)}</span></div>
      <h2>${safeText(item.title)}</h2>
      <p>${safeText(item.content || item.summary || "")}</p>
      ${item.source?`<div class="article-source">${t.source}: ${safeText(item.source)}</div>`:""}
      <a class="article-share" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(item.title+" — "+location.href)}">WhatsApp ↗</a>
    </div>`;
  $("#article-dialog").showModal();
}
async function loadRemoteNews(){
  const endpoint=window.TIRUR_CONFIG?.NEWS_API_URL;
  if(!endpoint)return;
  try{
    const response=await fetch(endpoint,{cache:"no-store"});
    if(!response.ok)throw new Error("News API request failed");
    const data=await response.json();
    if(Array.isArray(data)){
      allNews=data.filter(item=>item.published!==false);
      renderNews();
    }
  }catch(error){console.warn("Using preview news because live news could not be loaded.",error);}
}

$("#language-toggle").addEventListener("click",()=>{currentLanguage=currentLanguage==="ml"?"en":"ml";applyLanguage();});
$("#search-input").addEventListener("input",()=>{visibleCount=6;renderNews();});
document.querySelectorAll(".category-chip").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".category-chip").forEach(chip=>chip.classList.remove("selected"));
  button.classList.add("selected");activeCategory=button.dataset.category;visibleCount=6;renderNews();
}));
$("#news-grid").addEventListener("click",event=>{
  const card=event.target.closest(".news-card");if(card)openArticle(card.dataset.id);
});
$("#news-grid").addEventListener("keydown",event=>{
  if((event.key==="Enter"||event.key===" ")&&event.target.classList.contains("news-card")){event.preventDefault();openArticle(event.target.dataset.id);}
});
$("#dialog-close").addEventListener("click",()=>$("#article-dialog").close());
$("#article-dialog").addEventListener("click",event=>{if(event.target===$("#article-dialog"))$("#article-dialog").close();});
$("#load-more").addEventListener("click",()=>{visibleCount+=6;renderNews();});
$("#menu-toggle").addEventListener("click",()=>{
  const nav=$("#mobile-nav"),open=nav.classList.toggle("open");
  $("#menu-toggle").setAttribute("aria-expanded",String(open));
});
document.querySelectorAll("#mobile-nav a").forEach(link=>link.addEventListener("click",()=>$("#mobile-nav").classList.remove("open")));
$("#year").textContent=new Date().getFullYear();
$("#today-label").textContent=new Intl.DateTimeFormat("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"}).format(new Date()).toUpperCase()+" • TIRUR";
applyLanguage();
loadRemoteNews();
