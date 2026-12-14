{
  /* =====================================================
     EDIT YOUR CONTENT HERE
     ===================================================== */

  // Photos in the top section. To use your own: put the file in this folder
  // and set img:"myphoto.jpg". x and y are % positions, r is the tilt.
  const photos = [
    {scene:"lake", img:"", cap:"Chicago, summer '26",        x:36, y:0,  r:4},
    {scene:"corn", img:"", cap:"Urbana, the long way home",  x:0,  y:28, r:-5},
    {scene:"car",  img:"", cap:"the '03 Avalon, plugged in", x:30, y:42, r:2}
  ];

  // Road trip stops, in order. miles = rough driving miles from the previous stop.
  // scene picks the postcard picture: prairie, river, lights, lake or fields.
  const stops = [
    {place:"Elgin", when:"June 2023", scene:"prairie", miles:0,
     title:"Research Intern", org:"Illinois Council on Women and Girls",
     points:["Did qualitative and quantitative policy research for an Illinois State Senator's office.",
             "Coded and validated stakeholder interview data for a study of leadership and policymaking.",
             "Wrote a 2,000-word climate and weather policy report and presented it to senior staff."]},
    {place:"Elgin", when:"Summers 2024 & 2025", scene:"river", miles:0,
     title:"Community Development Department Intern", org:"City of Elgin",
     points:["Reconciled 150+ permit application records a day and flagged discrepancies.",
             "Built Salesforce and Excel dashboards showing permit backlogs and bottlenecks in real time.",
             "Redesigned residential permit approval, cutting 2–3 days per application, and documented it as a standard procedure."]},
    {place:"Urbana", when:"Jan – Apr 2026", scene:"lights", miles:165,
     title:"Pledge Educator, Membership Committee", org:"Alpha Kappa Psi, Eta Rho Chapter",
     points:["Mentored 60+ pledges through workshops on resumes, LinkedIn, public speaking and elevator pitches.",
             "Ran a 9-week pledge education program with a 5-person committee.",
             "Helped grow the rush interest list by 300+ people through Involvement Fair outreach."]},
    {place:"Chicago", when:"May – Aug 2026", scene:"lake", miles:140,
     title:"Strategy & Operations Intern", org:"Beagle (Y Combinator, YC24)",
     points:["Led a team of 6 interns building automated compliance and charge reports for renter's insurance, in Python with AI-assisted development.",
             "Built charge-tracking automation that cut manual review time per audit cycle by 80%, connected to several property management platforms.",
             "Researched property management system APIs and expansion opportunities, and presented the findings to leadership."]},
    {place:"Urbana", when:"Aug 2026 – now", scene:"fields", miles:140,
     title:"Product Manager Fellow", org:"Product Space, with Timebook.ai",
     points:["1 of 20 fellows picked from 400+ applicants, on a live project with an early-stage AI startup.",
             "Exploring Model Context Protocol (MCP) integrations that connect AI assistants and agents to the client's product and data.",
             "Running user testing sessions and turning the feedback into prioritized roadmap recommendations."]}
  ];

  // Skills, and where each was used.
  const P = {avalon:["Avalon Scanner","p-avalon"], spy:["SPY direction prediction","p-spy"], quiz:["C++ quiz game","p-quiz"], mm:["Maternal mortality analysis","p-mm"]};
  const S = i => [stops[i].org, "stop:" + i, stops[i].title];   // S(0) = first road stop, S(1) = second ...
  const skills = [
    {group:"Languages", items:[
      {name:"Python", used:[P.avalon, P.spy, S(3)]},
      {name:"C++", used:[P.quiz, P.mm]},
      {name:"R", used:[]}, {name:"SQL", used:[]}, {name:"Java", used:[]}]},
    {group:"Tools", items:[
      {name:"pandas & scikit-learn", used:[P.spy]},
      {name:"Excel", used:[S(1)]}, {name:"Salesforce", used:[S(1)]},
      {name:"Claude & MCP", used:[S(4), S(3)]}]},
    {group:"Methods", items:[
      {name:"Machine learning", used:[P.spy]},
      {name:"Hypothesis testing & backtesting", used:[P.spy]},
      {name:"Dashboards", used:[S(1)]},
      {name:"Data analysis", used:[P.mm, S(0), S(1)]},
      {name:"User research", used:[S(4)]},
      {name:"Product strategy", used:[S(4), S(3)]},
      {name:"Process improvement", used:[S(1), S(3)]},
      {name:"Teaching & mentoring", used:[S(2)]}]}
  ];
  const certs = "Certifications: Bloomberg Finance Fundamentals, Bloomberg Market Concepts, Anthropic Claude 101, Introduction to AI.";

  // Mini quiz.
  const quiz = [
    {q:"Product Space picked 20 fellows from how many applicants?", a:["About 100","400+","1,000+"], right:1},
    {q:"How much manual review time did my Beagle automation cut per audit cycle?", a:["30%","50%","80%"], right:2},
    {q:"Which protocol does a 2003 Avalon speak?", a:["CAN bus","ISO 9141-2","Bluetooth"], right:1}
  ];

  /* ===================================================== */

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bulbs = Array.from({length:13}, (_, i) => { const x = 12 + i * 23, y = 30 + Math.sin((x / 300) * Math.PI * 2) * 12 + 14; return `<circle cx="${x}" cy="${y.toFixed(1)}" r="3.6"/>`; }).join("");

  const scenes = {
    lake:`<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice"><rect width="300" height="200" fill="#efc58a"/><circle cx="222" cy="84" r="28" fill="#e2884a"/>
      <g fill="#2a514e"><rect x="20" y="88" width="22" height="44"/><rect x="44" y="70" width="18" height="62"/><rect x="64" y="96" width="26" height="36"/><rect x="92" y="52" width="20" height="80"/><rect x="100" y="38" width="4" height="16"/><rect x="114" y="80" width="24" height="52"/><rect x="140" y="64" width="16" height="68"/><rect x="158" y="92" width="30" height="40"/><rect x="190" y="74" width="18" height="58"/></g>
      <rect y="130" width="300" height="70" fill="#1f6b66"/><g stroke="#7fc3b8" stroke-width="2.5" stroke-linecap="round"><path d="M30 150h40M120 146h60M210 160h50M60 178h50M170 184h70"/></g>
      <path d="M236 160 l0-40 l26 36z" fill="#fbf8f2"/><path d="M226 162h44l-6 8h-32z" fill="#1b1a17"/></svg>`,
    fields:`<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice"><rect width="300" height="200" fill="#b9d6cf"/><circle cx="70" cy="62" r="26" fill="#f0c45a"/><path d="M0 104 Q80 88 160 100 T300 96 V200 H0Z" fill="#b98232"/>
      <g fill="#d9a441"><path d="M150 104 L-60 200 H-10Z"/><path d="M150 104 L40 200 H90Z"/><path d="M150 104 L140 200 H180Z"/><path d="M150 104 L230 200 H280Z"/><path d="M150 104 L320 200 H370Z"/></g>
      <g stroke="#1b1a17" stroke-width="2.5"><path d="M228 98 L222 62 M252 98 L258 62 M240 98 V62"/></g><ellipse cx="240" cy="54" rx="22" ry="12" fill="#fbf8f2" stroke="#1b1a17" stroke-width="2.5"/></svg>`,
    river:`<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice"><rect width="300" height="200" fill="#efd9ae"/><circle cx="240" cy="56" r="20" fill="#e2884a"/>
      <g fill="#355f4a"><circle cx="30" cy="98" r="26"/><circle cx="62" cy="90" r="22"/><circle cx="262" cy="96" r="28"/></g><rect x="150" y="42" width="26" height="70" fill="#b4532a"/><path d="M146 44 L163 22 L180 44Z" fill="#1b1a17"/><circle cx="163" cy="60" r="8" fill="#fbf8f2"/>
      <rect y="110" width="300" height="90" fill="#1f6b66"/><path d="M0 104 H300 V122 H0Z" fill="#b4532a"/>
      <g fill="#1f6b66"><path d="M20 122 a30 30 0 0 1 60 0z"/><path d="M120 122 a30 30 0 0 1 60 0z"/><path d="M220 122 a30 30 0 0 1 60 0z"/></g>
      <g stroke="#7fc3b8" stroke-width="2.5" stroke-linecap="round"><path d="M30 150h40M140 162h60M220 176h50"/></g></svg>`,
    prairie:`<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice"><rect width="300" height="200" fill="#f2dfb8"/><path d="M90 120 a60 60 0 0 1 120 0z" fill="#d8643f"/><rect y="118" width="300" height="82" fill="#93a463"/>
      <g stroke="#56693b" stroke-width="2"><path d="M30 200V140M60 200V150M100 200V136M140 200V156M180 200V142M220 200V152M260 200V138M290 200V160"/></g>
      <g><circle cx="30" cy="138" r="8" fill="#d8486f"/><circle cx="60" cy="148" r="7" fill="#f0c45a"/><circle cx="100" cy="134" r="9" fill="#d8486f"/><circle cx="140" cy="154" r="7" fill="#fbf8f2"/><circle cx="180" cy="140" r="8" fill="#f0c45a"/><circle cx="220" cy="150" r="8" fill="#d8486f"/><circle cx="260" cy="136" r="9" fill="#fbf8f2"/><circle cx="290" cy="158" r="7" fill="#d8486f"/></g></svg>`,
    lights:`<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice"><rect width="300" height="200" fill="#20303a"/><circle cx="250" cy="34" r="13" fill="#fbf8f2"/><circle cx="244" cy="30" r="13" fill="#20303a"/>
      <path d="M0 200V110h60V80l30-20 30 20v30h80V90h100v110z" fill="#121b21"/><g fill="#f0c45a"><rect x="78" y="90" width="10" height="12"/><rect x="96" y="90" width="10" height="12"/><rect x="220" y="104" width="12" height="14"/><rect x="250" y="104" width="12" height="14"/></g>
      <g fill="#ffe3a1">${bulbs}</g><rect y="172" width="300" height="28" fill="#0c1216"/></svg>`,
    corn:`<svg viewBox="0 0 300 255" preserveAspectRatio="xMidYMid slice"><rect width="300" height="255" fill="#eaa565"/><rect y="60" width="300" height="70" fill="#e08b62"/><circle cx="150" cy="128" r="46" fill="#f6dd8e"/><rect y="126" width="300" height="129" fill="#7e5424"/>
      <g fill="#b98232"><path d="M150 128 L-80 255 H-30Z"/><path d="M150 128 L20 255 H70Z"/><path d="M150 128 L120 255 H170Z"/><path d="M150 128 L230 255 H280Z"/><path d="M150 128 L330 255 H380Z"/></g></svg>`,
    car:`<svg viewBox="0 0 300 255" preserveAspectRatio="xMidYMid slice"><rect width="300" height="255" fill="#151515"/><rect y="170" width="300" height="85" fill="#262626"/><circle cx="130" cy="150" r="120" fill="#fff" opacity=".08"/>
      <g transform="translate(-18 60) scale(.5)"><path d="M108 342 L110 304 Q114 282 150 276 L252 264 Q286 222 330 212 L468 210 Q510 214 542 258 L602 268 Q632 274 634 300 L632 344 Q630 352 620 352 L110 352 Q106 350 108 342Z" fill="#bdbdbd"/><path d="M272 262 Q302 228 336 222 L392 220 L392 262Z" fill="#4a4a4a"/><path d="M402 220 L464 220 Q496 226 522 262 L402 262Z" fill="#4a4a4a"/><path d="M112 294 Q116 282 140 280 L148 294Z" fill="#fff"/><circle cx="202" cy="346" r="40" fill="#0b0b0b"/><circle cx="538" cy="346" r="40" fill="#0b0b0b"/><circle cx="202" cy="346" r="18" fill="#9a9a9a"/><circle cx="538" cy="346" r="18" fill="#9a9a9a"/></g>
      <path d="M128 222 C 160 250, 230 250, 262 236" stroke="#ddd" stroke-width="2" fill="none"/><rect x="250" y="214" width="40" height="26" fill="#eee"/></svg>`
  };

  /* ---------- Photo stack ---------- */
  const stack = $("stack");
  let z = 10;
  const items = photos.map(p => {
    const f = document.createElement("figure");
    f.className = "photo"; f.tabIndex = 0;
    f.setAttribute("aria-label", "Photo: " + p.cap);
    f.innerHTML = `<div class="shot">${p.img ? `<img src="${esc(p.img)}" alt="${esc(p.cap)}">` : scenes[p.scene]}</div><figcaption>${esc(p.cap)}</figcaption>`;
    stack.appendChild(f);
    return {el:f, p, x:0, y:0, r:p.r};
  });
  const put = (it, x, y) => {
    const W = stack.clientWidth, H = stack.clientHeight, w = it.el.offsetWidth, h = it.el.offsetHeight;
    it.x = Math.max(-20, Math.min(W - w + 20, x)); it.y = Math.max(-20, Math.min(H - h + 20, y));
    it.el.style.left = it.x + "px"; it.el.style.top = it.y + "px"; it.el.style.transform = `rotate(${it.r}deg)`;
  };
  items.forEach(it => put(it, it.p.x / 100 * stack.clientWidth, it.p.y / 100 * stack.clientHeight));
  const stackRO = new ResizeObserver(() => items.forEach(it => put(it, it.x, it.y)));
  stackRO.observe(stack);
  const toBack = it => { items.forEach(o => { if (o !== it) o.el.style.zIndex = (+o.el.style.zIndex || 10) + 1; }); it.el.style.zIndex = 1; };
  items.forEach(it => {
    const el = it.el;
    el.addEventListener("pointerdown", e => {
      e.preventDefault(); el.setPointerCapture(e.pointerId); el.style.zIndex = ++z; el.classList.add("drag");
      const sx = e.clientX - it.x, sy = e.clientY - it.y, start = [e.clientX, e.clientY];
      const mv = ev => put(it, ev.clientX - sx, ev.clientY - sy);
      const up = ev => {
        el.classList.remove("drag"); el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", up);
        if (Math.hypot(ev.clientX - start[0], ev.clientY - start[1]) < 4) toBack(it);
      };
      el.addEventListener("pointermove", mv); el.addEventListener("pointerup", up);
    });
    el.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toBack(it); return; }
      const d = {ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-16],ArrowDown:[0,16]}[e.key];
      if (d) { e.preventDefault(); el.style.zIndex = ++z; put(it, it.x + d[0], it.y + d[1]); }
    });
  });

  /* ---------- Road trip ---------- */
  const route = $("route"), car = $("car"), L = route.getTotalLength();
  const at = stops.map((_, i) => L * (0.04 + 0.92 * i / (stops.length - 1)));
  const cum = []; stops.reduce((m, s, i) => (cum[i] = m + s.miles), 0);
  const icon = {
    prairie:(x,y)=>`<g transform="translate(${x} ${y})" opacity=".8"><path d="M-30 0a20 20 0 0 1 40 0z" fill="#d8643f"/><circle cx="18" cy="-4" r="4" fill="#d8486f"/><circle cx="28" cy="-2" r="3.5" fill="#f0c45a"/></g>`,
    river:(x,y)=>`<g transform="translate(${x} ${y})" opacity=".8" stroke="#1f6b66" stroke-width="3" fill="none" stroke-linecap="round"><path d="M-30 -4q8-6 16 0t16 0t16 0"/><path d="M-22 6q8-6 16 0t16 0t16 0"/></g>`,
    lights:(x,y)=>`<g transform="translate(${x} ${y})" opacity=".85"><path d="M-30 -10 Q0 8 30 -10" stroke="#8a8170" fill="none"/>${[-22,-11,0,11,22].map(a=>`<circle cx="${a}" cy="${(-10+9*(1-(a/30)**2)).toFixed(1)}" r="3" fill="#e0a548"/>`).join("")}</g>`,
    lake:(x,y)=>`<g transform="translate(${x} ${y})" fill="#2a514e" opacity=".8"><rect x="-30" y="-24" width="10" height="24"/><rect x="-18" y="-38" width="10" height="38"/><rect x="-6" y="-20" width="12" height="20"/><rect x="8" y="-46" width="9" height="46"/><rect x="19" y="-28" width="11" height="28"/></g>`,
    fields:(x,y)=>`<g transform="translate(${x} ${y})" opacity=".8" stroke="#1b1a17" stroke-width="2"><path d="M-6 0 L-9 -22 M6 0 L9 -22 M0 0V-22"/><ellipse cx="0" cy="-27" rx="13" ry="7" fill="#fbf8f2"/></g>`
  };
  const pts = at.map(l => route.getPointAtLength(l));
  $("scenery").innerHTML = stops.map((s, i) => icon[s.scene](pts[i].x + (i % 2 ? 6 : -4), pts[i].y + (pts[i].y > 115 ? -40 : 56))).join("");
  $("pins").innerHTML = pts.map((p, i) => `<g data-i="${i}"><circle cx="${p.x}" cy="${p.y}" r="11" fill="#fbf8f2" stroke="#1b1a17" stroke-width="2.5"/><circle class="dot" cx="${p.x}" cy="${p.y}" r="4.5" fill="#1b1a17"/></g>`).join("");
  $("stops").innerHTML = stops.map((s, i) => `<button class="stop" type="button" role="tab" data-i="${i}" aria-selected="false" tabindex="-1"><b>${esc(s.place)}</b><span>${esc(s.when)}</span></button>`).join("");

  let cur = stops.length - 1, pos = at[cur], anim = 0, touring = 0;
  const placeCar = l => {
    const p = route.getPointAtLength(l), q = route.getPointAtLength(Math.min(L, l + 1));
    const ang = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
    car.setAttribute("transform", `translate(${p.x.toFixed(1)} ${(p.y - 3).toFixed(1)}) rotate(${Math.max(-22, Math.min(22, ang)).toFixed(1)})`);
  };
  const odo = m => $("odo").textContent = String(Math.round(m)).padStart(6, "0");
  const milesAt = l => {
    for (let i = 1; i < at.length; i++) if (l <= at[i]) return cum[i-1] + (cum[i] - cum[i-1]) * Math.max(0, l - at[i-1]) / (at[i] - at[i-1]);
    return cum[cum.length - 1];
  };
  const render = i => {
    const s = stops[i];
    $("detail").innerHTML = `
      <div class="postcard"><div class="pcin" id="pcin">
        <div class="art">${scenes[s.scene]}<div class="greet"><i>greetings from</i><b>${esc(s.place)}</b></div></div>
        <div class="foot"><span>${esc(s.place)}, Illinois</span><span>${esc(s.when)}</span></div>
      </div></div>
      <div class="info">
        <div class="when">${esc(s.when)} · ${esc(s.place)}, IL</div>
        <h3>${esc(s.title)}</h3>
        <div class="org">${esc(s.org)}</div>
        <ul>${s.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
      </div>`;
    document.querySelectorAll(".stop").forEach(b => { const on = +b.dataset.i === i; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
    document.querySelectorAll("#pins .dot").forEach((d, k) => d.setAttribute("fill", k === i ? "#d8486f" : "#1b1a17"));
    const pc = $("pcin"), card = pc.parentElement;
    if (!reduce) {
      card.addEventListener("pointermove", e => { const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; pc.style.transform = `rotateY(${(x * 12).toFixed(1)}deg) rotateX(${(-y * 12).toFixed(1)}deg)`; });
      card.addEventListener("pointerleave", () => pc.style.transform = "");
    }
  };
  const go = (i, done) => {
    i = Math.max(0, Math.min(stops.length - 1, i));
    cancelAnimationFrame(anim); cur = i; render(i);
    const from = pos, to = at[i];
    if (reduce || from === to) { pos = to; placeCar(pos); odo(milesAt(pos)); if (done) done(); return; }
    const dur = Math.min(1800, 500 + Math.abs(to - from) * 2.2), t0 = performance.now();
    const step = now => {
      const t = Math.min(1, (now - t0) / dur), e = t < .5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2;
      pos = from + (to - from) * e; placeCar(pos); odo(milesAt(pos));
      if (t < 1) anim = requestAnimationFrame(step); else if (done) done();
    };
    anim = requestAnimationFrame(step);
  };
  $("stops").addEventListener("click", e => { const b = e.target.closest(".stop"); if (b) { touring = 0; go(+b.dataset.i); } });
  $("pins").addEventListener("click", e => { const g = e.target.closest("g[data-i]"); if (g) { touring = 0; go(+g.dataset.i); } });
  $("prev").addEventListener("click", () => { touring = 0; go(cur - 1); });
  $("next").addEventListener("click", () => { touring = 0; go(cur + 1); });
  $("stops").addEventListener("keydown", e => {
    const d = {ArrowRight:1, ArrowLeft:-1}[e.key]; if (!d) return;
    e.preventDefault(); touring = 0; go(cur + d); document.querySelector(`.stop[data-i="${cur}"]`).focus();
  });
  $("drive").addEventListener("click", () => {
    const id = ++touring; cancelAnimationFrame(anim); pos = at[0]; placeCar(pos);
    const hop = i => go(i, () => { if (touring === id && i < stops.length - 1) setTimeout(() => { if (touring === id) hop(i + 1); }, reduce ? 1600 : 1100); });
    hop(0);
  });
  placeCar(pos); odo(milesAt(pos)); render(cur);

  /* ---------- Avalon terminal: mirrors the tool's --demo mode ---------- */
  const out = $("out");
  let job = 0, live = 0;
  const line = (t, c) => c ? `<span class="${c}">${esc(t)}</span>` : esc(t);
  const type = (lines, id) => {
    let i = 0;
    const next = () => {
      if (id !== job) return;
      if (reduce) { out.innerHTML = lines.join("\n"); return; }
      if (i >= lines.length) return;
      out.innerHTML += lines[i++] + "\n"; out.scrollTop = out.scrollHeight;
      setTimeout(next, 55);
    };
    next();
  };
  const header = cmd => [line(`$ python avalon_scan.py ${cmd} --demo`, "p"), line("DEMO MODE: simulated 2003 Avalon, no adapter needed.", "d"), "", "Connected to the car. Protocol: ISO 9141-2 (simulated)", ""];
  const t0 = performance.now();
  const sim = () => {
    const t = (performance.now() - t0) / 1000, ph = (t % 40) / 40, n = a => (Math.random() - .5) * 2 * a;
    const thr = ph < .25 ? 0 : ph < .5 ? 35 : 12, kph = ph < .25 ? 0 : Math.min(100, (ph - .25) * 400);
    const rpm = (ph < .25 ? 650 : 1200 + kph * 18 + thr * 20) + n(15);
    return {rpm, mph:kph * .621, cool:Math.min(90, 25 + t * 2) * 9 / 5 + 32, load:18 + thr * 1.5 + n(1), thr:14 + thr + n(.3), stft:2 + 4 * Math.sin(t * 3) + n(1), ltft:11.7};
  };
  const cmds = {
    info: () => [...header("info"), "Supported live data:", ...["Engine RPM","Vehicle speed","Coolant temperature","Intake air temperature","Engine load","Throttle position","Timing advance","Mass air flow","Fuel trim, banks 1 and 2","Downstream O2 sensors","Adapter voltage"].map(s => `  [yes] ${esc(s)}`)],
    codes: () => [...header("codes"), line("Check engine light: ON", "w"), "Stored codes reported by the ECU: 2", "", "Codes:",
      `  ${line("P0171", "r")}  System Too Lean (Bank 1)`, `  ${line("P1349", "r")}  Variable valve timing (VVT) system malfunction (bank 1)  [Toyota-specific]`, "",
      "Readiness monitors (all should be 'ready' to pass a smog check):",
      ...[["Misfire",1],["Fuel system",1],["Components",1],["Catalyst",1],["Evaporative system",0],["Oxygen sensor",1],["Oxygen sensor heater",1]].map(([m, r]) => r ? `  ready      ${m}` : `  ${line("NOT ready", "w")}  ${m}`)],
    clear: () => [...header("clear"), "Clearing codes will:", "  - turn off the check engine light (it comes back if the problem is still there)", "  - erase the stored codes and freeze-frame data", "  - reset the readiness monitors, so the car will FAIL a smog check", "    until it's been driven normally for a few days", "", "Do this with the key ON and the engine OFF.", "", "Clear codes now? [y/N] n", line("Cancelled. Nothing was changed.", "p")]
  };
  const run = name => {
    const id = ++job; clearInterval(live); out.innerHTML = "";
    document.querySelectorAll(".cmd").forEach(b => b.setAttribute("aria-pressed", b.dataset.cmd === name));
    if (name !== "live") { type(cmds[name](), id); return; }
    out.innerHTML = header("live").join("\n") + "\n<span id='dash'></span>";
    const dash = $("dash");
    const bar = (x, max) => `<span class="meter"><b style="width:${Math.max(0, Math.min(100, x / max * 100)).toFixed(0)}%"></b></span>`;
    const draw = () => {
      const v = sim();
      dash.innerHTML =
        `Engine RPM        ${v.rpm.toFixed(0).padStart(6)} rpm  ${bar(v.rpm, 4500)}\n` +
        `Vehicle speed     ${v.mph.toFixed(0).padStart(6)} mph  ${bar(v.mph, 70)}\n` +
        `Coolant temp      ${v.cool.toFixed(0).padStart(6)} °F   ${bar(v.cool - 60, 150)}\n` +
        `Engine load       ${v.load.toFixed(1).padStart(6)} %    ${bar(v.load, 100)}\n` +
        `Throttle          ${v.thr.toFixed(1).padStart(6)} %    ${bar(v.thr, 100)}\n` +
        `Short fuel trim 1 ${v.stft.toFixed(1).padStart(6)} %\n` +
        `Long fuel trim 1  ${line(v.ltft.toFixed(1).padStart(6) + " %", "w")}  ${line("running lean, matches P0171", "d")}\n\n` +
        line("Logging to CSV. Press another command to stop.", "d");
    };
    draw(); live = setInterval(draw, 500);
  };
  document.querySelectorAll(".cmd").forEach(b => b.addEventListener("click", () => run(b.dataset.cmd)));
  run("codes");

  /* ---------- Beat the coin ---------- */
  const chart = $("chart");
  let prices = [], tries = 0, hits = 0;
  const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const newDay = p => +(p * (1 + .0003 + .011 * gauss())).toFixed(2);
  const drawChart = () => {
    if (!prices.length) return;
    const w = chart.clientWidth || 500, h = 220, pad = 8, show = prices.slice(-50);
    const lo = Math.min(...show), hi = Math.max(...show), sx = (w - pad * 2) / (show.length - 1), sy = v => h - pad - (v - lo) / (hi - lo || 1) * (h - pad * 2);
    chart.setAttribute("viewBox", `0 0 ${w} ${h}`);
    const d = show.map((v, i) => `${i ? "L" : "M"}${(pad + i * sx).toFixed(1)} ${sy(v).toFixed(1)}`).join(" ");
    const lx = pad + (show.length - 1) * sx, ly = sy(show[show.length - 1]);
    chart.innerHTML = `<path d="${d} L${lx.toFixed(1)} ${h} L${pad} ${h}Z" fill="rgba(31,107,102,.08)"/><path d="${d}" fill="none" stroke="#17423f" stroke-width="2"/><circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="5" fill="#d8486f"/><text x="${(lx - 10).toFixed(1)}" y="${Math.max(16, ly - 12).toFixed(1)}" text-anchor="end" font-size="13" fill="#6a6257" font-family="Instrument Sans, sans-serif">${prices[prices.length - 1].toFixed(2)}</text>`;
  };
  const chartRO = new ResizeObserver(drawChart);
  chartRO.observe(chart);
  const newGame = () => {
    prices = [400]; for (let i = 0; i < 59; i++) prices.push(newDay(prices[prices.length - 1]));
    tries = hits = 0; $("hits").textContent = 0; $("tries").textContent = 0; $("verdict").textContent = "";
    $("up").disabled = $("down").disabled = false; drawChart();
  };
  const guess = up => {
    if (tries >= 10) return;
    const last = prices[prices.length - 1], nx = newDay(last); prices.push(nx);
    const right = (nx > last) === up; tries++; if (right) hits++;
    $("hits").textContent = hits; $("tries").textContent = tries; drawChart();
    $("verdict").textContent = tries < 10
      ? `${right ? "Right" : "Wrong"}: it went ${nx > last ? "up" : "down"} ${Math.abs((nx / last - 1) * 100).toFixed(2)}%.`
      : `${hits} out of 10. A coin averages 5. Over 3,200+ real trading days, neither of my models (logistic regression and a random forest) found a statistically significant edge over simply buying and holding.`;
    if (tries >= 10) $("up").disabled = $("down").disabled = true;
  };
  $("up").addEventListener("click", () => guess(true));
  $("down").addEventListener("click", () => guess(false));
  $("reset").addEventListener("click", newGame);
  newGame();

  /* ---------- Mini quiz ---------- */
  let qi = 0, qs = 0;
  const qbox = $("quiz");
  const showQ = () => {
    if (qi >= quiz.length) {
      qbox.innerHTML = `<p class="q">${qs} of ${quiz.length}. ${qs === quiz.length ? "You were paying attention." : "It's all on this page, if you want a rematch."}</p><button class="btn" type="button" id="again">Play again</button>`;
      $("again").addEventListener("click", () => { qi = qs = 0; showQ(); }); return;
    }
    const q = quiz[qi];
    qbox.innerHTML = `<p class="note" style="margin:6px 0 0">Question ${qi + 1} of ${quiz.length}</p><p class="q">${esc(q.q)}</p><div class="opts">${q.a.map((a, k) => `<button class="opt" type="button" data-k="${k}">${esc(a)}</button>`).join("")}</div>`;
    qbox.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => {
      if (+b.dataset.k === q.right) qs++;
      qbox.querySelectorAll(".opt").forEach(o => { o.disabled = true; if (+o.dataset.k === q.right) o.classList.add("right"); else if (o === b) o.classList.add("wrong"); });
      setTimeout(() => { qi++; showQ(); }, 1100);
    }));
  };
  showQ();

  /* ---------- Skills with receipts ---------- */
  $("groups").innerHTML = skills.map((g, gi) => `<div class="group"><h3>${esc(g.group)}</h3><div class="chips">${g.items.map((s, si) => `<button class="chip" type="button" data-g="${gi}" data-s="${si}" aria-pressed="false">${esc(s.name)}</button>`).join("")}</div></div>`).join("") + `<p class="certs">${esc(certs)}</p>`;
  const pick = (gi, si) => {
    const s = skills[gi].items[si];
    document.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", +c.dataset.g === gi && +c.dataset.s === si));
    $("used").innerHTML = `<p class="note" style="margin:0 0 4px">Where I've used</p><h3>${esc(s.name)}</h3>` + (s.used.length
      ? `<ul>${s.used.map(u => `<li><button type="button" data-go="${esc(u[1])}">${esc(u[0])}</button>${u[2] ? `<small>${esc(u[2])}</small>` : ""}</li>`).join("")}</ul>`
      : `<p style="margin-top:14px">Coursework and practice so far. No public project to point to yet.</p>`);
    $("used").querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => {
      const g = b.dataset.go;
      if (g.startsWith("stop:")) { touring = 0; go(+g.slice(5)); $("road").scrollIntoView({behavior: reduce ? "auto" : "smooth"}); }
      else $(g).scrollIntoView({behavior: reduce ? "auto" : "smooth", block:"center"});
    }));
  };
  $("groups").addEventListener("click", e => { const c = e.target.closest(".chip"); if (c) pick(+c.dataset.g, +c.dataset.s); });
  pick(0, 0);

  /* ---------- Copy email ---------- */
  $("copy").addEventListener("click", async () => {
    const b = $("copy");
    try { await navigator.clipboard.writeText("ealakkatt@gmail.com"); b.textContent = "Copied"; }
    catch (e) { b.textContent = "ealakkatt@gmail.com"; }
    setTimeout(() => b.textContent = "Copy my email", 2200);
  });
}
