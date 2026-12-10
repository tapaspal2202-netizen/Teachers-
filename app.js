/* Search, filter and page wiring. */
(function(){
  const D=window.EDU_DATA, R=window.EduRender;
  const $=id=>document.getElementById(id);
  const state={q:"",cls:"",type:""};

  const textOf=o=>JSON.stringify(Object.values(o)).toLowerCase();
  function pick(key){
    const q=state.q.toLowerCase();
    return D[key].filter(o=>{
      if(state.cls && o.cls && o.cls!==state.cls) return false;
      if(state.cls && !o.cls && key!=="orders" && key!=="news" && key!=="links") return false;
      return !q || textOf(o).includes(q);
    });
  }

  function render(){
    let html="",total=0;const counts={};
    D.sections.forEach(sec=>{
      const items=pick(sec.key); counts[sec.key]=items.length;
      if(state.type && state.type!==sec.key) return;
      if(items.length){html+=R.section(sec,items,state.q,D.routineHead);total+=items.length;}
    });
    $("results").innerHTML=html;
    $("empty").hidden=total>0;
    $("status").textContent=total
      ? `${total} result${total>1?"s":""}${state.q?` for “${state.q}”`:""}${state.cls?` in ${state.cls}`:""}`
      : "";
    drawTabs(counts);
  }

  function drawTabs(counts){
    const all=Object.values(counts).reduce((a,b)=>a+b,0);
    const mk=(k,l,n)=>`<button type="button" class="tab" data-type="${k}" aria-pressed="${state.type===k}">${l}<b>${n}</b></button>`;
    $("tabs").innerHTML=mk("","All",all)+D.sections.map(s=>mk(s.key,s.label,counts[s.key])).join("");
  }

  function toast(msg){
    const t=$("toast");t.textContent=msg+" (demo)";t.classList.add("show");
    clearTimeout(toast.id);toast.id=setTimeout(()=>t.classList.remove("show"),2200);
  }

  // setup
  $("cls").insertAdjacentHTML("beforeend",D.classes.map(c=>`<option>${c}</option>`).join(""));
  $("jump").innerHTML=D.sections.map(s=>`<a href="#${s.key}">${s.label}</a>`).join("");

  let timer;
  $("q").addEventListener("input",e=>{clearTimeout(timer);timer=setTimeout(()=>{state.q=e.target.value.trim();render();},150);});
  $("cls").addEventListener("change",e=>{state.cls=e.target.value;render();});
  $("searchForm").addEventListener("submit",e=>{e.preventDefault();state.q=$("q").value.trim();render();$("results").scrollIntoView({behavior:"smooth"});});
  $("tabs").addEventListener("click",e=>{const b=e.target.closest(".tab");if(!b)return;state.type=b.dataset.type;render();});
  $("results").addEventListener("click",e=>{const b=e.target.closest("[data-toast]");if(b)toast(b.dataset.toast);});
  $("clear").addEventListener("click",()=>{state.q=state.cls=state.type="";$("q").value="";$("cls").value="";render();$("q").focus();});
  document.addEventListener("keydown",e=>{if(e.key==="/"&&document.activeElement.tagName!=="INPUT"){e.preventDefault();$("q").focus();}});

  render();
})();
