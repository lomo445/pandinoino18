document.addEventListener("DOMContentLoaded", () => {
  // ===== PERSONALIZZA QUI =====
  const COPY = {
    t1: "Da qui in poi: solo Panda Energy e ricordi belli.",
    t2: "Auguri pandino e sempre Nives Merda.",
    t3: "Ultimo indizio: *#*🖕🏻*# Fine spoiler.",
  };

  const TRIP = {
    from: "Bologna",
    to: "Lisbona",
    outDateLabel: "21 gennaio",
    outTime: "15:35 - 17:40",
    backDateLabel: "23 gennaio",
    backTime: "20:40 - 00:45",
    code: "PANDINO-18",

    // AGGIUNGI I LINK QUI (se non li hai ancora, lascia "" e non rompe nulla)
    voucherPdfUrl: "",
    bookingImageUrl: "",
  };

  const ANSWERS = { q1: "Panda", q2: "Panda", q3: "Esperienza" };

  // ===== UTILS =====
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  function safeSetText(sel, text) {
    const el = $(sel);
    if (el) el.textContent = text;
  }

  function safeSetHref(sel, href) {
    const el = $(sel);
    if (!el) return;
    if (href && href.trim().length > 0) {
      el.href = href;
      el.style.display = "";
    } else {
      // se non hai ancora il link, lo nascondo così non clicca su "#"
      el.style.display = "none";
    }
  }

  function showStep(n) {
    $$(".slide").forEach((sl) => sl.classList.remove("is-active"));
    const target = $(`.slide[data-step="${n}"]`);
    if (target) target.classList.add("is-active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ===== INIT TEXTS =====
  safeSetText("#t1", COPY.t1);
  safeSetText("#t2", COPY.t2);
  safeSetText("#t3", COPY.t3);

  safeSetHref("#pdfLink", TRIP.voucherPdfUrl);
  safeSetHref("#imgLink", TRIP.bookingImageUrl);

  // ===== NAV =====
  const startBtn = $("#startBtn");
  if (startBtn) startBtn.addEventListener("click", () => showStep(1));

  $$("[data-next]").forEach((b) =>
    b.addEventListener("click", () => {
      const step = Number(b.closest(".slide")?.dataset.step ?? 0);
      showStep(step + 1);
    })
  );

  $$("[data-prev]").forEach((b) =>
    b.addEventListener("click", () => {
      const step = Number(b.closest(".slide")?.dataset.step ?? 0);
      showStep(step - 1);
    })
  );

  const restartBtn = $("#restartBtn");
  if (restartBtn) restartBtn.addEventListener("click", () => showStep(0));

  // help modal
  const openHelp = $("#openHelp");
  if (openHelp) {
    openHelp.addEventListener("click", () => {
      const m = $("#helpModal");
      if (m && typeof m.showModal === "function") m.showModal(); // showModal [web:97]
    });
  }

  // details modal
  const openDetailsBtn = $("#openDetailsBtn");
  if (openDetailsBtn) {
    openDetailsBtn.addEventListener("click", () => {
      const m = $("#detailsModal");
      if (m && typeof m.showModal === "function") m.showModal(); // showModal [web:97]
    });
  }

  // ===== QUIZ =====
  function getRadioValue(name) {
    const el = $(`input[name="${name}"]:checked`);
    return el ? el.value : null;
  }

  function evaluateQuiz() {
    const given = { q1: getRadioValue("q1"), q2: getRadioValue("q2"), q3: getRadioValue("q3") };

    if (!given.q1 || !given.q2 || !given.q3) {
      return { ok: false, score: 0, msg: "Compila tutte e 3 le risposte 🙂" };
    }

    let score = 0;
    if (given.q1 === ANSWERS.q1) score++;
    if (given.q2 === ANSWERS.q2) score++;
    if (given.q3 === ANSWERS.q3) score++;

    if (score === 3) return { ok: true, score, msg: "Perfetto. Sblocco in corso…" };
    if (score === 2) return { ok: false, score, msg: "Ci sei quasi: 2/3. Riprova 🙂" };
    return { ok: false, score, msg: "Riprova 🙂" };
  }

  function fillTripReveal() {
    safeSetText("#revealTitle", `${TRIP.from} → ${TRIP.to}`);
    safeSetText("#revealSubtitle", "Pandatime. Panda on tour.");

    safeSetText("#outLine", `${TRIP.from} → ${TRIP.to}`);
    safeSetText("#outWhen", `${TRIP.outDateLabel} • ${TRIP.outTime}`);
    safeSetText("#backLine", `${TRIP.to} → ${TRIP.from}`);
    safeSetText("#backWhen", `${TRIP.backDateLabel} • ${TRIP.backTime}`);

    // (nel tuo HTML al momento non c'è codeTxt/copyBtn: quindi non lo forzo)
    safeSetText("#codeTxt", TRIP.code);
  }

  const quizForm = $("#quizForm");
  if (quizForm) {
    quizForm.addEventListener("submit", (e) => {
      e.preventDefault(); // evita reload pagina [web:121]
      const r = evaluateQuiz();
      safeSetText("#quizResult", r.msg);

      if (r.ok) {
        fillTripReveal();
        setTimeout(() => showStep(5), 550); // delay in ms [web:101]
      }
    });
  }

  // start
  showStep(0);
});
