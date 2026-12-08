const titles = [
 {id:1,title:"Neon Horizon",year:2025,type:"movie",genre:"Science Fiction",rating:"8.4",symbol:"✦",colors:["#172b4b","#8c4da2"],description:"A daring pilot discovers a signal beyond the edge of mapped space and sets out on a journey that could change humanity's future."},
 {id:2,title:"The Last Kingdom",year:2024,type:"tv",genre:"Drama",rating:"8.1",symbol:"♜",colors:["#472b28","#b77b42"],description:"In a divided land, a young leader must decide where loyalty belongs as rival powers compete for control."},
 {id:3,title:"Skybound",year:2025,type:"anime",genre:"Adventure",rating:"9.0",symbol:"☁",colors:["#255d86","#77c7df"],description:"A curious teenager joins a crew of sky explorers and searches for the legendary islands above the clouds."},
 {id:4,title:"Midnight Signal",year:2023,type:"movie",genre:"Thriller",rating:"7.8",symbol:"◉",colors:["#17252c","#597b84"],description:"A late-night radio host receives a call that seems to predict events before they happen."},
 {id:5,title:"Wildwood",year:2024,type:"movie",genre:"Fantasy",rating:"8.2",symbol:"❋",colors:["#17483b","#9c9a53"],description:"When an ancient forest begins to wake, two unlikely friends uncover a forgotten world hidden among the trees."},
 {id:6,title:"City of Echoes",year:2025,type:"tv",genre:"Mystery",rating:"8.6",symbol:"⌁",colors:["#3e315c","#bd7699"],description:"A new detective returns to their hometown, where every family seems to be hiding a piece of the same mystery."},
 {id:7,title:"Pixel Hearts",year:2024,type:"anime",genre:"Comedy",rating:"7.9",symbol:"♡",colors:["#843f78","#e99ab7"],description:"Two rival game designers are paired together for a school project and discover that teamwork can be its own adventure."},
 {id:8,title:"Deep Blue",year:2022,type:"movie",genre:"Adventure",rating:"7.7",symbol:"≈",colors:["#123d5b","#4da6b4"],description:"A marine research team explores a mysterious underwater world and makes an unexpected discovery."},
 {id:9,title:"Crown of Ash",year:2025,type:"tv",genre:"Fantasy",rating:"8.8",symbol:"♛",colors:["#4c252a","#c18a55"],description:"After a kingdom loses its ruler, three heirs face difficult choices about power, family and the future."},
 {id:10,title:"Starfall Academy",year:2023,type:"anime",genre:"Fantasy",rating:"8.5",symbol:"✧",colors:["#272c64","#9d80d6"],description:"Students at a school for celestial magic learn that the stars above their campus are beginning to disappear."},
 {id:11,title:"Fast Lane",year:2024,type:"movie",genre:"Action",rating:"7.6",symbol:"➤",colors:["#612d27","#e18b4c"],description:"A talented mechanic enters an underground racing league to protect the family garage."},
 {id:12,title:"Small Town Days",year:2023,type:"tv",genre:"Comedy",rating:"8.0",symbol:"☀",colors:["#78502c","#d5a56b"],description:"A warm comedy about neighbours, unexpected friendships and the little moments that make a community."},
 {id:13,title:"Iron Garden",year:2025,type:"anime",genre:"Action",rating:"8.7",symbol:"⚔",colors:["#294b42","#92ad79"],description:"In a city where machines grow like plants, a young inventor uncovers a secret beneath the old gardens."},
 {id:14,title:"The Long Weekend",year:2022,type:"movie",genre:"Comedy",rating:"7.4",symbol:"☼",colors:["#674b70","#d88e9b"],description:"A group of friends plan a quiet getaway. Their plans become anything but quiet."},
 {id:15,title:"Orbit Nine",year:2024,type:"tv",genre:"Science Fiction",rating:"8.3",symbol:"◎",colors:["#25345e","#8b79bd"],description:"The crew of a distant research station must work together after receiving an impossible message from Earth."}
];
const grid=document.getElementById("movieGrid"), search=document.getElementById("searchInput"), genre=document.getElementById("genreFilter");
const empty=document.getElementById("emptyState"), count=document.getElementById("resultCount");
let activeType="all", activeSection="home", currentTitle=null, toastTimer;
let saved=new Set(JSON.parse(localStorage.getItem("cineverse-watchlist")||"[]"));
function saveList(){localStorage.setItem("cineverse-watchlist",JSON.stringify([...saved]));}
function typeName(type){return type==="tv"?"TV SHOW":type.toUpperCase();}
function render(){
 let q=search.value.trim().toLowerCase(), g=genre.value;
 let list=titles.filter(t=>{
   let typeOK=activeSection==="watchlist"?saved.has(t.id):activeSection==="home"?true:activeSection==="movies"?t.type==="movie":activeSection==="tv"?t.type==="tv":activeSection==="anime"?t.type==="anime":activeType==="all"||t.type===activeType;
   let chipOK=activeSection==="home"||["movies","tv","anime","watchlist"].includes(activeSection)||activeType==="all"||t.type===activeType;
   return typeOK&&chipOK&&(g==="all"||t.genre===g)&&(t.title.toLowerCase().includes(q)||t.genre.toLowerCase().includes(q));
 });
 grid.innerHTML=list.map(t=>`<article class="movie-card" data-id="${t.id}" tabindex="0" role="button" aria-label="View ${t.title}">
  <div class="poster" style="--poster:linear-gradient(145deg,${t.colors[0]},${t.colors[1]})" data-symbol="${t.symbol}">
   <button class="save-mini ${saved.has(t.id)?"saved":""}" data-save="${t.id}" aria-label="${saved.has(t.id)?"Remove from":"Add to"} watchlist">${saved.has(t.id)?"✓":"+"}</button>
   <div><div class="poster-kicker">CINEVERSE ORIGINALS</div><div class="poster-title">${t.title}</div></div>
  </div>
  <div class="card-info"><div style="min-width:0"><div class="card-title">${t.title}</div><div class="card-year">${t.year} · ★ ${t.rating}</div></div><span class="card-type">${typeName(t.type)}</span></div>
 </article>`).join("");
 count.textContent=`${list.length} ${list.length===1?"title":"titles"}`;
 empty.classList.toggle("hidden",list.length!==0);grid.classList.toggle("hidden",list.length===0);
 document.getElementById("sectionTitle").textContent=activeSection==="watchlist"?"Your watchlist":activeSection==="movies"?"Explore movies":activeSection==="tv"?"TV shows":activeSection==="anime"?"Anime discoveries":search.value?"Search results":"Trending discoveries";
 document.getElementById("sectionEyebrow").textContent=activeSection==="watchlist"?"SAVED FOR LATER":"HANDPICKED FOR YOU";
}
function toast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2200);}
function setSection(section){
 activeSection=section;activeType="all";document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.section===section));
 document.querySelectorAll(".chip").forEach(b=>b.classList.toggle("selected",b.dataset.filter==="all"));
 search.value="";genre.value="all";render();document.getElementById("catalogue").scrollIntoView({behavior:"smooth"});document.querySelector(".main-nav").classList.remove("open");
}
function openDetails(id){
 const t=titles.find(x=>x.id===Number(id));if(!t)return;currentTitle=t;
 document.getElementById("modalType").textContent=typeName(t.type)+" · "+t.genre.toUpperCase();
 document.getElementById("modalTitle").textContent=t.title;
 document.getElementById("modalMeta").textContent=`${t.year}   ·   ★ ${t.rating}   ·   ${t.genre}`;
 document.getElementById("modalDescription").textContent=t.description;
 document.getElementById("modalArt").style.background=`linear-gradient(120deg,${t.colors[0]},${t.colors[1]})`;
 document.getElementById("modalSave").textContent=saved.has(t.id)?"✓ Added to My List":"＋ Add to My List";
 document.getElementById("modalBackdrop").classList.remove("hidden");
}
function closeModal(){document.getElementById("modalBackdrop").classList.add("hidden");}
grid.addEventListener("click",e=>{
 const saveBtn=e.target.closest("[data-save]");if(saveBtn){e.stopPropagation();const id=Number(saveBtn.dataset.save);saved.has(id)?saved.delete(id):saved.add(id);saveList();render();toast(saved.has(id)?"Added to My List":"Removed from My List");return;}
 const card=e.target.closest(".movie-card");if(card)openDetails(card.dataset.id);
});
grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("movie-card")){e.preventDefault();openDetails(e.target.dataset.id);}});
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>setSection(b.dataset.section)));
document.querySelectorAll(".chip").forEach(b=>b.addEventListener("click",()=>{activeSection="filter";activeType=b.dataset.filter;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("selected",x===b));render();}));
search.addEventListener("input",()=>{if(activeSection==="watchlist")activeSection="home";render();});
genre.addEventListener("change",render);
document.getElementById("clearFilters").addEventListener("click",()=>{search.value="";genre.value="all";activeSection="home";activeType="all";render();});
document.getElementById("exploreBtn").addEventListener("click",()=>document.getElementById("catalogue").scrollIntoView({behavior:"smooth"}));
document.getElementById("heroInfoBtn").addEventListener("click",()=>toast("CineVerse helps you discover films, series and anime."));
document.getElementById("modalClose").addEventListener("click",closeModal);
document.getElementById("modalCloseSecondary").addEventListener("click",closeModal);
document.getElementById("modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
document.getElementById("modalSave").addEventListener("click",()=>{if(!currentTitle)return;saved.has(currentTitle.id)?saved.delete(currentTitle.id):saved.add(currentTitle.id);saveList();document.getElementById("modalSave").textContent=saved.has(currentTitle.id)?"✓ Added to My List":"＋ Add to My List";render();toast(saved.has(currentTitle.id)?"Added to My List":"Removed from My List");});
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>setSection(b.dataset.go)));
document.getElementById("mobileMenu").addEventListener("click",()=>document.querySelector(".main-nav").classList.toggle("open"));
render();
