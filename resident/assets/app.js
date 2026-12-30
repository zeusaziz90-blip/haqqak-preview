(() => {
  const D = window.HAQQAK_RT;
  const BASE = "/haqqak-preview/resident/";
  const KEY = "haqqak.resident.requests.v1";
  const LKEY = "haqqak.resident.lang";
  const root = document.getElementById("app");

  const UI = {
    ar: {
      title: "حقّك — نسخة المقيم والسائح",
      home: "الرئيسية", requests: "طلباتي", about: "عن النسخة",
      banner: "حقّك يجهّز لك خطابًا رسميًا، والتقديم يكون منك عبر القناة الرسمية للجهة. هذه النسخة إرشاد عام وليست استشارة قانونية.",
      pickTitle: "اختر نسختك",
      pickLead: "لكل نسخة مواضيعها وخطاباتها الخاصة.",
      resName: "مقيم / موظف بإقامة", resDesc: "العمل والأجور، الإقامة والكفالة، السكن، البنوك، وغيرها من مشاكل المقيمين.",
      tourName: "سائح", tourDesc: "التأشيرة، الطيران، الفنادق، الجولات، التنقل، التسوق، والعمرة.",
      topicsWord: "موضوع",
      changeAud: "تغيير النسخة",
      search: "ابحث في المواضيع", searchPh: "مثال: راتب، إقامة، رحلة، فندق",
      none: "ما لقينا موضوع يطابق البحث.",
      back: "رجوع",
      what: "وش صار معك؟", whatPh: "اكتب باختصار وش صار (اختياري)",
      details: "بيانات الخطاب",
      optionalNote: "كل الحقول اختيارية. أي حقل تتركه فاضي بيطلع في الخطاب كسطر تكمله بخط اليد.",
      name: "اسمك", city: "المدينة", mobile: "رقم التواصل", email: "البريد الإلكتروني",
      make: "جهّز الخطاب", update: "حدّث الخطاب",
      understood: "الموضوع",
      right: "حقك في سطر", source: "المصدر",
      letterTitle: "الخطاب", letterAr: "العربية", letterEn: "English",
      enNote: "This letter is in English. Write the details, names and places in English (or in Latin letters) so the letter reads correctly.",
      enArabicWarn: "Some of what you typed is in Arabic and will appear in Arabic inside this English letter. Edit the details and write them in English.",
      copy: "نسخ", copied: "نُسخ الخطاب", copyFail: "تعذر النسخ. انسخ النص يدويًا.",
      print: "طباعة / PDF", save: "حفظ في طلباتي", saved: "تم الحفظ في طلباتي",
      share: "مشاركة",
      channel: "القناة الرسمية والخطوات", openChannel: "فتح الموقع الرسمي",
      edit: "تعديل البيانات", another: "موضوع آخر",
      freeze: "إذا كان الخصم من بطاقتك وما زال ممكنًا، أوقف البطاقة فورًا من تطبيق البنك قبل أي خطوة.",
      reqTitle: "طلباتي", reqNote: "المحفوظات تبقى على هذا الجهاز فقط.", reqEmpty: "ما فيه خطاب محفوظ بعد.",
      open: "فتح", del: "حذف", start: "ابدأ خطابًا",
      confirmDel: "حذف هذا الخطاب المحفوظ؟",
      downloads: "التنزيلات", privacy: "الخصوصية", chooser: "صفحة اختيار النسخة",
      credit: "تطوير: Zeusco",
      aboutText: "«حقّك — نسخة المقيم والسائح» نسخة تجريبية فيها قسمان منفصلان: قسم للمقيم أو الموظف بإقامة، وقسم للسائح. تختار الموضوع، وتعبّي البيانات، ويطلع لك خطاب رسمي بالعربية والإنجليزية تنسخه أو تطبعه أو تحفظه. حقّك ليس جهة حكومية ولا يقدّم الشكوى نيابة عنك.",
      count: (n) => n + " موضوعًا",
      savedOn: "حُفظ",
    },
    en: {
      title: "Haqqak — Resident & Tourist",
      home: "Home", requests: "My requests", about: "About",
      banner: "Haqqak prepares a formal letter for you; you submit it yourself through the authority's official channel. General guidance, not legal advice.",
      pickTitle: "Choose your version",
      pickLead: "Each version has its own topics and letters.",
      resName: "Resident / employee with iqama", resDesc: "Work and wages, residency and sponsorship, housing, banks, and other issues residents face.",
      tourName: "Tourist", tourDesc: "Visa, flights, hotels, tours, transport, shopping, and Umrah.",
      topicsWord: "topics",
      changeAud: "Change version",
      search: "Search topics", searchPh: "Example: salary, iqama, flight, hotel",
      none: "No topic matches this search.",
      back: "Back",
      what: "What happened?", whatPh: "Briefly describe what happened (optional)",
      details: "Letter details",
      optionalNote: "All fields are optional. Any field left empty appears in the letter as a line to complete by hand.",
      name: "Your name", city: "City", mobile: "Contact number", email: "Email",
      make: "Prepare my letter", update: "Update letter",
      understood: "Topic",
      right: "Your right in one line", source: "Source",
      letterTitle: "Letter", letterAr: "العربية", letterEn: "English",
      enNote: "This letter is in English. Write the details, names and places in English (or in Latin letters) so the letter reads correctly.",
      enArabicWarn: "Some of what you typed is in Arabic and will appear in Arabic inside this English letter. Edit the details and write them in English.",
      copy: "Copy", copied: "Letter copied", copyFail: "Could not copy. Please copy the text manually.",
      print: "Print / PDF", save: "Save to My requests", saved: "Saved to My requests",
      share: "Share",
      channel: "Official channel and steps", openChannel: "Open official website",
      edit: "Edit details", another: "Another topic",
      freeze: "If the charge is on your card and it can still be used, block the card immediately in the bank app before anything else.",
      reqTitle: "My requests", reqNote: "Saved letters stay on this device only.", reqEmpty: "No saved letter yet.",
      open: "Open", del: "Delete", start: "Start a letter",
      confirmDel: "Delete this saved letter?",
      downloads: "Downloads", privacy: "Privacy", chooser: "Version chooser",
      credit: "Built by Zeusco",
      aboutText: "“Haqqak — Resident & Tourist” is a trial version with two separate sections: one for residents or employees with an iqama, and one for tourists. You choose a topic, fill in the details, and get a formal letter in Arabic and English that you can copy, print, or save. Haqqak is not a government body and does not file complaints for you.",
      count: (n) => n + " topics",
      savedOn: "Saved",
    },
  };

  const state = {
    lang: localStorage.getItem(LKEY) === "en" ? "en" : "ar",
    view: "home",
    aud: null,
    topicId: null,
    answers: {},
    personal: {},
    text: "",
    query: "",
    letterLang: null,
    msg: "",
  };

  const t = () => UI[state.lang];
  const topicById = (id) => D.topics.find((x) => x.id === id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function loadRows() {
    try { const r = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(r) ? r : []; } catch { return []; }
  }
  function saveRows(rows) { try { localStorage.setItem(KEY, JSON.stringify(rows)); } catch {} }

  function dates(lang) {
    const now = new Date();
    if (lang === "ar") {
      const h = new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" }).format(now);
      const g = new Intl.DateTimeFormat("ar-SA-u-ca-gregory", { day: "numeric", month: "long", year: "numeric" }).format(now);
      return { h, g };
    }
    return { g: new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(now) };
  }

  // Optional field prefixes: if empty, drop the phrase; if filled, prefix.
  const PREFIX = {
    amountopt: { ar: "، ومقداره ", en: ", amounting to " },
    reason: { ar: "، وقيل لي إن السبب: ", en: ". The reason given to me was: " },
    contract: { ar: "، رقم العقد ", en: ", contract no. " },
    ref: { ar: "، والرقم المرجعي ", en: ", reference no. " },
    claimopt: { ar: "، رقم المطالبة ", en: ", claim no. " },
    accountopt: { ar: "، رقم الحساب ", en: ", account no. " },
    orderopt: { ar: "، رقم الطلب ", en: ", order no. " },
    invoice: { ar: "، رقم الفاتورة ", en: ", bill no. " },
    tracking: { ar: "، رقم التتبع ", en: ", tracking no. " },
    booking: { ar: "، رقم الحجز ", en: ", booking no. " },
    trip: { ar: "، رقم الرحلة ", en: ", trip no. " },
    policy: { ar: "، رقم الوثيقة ", en: ", policy no. " },
    depositopt: { ar: "، ومبلغ التأمين ", en: ", deposit " },
    newemp: { ar: "، وأرغب في الانتقال إلى ", en: ", and I wish to move to " },
    taxi: { ar: " (", en: " (" },
  };
  const SUFFIX = { taxi: { ar: ")", en: ")" } };

  function fillTemplate(tpl, topic, lang) {
    return tpl.replace(/\{\{(\w+)\}\}/g, (_, id) => {
      const v = String(state.answers[id] || "").trim();
      const f = topic.f.find((x) => x[0] === id);
      if (PREFIX[id]) {
        if (!v) return "";
        return PREFIX[id][lang] + v + (SUFFIX[id] ? SUFFIX[id][lang] : "");
      }
      if (id === "amountcomma") return String(state.answers.amountopt || "").trim() ? "," : "";
      if (v) return v;
      return "........................";
    });
  }

  function compose(topic, lang) {
    const body = D.B[topic.body];
    const p = state.personal;
    const facts = String(state.text || "").trim();
    const L = [];
    if (lang === "ar") {
      const d = dates("ar");
      L.push("بسم الله الرحمن الرحيم", "");
      L.push("إلى: " + body.ar);
      L.push("التاريخ: " + d.h);
      L.push("الموافق: " + d.g);
      L.push("الموضوع: " + topic.subAr, "");
      L.push("السلام عليكم ورحمة الله وبركاته،", "");
      L.push(fillTemplate(topic.stAr, topic, "ar"));
      if (facts) L.push("", "وأوضح ما حدث بما يلي: " + facts);
      L.push("", "وعليه ألتمس منكم التكرم بما يلي:");
      topic.dAr.forEach((x, i) => L.push((i + 1) + ". " + x + "."));
      L.push("", "وأرفق ما يأتي:");
      topic.aAr.forEach((x, i) => L.push((i + 1) + ". " + x + "."));
      L.push("", "وتفضلوا بقبول فائق الاحترام والتقدير.", "");
      L.push("مقدم الطلب: " + (p.name?.trim() || "........................"));
      L.push("المدينة: " + (p.city?.trim() || "........................"));
      if (p.mobile?.trim()) L.push("رقم التواصل: " + p.mobile.trim());
      if (p.email?.trim()) L.push("البريد الإلكتروني: " + p.email.trim());
    } else {
      const d = dates("en");
      L.push("To: " + body.en);
      L.push("Date: " + d.g);
      L.push("Subject: " + topic.subEn, "");
      L.push("Dear Sir or Madam,", "");
      L.push(fillTemplate(topic.stEn, topic, "en"));
      if (facts) L.push("", "In my own words: " + facts);
      L.push("", "I therefore kindly request the following:");
      topic.dEn.forEach((x, i) => L.push((i + 1) + ". " + x + "."));
      L.push("", "I attach the following:");
      topic.aEn.forEach((x, i) => L.push((i + 1) + ". " + x + "."));
      L.push("", "Yours faithfully,", "");
      L.push("Applicant: " + (p.name?.trim() || "........................"));
      L.push("City: " + (p.city?.trim() || "........................"));
      if (p.mobile?.trim()) L.push("Contact number: " + p.mobile.trim());
      if (p.email?.trim()) L.push("Email: " + p.email.trim());
    }
    return L.join("\n");
  }

  function setDir() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.title = t().title;
  }

  function header() {
    const u = t();
    const nav = (v, label) => '<button type="button" class="navbtn' + (state.view === v || (v === "home" && ["topics", "form", "letter"].includes(state.view)) ? " active" : "") + '" data-act="view" data-view="' + v + '">' + label + "</button>";
    return '<header class="header"><button type="button" class="wordmark" data-act="view" data-view="home">' + esc(u.title) + '</button>' +
      '<div class="head-actions"><button type="button" class="langbtn" data-act="lang" aria-label="Language">' + (state.lang === "ar" ? "English" : "العربية") + "</button></div>" +
      '<nav class="nav">' + nav("home", u.home) + nav("requests", u.requests) + nav("about", u.about) + "</nav></header>" +
      '<p class="banner">' + esc(u.banner) + "</p>";
  }

  function footer() {
    const u = t();
    return '<footer class="footer"><p><a href="' + BASE + 'downloads/">' + u.downloads + '</a> · <a href="' + BASE + 'privacy.html">' + u.privacy + '</a> · <a href="/haqqak-preview/">' + u.chooser + '</a></p><p class="credit">' + u.credit + "</p></footer>";
  }

  function backBtn() {
    return '<button type="button" class="btn back" data-act="back">' + (state.lang === "ar" ? "→ " : "← ") + t().back + "</button>";
  }

  function viewPick() {
    const u = t();
    const n = (a) => D.topics.filter((x) => x.audience === a).length;
    return '<section class="stack"><h1>' + u.pickTitle + '</h1><p class="muted">' + u.pickLead + '</p><div class="aud-grid">' +
      '<button type="button" class="aud" data-act="aud" data-aud="resident"><span class="aud-name">' + u.resName + '</span><span class="aud-desc">' + u.resDesc + '</span><span class="aud-count">' + u.count(n("resident")) + "</span></button>" +
      '<button type="button" class="aud" data-act="aud" data-aud="tourist"><span class="aud-name">' + u.tourName + '</span><span class="aud-desc">' + u.tourDesc + '</span><span class="aud-count">' + u.count(n("tourist")) + "</span></button>" +
      "</div></section>";
  }

  function viewTopics() {
    const u = t();
    const groups = state.aud === "resident" ? D.resident : D.tourist;
    const q = state.query.trim().toLowerCase();
    const list = D.topics.filter((x) => x.audience === state.aud).filter((x) => !q || [x.ar, x.en, x.exAr, x.exEn, D.B[x.body].ar, D.B[x.body].en].join(" ").toLowerCase().includes(q));
    let html = '<section class="stack">' + backBtn() + '<div class="row-between"><h1>' + (state.aud === "resident" ? u.resName : u.tourName) + '</h1><button type="button" class="linkish" data-act="view" data-view="home">' + u.changeAud + "</button></div>";
    html += '<label class="field">' + u.search + '<input id="q" value="' + esc(state.query) + '" placeholder="' + esc(u.searchPh) + '" data-input="query"></label>';
    if (!list.length) html += '<p class="notice">' + u.none + "</p>";
    for (const g of groups) {
      const items = list.filter((x) => x.group === g.id);
      if (!items.length) continue;
      html += '<section class="group"><h2>' + esc(state.lang === "ar" ? g.ar : g.en) + '</h2><div class="topic-list">';
      for (const x of items) {
        html += '<button type="button" class="topic" data-act="topic" data-id="' + x.id + '"><span class="topic-title">' + esc(state.lang === "ar" ? x.ar : x.en) + '</span><span class="topic-ex">' + esc(state.lang === "ar" ? x.exAr : x.exEn) + "</span></button>";
      }
      html += "</div></section>";
    }
    return html + "</section>";
  }

  function viewForm(showLetter) {
    const u = t();
    const x = topicById(state.topicId);
    const body = D.B[x.body];
    const L = state.lang;
    let html = '<section class="stack">' + backBtn();
    html += '<h1 class="confirm-line">' + u.understood + ": <strong>" + esc(L === "ar" ? x.ar : x.en) + "</strong></h1>";
    if (x.urgent === "freeze") html += '<div class="urgent" role="alert">' + esc(u.freeze) + "</div>";
    if (x.rightAr) {
      html += '<div class="rightbox"><strong>' + u.right + ":</strong> " + esc(L === "ar" ? x.rightAr : x.rightEn);
      if (x.src) html += '<br><span class="small">' + u.source + ": " + (x.src.startsWith("http") ? '<a href="' + x.src + '" target="_blank" rel="noopener noreferrer" dir="ltr">' + (L === "ar" ? "الصفحة الرسمية للمصدر" : "Official source page") + "</a>" : esc(x.src)) + "</span>";
      html += "</div>";
    }
    if (!showLetter) {
      html += '<label class="field" for="problem">' + u.what + '<textarea id="problem" rows="3" placeholder="' + esc(u.whatPh) + '" data-input="text">' + esc(state.text) + "</textarea></label>";
      html += '<section class="panel"><h2>' + u.details + '</h2><p class="small muted">' + u.optionalNote + "</p>";
      for (const f of x.f) {
        html += '<label class="field">' + esc(L === "ar" ? f[1] : f[2]) + '<input data-answer="' + f[0] + '" value="' + esc(state.answers[f[0]] || "") + '"></label>';
      }
      for (const [k, lab] of [["name", u.name], ["city", u.city], ["mobile", u.mobile], ["email", u.email]]) {
        html += '<label class="field">' + lab + '<input data-personal="' + k + '" value="' + esc(state.personal[k] || "") + '"' + (k === "mobile" || k === "email" ? ' dir="ltr"' : "") + "></label>";
      }
      html += '<button type="button" class="btn btn-primary btn-block" data-act="make">' + u.make + "</button></section>";
    } else {
      html += letterBlock(x);
      html += channelBlock(x, body);
      html += '<div class="btn-row"><button type="button" class="btn" data-act="edit">' + u.edit + '</button><button type="button" class="btn" data-act="topics">' + u.another + "</button></div>";
    }
    return html + "</section>";
  }

  function letterBlock(x) {
    const u = t();
    const ll = state.letterLang || state.lang;
    const text = compose(x, ll);
    return '<section class="panel" id="letter"><div class="row-between"><h1 class="h2">' + u.letterTitle + '</h1><div class="seg" role="group"><button type="button" class="segbtn' + (ll === "ar" ? " active" : "") + '" data-act="letterlang" data-ll="ar">' + u.letterAr + '</button><button type="button" class="segbtn' + (ll === "en" ? " active" : "") + '" data-act="letterlang" data-ll="en">' + u.letterEn + "</button></div></div>" +
      (ll === "en" ? '<p class="notice en-note">' + esc(u.enNote) + (/[\u0600-\u06FF]/.test([state.text].concat(Object.values(state.answers || {}), Object.values(state.personal || {})).join(" ")) ? ' <strong class="en-warn">' + esc(u.enArabicWarn) + "</strong>" : "") + "</p>" : "") +
      '<article class="letter" dir="' + (ll === "ar" ? "rtl" : "ltr") + '" lang="' + ll + '">' + esc(text) + "</article>" +
      '<div class="btn-row"><button type="button" class="btn btn-primary" data-act="copy">' + u.copy + '</button><button type="button" class="btn" data-act="print">' + u.print + '</button><button type="button" class="btn" data-act="save">' + u.save + "</button>" +
      (navigator.share ? '<button type="button" class="btn" data-act="share">' + u.share + "</button>" : "") + "</div>" +
      (state.msg ? '<p class="muted" role="status">' + esc(state.msg) + "</p>" : "") + "</section>";
  }

  function channelBlock(x, body) {
    const u = t();
    const L = state.lang;
    const steps = L === "ar" ? body.stepsAr : body.stepsEn;
    return '<section class="panel channel"><h2>' + u.channel + "</h2><p><strong>" + esc(L === "ar" ? body.ar : body.en) + "</strong></p><p>" + esc(L === "ar" ? body.chAr : body.chEn) + "</p>" +
      (body.url ? '<p><a href="' + body.url + '" target="_blank" rel="noopener noreferrer">' + u.openChannel + ": " + esc(body.url.replace(/^https?:\/\//, "")) + "</a></p>" : "") +
      "<ol>" + steps.map((s) => "<li>" + esc(s) + "</li>").join("") + "</ol></section>";
  }

  function viewRequests() {
    const u = t();
    const rows = loadRows();
    let html = '<section class="stack"><div class="row-between"><h1>' + u.reqTitle + '</h1><button type="button" class="btn btn-primary" data-act="view" data-view="home">' + u.start + '</button></div><p class="muted">' + u.reqNote + "</p>";
    if (!rows.length) html += '<p class="notice">' + u.reqEmpty + "</p>";
    for (const r of rows) {
      const x = topicById(r.topicId);
      const label = x ? (state.lang === "ar" ? x.ar : x.en) : r.topicId;
      const aud = r.aud === "resident" ? u.resName : u.tourName;
      html += '<article class="draft"><strong>' + esc(label) + '</strong><p class="small muted">' + esc(aud) + " · " + u.savedOn + " " + esc(new Date(r.savedAt).toLocaleString(state.lang === "ar" ? "ar-SA-u-ca-gregory" : "en-GB")) + '</p><p class="small preview" dir="auto">' + esc((r.preview || "").slice(0, 160)) + '</p><div class="btn-row"><button type="button" class="btn" data-act="open" data-id="' + esc(r.id) + '">' + u.open + '</button><button type="button" class="btn" data-act="del" data-id="' + esc(r.id) + '">' + u.del + "</button></div></article>";
    }
    return html + "</section>";
  }

  function viewAbout() {
    const u = t();
    return '<section class="stack">' + backBtn() + "<h1>" + u.about + "</h1><p>" + esc(u.aboutText) + "</p></section>";
  }

  function render(keepScroll) {
    setDir();
    const y = window.scrollY;
    let main = "";
    if (state.view === "home") main = viewPick();
    else if (state.view === "topics") main = viewTopics();
    else if (state.view === "form") main = viewForm(false);
    else if (state.view === "letter") main = viewForm(true);
    else if (state.view === "requests") main = viewRequests();
    else if (state.view === "about") main = viewAbout();
    root.innerHTML = '<div class="app">' + header() + '<main class="shell">' + main + "</main>" + footer() + "</div>";
    if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
  }

  function currentLetterText() {
    const x = topicById(state.topicId);
    return compose(x, state.letterLang || state.lang);
  }

  root.addEventListener("input", (e) => {
    const el = e.target;
    if (el.dataset.input === "query") {
      state.query = el.value;
      const pos = el.selectionStart;
      render(true);
      const q = document.getElementById("q");
      if (q) { q.focus(); try { q.setSelectionRange(pos, pos); } catch {} }
    } else if (el.dataset.input === "text") state.text = el.value;
    else if (el.dataset.answer) state.answers[el.dataset.answer] = el.value;
    else if (el.dataset.personal) state.personal[el.dataset.personal] = el.value;
  });

  root.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const act = b.dataset.act;
    state.msg = "";
    if (act === "lang") {
      state.lang = state.lang === "ar" ? "en" : "ar";
      try { localStorage.setItem(LKEY, state.lang); } catch {}
      render(true); return;
    }
    if (act === "view") { state.view = b.dataset.view; if (state.view === "home") state.query = ""; render(); return; }
    if (act === "aud") { state.aud = b.dataset.aud; state.query = ""; state.view = "topics"; render(); return; }
    if (act === "topic") { state.topicId = b.dataset.id; state.answers = {}; state.text = ""; state.letterLang = null; state.view = "form"; render(); return; }
    if (act === "topics") { state.view = "topics"; render(); return; }
    if (act === "make") { state.view = "letter"; render(); setTimeout(() => document.getElementById("letter")?.scrollIntoView({ behavior: "smooth", block: "start" }), 30); return; }
    if (act === "edit") { state.view = "form"; render(); return; }
    if (act === "letterlang") { state.letterLang = b.dataset.ll; render(true); return; }
    if (act === "back") {
      if (state.view === "letter") state.view = "form";
      else if (state.view === "form") state.view = "topics";
      else if (state.view === "topics" || state.view === "about" || state.view === "requests") state.view = state.view === "topics" ? "home" : "home";
      render(); return;
    }
    if (act === "copy") {
      const txt = currentLetterText();
      try { await navigator.clipboard.writeText(txt); state.msg = t().copied; }
      catch {
        const ta = document.createElement("textarea"); ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
        const ok = document.execCommand("copy"); ta.remove(); state.msg = ok ? t().copied : t().copyFail;
      }
      render(true); return;
    }
    if (act === "print") { window.print(); return; }
    if (act === "save") {
      const x = topicById(state.topicId);
      const rows = loadRows();
      const id = x.id + ":" + JSON.stringify(state.answers) + ":" + state.text;
      const next = [{ id, topicId: x.id, aud: x.audience, answers: state.answers, personal: state.personal, text: state.text, letterLang: state.letterLang || state.lang, preview: compose(x, state.lang), savedAt: new Date().toISOString() }, ...rows.filter((r) => r.id !== id)];
      saveRows(next);
      state.msg = t().saved; render(true); return;
    }
    if (act === "share") {
      try { await navigator.share({ title: t().title, text: currentLetterText() }); } catch {}
      return;
    }
    if (act === "open") {
      const r = loadRows().find((z) => z.id === b.dataset.id);
      if (!r) return;
      const x = topicById(r.topicId);
      if (!x) return;
      state.aud = x.audience; state.topicId = x.id; state.answers = r.answers || {}; state.personal = r.personal || {}; state.text = r.text || ""; state.letterLang = r.letterLang || null; state.view = "letter";
      render(); return;
    }
    if (act === "del") {
      if (!confirm(t().confirmDel)) return;
      saveRows(loadRows().filter((z) => z.id !== b.dataset.id));
      render(true); return;
    }
  });

  render();
  window.HAQQAK_RT_STATE = state;
})();
