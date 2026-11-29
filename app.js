// Possum School — Program B2 (Pakiet 1) Interactive Controller v3 (Welcome Screen + New Brand Logo)
(function () {
  const STORAGE_KEY = "possum_school_b2_pakiet1_v3";
  const LOGO_PATH = "./media/possum_school_logo.jpg";
  const lessons = window.POSSUM_B2_PAKIET_1 || [];

  const defaultState = {
    progress: {
      LESSON_B2_01: { m1: false, m2: false, m3: false },
      LESSON_B2_02: { m1: false, m2: false, m3: false },
      LESSON_B2_03: { m1: false, m2: false, m3: false }
    },
    settings: {
      reduceMotion: false,
      handMode: "full"
    }
  };

  let state = loadState();
  let view = { screen: "welcome", lessonId: null, module: 1, filterTag: "all" };
  let activeInputEl = null;

  let mod1State = {};
  let mod2State = {};
  let mod3State = {};

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("possum_school_b2_pakiet1_v2");
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      const parsed = JSON.parse(raw);
      return {
        progress: Object.assign({}, defaultState.progress, parsed.progress || {}),
        settings: Object.assign({}, defaultState.settings, parsed.settings || {})
      };
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function getTotalXP() {
    let xp = 0;
    lessons.forEach((l) => {
      const p = state.progress[l.id] || {};
      if (p.m1) xp += 15;
      if (p.m2) xp += 20;
      if (p.m3) xp += 25;
    });
    return xp;
  }

  function applySettings() {
    document.body.classList.toggle("reduce-motion", !!state.settings.reduceMotion);
    document.body.classList.remove("hand-right", "hand-left");
    if (state.settings.handMode === "right") document.body.classList.add("hand-right");
    if (state.settings.handMode === "left") document.body.classList.add("hand-left");

    const rmInput = document.getElementById("toggle-reduce-motion");
    const hmSelect = document.getElementById("select-hand-mode");
    if (rmInput) rmInput.checked = !!state.settings.reduceMotion;
    if (hmSelect) hmSelect.value = state.settings.handMode || "full";
  }

  function updateHeader() {
    const topBar = document.getElementById("top-bar");
    const xpBadge = document.getElementById("xp-badge");
    const backBtn = document.getElementById("btn-back-hub");
    const brandBtn = document.getElementById("btn-brand-welcome");
    const stepper = document.getElementById("module-stepper");
    const topTitle = document.getElementById("top-title");
    const topSub = document.getElementById("top-subtitle");

    if (view.screen === "welcome") {
      topBar.classList.add("hidden");
      stepper.classList.add("hidden");
      return;
    }

    topBar.classList.remove("hidden");
    xpBadge.textContent = `${getTotalXP()} / 180 XP`;

    if (view.screen === "hub") {
      backBtn.classList.add("hidden");
      brandBtn.classList.remove("hidden");
      stepper.classList.add("hidden");
      topSub.textContent = "Possum School • Certyfikat B2";
      topTitle.textContent = "Program B2 — Pakiet 1";
    } else {
      const lesson = getLesson(view.lessonId);
      backBtn.classList.remove("hidden");
      brandBtn.classList.add("hidden");
      stepper.classList.remove("hidden");
      topSub.textContent = `Klaster ${lesson.number}/3 • ${lesson.duration}`;
      topTitle.textContent = lesson.title;

      const p = state.progress[lesson.id] || {};
      document.querySelectorAll(".step-pill").forEach((btn) => {
        const m = Number(btn.dataset.mod);
        btn.classList.toggle("active", view.module === m);
        btn.classList.toggle("done", !!p[`m${m}`]);
      });
    }
  }

  function getLesson(id) {
    return lessons.find((l) => l.id === id);
  }

  function setBottomCTA(html) {
    const bar = document.getElementById("bottom-bar");
    const inner = document.getElementById("bottom-bar-inner");
    if (!html) {
      bar.classList.add("hidden");
      inner.innerHTML = "";
    } else {
      bar.classList.remove("hidden");
      inner.innerHTML = html;
    }
  }

  function render() {
    applySettings();
    updateHeader();
    hideTooltip();
    hideDiacritics();

    const main = document.getElementById("main-content");
    main.classList.toggle("main-content--welcome", view.screen === "welcome");
    main.classList.remove("screen-animate");
    void main.offsetWidth;
    main.classList.add("screen-animate");

    main.scrollTop = 0;
    window.scrollTo(0, 0);

    if (view.screen === "welcome") {
      renderWelcome(main);
    } else if (view.screen === "hub") {
      renderHub(main);
    } else if (view.screen === "lesson") {
      if (view.module === 1) renderModule1(main);
      if (view.module === 2) renderModule2(main);
      if (view.module === 3) renderModule3(main);
    } else if (view.screen === "summary") {
      renderSummary(main);
    }
  }

  // ==================== SCREEN 3.0: WELCOME SCREEN ====================
  function renderWelcome(container) {
    const totalXP = getTotalXP();
    const hasProgress = totalXP > 0;

    container.innerHTML = `
      <section class="welcome-screen" aria-label="Ekran powitalny Possum School">
        <div class="welcome-top-actions">
          <button type="button" id="btn-welcome-settings" class="icon-btn" aria-label="Ustawienia komfortu" title="Ustawienia komfortu i ręki">⚙️</button>
        </div>

        <div class="welcome-center">
          <img
            src="${LOGO_PATH}"
            alt="Logo Possum School — maskotka oposa"
            class="welcome-logo"
            width="150"
            height="150"
          />
          <h1 class="welcome-title">Possum School</h1>
          <p class="welcome-subtitle">Twój przewodnik po języku polskim (A2–B2)</p>
          <p class="welcome-desc">
            Witaj! Готуйся до сертифікаційного іспиту B2 у зручному ритмі по 30–40 хвилин.
          </p>

          ${hasProgress
            ? `<div class="welcome-xp-badge">⭐ Twój postęp: ${totalXP} / 180 XP</div>`
            : `<div class="welcome-xp-badge welcome-xp-badge--new">Pakiet 1: Poziom B2 • 3 klastry</div>`}
        </div>
      </section>
    `;

    document.getElementById("btn-welcome-settings").addEventListener("click", () => {
      document.getElementById("settings-modal").classList.remove("hidden");
    });

    setBottomCTA(`
      <button type="button" id="btn-start-learning" class="btn-primary">
        ${hasProgress ? "Kontynuuj naukę" : "Rozpocznij naukę"}
      </button>
    `);

    document.getElementById("btn-start-learning").addEventListener("click", () => {
      view.screen = "hub";
      render();
    });
  }

  // ==================== SCREEN 0: HUB ====================
  function renderHub(container) {
    setBottomCTA(null);
    const allTags = [];
    lessons.forEach((l) => l.grammarTags.forEach((t) => allTags.push(t)));

    const filtered = view.filterTag === "all"
      ? lessons
      : lessons.filter((l) => l.grammarTags.some((t) => t.id === view.filterTag));

    container.innerHTML = `
      <div class="hub-welcome">
        <img src="${LOGO_PATH}" alt="Maskotka Possum School" class="possum-logo-img" width="64" height="64" />
        <div>
          <strong style="font-size:15px;">Cześć! Przygotuj się do egzaminu B2</strong>
          <p class="muted-small">Wybierz klaster tematyczny (czytanie, gramatyka i opis ilustracji).</p>
        </div>
      </div>

      <div class="filter-bar" role="tablist" aria-label="Filtruj według gramatyki B2">
        <button class="filter-chip ${view.filterTag === "all" ? "active" : ""}" data-tag="all">Wszystkie (3)</button>
        ${allTags.map((t) => `
          <button class="filter-chip ${view.filterTag === t.id ? "active" : ""}" data-tag="${t.id}">${t.label}</button>
        `).join("")}
      </div>

      ${filtered.map((lesson) => {
        const p = state.progress[lesson.id] || {};
        const doneCount = (p.m1 ? 1 : 0) + (p.m2 ? 1 : 0) + (p.m3 ? 1 : 0);
        const lessonXP = (p.m1 ? 15 : 0) + (p.m2 ? 20 : 0) + (p.m3 ? 25 : 0);
        const pct = Math.round((doneCount / 3) * 100);
        const isCompleted = doneCount === 3;
        const isStarted = doneCount > 0 && !isCompleted;

        let ctaLabel = "Rozpocznij";
        let ctaClass = "btn-card-cta";
        if (isCompleted) {
          ctaLabel = "Powtórz";
          ctaClass = "btn-card-cta secondary";
        } else if (isStarted) {
          ctaLabel = `Kontynuuj (${doneCount}/3)`;
        }

        return `
          <article class="card cluster-card">
            <div class="cluster-card__top">
              <img class="cluster-thumb" src="${lesson.image}" alt="${lesson.imageAlt}" loading="lazy" />
              <div class="cluster-info">
                <div class="cluster-meta">
                  ${isCompleted ? "✅ Ukończono • " : ""}Klaster ${lesson.number} • ${lesson.duration} • ${lessonXP}/60 XP
                </div>
                <h2 class="cluster-title">${lesson.title}</h2>
                <div class="tag-row">
                  <span class="mini-tag ${p.m1 ? "done" : ""}">1. Słownictwo (+15)</span>
                  <span class="mini-tag ${p.m2 ? "done" : ""}">2. Gramatyka (+20)</span>
                  <span class="mini-tag ${p.m3 ? "done" : ""}">3. Obraz (+25)</span>
                </div>
              </div>
            </div>
            <div class="cluster-card__footer">
              <div class="progress-track" aria-label="Postęp ${pct}%">
                <div class="progress-fill" style="width:${pct}%"></div>
              </div>
              <button class="${ctaClass}" data-open-lesson="${lesson.id}">${ctaLabel}</button>
            </div>
          </article>
        `;
      }).join("")}
    `;

    container.querySelectorAll("[data-tag]").forEach((btn) => {
      btn.addEventListener("click", () => {
        view.filterTag = btn.dataset.tag;
        render();
      });
    });

    container.querySelectorAll("[data-open-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.openLesson;
        const p = state.progress[id] || {};
        const nextMod = !p.m1 ? 1 : !p.m2 ? 2 : !p.m3 ? 3 : 1;
        openLesson(id, nextMod);
      });
    });
  }

  function openLesson(lessonId, modNum) {
    view = { screen: "lesson", lessonId, module: modNum, filterTag: view.filterTag };
    mod1State = { showAllUa: false, revealed: {}, closedAnswers: {}, openText: "", openChecked: false };
    mod2State = { step: 0, accordionOpen: true, answers: {}, checked: {} };
    mod3State = { descTab: 0, slots: [], activeSlot: 0, slotChecked: false, matches: {}, matchChecked: false, mcq: {}, mcqChecked: false };
    render();
  }

  // ==================== MODULE 1: VOCAB & READING ====================
  function renderModule1(container) {
    const lesson = getLesson(view.lessonId);
    const m1 = lesson.module1;

    container.innerHTML = `
      <section class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
          <h2 class="section-heading" style="margin:0;">1.1. Słowniczek tematyczny B2</h2>
          <button id="btn-toggle-all-ua" class="filter-chip">${mod1State.showAllUa ? "Ukryj UA" : "Pokaż wszystkie UA"}</button>
        </div>
        <p class="muted-small" style="margin-bottom:12px;">Dotknij kartę, aby sprawdzić tłumaczenie na ukraiński.</p>
        ${m1.vocab.map((v, idx) => {
          const isOpen = mod1State.showAllUa || !!mod1State.revealed[idx];
          return `
            <div class="vocab-item ${v.isTrap ? "trap" : ""}" data-vocab-idx="${idx}" tabindex="0" role="button">
              ${v.isTrap ? `<span class="trap-badge">! B2 Pułapka egzaminacyjna</span>` : ""}
              <div class="vocab-pl">${v.pl}</div>
              <div class="vocab-collocation">${v.col}</div>
              ${isOpen ? `<div class="vocab-ua">🇺🇦 ${v.ua}</div>` : `<div class="muted-small">Dotknij, aby odkryć tłumaczenie...</div>`}
            </div>
          `;
        }).join("")}
      </section>

      <section class="card">
        <h2 class="section-heading">1.2. Tekst do czytania (Poziom B2)</h2>
        <p class="muted-small" style="margin-bottom:12px;">Dotknij podkreślone słowo w tekście, aby zobaczyć podpowiedź UA.</p>
        <div class="reading-text">
          ${m1.readingParagraphs.map((p) => `<p>${p}</p>`).join("")}
        </div>
      </section>

      <section class="card">
        <h2 class="section-heading">Pytania sprawdzające (Egzamin B2)</h2>
        ${m1.closedQuestions.map((item, qIdx) => {
          const userAns = mod1State.closedAnswers[qIdx];
          const opts = ["Prawda", "Fałsz", "Brak informacji"];
          return `
            <div style="margin-bottom:18px;">
              <div style="font-weight:500;">${item.q}</div>
              <div class="choice-grid-3">
                ${opts.map((opt) => {
                  let cls = "choice-btn";
                  if (userAns === opt) {
                    cls += opt === item.answer ? " correct" : " error";
                  }
                  return `<button type="button" class="${cls}" data-qidx="${qIdx}" data-opt="${opt}">${opt === "Brak informacji" ? "Brak inf." : opt}</button>`;
                }).join("")}
              </div>
              ${userAns ? `
                <div class="feedback-box ${userAns === item.answer ? "success" : "error"}">
                  ${userAns === item.answer ? "✓ Poprawna odpowiedź!" : `✕ Poprawna odpowiedź: <strong>${item.answer}</strong>`}
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}

        <div>
          <label for="m1-open-input" style="font-weight:500; display:block;">${m1.openQuestion.q}</label>
          <textarea id="m1-open-input" class="textarea-input" placeholder="Wpisz swoją odpowiedź po polsku...">${mod1State.openText}</textarea>
          <button type="button" id="btn-check-open" class="btn-secondary" style="width:100%; margin-top:10px;">Sprawdź z wzorcem</button>
          ${mod1State.openChecked ? `
            <div class="feedback-box hint">
              <strong>Wzorcowa odpowiedź (B2):</strong><br/>
              ${m1.openQuestion.modelAnswer}
            </div>
          ` : ""}
        </div>
      </section>
    `;

    container.querySelectorAll("[data-vocab-idx]").forEach((el) => {
      el.addEventListener("click", () => {
        const idx = el.dataset.vocabIdx;
        mod1State.revealed[idx] = !mod1State.revealed[idx];
        renderModule1(container);
      });
    });

    document.getElementById("btn-toggle-all-ua").addEventListener("click", () => {
      mod1State.showAllUa = !mod1State.showAllUa;
      renderModule1(container);
    });

    container.querySelectorAll(".vocab-highlight").forEach((span) => {
      span.addEventListener("click", (e) => {
        e.stopPropagation();
        showTooltip(`${span.textContent} — ${span.dataset.ua}`);
      });
    });

    container.querySelectorAll("[data-qidx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mod1State.closedAnswers[btn.dataset.qidx] = btn.dataset.opt;
        renderModule1(container);
      });
    });

    const openInput = document.getElementById("m1-open-input");
    bindDiacriticsInput(openInput, (val) => { mod1State.openText = val; });

    document.getElementById("btn-check-open").addEventListener("click", () => {
      mod1State.openText = openInput.value;
      mod1State.openChecked = true;
      renderModule1(container);
    });

    const allClosedAnswered = m1.closedQuestions.every((_, i) => !!mod1State.closedAnswers[i]);
    const canFinish = allClosedAnswered && (mod1State.openChecked || mod1State.openText.trim().length > 3);

    setBottomCTA(`
      <button id="btn-finish-m1" class="btn-primary" ${canFinish ? "" : "disabled"}>
        Zakończ Moduł 1 (+15 XP)
      </button>
    `);

    document.getElementById("btn-finish-m1").addEventListener("click", () => {
      state.progress[lesson.id].m1 = true;
      saveState();
      openLesson(lesson.id, 2);
    });
  }

  // ==================== MODULE 2: GRAMMAR STEP-BY-STEP ====================
  function renderModule2(container) {
    const lesson = getLesson(view.lessonId);
    const m2 = lesson.module2;
    const tasks = m2.tasks;
    const idx = mod2State.step;
    const task = tasks[idx];
    const isChecked = !!mod2State.checked[idx];
    const userVal = mod2State.answers[idx];

    let isCorrect = false;
    if (isChecked) {
      if (task.type === "input") {
        const norm = (userVal || "").trim().toLowerCase().replace(/\s+/g, " ");
        isCorrect = task.accepted.some((a) => a.toLowerCase() === norm);
      } else {
        isCorrect = Number(userVal) === task.correctIndex;
      }
    }

    container.innerHTML = `
      <div style="margin-bottom:16px;">
        <button type="button" id="btn-grammar-acc" class="accordion-header" aria-expanded="${mod2State.accordionOpen}">
          <span>📘 Teoria i pułapki B2 (UA)</span>
          <span>${mod2State.accordionOpen ? "▲ Zwiń" : "▼ Rozwiń"}</span>
        </button>
        ${mod2State.accordionOpen ? `<div class="accordion-body">${m2.grammarHtml}</div>` : ""}
      </div>

      <section class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <span class="cluster-meta" style="margin:0;">${task.label}</span>
          <span class="mini-tag">Karta ${idx + 1} / ${tasks.length}</span>
        </div>

        <p style="font-size:17px; font-weight:500; line-height:1.5;">${task.prompt}</p>

        ${task.type === "input" ? `
          <input
            type="text"
            id="m2-text-input"
            class="text-input ${isChecked ? (isCorrect ? "correct" : "error") : ""}"
            placeholder="${task.placeholder}"
            value="${(userVal || "").replace(/"/g, "&quot;")}"
            ${isChecked ? "readonly" : ""}
            autocomplete="off"
          />
        ` : `
          <div class="choice-stack">
            ${task.options.map((opt, oIdx) => {
              let cls = "choice-btn";
              if (!isChecked && Number(userVal) === oIdx) cls += " selected";
              if (isChecked) {
                if (oIdx === task.correctIndex) cls += " correct";
                else if (Number(userVal) === oIdx) cls += " error";
              }
              return `<button type="button" class="${cls}" data-m2-opt="${oIdx}" ${isChecked ? "disabled" : ""}>${opt}</button>`;
            }).join("")}
          </div>
        `}

        ${isChecked ? `
          <div class="feedback-box ${isCorrect ? "success" : "error"}">
            ${isCorrect
              ? `✓ Świetnie! ${task.hint}`
              : `✕ Wymaga poprawy. ${task.hint}`}
          </div>
        ` : ""}
      </section>
    `;

    document.getElementById("btn-grammar-acc").addEventListener("click", () => {
      mod2State.accordionOpen = !mod2State.accordionOpen;
      renderModule2(container);
    });

    if (task.type === "input") {
      const inp = document.getElementById("m2-text-input");
      bindDiacriticsInput(inp, (val) => {
        mod2State.answers[idx] = val;
        const checkBtn = document.getElementById("btn-m2-action");
        if (checkBtn && !isChecked) checkBtn.disabled = val.trim().length === 0;
      });
    } else {
      container.querySelectorAll("[data-m2-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          mod2State.answers[idx] = Number(btn.dataset.m2Opt);
          mod2State.accordionOpen = false;
          renderModule2(container);
        });
      });
    }

    const hasInput = task.type === "input"
      ? (mod2State.answers[idx] || "").trim().length > 0
      : mod2State.answers[idx] !== undefined;

    if (!isChecked) {
      setBottomCTA(`
        ${idx > 0 ? `<button id="btn-m2-prev" class="btn-secondary">←</button>` : ""}
        <button id="btn-m2-action" class="btn-primary" ${hasInput ? "" : "disabled"}>Sprawdź</button>
      `);
      document.getElementById("btn-m2-action").addEventListener("click", () => {
        mod2State.checked[idx] = true;
        mod2State.accordionOpen = false;
        renderModule2(container);
      });
    } else {
      const isLast = idx === tasks.length - 1;
      setBottomCTA(`
        ${idx > 0 ? `<button id="btn-m2-prev" class="btn-secondary">←</button>` : ""}
        <button id="btn-m2-next" class="btn-primary">
          ${isLast ? "Zakończ Moduł 2 (+20 XP)" : "Dalej →"}
        </button>
      `);
      document.getElementById("btn-m2-next").addEventListener("click", () => {
        if (isLast) {
          state.progress[lesson.id].m2 = true;
          saveState();
          openLesson(lesson.id, 3);
        } else {
          mod2State.step += 1;
          renderModule2(container);
        }
      });
    }

    const prevBtn = document.getElementById("btn-m2-prev");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        mod2State.step -= 1;
        renderModule2(container);
      });
    }
  }

  // ==================== MODULE 3: IMAGE ANALYSIS (B2 ORAL EXAM) ====================
  function renderModule3(container) {
    const lesson = getLesson(view.lessonId);
    const m3 = lesson.module3;

    if (m3.exercise3Type === "tap-to-fill" && mod3State.slots.length === 0) {
      mod3State.slots = new Array(m3.sentences.length).fill("");
    }

    container.innerHTML = `
      <div class="scene-card">
        <img src="${lesson.image}" alt="${lesson.imageAlt}" />
        <button type="button" id="btn-open-lightbox" class="btn-zoom-overlay">
          <svg class="icon-inline" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            <line x1="11" y1="8" x2="11" y2="14"></line>
            <line x1="8" y1="11" x2="14" y2="11"></line>
          </svg>
          <span>Powiększ obraz</span>
        </button>
      </div>

      <div class="sticky-image-bar" id="sticky-mini-bar" role="button" tabindex="0" aria-label="Powiększ ilustrację">
        <img src="${lesson.image}" alt="" />
        <div>
          <strong style="font-size:14px;">Podgląd sceny B2 (Lupa)</strong>
          <p class="muted-small">Dotknij, aby powiększyć szczegóły ilustracji</p>
        </div>
      </div>

      <section class="card">
        <h2 class="section-heading">3.1. Wzorcowy opis ilustracji (Format B2)</h2>
        <div class="segmented-control" role="tablist">
          ${m3.modelDescription.map((seg, i) => `
            <button type="button" class="seg-btn ${mod3State.descTab === i ? "active" : ""}" data-seg="${i}">${seg.tab}</button>
          `).join("")}
        </div>
        <p class="reading-text" style="margin:0;">${m3.modelDescription[mod3State.descTab].text}</p>
      </section>

      <section class="card">
        <h2 class="section-heading">3.2. Pytania egzaminacyjne (Część ustna B2)</h2>
        ${m3.speakingQuestions.map((sq, i) => `
          <div style="margin-bottom:14px; padding-bottom:12px; border-bottom:${i === 0 ? "1px solid var(--border-subtle)" : "none"};">
            <p style="font-weight:500; margin:0 0 8px 0;">${sq.q}</p>
            <details>
              <summary style="color:var(--accent-primary); font-weight:600; font-size:14px; cursor:pointer;">💡 Podpowiedź / Struktura wypowiedzi</summary>
              <div class="feedback-box hint" style="margin-top:8px;">${sq.tips}</div>
            </details>
          </div>
        `).join("")}
      </section>

      <section class="card">
        <h2 class="section-heading">3.3. Słownictwo z ilustracji</h2>
        ${renderModule3Exercise(m3)}
      </section>
    `;

    document.getElementById("btn-open-lightbox").addEventListener("click", () => openLightbox(lesson));
    document.getElementById("sticky-mini-bar").addEventListener("click", () => openLightbox(lesson));

    container.querySelectorAll("[data-seg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mod3State.descTab = Number(btn.dataset.seg);
        renderModule3(container);
      });
    });

    bindModule3ExerciseEvents(container, m3);

    setBottomCTA(`
      <button id="btn-finish-m3" class="btn-primary">
        Zakończ klaster (+25 XP)
      </button>
    `);

    document.getElementById("btn-finish-m3").addEventListener("click", () => {
      state.progress[lesson.id].m3 = true;
      saveState();
      view.screen = "summary";
      render();
    });
  }

  function renderModule3Exercise(m3) {
    if (m3.exercise3Type === "tap-to-fill") {
      return `
        <p class="muted-small" style="margin-bottom:10px;">Dotknij frazę z banku poniżej, aby wstawić ją w aktywną lukę (lub dotknij lukę, aby wyczyścić).</p>
        <div class="chip-bank">
          ${m3.bank.map((phrase) => {
            const isUsed = mod3State.slots.includes(phrase);
            return `<button type="button" class="bank-chip ${isUsed ? "used" : ""}" data-bank-phrase="${phrase}">${phrase}</button>`;
          }).join("")}
        </div>
        <div class="choice-stack">
          ${m3.sentences.map((s, i) => {
            const val = mod3State.slots[i];
            const isAct = mod3State.activeSlot === i;
            let statusCls = "";
            if (mod3State.slotChecked) {
              statusCls = s.answer.includes(val) ? "correct" : "error";
            }
            return `
              <div class="match-row">
                <span>${i + 1}. ${s.before}</span>
                <span class="slot-blank ${isAct ? "active-slot" : ""}" data-slot-idx="${i}">${val || "________"}</span>
                <span>${s.after}</span>
                ${mod3State.slotChecked ? `
                  <div class="feedback-box ${statusCls}" style="margin-top:8px;">
                    ${s.answer.includes(val) ? "✓ Poprawnie" : `✕ Poprawnie: <strong>${s.answer[0]}</strong>`}
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>
        <button type="button" id="btn-check-m3-ex" class="btn-secondary" style="width:100%; margin-top:12px;">Sprawdź odpowiedzi</button>
      `;
    }

    if (m3.exercise3Type === "matching") {
      const options = m3.pairs.map((p) => p.desc);
      return `
        <p class="muted-small" style="margin-bottom:10px;">Dopasuj każde pojęcie (1–6) do odpowiedniego opisu z ilustracji (A–F).</p>
        <div class="match-grid">
          ${m3.pairs.map((p, i) => {
            const chosen = mod3State.matches[i] || "";
            const isOk = chosen === p.desc;
            return `
              <div class="match-row">
                <div style="font-weight:600; margin-bottom:6px;">${p.term}</div>
                <select class="select-control" style="width:100%;" data-match-idx="${i}">
                  <option value="">— Wybierz opis (A–F) —</option>
                  ${options.map((opt) => `<option value="${opt}" ${chosen === opt ? "selected" : ""}>${opt}</option>`).join("")}
                </select>
                ${mod3State.matchChecked ? `
                  <div class="feedback-box ${isOk ? "success" : "error"}" style="margin-top:8px;">
                    ${isOk ? "✓ Poprawnie" : `✕ Poprawnie: <strong>${p.desc}</strong>`}
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>
        <button type="button" id="btn-check-m3-ex" class="btn-secondary" style="width:100%; margin-top:12px;">Sprawdź dopasowanie</button>
      `;
    }

    if (m3.exercise3Type === "mcq") {
      return `
        <div class="choice-stack">
          ${m3.questions.map((qItem, qIdx) => {
            const chosen = mod3State.mcq[qIdx];
            return `
              <div class="match-row">
                <div style="font-weight:600; margin-bottom:8px;">${qItem.q}</div>
                <div class="choice-stack">
                  ${qItem.options.map((opt, oIdx) => {
                    let cls = "choice-btn";
                    if (!mod3State.mcqChecked && chosen === oIdx) cls += " selected";
                    if (mod3State.mcqChecked) {
                      if (oIdx === qItem.correctIndex) cls += " correct";
                      else if (chosen === oIdx) cls += " error";
                    }
                    return `<button type="button" class="${cls}" data-mcq-q="${qIdx}" data-mcq-o="${oIdx}">${opt}</button>`;
                  }).join("")}
                </div>
              </div>
            `;
          }).join("")}
        </div>
        <button type="button" id="btn-check-m3-ex" class="btn-secondary" style="width:100%; margin-top:12px;">Sprawdź test</button>
      `;
    }
    return "";
  }

  function bindModule3ExerciseEvents(container, m3) {
    if (m3.exercise3Type === "tap-to-fill") {
      container.querySelectorAll("[data-slot-idx]").forEach((el) => {
        el.addEventListener("click", () => {
          const i = Number(el.dataset.slotIdx);
          if (mod3State.activeSlot === i && mod3State.slots[i]) {
            mod3State.slots[i] = "";
          } else {
            mod3State.activeSlot = i;
          }
          renderModule3(container);
        });
      });

      container.querySelectorAll("[data-bank-phrase]").forEach((btn) => {
        btn.addEventListener("click", () => {
          mod3State.slots[mod3State.activeSlot] = btn.dataset.bankPhrase;
          const nextEmpty = mod3State.slots.findIndex((s) => !s);
          if (nextEmpty !== -1) mod3State.activeSlot = nextEmpty;
          renderModule3(container);
        });
      });

      document.getElementById("btn-check-m3-ex").addEventListener("click", () => {
        mod3State.slotChecked = true;
        renderModule3(container);
      });
    }

    if (m3.exercise3Type === "matching") {
      container.querySelectorAll("[data-match-idx]").forEach((sel) => {
        sel.addEventListener("change", () => {
          mod3State.matches[Number(sel.dataset.matchIdx)] = sel.value;
        });
      });
      document.getElementById("btn-check-m3-ex").addEventListener("click", () => {
        mod3State.matchChecked = true;
        renderModule3(container);
      });
    }

    if (m3.exercise3Type === "mcq") {
      container.querySelectorAll("[data-mcq-q]").forEach((btn) => {
        btn.addEventListener("click", () => {
          mod3State.mcq[Number(btn.dataset.mcqQ)] = Number(btn.dataset.mcqO);
          renderModule3(container);
        });
      });
      document.getElementById("btn-check-m3-ex").addEventListener("click", () => {
        mod3State.mcqChecked = true;
        renderModule3(container);
      });
    }
  }

  // ==================== SUMMARY & XP SCREEN ====================
  function renderSummary(container) {
    const lesson = getLesson(view.lessonId);
    const p = state.progress[lesson.id] || {};
    const earned = (p.m1 ? 15 : 0) + (p.m2 ? 20 : 0) + (p.m3 ? 25 : 0);
    const nextIdx = lessons.findIndex((l) => l.id === lesson.id) + 1;
    const nextLesson = lessons[nextIdx];

    container.innerHTML = `
      <section class="card" style="text-align:center;">
        <img src="${LOGO_PATH}" alt="Maskotka Possum School" class="possum-logo-img possum-logo-img--lg" width="96" height="96" />
        <h2 class="section-heading">Klaster ${lesson.number} ukończony!</h2>
        <p class="muted-small">${lesson.title}</p>

        <div style="margin:18px 0; padding:14px; background:var(--accent-warm-soft); border-radius:14px; border:1px solid #F0CFA3;">
          <div style="font-size:24px; font-weight:700; color:#8F5317;">+${earned} / 60 XP</div>
          <div class="muted-small" style="margin-top:6px;">
            Czytanie: ${p.m1 ? "+15 XP" : "0 XP"} • Gramatyka: ${p.m2 ? "+20 XP" : "0 XP"} • Opis obrazu: ${p.m3 ? "+25 XP" : "0 XP"}
          </div>
        </div>

        <div style="text-align:left;">
          <strong style="font-size:14px;">Opanowane zagadnienia B2:</strong>
          <div class="tag-row" style="margin-top:8px;">
            ${lesson.grammarTags.map((t) => `<span class="mini-tag done">✓ ${t.label}</span>`).join("")}
          </div>
        </div>
      </section>
    `;

    setBottomCTA(`
      <button id="btn-sum-hub" class="btn-secondary">Wróć do listy</button>
      ${nextLesson
        ? `<button id="btn-sum-next" class="btn-primary">Następny klaster →</button>`
        : `<button id="btn-sum-next" class="btn-primary">Podsumowanie Pakietu 1</button>`}
    `);

    document.getElementById("btn-sum-hub").addEventListener("click", () => {
      view.screen = "hub";
      render();
    });

    document.getElementById("btn-sum-next").addEventListener("click", () => {
      if (nextLesson) {
        openLesson(nextLesson.id, 1);
      } else {
        view.screen = "hub";
        render();
      }
    });
  }

  // ==================== UTILITIES: DIACRITICS, TOOLTIP, LIGHTBOX ====================
  function bindDiacriticsInput(el, onChange) {
    if (!el) return;
    el.addEventListener("focus", () => {
      activeInputEl = el;
      document.getElementById("diacritics-bar").classList.remove("hidden");
    });
    el.addEventListener("input", () => onChange(el.value));
  }

  function hideDiacritics() {
    document.getElementById("diacritics-bar").classList.add("hidden");
    activeInputEl = null;
  }

  document.querySelectorAll("#diacritics-bar button").forEach((btn) => {
    btn.addEventListener("mousedown", (e) => {
      e.preventDefault();
      if (!activeInputEl) return;
      const ch = btn.dataset.char;
      const start = activeInputEl.selectionStart || activeInputEl.value.length;
      const end = activeInputEl.selectionEnd || activeInputEl.value.length;
      const val = activeInputEl.value;
      activeInputEl.value = val.slice(0, start) + ch + val.slice(end);
      activeInputEl.selectionStart = activeInputEl.selectionEnd = start + ch.length;
      activeInputEl.dispatchEvent(new Event("input"));
    });
  });

  let tooltipTimer = null;
  function showTooltip(text) {
    const tip = document.getElementById("vocab-tooltip");
    tip.textContent = text;
    tip.classList.remove("hidden");
    clearTimeout(tooltipTimer);
    tooltipTimer = setTimeout(hideTooltip, 3500);
  }

  function hideTooltip() {
    document.getElementById("vocab-tooltip").classList.add("hidden");
  }

  function openLightbox(lesson) {
    const lb = document.getElementById("lightbox-modal");
    const stage = document.getElementById("lightbox-stage");
    const img = document.getElementById("lightbox-img");
    const drawer = document.getElementById("drawer-content");

    stage.classList.remove("zoomed");
    img.src = lesson.image;
    img.alt = lesson.imageAlt;
    drawer.textContent = lesson.sceneHint;
    drawer.classList.remove("hidden");
    lb.classList.remove("hidden");
  }

  // Global Static Event Listeners
  document.getElementById("btn-back-hub").addEventListener("click", () => {
    view.screen = "hub";
    render();
  });

  document.getElementById("btn-brand-welcome").addEventListener("click", () => {
    view.screen = "welcome";
    render();
  });

  document.querySelectorAll(".step-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      view.screen = "lesson";
      view.module = Number(btn.dataset.mod);
      render();
    });
  });

  document.getElementById("btn-settings").addEventListener("click", () => {
    document.getElementById("settings-modal").classList.remove("hidden");
  });

  document.getElementById("btn-close-settings").addEventListener("click", () => {
    document.getElementById("settings-modal").classList.add("hidden");
  });

  document.getElementById("toggle-reduce-motion").addEventListener("change", (e) => {
    state.settings.reduceMotion = e.target.checked;
    saveState();
    applySettings();
  });

  document.getElementById("select-hand-mode").addEventListener("change", (e) => {
    state.settings.handMode = e.target.value;
    saveState();
    applySettings();
  });

  document.getElementById("btn-reset-progress").addEventListener("click", () => {
    state.progress = JSON.parse(JSON.stringify(defaultState.progress));
    saveState();
    document.getElementById("settings-modal").classList.add("hidden");
    view.screen = "welcome";
    render();
  });

  document.getElementById("btn-lightbox-close").addEventListener("click", () => {
    document.getElementById("lightbox-modal").classList.add("hidden");
  });

  document.getElementById("btn-zoom-toggle").addEventListener("click", () => {
    const stage = document.getElementById("lightbox-stage");
    stage.classList.toggle("zoomed");
  });

  document.getElementById("btn-drawer-toggle").addEventListener("click", () => {
    document.getElementById("drawer-content").classList.toggle("hidden");
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  render();
})();
