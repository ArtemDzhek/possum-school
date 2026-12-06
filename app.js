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
              <span class="module-segment-xp">${lp.m2Done ? `${lp.m2}/20 XP` : '+20 XP'}</span> </div> <div class="module-segment ${m3Class}"> <span class="module-segment-title">Модуль 3</span> <span class="module-segment-xp">${lp.m3Done ? `${lp.m3}/25 XP` : '+25 XP'}</span>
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
