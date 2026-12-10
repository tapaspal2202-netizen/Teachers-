/* Turns data into HTML. Keeps all markup in one place. */
(function(){
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const fmt=d=>new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
  const host=u=>u.replace(/^https?:\/\//,"");

  function hl(text,q){
    const t=esc(text); if(!q) return t;
    const re=new RegExp("("+q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","ig");
    return t.replace(re,"<mark>$1</mark>");
  }
  const chip=(v)=>v?`<span class="chip">${esc(v)}</span>`:"";
  const btn=(label,t)=>`<button class="act" type="button" data-toast="${esc(label)}: ${esc(t)}">${label}</button>`;
  const ph=l=>`<div class="ph" role="img" aria-label="Image placeholder"><span>${l}</span></div>`;

  const T={
    orders:(o,q)=>`<article class="row"><h3>${hl(o.title,q)}</h3>
      <div class="meta"><span>${esc(o.ref)}</span><span>${fmt(o.date)}</span><span>${esc(o.dept)}</span>${chip(o.cls)}</div>
      ${btn("Open order",o.ref)}</article>`,
    news:(n,q)=>`<article class="card">${ph("News image")}<div class="body">
      <div class="meta">${chip(n.tag)}<span>${fmt(n.date)}</span>${chip(n.cls)}</div>
      <h3>${hl(n.title,q)}</h3><p>${hl(n.desc,q)}</p>${btn("Read story",n.title)}</div></article>`,
    worksheets:(w,q)=>`<article class="card">${ph("Worksheet preview")}<div class="body">
      <div class="meta">${chip(w.subject)}${chip(w.cls)}<span>${w.pages} pages</span></div>
      <h3>${hl(w.title,q)}</h3><p>${hl(w.desc,q)}</p>${btn("Download",w.title)}</div></article>`,
    questions:(x,q)=>`<article class="row"><h3>${hl(x.title,q)}</h3>
      <div class="meta">${chip(x.subject)}${chip(x.cls)}<span>${x.year}</span><span>${x.marks} marks</span></div>
      ${btn("Open paper",x.title)}</article>`,
    syllabus:(s,q)=>`<article class="card"><div class="body">
      <div class="meta">${chip(s.cls)}</div><h3>${hl(s.title,q)}</h3>
      <div class="units">${s.units.map(u=>`<span class="chip">${hl(u,q)}</span>`).join("")}</div>
      ${btn("Download syllabus",s.title)}</div></article>`,
    links:(l,q)=>`<a class="card link" href="${esc(l.url)}" target="_blank" rel="noopener">
      <h3>${hl(l.title,q)}</h3><p>${hl(l.desc,q)}</p><span class="host">${esc(host(l.url))}</span></a>`
  };

  function routine(r,head,q){
    return `<div class="tt-wrap"><table class="tt"><caption>${esc(r.cls)}</caption>
      <thead><tr>${head.map(h=>`<th scope="col">${esc(h)}</th>`).join("")}</tr></thead>
      <tbody>${r.days.map(d=>`<tr><th scope="row">${esc(d[0])}</th>${d.slice(1).map(c=>`<td>${hl(c,q)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }

  window.EduRender={
    section(sec,items,q,head){
      const layout=["orders","questions"].includes(sec.key)?"rows":(sec.key==="routine"?"":"grid");
      const inner=sec.key==="routine"?items.map(r=>routine(r,head,q)).join(""):items.map(i=>T[sec.key](i,q)).join("");
      return `<section class="block" id="${sec.key}" aria-labelledby="h-${sec.key}">
        <div class="block-head"><h2 id="h-${sec.key}">${sec.label}</h2><small>${items.length} · ${esc(sec.note)}</small></div>
        <div class="${layout}">${inner}</div></section>`;
    }
  };
})();
