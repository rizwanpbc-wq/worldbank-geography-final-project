// Global Examples page: markers + modal + region filters
(function(){
  const modal = document.getElementById("modal");
  if(!modal) return;

  const title = document.getElementById("mTitle");
  const badge = document.getElementById("mBadge");
  const where = document.getElementById("mWhere");
  const happened = document.getElementById("mHappened");
  const did = document.getElementById("mDid");
  const results = document.getElementById("mResults");
  const challenges = document.getElementById("mChallenges");
  const sourcesEl = document.getElementById("mSources");

  const data = {
    haiti: {
      name: "Haiti",
      region: "Caribbean",
      score: "Mixed",
      scoreClass: "warn",
      where: "Caribbean (Hispaniola). Earthquake exposure + limited resilient infrastructure in many areas.",
      happened: [
        "January 12, 2010: a 7.0 earthquake caused major damage to housing, roads, and government services."
      ],
      did: [
        "March 18, 2010: the World Bank approved a US$65M project to restore critical infrastructure and key state functions (part of a US$100M emergency grant).",
        "A World Bank results report later notes additional financing of US$35M (2012) and US$2.8M (2016) to scale activities and strengthen monitoring."
      ],
      results: [
        "By 2012, Haiti’s Building Technical Evaluation Unit completed assessments of more than 430,000 buildings.",
        "In the first half of 2018, more than 16,000 masons and engineers were trained in earthquake‑resistant (paraseismic) construction."
      ],
      challenges: [
        "Political instability and weak institutions can slow implementation and long-term recovery.",
        "Large-scale rebuilding takes years and requires coordination across many partners."
      ],
      sources: [
        '<a href="https://www.worldbank.org/en/news/press-release/2010/03/18/haiti-us65-million-grant-to-restore-key-state-functions-and-infrastructure" target="_blank" rel="noopener">World Bank (2010-03-18) — Haiti US$65M recovery project</a>',
        '<a href="https://www.worldbank.org/en/results/2019/05/03/rebuilding-haitian-infrastructure-and-institutions" target="_blank" rel="noopener">World Bank Results (2019-05-03) — Rebuilding infrastructure & institutions</a>'
      ]
    },

    pakistan: {
      name: "Pakistan",
      region: "South Asia",
      score: "Mixed",
      scoreClass: "warn",
      where: "South Asia. Monsoon + floodplain geography creates high flood exposure; recovery depends on provincial capacity.",
      happened: [
        "2022 floods caused widespread displacement and damage to homes, farms, and infrastructure."
      ],
      did: [
        "Dec 19, 2022: US$500M Sindh Flood Emergency Rehabilitation Project to restore irrigation, flood protection, water supply schemes, roads, and strengthen disaster response capacity.",
        "Dec 19, 2022: US$500M Sindh Floods Emergency Housing Reconstruction Project to provide reconstruction/restoration grants for 350,000 housing units, plus rainwater harvesting systems and twin pit latrines.",
        "Dec 24, 2024: US$450M additional financing approved to further support resilient housing reconstruction in Sindh."
      ],
      results: [
        "World Bank press release estimates at least 2 million people benefit from restored/reconstructed critical infrastructure, and cash‑for‑work supports ~100,000 households.",
        "A later World Bank project status report for flood recovery notes 105,992 people had regained access to at least one essential service by Oct 31, 2025, and 231,749 housing beneficiaries were verified for targeting."
      ],
      challenges: [
        "World Bank project documents flag political/governance and macroeconomic risks as high in flood recovery contexts.",
        "Corruption risk and uneven local capacity can reduce effectiveness across districts."
      ],
      sources: [
        '<a href="https://www.worldbank.org/en/news/press-release/2022/12/19/pakistan-world-bank-approves-1-692-billion-for-5-projects-to-support-the-people-of-sindh-in-the-flood-affected-areas" target="_blank" rel="noopener">World Bank (2022-12-19) — Sindh flood recovery package</a>',
        '<a href="https://www.worldbank.org/en/news/press-release/2024/12/20/pakistan-world-bank-approves-450-million-additional-financing-to-further-support-resilient-reconstruction-in-response-to" target="_blank" rel="noopener">World Bank (2024-12-24) — Additional US$450M for Sindh housing</a>',
        '<a href="https://documents1.worldbank.org/curated/en/099121625055529494/pdf/P180323-24bdeddc-f83d-4000-b0a9-2d99f779497d.pdf" target="_blank" rel="noopener">World Bank (2025-12-16) — IFRAP Implementation Status & Results (PDF)</a>'
      ]
    },

    philippines: {
      name: "Philippines",
      region: "Southeast Asia",
      score: "Stronger",
      scoreClass: "good",
      where: "Southeast Asia. Typhoon belt + “Ring of Fire” geography; frequent hazards make preparedness and governance crucial.",
      happened: [
        "November 2013: Typhoon Haiyan (Yolanda) caused massive damage and urgent reconstruction needs."
      ],
      did: [
        "Nov 18, 2013: the World Bank Group mobilized US$500M in financing and deployed disaster experts to support reconstruction.",
        "Nov 22, 2013: the World Bank offered US$480M more, bringing the recovery support package close to US$1B.",
        "A World Bank brief describes the Philippines shifting from reactive to proactive disaster risk management; the Ready to Rebuild program reports 325 local governments participating and 1,805 local leaders/staff trained.",
        "Jul 31, 2025: Pagkilos community resilience project—US$700M IBRD loan within a total project cost of US$874.35M—prioritizing 500 climate‑vulnerable municipalities across 49 provinces."
      ],
      results: [
        "Large-scale financing supported recovery planning and reconstruction after Haiyan.",
        "Capacity-building and resilience programs aim to improve preparedness and recovery speed over time—especially in high-risk coastal areas."
      ],
      challenges: [
        "Repeated disasters mean recovery is continuous and expensive—progress can be disrupted by the next event.",
        "Remote islands and coastal logistics make implementation harder in some regions."
      ],
      sources: [
        '<a href="https://www.worldbank.org/en/news/press-release/2013/11/18/world-bank-group-supporting-philippines-typhoon-reconstruction-with-500-million-financial-package" target="_blank" rel="noopener">World Bank (2013-11-18) — US$500M Haiyan support</a>',
        '<a href="https://www.worldbank.org/en/news/press-release/2013/11/22/world-bank-group-recovery-support-philippines" target="_blank" rel="noopener">World Bank (2013-11-22) — Package increased to nearly US$1B</a>',
        '<a href="https://www.worldbank.org/en/country/philippines/brief/towards-a-comprehensive-disaster-risk-management-system-for-the-philippines" target="_blank" rel="noopener">World Bank (2023-03-07) — DRM system & Ready to Rebuild</a>',
        '<a href="https://www.worldbank.org/en/news/press-release/2025/07/31/wb-supports-efforts-to-strengthen-community-resilience-for-18-million-households-in-ph" target="_blank" rel="noopener">World Bank (2025-07-31) — Pagkilos (18M households)</a>'
      ]
    }
  };

  function openModal(key){
    const d = data[key];
    if(!d) return;
    title.textContent = d.name + " — " + d.region;
    badge.className = "badge " + d.scoreClass;
    badge.textContent = "Effectiveness: " + d.score;
    where.textContent = d.where;

    const fillList = (el, arr, asHtml=false)=>{
      if(!el) return;
      el.innerHTML = "";
      arr.forEach(x=>{
        const li = document.createElement("li");
        if(asHtml) li.innerHTML = x;
        else li.textContent = x;
        el.appendChild(li);
      });
    };
    fillList(happened, d.happened);
    fillList(did, d.did);
    fillList(results, d.results);
    fillList(challenges, d.challenges);
    fillList(sourcesEl, d.sources || [], true);

    modal.classList.add("show");
    modal.scrollTop = 0;
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal(){
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll("[data-open]").forEach(btn=>{
    btn.addEventListener("click", ()=>openModal(btn.getAttribute("data-open")));
  });
  document.getElementById("modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e)=>{ if(e.target === modal) closeModal(); });
  window.addEventListener("keydown", (e)=>{ if(e.key === "Escape" && modal.classList.contains("show")) closeModal(); });

  // Filters for cards
  const filterBtns = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-region]");
  filterBtns.forEach(b=>{
    b.addEventListener("click", ()=>{
      const val = b.getAttribute("data-filter");
      filterBtns.forEach(x=>x.classList.remove("primary"));
      b.classList.add("primary");

      cards.forEach(c=>{
        const reg = c.getAttribute("data-region");
        c.style.display = (val === "All" || reg === val) ? "" : "none";
      });
    });
  });
})();
