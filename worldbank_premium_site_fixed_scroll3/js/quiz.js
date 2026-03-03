// Impact & Debate page mini quiz (simple, premium, not childish)
(function(){
  const quiz = document.getElementById("quiz");
  if(!quiz) return;

  const state = { q1:null, q2:null };

  const result = document.getElementById("quizResult");
  function render(){
    if(state.q1 && state.q2){
      let msg = "";
      if(state.q1 === "government" && state.q2 === "grants"){
        msg = "You prioritized strong governance + grants. That matches the idea that corruption risk and repayment pressure can reduce effectiveness in some regions.";
      } else if(state.q1 === "geography" && state.q2 === "loans"){
        msg = "You prioritized geography + loans. That fits the idea that disaster risk and infrastructure gaps are spatial, and long-term financing can build resilience when managed well.";
      } else {
        msg = "Balanced view. Real outcomes often depend on both geographic risk (where disasters hit) and institutions (how projects are managed).";
      }
      result.textContent = msg;
      result.parentElement.style.display = "block";
    }
  }

  quiz.querySelectorAll("[data-q='1']").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      quiz.querySelectorAll("[data-q='1']").forEach(x=>x.style.borderColor="rgba(255,255,255,.14)");
      btn.style.borderColor = "rgba(0,209,255,.45)";
      state.q1 = btn.getAttribute("data-a");
      render();
    });
  });
  quiz.querySelectorAll("[data-q='2']").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      quiz.querySelectorAll("[data-q='2']").forEach(x=>x.style.borderColor="rgba(255,255,255,.14)");
      btn.style.borderColor = "rgba(0,209,255,.45)";
      state.q2 = btn.getAttribute("data-a");
      render();
    });
  });
})();
