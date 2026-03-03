// Shared UI: active nav link, mobile drawer, scroll progress, back-to-top
(function(){
  const path = location.pathname.split("/").pop() || "index.html";
  const links = document.querySelectorAll("[data-nav] a");
  links.forEach(a=>{
    const href = a.getAttribute("href");
    if(href === path) a.classList.add("active");
  });

  const mobileBtn = document.getElementById("menuBtn");
  const drawer = document.getElementById("drawer");
  if(mobileBtn && drawer){
    mobileBtn.addEventListener("click", ()=>{
      drawer.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", drawer.classList.contains("open") ? "true" : "false");
    });
    drawer.querySelectorAll("a").forEach(a=>a.addEventListener("click", ()=>drawer.classList.remove("open")));
  }

  const prog = document.querySelector(".progress > i");
  const back = document.getElementById("backTop");
  function onScroll(){
    const h = document.documentElement;
    const scrollTop = h.scrollTop || document.body.scrollTop;
    const max = (h.scrollHeight - h.clientHeight) || 1;
    const pct = Math.min(100, Math.max(0, (scrollTop / max) * 100));
    if(prog) prog.style.width = pct.toFixed(2) + "%";
    if(back){
      if(scrollTop > 500) back.classList.add("show");
      else back.classList.remove("show");
    }
  }
  window.addEventListener("scroll", onScroll, {passive:true});
  onScroll();

  if(back){
    back.addEventListener("click", ()=>window.scrollTo({top:0, behavior:"smooth"}));
  }
})();
