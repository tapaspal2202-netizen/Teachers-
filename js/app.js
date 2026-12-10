(function () {
  "use strict";
  var DATA = window.PORTAL_DATA || [];
  var TYPES = [
    {key: "all", label: "All"},
    {key: "order", label: "Orders"},
    {key: "news", label: "News"},
    {key: "worksheet", label: "Worksheets"},
    {key: "test", label: "Test papers"},
    {key: "routine", label: "Routines"}
  ];
  var LABEL = {order: "Govt order", news: "News", worksheet: "Worksheet", test: "Test paper", routine: "Routine"};
  var state = {q: "", type: "all", cls: "all", sort: "new"};

  var $ = function (id) { return document.getElementById(id); };
  var qEl = $("q"), grid = $("grid"), tabs = $("tabs"), status = $("status"), empty = $("empty");

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c];
    });
  }
  function mark(text, q) {
    var safe = esc(text);
    if (!q) return safe;
    var re = new RegExp("(" + q.split(/\s+/).filter(Boolean).map(function (w) {
      return esc(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }).join("|") + ")", "gi");
    return safe.replace(re, "<mark>$1</mark>");
  }
  function fmt(d) {
    return new Date(d + "T00:00:00").toLocaleDateString("en-IN", {day: "numeric", month: "short", year: "numeric"});
  }
  function haystack(i) {
    return [i.title, i.summary, i.ref, i.cls, i.subject || "", LABEL[i.type]].join(" ").toLowerCase();
  }
  function matchesQuery(i) {
    var words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    var h = haystack(i);
    return words.every(function (w) { return h.indexOf(w) > -1; });
  }
  function filtered(ignoreType) {
    return DATA.filter(function (i) {
      return (ignoreType || state.type === "all" || i.type === state.type) &&
             (state.cls === "all" || i.cls === state.cls || i.cls === "All") &&
             matchesQuery(i);
    });
  }
  function sorted(list) {
    var s = list.slice();
    if (state.sort === "az") s.sort(function (a, b) { return a.title.localeCompare(b.title); });
    else s.sort(function (a, b) { return state.sort === "new" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date); });
    return s;
  }

  function renderTabs() {
    var base = filtered(true);
    tabs.innerHTML = TYPES.map(function (t) {
      var n = t.key === "all" ? base.length : base.filter(function (i) { return i.type === t.key; }).length;
      return '<button class="tab" role="tab" data-type="' + t.key + '" aria-selected="' + (state.type === t.key) + '">' +
             esc(t.label) + ' <span class="n">' + n + "</span></button>";
    }).join("");
  }
  function card(i) {
    return '<article class="item" data-type="' + i.type + '">' +
      '<div class="ph" role="img" aria-label="Image placeholder"><span>Image placeholder</span></div>' +
      '<div class="body">' +
        '<div class="meta"><span class="type">' + LABEL[i.type] + (i.subject ? " · " + esc(i.subject) : "") + "</span><span>" + esc(i.cls) + "</span></div>" +
        "<h3>" + mark(i.title, state.q) + "</h3>" +
        "<p>" + mark(i.summary, state.q) + "</p>" +
        '<div class="foot"><span>' + mark(i.ref, state.q) + " · " + fmt(i.date) + '</span>' +
        '<a class="open" href="#" aria-label="Open ' + esc(i.title) + '">Open</a></div>' +
      "</div></article>";
  }
  function render() {
    var list = sorted(filtered(false));
    renderTabs();
    grid.innerHTML = list.map(card).join("");
    empty.hidden = list.length > 0;
    status.textContent = list.length + (list.length === 1 ? " result" : " results") + (state.q ? " for “" + state.q + "”" : "");
  }

  var timer;
  qEl.addEventListener("input", function () {
    clearTimeout(timer);
    timer = setTimeout(function () { state.q = qEl.value.trim(); render(); }, 120);
  });
  tabs.addEventListener("click", function (e) {
    var b = e.target.closest(".tab");
    if (b) { state.type = b.dataset.type; render(); }
  });
  $("cls").addEventListener("change", function (e) { state.cls = e.target.value; render(); });
  $("sort").addEventListener("change", function (e) { state.sort = e.target.value; render(); });
  document.querySelector(".quick").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-q]");
    if (b) { qEl.value = b.dataset.q; state.q = b.dataset.q; render(); $("results").scrollIntoView(); }
  });
  $("reset").addEventListener("click", function () {
    state = {q: "", type: "all", cls: "all", sort: "new"};
    qEl.value = ""; $("cls").value = "all"; $("sort").value = "new"; render(); qEl.focus();
  });
  grid.addEventListener("click", function (e) { if (e.target.closest(".open")) e.preventDefault(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); qEl.focus(); }
  });

  render();
})();
