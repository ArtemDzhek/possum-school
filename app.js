(function () {
  'use strict';

  const STORAGE_KEY = 'possum_school_state_v1';

  const FEATURE_FLAGS = {
    smallTalk: false
  };

  const COURSE_CONFIG = {
    'pl-b2': {
      id: 'pl-b2',
      label: '🇵🇱 Польська B2',
      diacritics: ['ą', 'ć', 'ę', 'ł', 'ń', 'ó', 'ś', 'ź', 'ż'],
      mascotSpeech: 'Крок за кроком до сертифіката B2! Тримай ритм.',
      tfLabels: ['Prawda', 'Fałsz', 'Brak informacji']
    },
    'en-a1': {
      id: 'en-a1',
      label: '🇬🇧 Англійська A1',
      diacritics: [],
      mascotSpeech: 'Починаємо з простих кроків англійською!',
      tfLabels: ['True', 'False', 'Not given']
    }
  };

  function createEmptyCourseState() {
    return {
      currentLessonIndex: 0,
      lessons: {}
    };
  }

  function createDefaultState() {
    return {
      version: 2,
      activeCourseId: 'pl-b2',
      freeAccess: false,
      reduceMotion: false,
      progressByCourse: {
        'pl-b2': createEmptyCourseState(),
        'en-a1': createEmptyCourseState()
      }
    };
  }

  const StorageService = {
    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return createDefaultState();
        const parsed = JSON.parse(raw);
        return this.migrate(parsed);
      } catch (e) {
        return createDefaultState();
      }
    },

    migrate(data) {
      const base = createDefaultState();
      if (!data || typeof data !== 'object') return base;

      base.activeCourseId = COURSE_CONFIG[data.activeCourseId] ? data.activeCourseId : 'pl-b2';
      base.freeAccess = Boolean(data.freeAccess);
      base.reduceMotion = Boolean(data.reduceMotion);

      if (data.progressByCourse && typeof data.progressByCourse === 'object') {
        ['pl-b2', 'en-a1'].forEach((cid) => {
          const src = data.progressByCourse[cid];
          if (src && typeof src === 'object') {
            base.progressByCourse[cid] = {
              currentLessonIndex: Number.isInteger(src.currentLessonIndex) ? src.currentLessonIndex : 0,
              lessons: src.lessons && typeof src.lessons === 'object' ? src.lessons : {}
            };
          }
        });
      }
      return base;
    },

    save(state) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        console.warn('StorageService save error:', e);
      }
    },

    exportCode(state) {
      const json = JSON.stringify(state);
      return btoa(unescape(encodeURIComponent(json)));
    },

    importCode(code) {
      const json = decodeURIComponent(escape(atob(code.trim())));
      const parsed = JSON.parse(json);
      if (!parsed || typeof parsed !== 'object' || !parsed.progressByCourse) {
        throw new Error('Invalid backup format');
      }
      return this.migrate(parsed);
    }
  };

  let state = StorageService.load();
  let view = {
    screen: 'hub', // 'hub' | 'm1' | 'm2a' | 'm2b' | 'm3' | 'summary'
    lessonId: null
  };
  let activeInput = null;
  let draftAnswers = {};

  function getCourseLessons(courseId) {
    const all = Array.isArray(window.POSSUM_LESSONS) ? window.POSSUM_LESSONS : [];
    return all
      .filter((item) => item && item.course === courseId)
      .sort((a, b) => (a.clusterIndex || 0) - (b.clusterIndex || 0));
  }

  function getCourseState(courseId) {
    if (!state.progressByCourse[courseId]) {
      state.progressByCourse[courseId] = createEmptyCourseState();
    }
    return state.progressByCourse[courseId];
  }

  function getLessonProgress(courseId, lessonId) {
    const cs = getCourseState(courseId);
    if (!cs.lessons[lessonId]) {
      cs.lessons[lessonId] = {
        m1: 0,
        m2: 0,
        m3: 0,
        m1Done: false,
        m2Done: false,
        m3Done: false,
        completed: false
      };
    }
    return cs.lessons[lessonId];
  }

  function getCourseTotalXP(courseId) {
    const lessons = getCourseLessons(courseId);
    const cs = getCourseState(courseId);
    let total = 0;
    lessons.forEach((l) => {
      const lp = cs.lessons[l.id];
      if (lp) {
        total += (lp.m1 || 0) + (lp.m2 || 0) + (lp.m3 || 0);
      }
    });
    return total;
  }

  function getActiveLesson() {
    const lessons = getCourseLessons(state.activeCourseId);
    if (!lessons.length) return null;
    if (view.lessonId) {
      const found = lessons.find((l) => l.id === view.lessonId);
      if (found) return found;
    }
    const cs = getCourseState(state.activeCourseId);
    const idx = Math.min(Math.max(0, cs.currentLessonIndex), lessons.length - 1);
    return lessons[idx];
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str || '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .replace(/[.,!?;:]+$/g, '');
  }

  function applyReduceMotion() {
    if (state.reduceMotion) {
      document.body.classList.add('reduce-motion');
    } else {
      document.body.classList.remove('reduce-motion');
    }
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch((err) => {
          console.warn('SW registration failed:', err);
        });
      });
    }
  }

  function renderHeader() {
    const btnBack = document.getElementById('btn-back');
    const switcher = document.getElementById('course-switcher');
    const info = document.getElementById('lesson-header-info');
    const stepBadge = document.getElementById('lesson-step-badge');
    const xpBadge = document.getElementById('lesson-xp-badge');

    if (view.screen === 'hub') {
      btnBack.classList.add('hidden');
      switcher.classList.remove('hidden');
      info.classList.add('hidden');

      switcher.querySelectorAll('.segment-btn').forEach((btn) => {
        const isActive = btn.dataset.course === state.activeCourseId;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });
    } else {
      btnBack.classList.remove('hidden');
      switcher.classList.add('hidden');
      info.classList.remove('hidden');

      const lesson = getActiveLesson();
      const lp = lesson ? getLessonProgress(state.activeCourseId, lesson.id) : { m1: 0, m2: 0, m3: 0 };
      const currentXP = (lp.m1 || 0) + (lp.m2 || 0) + (lp.m3 || 0);

      const stepMap = {
        m1: 'Модуль 1/3',
        m2a: 'Модуль 2/3 • Крок 2А',
        m2b: 'Модуль 2/3 • Крок 2Б',
        m3: 'Модуль 3/3',
        summary: 'Підсумок кластера'
      };
      stepBadge.textContent = stepMap[view.screen] || 'Урок';
      xpBadge.textContent = `${currentXP} / 60 XP`;
    }
  }

  function renderFooter() {
    const diacriticBar = document.getElementById('diacritic-bar');
    const cta = document.getElementById('primary-cta');
    const cfg = COURSE_CONFIG[state.activeCourseId];

    const showDiacritics =
      (view.screen === 'm2a' || view.screen === 'm2b' || view.screen === 'm3') &&
      cfg &&
      Array.isArray(cfg.diacritics) &&
      cfg.diacritics.length > 0;

    if (showDiacritics) {
      diacriticBar.innerHTML = cfg.diacritics
        .map((ch) => `<button type="button" class="diacritic-key" data-char="${ch}">${ch}</button>`)
        .join('');
      diacriticBar.classList.remove('hidden');
    } else {
      diacriticBar.classList.add('hidden');
      diacriticBar.innerHTML = '';
    }

    if (view.screen === 'hub') {
      const lesson = getActiveLesson();
      if (!lesson) {
        cta.textContent = 'Немає завантажених уроків';
        cta.disabled = true;
        return;
      }
      cta.disabled = false;
      const lp = getLessonProgress(state.activeCourseId, lesson.id);
      const started = lp.m1Done || lp.m2Done || lp.m3Done;
      cta.textContent = started ? 'Продовжити урок' : 'Розпочати урок';
    } else if (view.screen === 'm1') {
      cta.disabled = false;
      cta.textContent = draftAnswers.m1Checked ? 'Перейти до Модуля 2А →' : 'Перевірити Модуль 1';
    } else if (view.screen === 'm2a') {
      cta.disabled = false;
      cta.textContent = draftAnswers.m2aChecked ? 'Перейти до Кроку 2Б →' : 'Перевірити Крок 2А';
    } else if (view.screen === 'm2b') {
      cta.disabled = false;
      cta.textContent = draftAnswers.m2bChecked ? 'Перейти до Модуля 3 →' : 'Перевірити Крок 2Б';
    } else if (view.screen === 'm3') {
      cta.disabled = false;
      cta.textContent = draftAnswers.m3Checked ? 'Завершити кластер →' : 'Перевірити Модуль 3';
    } else if (view.screen === 'summary') {
      cta.disabled = false;
      const lesson = getActiveLesson();
      const lp = getLessonProgress(state.activeCourseId, lesson.id);
      const total = lp.m1 + lp.m2 + lp.m3;
      const passed = total >= 42 && lp.m1 >= 9 && lp.m2 >= 12 && lp.m3 >= 15;
      cta.textContent = passed ? 'Перейти до наступного уроку' : 'Повторити слабкий модуль';
    }
  }

  function renderHub(container) {
    const lessons = getCourseLessons(state.activeCourseId);
    const cfg = COURSE_CONFIG[state.activeCourseId];
    const totalXP = getCourseTotalXP(state.activeCourseId);
    const maxCourseXP = lessons.length * 60;
    const pct = maxCourseXP > 0 ? Math.min(100, Math.round((totalXP / maxCourseXP) * 100)) : 0;

    if (!lessons.length) {
      container.innerHTML = `
        <div class="card">
          <h2 class="card-title">Курс готується до запуску</h2>
          <p class="hint-text">Перевірте наявність модульних файлів у папці <code>data/</code>.</p>
        </div>
      `;
      return;
    }

    const lesson = getActiveLesson();
    const lessonPos = lessons.findIndex((l) => l.id === lesson.id) + 1;
    const lp = getLessonProgress(state.activeCourseId, lesson.id);

    const m1Class = lp.m1Done ? (lp.m1 >= 9 ? 'done' : 'weak') : 'active';
    const m2Class = lp.m2Done ? (lp.m2 >= 12 ? 'done' : 'weak') : lp.m1Done ? 'active' : '';
    const m3Class = lp.m3Done ? (lp.m3 >= 15 ? 'done' : 'weak') : lp.m2Done ? 'active' : '';

    container.innerHTML = `
      <div class="mascot-bar">
        <img src="./media/possum_school_logo.jpg" alt="Талісман Possum School" class="mascot-avatar">
        <div class="mascot-body">
          <p class="mascot-speech">${escapeHtml(cfg.mascotSpeech)}</p>
          <div class="xp-progress-wrap">
            <div class="xp-progress-track">
              <div class="xp-progress-fill" style="width: ${pct}%"></div>
            </div>
            <span class="xp-progress-label">${totalXP} / ${maxCourseXP} XP</span>
          </div>
        </div>
      </div>

      <article class="hero-card">
        <div class="hero-media">
          <img src="${escapeHtml(lesson.media)}" alt="${escapeHtml(lesson.title)}">
          <span class="hero-step-pill">Крок ${lessonPos} з ${lessons.length} • Pakiet ${escapeHtml(lesson.pakiet || 1)}</span>
        </div>
        <div class="hero-body">
          <div>
            <h1 class="hero-title">${escapeHtml(lesson.title)}</h1>
            <p class="hero-subtitle">${escapeHtml(lesson.subtitle || '')} • ${escapeHtml(lesson.duration || '30–40 хв')}</p>
          </div>

          <div class="module-segments">
            <div class="module-segment ${m1Class}">
              <span class="module-segment-title">Модуль 1</span>
              <span class="module-segment-xp">${lp.m1Done ? `${lp.m1}/15 XP` : '+15 XP'}</span>
            </div>
            <div class="module-segment ${m2Class}">
              <span class="module-segment-title">Модуль 2</span>
              <span class="module-segment-xp">${lp.m2Done ? `${lp.m2}/20 XP` : '+20 XP'}</span>
            </div>
            <div class="module-segment ${m3Class}">
              <span class="module-segment-title">Модуль 3</span>
              <span class="module-segment-xp">${lp.m3Done ? `${lp.m3}/25 XP` : '+25 XP'}</span>
            </div>
          </div>

          <div class="pass-rule-badge">
            Для відкриття наступного уроку: <strong>≥ 70% (42 / 60 XP)</strong> та <strong>≥ 60%</strong> у кожному модулі.
          </div>
        </div>
      </article>
    `;
  }

  function renderModule1(container, lesson) {
    const m1 = lesson.module1;
    const cfg = COURSE_CONFIG[state.activeCourseId];
    const tfLabels = m1.tfLabels || cfg.tfLabels;

    draftAnswers.tf = draftAnswers.tf || {};

    const vocabHtml = (m1.vocab || [])
      .map((item, idx) => {
        const hiddenTrans = draftAnswers[`vocabHide_${idx}`];
        return `
          <div class="vocab-item" data-vocab-idx="${idx}">
            <div class="vocab-top">
              <span class="vocab-term">${escapeHtml(item.term)}</span>
              ${item.ipa ? `<span class="vocab-ipa">${escapeHtml(item.ipa)}</span>` : ''}
            </div>
            <div class="vocab-trans">${hiddenTrans ? '••• (натисніть, щоб показати)' : escapeHtml(item.translation)}</div>
            ${item.example ? `<div class="vocab-example">${escapeHtml(item.example)}</div>` : ''}
          </div>
        `;
      })
      .join('');

    const tfHtml = (m1.questions || [])
      .map((q, qIdx) => {
        const chosen = draftAnswers.tf[qIdx];
        const checked = draftAnswers.m1Checked;
        const buttons = tfLabels
          .map((lbl, optIdx) => {
            let cls = 'choice-btn centered';
            if (chosen === optIdx) cls += ' selected';
            if (checked) {
              if (optIdx === q.correctIndex) cls += ' correct';
              else if (chosen === optIdx && optIdx !== q.correctIndex) cls += ' incorrect';
            }
            return `<button type="button" class="${cls}" data-qidx="${qIdx}" data-optidx="${optIdx}">${escapeHtml(lbl)}</button>`;
          })
          .join('');

        return `
          <div class="card">
            <p style="margin:0;font-weight:600;">${qIdx + 1}. ${escapeHtml(q.statement)}</p>
            <div class="choice-row">${buttons}</div>
            ${checked && q.explanation ? `<div class="feedback-box ${chosen === q.correctIndex ? 'success' : 'hint'}">${escapeHtml(q.explanation)}</div>` : ''}
          </div>
        `;
      })
      .join('');

    const openQ = m1.openQuestion;
    const openHtml = openQ
      ? `
        <div class="card">
          <h3 class="card-title">Відкрите запитання</h3>
          <p style="margin:0 0 8px;">${escapeHtml(openQ.question)}</p>
          <input type="text" class="text-input" id="m1-open-note" placeholder="Ваша коротка відповідь (необов'язково)..." value="${escapeHtml(draftAnswers.openNote || '')}">
          <button type="button" id="btn-show-sample" class="secondary-btn full-width" style="margin-top:10px;">
            ${draftAnswers.showSample ? 'Сховати зразкову відповідь' : 'Показати зразкову відповідь'}
          </button>
          ${
            draftAnswers.showSample
              ? `<div class="feedback-box success" style="margin-top:10px;">
                  <strong>Зразкова відповідь:</strong> ${escapeHtml(openQ.sampleAnswer)}
                  <div class="choice-row">
                    <button type="button" class="choice-btn centered ${draftAnswers.openSelf === true ? 'correct' : ''}" id="btn-open-pass">✓ Зараховано (+3 XP)</button>
                    <button type="button" class="choice-btn centered ${draftAnswers.openSelf === false ? 'selected' : ''}" id="btn-open-retry">↻ Повторити</button>
                  </div>
                </div>`
              : ''
          }
        </div>
      `
      : '';

    container.innerHTML = `
      <div class="card">
        <h2 class="card-title">1. Ключова лексика (натисніть для самоперевірки)</h2>
        <div class="vocab-list">${vocabHtml}</div>
      </div>

      <div class="card">
        <h2 class="card-title">2. ${escapeHtml(m1.readingTitle || 'Текст для читання')}</h2>
        <p class="reading-text">${escapeHtml(m1.readingText)}</p>
      </div>

      <div class="card">
        <h2 class="card-title">3. Перевірка розуміння тексту</h2>
      </div>
      ${tfHtml}
      ${openHtml}
    `;
  }

  function renderModule2A(container, lesson) {
    const m2 = lesson.module2;
    const step2a = m2.step2a;
    draftAnswers.fill = draftAnswers.fill || {};
    draftAnswers.cloze = draftAnswers.cloze || {};

    const fillHtml = (step2a.fillExercises || [])
      .map((item, idx) => {
        const val = draftAnswers.fill[idx] || '';
        const checked = draftAnswers.m2aChecked;
        let inputCls = 'text-input';
        let fb = '';
        if (checked) {
          const accepted = Array.isArray(item.answers) ? item.answers : [item.answer];
          const isOk = accepted.some((a) => normalizeText(a) === normalizeText(val));
          inputCls += isOk ? ' correct' : ' incorrect';
          fb = `<div class="feedback-box ${isOk ? 'success' : 'error'}">Правильна відповідь: <strong>${escapeHtml(accepted[0])}</strong></div>`;
        }
        return `
          <div class="card">
            <p style="margin:0;font-weight:600;">${idx + 1}. ${escapeHtml(item.prompt)}</p>
            <input type="text" class="${inputCls}" data-fill-idx="${idx}" placeholder="Введіть відповідь..." value="${escapeHtml(val)}">
            ${fb}
          </div>
        `;
      })
      .join('');

    const clozeItems = step2a.clozeExercises || [];
    const clozeHtml = clozeItems
      .map((item, idx) => {
        const chosen = draftAnswers.cloze[idx] !== undefined ? draftAnswers.cloze[idx] : '';
        const checked = draftAnswers.m2aChecked;
        let selCls = 'inline-select';
        if (checked) {
          selCls += chosen === item.answer ? ' correct' : ' incorrect';
        }
        const opts = ['<option value="">— оберіть —</option>']
          .concat(
            (item.options || []).map(
              (opt) => `<option value="${escapeHtml(opt)}" ${chosen === opt ? 'selected' : ''}>${escapeHtml(opt)}</option>`
            )
          )
          .join('');
        return `
          <div style="margin-bottom:12px;">
            <span>${escapeHtml(item.before || '')}</span>
            <select class="${selCls}" data-cloze-idx="${idx}">${opts}</select>
            <span>${escapeHtml(item.after || '')}</span>
            ${checked && chosen !== item.answer ? `<div class="feedback-box error">Правильно: <strong>${escapeHtml(item.answer)}</strong></div>` : ''}
          </div>
        `;
      })
      .join('');

    container.innerHTML = `
      <div>
        <button type="button" class="accordion-toggle" id="btn-toggle-grammar" aria-expanded="${Boolean(draftAnswers.grammarOpen)}">
          <span>📘 Правило та підказки (UA)</span>
          <span>${draftAnswers.grammarOpen ? '▲' : '▼'}</span>
        </button>
        <div class="accordion-body ${draftAnswers.grammarOpen ? '' : 'hidden'}" id="grammar-body">${escapeHtml(m2.grammarRuleUA)}</div>
      </div>

      <div class="card">
        <h2 class="card-title">Вправа 1. Коротке введення</h2>
      </div>
      ${fillHtml}

      <div class="card">
        <h2 class="card-title">Вправа 2. Конструктор тексту / діалогу</h2>
        ${clozeHtml}
      </div>
    `;
  }

  function renderModule2B(container, lesson) {
    const step2b = lesson.module2.step2b;
    draftAnswers.styleChoice = draftAnswers.styleChoice || {};
    draftAnswers.detectorFixed = draftAnswers.detectorFixed || {};

    const styleHtml = (step2b.styleChoices || [])
      .map((item, idx) => {
        const chosen = draftAnswers.styleChoice[idx];
        const checked = draftAnswers.m2bChecked;
        const btns = (item.options || [])
          .map((opt, optIdx) => {
            let cls = 'choice-btn';
            if (chosen === optIdx) cls += ' selected';
            if (checked) {
              if (optIdx === item.correctIndex) cls += ' correct';
              else if (chosen === optIdx) cls += ' incorrect';
            }
            return `<button type="button" class="${cls}" data-style-idx="${idx}" data-opt-idx="${optIdx}">${escapeHtml(opt)}</button>`;
          })
          .join('');

        return `
          <div class="card">
            <p style="margin:0;font-weight:600;">${idx + 1}. ${escapeHtml(item.prompt)}</p>
            <div class="choice-row" style="flex-direction:column;">${btns}</div>
          </div>
        `;
      })
      .join('');

    const det = step2b.errorDetector;
    const totalErrors = (det.tokens || []).filter((t) => t.isError).length;
    const fixedCount = Object.keys(draftAnswers.detectorFixed).length;

    const tokensHtml = (det.tokens || [])
      .map((tok, tIdx) => {
        if (!tok.isError && !tok.clickable) {
          return `<span>${escapeHtml(tok.text)} </span>`;
        }
        const fixedText = draftAnswers.detectorFixed[tIdx];
        const isWrongTap = draftAnswers.wrongTokenIdx === tIdx;
        let cls = 'detector-token';
        if (fixedText) cls += ' fixed';
        else if (isWrongTap) cls += ' wrong-tap';

        return `<button type="button" class="${cls}" data-token-idx="${tIdx}">${escapeHtml(fixedText || tok.text)}</button> `;
      })
      .join('');

    let activeTokenSheet = '';
    if (draftAnswers.selectedTokenIdx !== undefined && draftAnswers.selectedTokenIdx !== null) {
      const tok = det.tokens[draftAnswers.selectedTokenIdx];
      if (tok && tok.isError) {
        const fixBtns = (tok.options || [])
          .map(
            (opt) =>
              `<button type="button" class="choice-btn centered" data-fix-token="${draftAnswers.selectedTokenIdx}" data-fix-val="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`
          )
          .join('');
        activeTokenSheet = `
          <div class="feedback-box hint" style="margin-top:12px;">
            <strong>Оберіть правильний варіант замість «${escapeHtml(tok.text)}»:</strong>
            <div class="choice-row">${fixBtns}</div>
          </div>
        `;
      }
    }

    const explanationsHtml = Object.keys(draftAnswers.detectorFixed)
      .map((k) => {
        const tok = det.tokens[Number(k)];
        return tok && tok.explanation
          ? `<div class="feedback-box success">✓ <strong>${escapeHtml(tok.correct)}</strong>: ${escapeHtml(tok.explanation)}</div>`
          : '';
      })
      .join('');

    container.innerHTML = `
      <div class="card">
        <h2 class="card-title">Вправа 3. Природний / стилістичний еквівалент</h2>
      </div>
      ${styleHtml}

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
          <h2 class="card-title" style="margin:0;">Вправа 4. Детектор помилок</h2>
          <span class="xp-badge">Знайдено помилок: ${fixedCount} / ${totalErrors}</span>
        </div>
        <p class="hint-text" style="margin-bottom:10px;">Натисніть на слово з помилкою в тексті нижче, щоб виправити його:</p>
        <div class="detector-paragraph">${tokensHtml}</div>
        ${activeTokenSheet}
        ${explanationsHtml}
      </div>
    `;
  }

  function renderModule3(container, lesson) {
    const m3 = lesson.module3;
    draftAnswers.descSteps = draftAnswers.descSteps || {};
    draftAnswers.spatial = draftAnswers.spatial || {};

    const stepsHtml = (m3.descriptionSteps || [])
      .map((step, sIdx) => {
        const chosen = draftAnswers.descSteps[sIdx];
        const checked = draftAnswers.m3Checked;
        const btns = (step.options || [])
          .map((opt, oIdx) => {
            let cls = 'choice-btn';
            if (chosen === oIdx) cls += ' selected';
            if (checked) {
              if (oIdx === step.correctIndex) cls += ' correct';
              else if (chosen === oIdx) cls += ' incorrect';
            }
            return `<button type="button" class="${cls}" data-desc-step="${sIdx}" data-desc-opt="${oIdx}">${escapeHtml(opt)}</button>`;
          })
          .join('');

        return `
          <div class="card">
            <h3 class="card-title">${escapeHtml(step.stepTitle)}</h3>
            <div class="choice-row" style="flex-direction:column;">${btns}</div>
          </div>
        `;
      })
      .join('');

    const spatialHtml = (m3.spatialTasks || [])
      .map((item, idx) => {
        const chosen = draftAnswers.spatial[idx] || '';
        const checked = draftAnswers.m3Checked;
        let selCls = 'inline-select';
        if (checked) {
          selCls += chosen === item.answer ? ' correct' : ' incorrect';
        }
        const opts = ['<option value="">— оберіть —</option>']
          .concat(
            (item.options || []).map(
              (opt) => `<option value="${escapeHtml(opt)}" ${chosen === opt ? 'selected' : ''}>${escapeHtml(opt)}</option>`
            )
          )
          .join('');
        return `
          <div style="margin-bottom:12px;">
            <span>${idx + 1}. ${escapeHtml(item.before || '')}</span>
            <select class="${selCls}" data-spatial-idx="${idx}">${opts}</select>
            <span>${escapeHtml(item.after || '')}</span>
            ${checked && chosen !== item.answer ? `<div class="feedback-box error">Правильно: <strong>${escapeHtml(item.answer)}</strong></div>` : ''}
          </div>
        `;
      })
      .join('');

    const opinionHtml = (m3.opinionQuestions || [])
      .map(
        (oq, idx) => `
          <div class="card">
            <p style="margin:0 0 6px;font-weight:700;">Питання ${idx + 1}: ${escapeHtml(oq.question)}</p>
            <div class="feedback-box hint"><strong>Опора / кліше:</strong> ${escapeHtml(oq.cliche)}</div>
          </div>
        `
      )
      .join('');

    container.innerHTML = `
      <div class="scene-sticky-card">
        <img src="${escapeHtml(lesson.media)}" alt="${escapeHtml(lesson.title)}" id="scene-preview-img">
        <div class="scene-zoom-hint">
          <span>🔍 Натисніть на ілюстрацію, щоб збільшити</span>
          <span>Модуль 3 • +25 XP</span>
        </div>
      </div>

      <div class="card">
        <h2 class="card-title">1. Покроковий конструктор опису сцени</h2>
      </div>
      ${stepsHtml}

      <div class="card">
        <h2 class="card-title">2. Просторова та тематична лексика</h2>
        ${spatialHtml}
      </div>

      ${opinionHtml}
    `;
  }

  function renderSummary(container, lesson) {
    const lp = getLessonProgress(state.activeCourseId, lesson.id);
    const total = lp.m1 + lp.m2 + lp.m3;
    const passed = total >= 42 && lp.m1 >= 9 && lp.m2 >= 12 && lp.m3 >= 15;

    const m1Weak = lp.m1 < 9;
    const m2Weak = lp.m2 < 12;
    const m3Weak = lp.m3 < 15;

    container.innerHTML = `
      <div class="card summary-card">
        <img src="./media/possum_school_logo.jpg" alt="Possum School" class="summary-avatar">
        <h1 class="hero-title">${passed ? 'Чудова робота! Кластер пройдено!' : 'Майже вийшло!'}</h1>
        <p class="mascot-speech">
          ${
            passed
              ? `Ви набрали <strong>${total} / 60 XP</strong>. Наступний урок курсу розблоковано!`
              : `Ви набрали <strong>${total} / 60 XP</strong>. Підтягнемо слабкий модуль (потрібно ≥ 60% у кожному модулі та ≥ 42 XP загалом) — і рухаємось далі!`
          }
        </p>

        <div class="summary-grid">
          <div class="module-segment ${m1Weak ? 'weak' : 'done'}">
            <span class="module-segment-title">Модуль 1</span>
            <span class="module-segment-xp">${lp.m1} / 15 XP</span>
            <span style="font-size:11px;">${m1Weak ? 'Потрібно ≥ 9' : '✓ Зараховано'}</span>
          </div>
          <div class="module-segment ${m2Weak ? 'weak' : 'done'}">
            <span class="module-segment-title">Модуль 2</span>
            <span class="module-segment-xp">${lp.m2} / 20 XP</span>
            <span style="font-size:11px;">${m2Weak ? 'Потрібно ≥ 12' : '✓ Зараховано'}</span>
          </div>
          <div class="module-segment ${m3Weak ? 'weak' : 'done'}">
            <span class="module-segment-title">Модуль 3</span>
            <span class="module-segment-xp">${lp.m3} / 25 XP</span>
            <span style="font-size:11px;">${m3Weak ? 'Потрібно ≥ 15' : '✓ Зараховано'}</span>
          </div>
        </div>

        <button type="button" id="btn-summary-hub" class="secondary-btn full-width" style="margin-top:8px;">
          На головний екран
        </button>
      </div>
    `;
  }

  function render() {
    applyReduceMotion();
    renderHeader();
    renderFooter();

    const main = document.getElementById('main-content');
    const lesson = getActiveLesson();

    if (view.screen === 'hub' || !lesson) {
      renderHub(main);
    } else if (view.screen === 'm1') {
      renderModule1(main, lesson);
    } else if (view.screen === 'm2a') {
      renderModule2A(main, lesson);
    } else if (view.screen === 'm2b') {
      renderModule2B(main, lesson);
    } else if (view.screen === 'm3') {
      renderModule3(main, lesson);
    } else if (view.screen === 'summary') {
      renderSummary(main, lesson);
    }
  }

  function evaluateModule1(lesson) {
    const m1 = lesson.module1;
    const qs = m1.questions || [];
    let correct = 0;
    qs.forEach((q, idx) => {
      if (draftAnswers.tf && draftAnswers.tf[idx] === q.correctIndex) {
        correct += 1;
      }
    });
    const baseXP = qs.length > 0 ? Math.round((correct / qs.length) * 12) : 12;
    const openBonus = draftAnswers.openSelf === true || (draftAnswers.openNote && draftAnswers.openNote.trim().length > 2) ? 3 : 0;
    const xp = Math.min(15, baseXP + openBonus);

    const lp = getLessonProgress(state.activeCourseId, lesson.id);
    lp.m1 = Math.max(lp.m1, xp);
    lp.m1Done = true;
    StorageService.save(state);
  }

  function evaluateModule2A(lesson) {
    const step2a = lesson.module2.step2a;
    const fills = step2a.fillExercises || [];
    const clozes = step2a.clozeExercises || [];
    let total = fills.length + clozes.length;
    let correct = 0;

    fills.forEach((item, idx) => {
      const val = (draftAnswers.fill && draftAnswers.fill[idx]) || '';
      const accepted = Array.isArray(item.answers) ? item.answers : [item.answer];
      if (accepted.some((a) => normalizeText(a) === normalizeText(val))) {
        correct += 1;
      }
    });

    clozes.forEach((item, idx) => {
      const chosen = draftAnswers.cloze && draftAnswers.cloze[idx];
      if (chosen === item.answer) {
        correct += 1;
      }
    });

    draftAnswers.m2aScore = total > 0 ? Math.round((correct / total) * 10) : 10;
  }

  function evaluateModule2B(lesson) {
    const step2b = lesson.module2.step2b;
    const styles = step2b.styleChoices || [];
    let styleCorrect = 0;
    styles.forEach((item, idx) => {
      if (draftAnswers.styleChoice && draftAnswers.styleChoice[idx] === item.correctIndex) {
        styleCorrect += 1;
      }
    });
    const styleScore = styles.length > 0 ? Math.round((styleCorrect / styles.length) * 5) : 5;

    const detTokens = (step2b.errorDetector && step2b.errorDetector.tokens) || [];
    const totalErrors = detTokens.filter((t) => t.isError).length;
    const fixedCount = Object.keys(draftAnswers.detectorFixed || {}).length;
    const detScore = totalErrors > 0 ? Math.round((fixedCount / totalErrors) * 5) : 5;

    const m2aScore = draftAnswers.m2aScore !== undefined ? draftAnswers.m2aScore : 10;
    const totalM2 = Math.min(20, m2aScore + styleScore + detScore);

    const lp = getLessonProgress(state.activeCourseId, lesson.id);
    lp.m2 = Math.max(lp.m2, totalM2);
    lp.m2Done = true;
    StorageService.save(state);
  }

  function evaluateModule3(lesson) {
    const m3 = lesson.module3;
    const steps = m3.descriptionSteps || [];
    const spatials = m3.spatialTasks || [];
    let total = steps.length + spatials.length;
    let correct = 0;

    steps.forEach((s, idx) => {
      if (draftAnswers.descSteps && draftAnswers.descSteps[idx] === s.correctIndex) {
        correct += 1;
      }
    });

    spatials.forEach((sp, idx) => {
      if (draftAnswers.spatial && draftAnswers.spatial[idx] === sp.answer) {
        correct += 1;
      }
    });

    const xp = total > 0 ? Math.round((correct / total) * 25) : 25;
    const lp = getLessonProgress(state.activeCourseId, lesson.id);
    lp.m3 = Math.max(lp.m3, xp);
    lp.m3Done = true;

    const sum = lp.m1 + lp.m2 + lp.m3;
    if (sum >= 42 && lp.m1 >= 9 && lp.m2 >= 12 && lp.m3 >= 15) {
      lp.completed = true;
      const lessons = getCourseLessons(state.activeCourseId);
      const cs = getCourseState(state.activeCourseId);
      const idx = lessons.findIndex((l) => l.id === lesson.id);
      if (idx >= 0 && idx + 1 < lessons.length && cs.currentLessonIndex <= idx) {
        cs.currentLessonIndex = idx + 1;
      }
    }
    StorageService.save(state);
  }

  function openSettingsModal() {
    const modal = document.getElementById('settings-modal');
    document.getElementById('settings-xp-pl').textContent = `${getCourseTotalXP('pl-b2')} XP`;
    document.getElementById('settings-xp-en').textContent = `${getCourseTotalXP('en-a1')} XP`;
    document.getElementById('toggle-free-access').checked = state.freeAccess;
    document.getElementById('toggle-reduce-motion').checked = state.reduceMotion;

    modal.querySelectorAll('.course-select-card').forEach((card) => {
      card.classList.toggle('active', card.dataset.course === state.activeCourseId);
    });

    renderFreeAccessList();
    modal.classList.remove('hidden');
  }

  function renderFreeAccessList() {
    const list = document.getElementById('free-access-list');
    if (!state.freeAccess) {
      list.classList.add('hidden');
      list.innerHTML = '';
      return;
    }
    const lessons = getCourseLessons(state.activeCourseId);
    const activeLesson = getActiveLesson();
    list.classList.remove('hidden');
    list.innerHTML = lessons
      .map((l, i) => {
        const lp = getLessonProgress(state.activeCourseId, l.id);
        const xp = lp.m1 + lp.m2 + lp.m3;
        const isCurrent = activeLesson && activeLesson.id === l.id;
        return `
          <button type="button" class="free-lesson-btn ${isCurrent ? 'current' : ''}" data-select-lesson="${escapeHtml(l.id)}" data-lesson-idx="${i}">
            <span>${i + 1}. ${escapeHtml(l.title)}</span>
            <span class="xp-badge">${xp}/60 XP</span>
          </button>
        `;
      })
      .join('');
  }

  function bindEvents() {
    // Course switcher in Header
    document.getElementById('course-switcher').addEventListener('click', (e) => {
      const btn = e.target.closest('.segment-btn');
      if (!btn) return;
      state.activeCourseId = btn.dataset.course;
      view = { screen: 'hub', lessonId: null };
      draftAnswers = {};
      StorageService.save(state);
      render();
    });

    // Back button
    document.getElementById('btn-back').addEventListener('click', () => {
      view = { screen: 'hub', lessonId: null };
      draftAnswers = {};
      render();
    });

    // Settings Modal
    document.getElementById('btn-settings').addEventListener('click', openSettingsModal);
    document.getElementById('btn-close-settings').addEventListener('click', () => {
      document.getElementById('settings-modal').classList.add('hidden');
    });

    document.getElementById('settings-modal').addEventListener('click', (e) => {
      if (e.target.id === 'settings-modal') {
        e.target.classList.add('hidden');
        return;
      }
      const courseBtn = e.target.closest('.course-select-card');
      if (courseBtn) {
        state.activeCourseId = courseBtn.dataset.course;
        view = { screen: 'hub', lessonId: null };
        draftAnswers = {};
        StorageService.save(state);
        openSettingsModal();
        render();
        return;
      }
      const freeLessonBtn = e.target.closest('.free-lesson-btn');
      if (freeLessonBtn) {
        const idx = Number(freeLessonBtn.dataset.lessonIdx);
        const cs = getCourseState(state.activeCourseId);
        cs.currentLessonIndex = idx;
        view = { screen: 'hub', lessonId: freeLessonBtn.dataset.selectLesson };
        draftAnswers = {};
        StorageService.save(state);
        document.getElementById('settings-modal').classList.add('hidden');
        render();
      }
    });

    document.getElementById('toggle-free-access').addEventListener('change', (e) => {
      state.freeAccess = e.target.checked;
      StorageService.save(state);
      renderFreeAccessList();
    });

    document.getElementById('toggle-reduce-motion').addEventListener('change', (e) => {
      state.reduceMotion = e.target.checked;
      StorageService.save(state);
      applyReduceMotion();
    });

    // Backup & Restore
    document.getElementById('btn-export-progress').addEventListener('click', async () => {
      const status = document.getElementById('backup-status');
      const code = StorageService.exportCode(state);
      try {
        await navigator.clipboard.writeText(code);
        status.textContent = 'Код прогресу скопійовано!';
        status.style.color = 'var(--state-success-text)';
      } catch (err) {
        document.getElementById('input-import-progress').value = code;
        status.textContent = 'Код згенеровано у полі нижче — скопіюйте його вручну.';
        status.style.color = 'var(--state-hint-text)';
      }
      status.classList.remove('hidden');
    });

    document.getElementById('btn-import-progress').addEventListener('click', () => {
      const input = document.getElementById('input-import-progress');
      const status = document.getElementById('backup-status');
      try {
        state = StorageService.importCode(input.value);
        StorageService.save(state);
        view = { screen: 'hub', lessonId: null };
        draftAnswers = {};
        status.textContent = 'Прогрес успішно відновлено!';
        status.style.color = 'var(--state-success-text)';
        status.classList.remove('hidden');
        openSettingsModal();
        render();
      } catch (err) {
        status.textContent = 'Помилка: некоректний код прогресу.';
        status.style.color = 'var(--state-error-text)';
        status.classList.remove('hidden');
      }
    });

    // Lightbox
    document.getElementById('btn-close-lightbox').addEventListener('click', () => {
      document.getElementById('lightbox-modal').classList.add('hidden');
    });
    document.getElementById('lightbox-modal').addEventListener('click', (e) => {
      if (e.target.id === 'lightbox-modal') {
        e.target.classList.add('hidden');
      }
    });

    // Track active text input for Diacritic Keyboard
    document.addEventListener('focusin', (e) => {
      if (e.target && e.target.matches('input[type="text"]')) {
        activeInput = e.target;
      }
    });

    // Diacritic Key Click
    document.getElementById('diacritic-bar').addEventListener('click', (e) => {
      const keyBtn = e.target.closest('.diacritic-key');
      if (!keyBtn) return;
      const ch = keyBtn.dataset.char;
      if (!activeInput) {
        activeInput = document.querySelector('#main-content input[type="text"]');
      }
      if (activeInput) {
        const start = activeInput.selectionStart || activeInput.value.length;
        const end = activeInput.selectionEnd || activeInput.value.length;
        activeInput.value = activeInput.value.slice(0, start) + ch + activeInput.value.slice(end);
        activeInput.focus();
        activeInput.setSelectionRange(start + ch.length, start + ch.length);
        activeInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });

    // Main Content Delegation
    const main = document.getElementById('main-content');

    main.addEventListener('input', (e) => {
      if (e.target.id === 'm1-open-note') {
        draftAnswers.openNote = e.target.value;
      } else if (e.target.dataset.fillIdx !== undefined) {
        draftAnswers.fill[Number(e.target.dataset.fillIdx)] = e.target.value;
      }
    });

    main.addEventListener('change', (e) => {
      if (e.target.dataset.clozeIdx !== undefined) {
        draftAnswers.cloze[Number(e.target.dataset.clozeIdx)] = e.target.value;
      } else if (e.target.dataset.spatialIdx !== undefined) {
        draftAnswers.spatial[Number(e.target.dataset.spatialIdx)] = e.target.value;
      }
    });

    main.addEventListener('click', (e) => {
      // Vocab self-check toggle
      const vocabCard = e.target.closest('.vocab-item');
      if (vocabCard) {
        const idx = vocabCard.dataset.vocabIdx;
        draftAnswers[`vocabHide_${idx}`] = !draftAnswers[`vocabHide_${idx}`];
        render();
        return;
      }

      // Module 1 TF buttons
      if (e.target.dataset.qidx !== undefined && e.target.dataset.optidx !== undefined) {
        if (!draftAnswers.m1Checked) {
          draftAnswers.tf[Number(e.target.dataset.qidx)] = Number(e.target.dataset.optidx);
          render();
        }
        return;
      }

      // Module 1 Open Question Sample
      if (e.target.id === 'btn-show-sample') {
        draftAnswers.showSample = !draftAnswers.showSample;
        render();
        return;
      }
      if (e.target.id === 'btn-open-pass') {
        draftAnswers.openSelf = true;
        render();
        return;
      }
      if (e.target.id === 'btn-open-retry') {
        draftAnswers.openSelf = false;
        render();
        return;
      }

      // Module 2 Grammar Accordion
      if (e.target.closest('#btn-toggle-grammar')) {
        draftAnswers.grammarOpen = !draftAnswers.grammarOpen;
        render();
        return;
      }

      // Module 2B Style Choice
      if (e.target.dataset.styleIdx !== undefined && e.target.dataset.optIdx !== undefined) {
        if (!draftAnswers.m2bChecked) {
          draftAnswers.styleChoice[Number(e.target.dataset.styleIdx)] = Number(e.target.dataset.optIdx);
          render();
        }
        return;
      }

      // Module 2B Error Detector Token Tap
      if (e.target.dataset.tokenIdx !== undefined) {
        const tIdx = Number(e.target.dataset.tokenIdx);
        const lesson = getActiveLesson();
        const tok = lesson.module2.step2b.errorDetector.tokens[tIdx];
        if (tok && tok.isError && !draftAnswers.detectorFixed[tIdx]) {
          draftAnswers.selectedTokenIdx = tIdx;
          draftAnswers.wrongTokenIdx = null;
        } else if (tok && !tok.isError) {
          draftAnswers.wrongTokenIdx = tIdx;
          draftAnswers.selectedTokenIdx = null;
        }
        render();
        return;
      }

      // Module 2B Error Detector Fix Selection
      if (e.target.dataset.fixToken !== undefined) {
        const tIdx = Number(e.target.dataset.fixToken);
        const chosenFix = e.target.dataset.fixVal;
        const lesson = getActiveLesson();
        const tok = lesson.module2.step2b.errorDetector.tokens[tIdx];
        if (tok && chosenFix === tok.correct) {
          draftAnswers.detectorFixed[tIdx] = chosenFix;
          draftAnswers.selectedTokenIdx = null;
        } else {
          draftAnswers.wrongTokenIdx = tIdx;
        }
        render();
        return;
      }

      // Module 3 Description Step Choice
      if (e.target.dataset.descStep !== undefined && e.target.dataset.descOpt !== undefined) {
        if (!draftAnswers.m3Checked) {
          draftAnswers.descSteps[Number(e.target.dataset.descStep)] = Number(e.target.dataset.descOpt);
          render();
        }
        return;
      }

      // Module 3 Lightbox Open
      if (e.target.id === 'scene-preview-img') {
        const lb = document.getElementById('lightbox-modal');
        document.getElementById('lightbox-img').src = e.target.src;
        lb.classList.remove('hidden');
        return;
      }

      // Summary Return to Hub
      if (e.target.id === 'btn-summary-hub') {
        view = { screen: 'hub', lessonId: null };
        draftAnswers = {};
        render();
      }
    });

    // Primary Thumb-Zone CTA
    document.getElementById('primary-cta').addEventListener('click', () => {
      const lesson = getActiveLesson();
      if (!lesson) return;

      if (view.screen === 'hub') {
        const lp = getLessonProgress(state.activeCourseId, lesson.id);
        view.lessonId = lesson.id;
        draftAnswers = {};
        if (!lp.m1Done) view.screen = 'm1';
        else if (!lp.m2Done) view.screen = 'm2a';
        else if (!lp.m3Done) view.screen = 'm3';
        else view.screen = 'm1';
        window.scrollTo({ top: 0, behavior: 'instant' });
        render();
        return;
      }

      if (view.screen === 'm1') {
        if (!draftAnswers.m1Checked) {
          draftAnswers.m1Checked = true;
          evaluateModule1(lesson);
          render();
        } else {
          view.screen = 'm2a';
          window.scrollTo({ top: 0, behavior: 'instant' });
          render();
        }
        return;
      }

      if (view.screen === 'm2a') {
        if (!draftAnswers.m2aChecked) {
          draftAnswers.m2aChecked = true;
          evaluateModule2A(lesson);
          render();
        } else {
          view.screen = 'm2b';
          window.scrollTo({ top: 0, behavior: 'instant' });
          render();
        }
        return;
      }

      if (view.screen === 'm2b') {
        if (!draftAnswers.m2bChecked) {
          draftAnswers.m2bChecked = true;
          evaluateModule2B(lesson);
          render();
        } else {
          view.screen = 'm3';
          window.scrollTo({ top: 0, behavior: 'instant' });
          render();
        }
        return;
      }

      if (view.screen === 'm3') {
        if (!draftAnswers.m3Checked) {
          draftAnswers.m3Checked = true;
          evaluateModule3(lesson);
          render();
        } else {
          view.screen = 'summary';
          window.scrollTo({ top: 0, behavior: 'instant' });
          render();
        }
        return;
      }

      if (view.screen === 'summary') {
        const lp = getLessonProgress(state.activeCourseId, lesson.id);
        const total = lp.m1 + lp.m2 + lp.m3;
        const passed = total >= 42 && lp.m1 >= 9 && lp.m2 >= 12 && lp.m3 >= 15;
        draftAnswers = {};
        if (passed) {
          view = { screen: 'hub', lessonId: null };
        } else if (lp.m1 < 9) {
          view.screen = 'm1';
        } else if (lp.m2 < 12) {
          view.screen = 'm2a';
        } else {
          view.screen = 'm3';
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
        render();
      }
    });
  }

  if (FEATURE_FLAGS.smallTalk) {
    console.info('SmallTalk module enabled');
  }

  registerServiceWorker();
  bindEvents();
  render();
})();
