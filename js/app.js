/**
 * 『じわじわ身につく中国語』第15課〜第20課 統合アプリ メインロジック
 * URLパラメータ ?lesson=15..20 による直接アクセスおよび課切替に対応
 */
(function () {
  "use strict";

  const LESSONS = window.JIWA_LESSONS || {};
  const LESSON_NUMS = Object.keys(LESSONS)
    .map(Number)
    .sort((a, b) => a - b);
  const VOICE = window.JiwajiwaVoice;
  const SVGS = window.JIWA_SVG_ICONS || {};

  // URLパラメータ ?lesson=XX から初期課を決定
  function getInitialLesson() {
    const params = new URLSearchParams(window.location.search);
    const num = Number(params.get("lesson"));
    if (LESSONS[num]) return num;
    return LESSON_NUMS[0] || 15;
  }

  let currentLessonNum = getInitialLesson();
  let DATA = LESSONS[currentLessonNum];
  let currentTab = "kaiwa";
  let currentPictures = [];
  let revealedPicIds = new Set();
  let currentPicSingleIdx = 0;
  let currentPwId = "pw1";
  let currentPwRole = "A";
  let speakLevel = 1;
  let activeRecognition = null;
  let vocabChunks = [];
  let currentVocabStep = 0;
  let vocabMode = "study";
  let quizIndex = 0;
  let quizCorrect = 0;
  let aiMode = "roleplay";

  function storageKey(num) {
    return `jiwajiwa_l${num}_state_v1`;
  }

  function makeDefaultState(data) {
    return {
      stamps: {
        kaiwa: false,
        bunpo: false,
        pictures: false,
        pairwork: false,
        speaking: false,
        vocabai: false
      },
      vocabStepsDone: [],
      clearedSpeakLines: [],
      canDo: {},
      questionMemo: "",
      essayDraft: (data.aiPrompts && data.aiPrompts.defaultEssay) || "",
      pw2Memo: ""
    };
  }

  function loadLessonState(num) {
    const data = LESSONS[num];
    const def = makeDefaultState(data);
    try {
      const raw = localStorage.getItem(storageKey(num));
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return {
        ...def,
        ...parsed,
        stamps: { ...def.stamps, ...(parsed.stamps || {}) }
      };
    } catch (_) {
      return def;
    }
  }

  let state = loadLessonState(currentLessonNum);

  function saveState() {
    try {
      localStorage.setItem(storageKey(currentLessonNum), JSON.stringify(state));
    } catch (_) {}
    updateStampUI();
    renderLessonSwitcher();
  }

  function earnStamp(key, msg) {
    if (!state.stamps[key]) {
      state.stamps[key] = true;
      saveState();
      if (msg) showToast("🐼 スタンプ獲得！" + msg);
    }
  }

  function updateStampUI() {
    const keys = Object.keys(state.stamps);
    const count = keys.filter((k) => state.stamps[k]).length;
    document.getElementById("stampCounter").textContent = `🐼 スタンプ ${count} / ${keys.length}`;
    keys.forEach((k) => {
      const el = document.getElementById("chk-" + k);
      if (el) el.textContent = state.stamps[k] ? "✓" : "";
    });
  }

  let toastTimer = null;
  function showToast(text) {
    const el = document.getElementById("toast");
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== 課セレクター（第15〜20課） ====================
  function renderLessonSwitcher() {
    const nav = document.getElementById("lessonSwitcher");
    const curIdx = LESSON_NUMS.indexOf(currentLessonNum);
    const hasPrev = curIdx > 0;
    const hasNext = curIdx >= 0 && curIdx < LESSON_NUMS.length - 1;

    const optionsHtml = LESSON_NUMS.map((num) => {
      const d = LESSONS[num];
      const st = num === currentLessonNum ? state : loadLessonState(num);
      const cnt = Object.values(st.stamps).filter(Boolean).length;
      const badge = cnt === 6 ? "★完了" : `${cnt}/6`;
      const sel = num === currentLessonNum ? "selected" : "";
      return `<option value="${num}" ${sel}>第${num}課：${escapeHtml(d.meta.titleZh)}［スタンプ ${badge}］</option>`;
    }).join("");

    nav.innerHTML = `
      <div class="lesson-select-group">
        <label class="lesson-select-label" for="lessonSelectPicker">📚 学習課を選ぶ：</label>
        <select id="lessonSelectPicker" class="lesson-select-box" aria-label="学習課を選択">
          ${optionsHtml}
        </select>
      </div>
      <div class="lesson-nav-btns">
        <button type="button" class="btn btn-sm" data-lesson="${hasPrev ? LESSON_NUMS[curIdx - 1] : ""}" ${hasPrev ? "" : "disabled style=\"opacity:0.45;cursor:default;\""}>◀ 前の課</button>
        <button type="button" class="btn btn-sm" data-lesson="${hasNext ? LESSON_NUMS[curIdx + 1] : ""}" ${hasNext ? "" : "disabled style=\"opacity:0.45;cursor:default;\""}>次の課 ▶</button>
      </div>
    `;
  }

  function loadLesson(num, opts = {}) {
    if (!LESSONS[num]) return;
    VOICE.stopAll();
    if (activeRecognition) {
      try { activeRecognition.stop(); } catch (_) {}
      activeRecognition = null;
    }

    currentLessonNum = num;
    DATA = LESSONS[num];
    state = loadLessonState(num);

    // URL更新（リロードなし）
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lesson", String(num));
      window.history.replaceState({}, "", url.toString());
    } catch (_) {}

    // ページタイトル・ヒーロー更新
    document.title = `じわじわ身につく中国語｜第${num}課 ${DATA.meta.titleZh}`;
    document.getElementById("heroTitleZh").textContent = DATA.meta.titleZh;
    document.getElementById("heroTitlePy").textContent = DATA.meta.titlePy;
    document.getElementById("heroTitleJa").textContent =
      `${DATA.meta.titleJa}　｜　${DATA.meta.grammarTagsSummary || ""}`;

    // 各モジュール状態リセット
    currentPictures = [...DATA.pictureCards];
    revealedPicIds = new Set();
    currentPwId = "pw1";
    currentPwRole = "A";
    speakLevel = 1;
    vocabChunks = [];
    for (let i = 0; i < DATA.vocab.length; i += 4) {
      vocabChunks.push(DATA.vocab.slice(i, i + 4));
    }
    currentVocabStep = 0;
    vocabMode = "study";
    quizIndex = 0;
    quizCorrect = 0;
    aiMode = "roleplay";

    // UI再構築
    renderLessonSwitcher();
    updateStampUI();
    setBookMode(currentTab === "bunpo" ? "bunpo" : "kaiwa");
    renderKaiwa();
    renderBunpo();
    setupPictureFilters();
    renderPictures();
    setupPairWorkHeader();
    renderPairWork();
    setupSpeakingControls();
    renderSpeaking();
    setupVocabHeader();
    renderVocabStage();
    setupAiButtons();
    renderAiTodo();
    renderCanDo();
    if (window.JiwajiwaGames) {
      window.JiwajiwaGames.resetForLesson(num);
      if (currentTab === "games") window.JiwajiwaGames.render();
    }

    if (opts.notify) {
      showToast(`📖 第${num}課「${DATA.meta.titleZh}」に切り替えました`);
    }
  }

  // ==================== モード切替 & タブ切替 ====================
  function setBookMode(mode) {
    const isBunpo = mode === "bunpo";
    document.body.classList.toggle("mode-bunpo", isBunpo);
    document.body.classList.toggle("mode-kaiwa", !isBunpo);
    document.getElementById("btnModeKaiwa").classList.toggle("active-kaiwa", !isBunpo);
    document.getElementById("btnModeBunpo").classList.toggle("active-bunpo", isBunpo);
    document.getElementById("brandModeLabel").textContent = isBunpo
      ? `第${currentLessonNum}課 学習ポイント・即トレ`
      : `会話篇 第${currentLessonNum}課 学習アプリ（第15〜20課）`;
    document.getElementById("heroBadge").textContent = isBunpo
      ? `学習ポイント ${DATA.meta.lessonLabel} 連動解説`
      : `会話篇 ${DATA.meta.lessonLabel}（${DATA.meta.lessonPinyin}）`;
    document.getElementById("brandMascot").src = isBunpo
      ? DATA.meta.mascots.jiajia
      : DATA.meta.mascots.beibei;
  }

  const TAB_TO_STEP = {
    kaiwa: "p1",
    bunpo: "p1",
    pictures: "p2",
    pairwork: "p2",
    games: "p2",
    speaking: "p3",
    vocabai: "p3"
  };

  function syncStepUI(stepId) {
    document.querySelectorAll(".step-phase-btn").forEach((b) => {
      b.setAttribute("aria-selected", b.dataset.step === stepId ? "true" : "false");
    });
    document.querySelectorAll(".nav-tab").forEach((b) => {
      b.classList.toggle("step-hidden", b.dataset.step && b.dataset.step !== stepId);
    });
  }

  function switchTab(tabId) {
    currentTab = tabId;
    const stepId = TAB_TO_STEP[tabId] || "p1";
    syncStepUI(stepId);
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      const isActive = btn.dataset.tab === tabId;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });
    document.querySelectorAll(".panel").forEach((p) => {
      p.classList.toggle("active", p.id === "panel-" + tabId);
    });
    if (tabId === "bunpo") {
      setBookMode("bunpo");
      earnStamp("bunpo", `第${currentLessonNum}課の学習ポイントを確認しました`);
    } else if (tabId === "kaiwa") {
      setBookMode("kaiwa");
    } else if (tabId === "pictures") {
      earnStamp("pictures", "授業で見せる絵を開きました");
    } else if (tabId === "pairwork") {
      earnStamp("pairwork", "ペアワークを開きました");
    } else if (tabId === "games" && window.JiwajiwaGames) {
      window.JiwajiwaGames.render();
    }
  }

  function jumpToGrammar(grammarId) {
    switchTab("bunpo");
    const target = document.getElementById("grammar-" + grammarId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      target.classList.remove("highlight-jump");
      void target.offsetWidth;
      target.classList.add("highlight-jump");
      showToast("📘 学習ポイントの該当解説へ移動しました");
    }
  }

  function jumpToDialogueLine(lineId) {
    switchTab("kaiwa");
    const target = document.getElementById("line-" + lineId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      document.querySelectorAll(".highlight-line").forEach((el) => el.classList.remove("highlight-line"));
      target.classList.add("highlight-line");
      setTimeout(() => target.classList.remove("highlight-line"), 2600);
      showToast("📗 会話篇の該当セリフへ移動しました");
    }
  }

  // ==================== 1. 会話篇パネル描画 ====================
  function renderKaiwa() {
    const container = document.getElementById("kaiwaContent");
    const gMap = Object.fromEntries(DATA.grammarPoints.map((g) => [g.id, g]));

    let html = "";
    DATA.dialogues.forEach((dlg) => {
      html += `
        <article class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">${escapeHtml(dlg.title)}（${escapeHtml(dlg.scene)}）</h2>
              <p class="card-subtitle">セリフをタップすると1文ずつ発音します。青いバッジから学習ポイントへ直接ジャンプできます。</p>
            </div>
            <div class="toolbar-group">
              <button type="button" class="btn btn-audio" data-track="${dlg.audioTrack}">🔊 ${escapeHtml(dlg.audioLabel)}</button>
              <button type="button" class="btn btn-sm" data-goto-speak="${dlg.id}">🎤 台本で話す</button>
            </div>
          </div>
          <div class="dialogue-list">
            ${dlg.lines
              .map((line, idx) => {
                const altClass = idx % 2 === 1 ? "alt" : "";
                const gBadges = (line.grammarRefs || [])
                  .map((gid) => {
                    const g = gMap[gid];
                    if (!g) return "";
                    return `<button type="button" class="grammar-pill" data-jump-grammar="${gid}">📘 学習ポイント：${escapeHtml(g.shortTag)} →</button>`;
                  })
                  .join("");
                return `
                  <div class="dialogue-line" id="line-${line.id}">
                    <div class="speaker-badge ${altClass}">${escapeHtml(line.speaker)}</div>
                    <div class="line-body">
                      <div class="line-zh zh" data-speak="${escapeHtml(line.zh)}" title="クリックで読み上げ">${escapeHtml(line.zh)}</div>
                      <div class="line-py py">${escapeHtml(line.py)}</div>
                      <div class="line-ja">${escapeHtml(line.ja)}</div>
                      ${gBadges ? `<div class="grammar-link-row">${gBadges}</div>` : ""}
                    </div>
                    <button type="button" class="btn btn-sm btn-audio" data-speak="${escapeHtml(line.zh)}" aria-label="読み上げ">🔊</button>
                  </div>`;
              })
              .join("")}
          </div>
        </article>`;
    });

    // 读一读，译一译
    const rt = DATA.readTranslate;
    html += `
      <article class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">📣 ${escapeHtml(rt.title)}（まとめ音読・訳出）</h2>
            <p class="card-subtitle">会話一の内容をまとまった文章で音読・翻訳してみましょう。</p>
          </div>
          <button type="button" class="btn btn-audio" data-track="${rt.audioTrack}">🔊 ${escapeHtml(rt.audioLabel)}</button>
        </div>
        <div class="dialogue-list">
          ${rt.sentences
            .map((s) => {
              const gBadges = (s.grammarRefs || [])
                .map((gid) => {
                  const g = gMap[gid];
                  return g ? `<button type="button" class="grammar-pill" data-jump-grammar="${gid}">📘 ${escapeHtml(g.shortTag)} →</button>` : "";
                })
                .join("");
              return `
                <div class="dialogue-line">
                  <div class="line-body">
                    <div class="line-zh zh" data-speak="${escapeHtml(s.zh)}">${escapeHtml(s.zh)}</div>
                    <div class="line-py py">${escapeHtml(s.py)}</div>
                    <div class="line-ja">${escapeHtml(s.ja)}</div>
                    ${gBadges ? `<div class="grammar-link-row">${gBadges}</div>` : ""}
                  </div>
                  <button type="button" class="btn btn-sm btn-audio" data-speak="${escapeHtml(s.zh)}">🔊</button>
                </div>`;
            })
            .join("")}
        </div>
      </article>`;

    // 番外篇（第20課など）
    if (DATA.extras && DATA.extras.length) {
      DATA.extras.forEach((ex) => {
        html += `
          <article class="card" style="border-left:5px solid var(--accent);">
            <div class="card-header">
              <div>
                <h2 class="card-title">${escapeHtml(ex.title)}</h2>
                <p class="card-subtitle">各段落をクリックすると中国語で読み上げます。日中文化比較の読み物としてご活用ください。</p>
              </div>
              <button type="button" class="btn btn-audio" data-track="${ex.audioTrack}">🔊 ${escapeHtml(ex.audioLabel)}</button>
            </div>
            <div class="dialogue-list">
              ${ex.paragraphs
                .map(
                  (p) => `
                <div class="dialogue-line">
                  <div class="line-body">
                    <div class="line-zh zh" style="font-size:1.08rem;" data-speak="${escapeHtml(p.zh)}">${escapeHtml(p.zh)}</div>
                    <div class="line-ja">${escapeHtml(p.ja)}</div>
                  </div>
                  <button type="button" class="btn btn-sm btn-audio" data-speak="${escapeHtml(p.zh)}">🔊</button>
                </div>`
                )
                .join("")}
            </div>
          </article>`;
      });
    }

    container.innerHTML = html;
    container.classList.toggle("hide-py", !document.getElementById("toggleKaiwaPy").checked);
    container.classList.toggle("hide-ja", !document.getElementById("toggleKaiwaJa").checked);
  }

  // ==================== 2. 文法篇パネル描画 ====================
  function renderBunpo() {
    const container = document.getElementById("bunpoContent");
    let html = "";

    DATA.grammarPoints.forEach((g) => {
      html += `
        <article class="card" id="grammar-${g.id}">
          <div class="card-header">
            <div>
              <span class="hero-badge" style="margin-bottom:4px;">${escapeHtml(g.bunpoRef)}</span>
              <h2 class="card-title">${escapeHtml(g.title)}</h2>
            </div>
            <button type="button" class="btn btn-audio" data-track="${g.audioTrack}">🔊 ${escapeHtml(g.audioLabel)}</button>
          </div>

          <p style="margin:0 0 10px;line-height:1.65;">${escapeHtml(g.summary)}</p>
          <div class="formula-box">${escapeHtml(g.formula)}</div>
          <div class="negation-note">${escapeHtml(g.negation)}</div>

          <div style="margin:12px 0;">
            <div style="font-size:0.8rem;font-weight:800;color:var(--text-sub);margin-bottom:6px;">📗 会話篇の該当セリフで確認する：</div>
            <div class="grammar-link-row" style="margin-top:0;">
              ${g.dialogueLinks
                .map((dl) => `<button type="button" class="kaiwa-pill" data-jump-line="${dl.lineId}">← ${escapeHtml(dl.label)}</button>`)
                .join("")}
            </div>
          </div>

          <div style="margin-top:14px;">
            <div style="font-size:0.86rem;font-weight:800;color:var(--primary-dark);margin-bottom:8px;">例文（クリックで読み上げ）</div>
            ${g.examples
              .map(
                (ex, idx) => `
              <div class="example-item">
                <div>
                  <div class="ex-zh zh" style="cursor:pointer;" data-speak="${escapeHtml(ex.zh)}">${idx + 1}. ${escapeHtml(ex.zh)}</div>
                  <div class="ex-py py">${escapeHtml(ex.py)}</div>
                  <div class="ex-ja">${escapeHtml(ex.ja)}</div>
                </div>
                <button type="button" class="btn btn-sm btn-audio" data-speak="${escapeHtml(ex.zh)}">🔊</button>
              </div>`
              )
              .join("")}
          </div>

          <div class="drill-box">
            <div class="drill-title">${escapeHtml(g.drill.title)}</div>
            ${g.drill.items
              .map(
                (item, idx) => `
              <div class="drill-row">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <div class="zh" style="font-size:1.05rem;font-weight:700;">(${idx + 1}) ${escapeHtml(item.zh)}</div>
                  <div class="toolbar-group">
                    <button type="button" class="btn btn-sm btn-audio" data-speak="${escapeHtml(item.zh)}">🔊 音声</button>
                    <button type="button" class="btn btn-sm" data-toggle-drill="${g.id}_${idx}">💡 答え・解説を見る</button>
                  </div>
                </div>
                <div class="drill-answer" id="drill-${g.id}_${idx}">
                  <div class="py" style="font-size:0.86rem;">${escapeHtml(item.py)}</div>
                  <div style="font-weight:700;margin-top:2px;">訳：${escapeHtml(item.ja)}</div>
                  <div style="font-size:0.82rem;color:#9c4a1a;margin-top:3px;">ポイント：${escapeHtml(item.tip)}</div>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </article>`;
    });

    container.innerHTML = html;
    container.classList.toggle("hide-py", !document.getElementById("toggleBunpoPy").checked);
    container.classList.toggle("hide-ja", !document.getElementById("toggleBunpoJa").checked);
  }

  // ==================== 3. 授業で見せる絵 ====================
  function setupPictureFilters() {
    const sel = document.getElementById("picCategoryFilter");
    const cats = DATA.pictureCategories || [{ value: "all", label: `すべて（${DATA.pictureCards.length}枚）` }];
    sel.innerHTML = cats
      .map((c) => `<option value="${escapeHtml(c.value)}">${escapeHtml(c.label)}</option>`)
      .join("");
    sel.value = "all";
    currentPicSingleIdx = 0;
  }

  function getCategoryPictures() {
    const cat = document.getElementById("picCategoryFilter").value;
    return cat === "all" ? [...currentPictures] : currentPictures.filter((p) => p.category === cat);
  }

  function getFilteredPictures() {
    const countVal = document.getElementById("picCountSelect").value;
    let list = getCategoryPictures();
    if (countVal === "1" || countVal === "2") {
      if (!list.length) return [];
      const pageSize = Number(countVal);
      const totalPages = Math.ceil(list.length / pageSize);
      currentPicSingleIdx = ((currentPicSingleIdx % totalPages) + totalPages) % totalPages;
      const start = currentPicSingleIdx * pageSize;
      return list.slice(start, start + pageSize);
    }
    if (countVal !== "all") {
      list = list.slice(0, Number(countVal));
    }
    return list;
  }

  function renderPictures() {
    const grid = document.getElementById("pictureGrid");
    const countVal = document.getElementById("picCountSelect").value;
    const isSingle = countVal === "1";
    const isPair = countVal === "2";
    const isPaged = isSingle || isPair;
    const fullCatList = getCategoryPictures();
    const list = getFilteredPictures();

    grid.classList.toggle("single-mode", isSingle);
    grid.classList.toggle("pair-mode", isPair);
    const nav = document.getElementById("picSingleNav");
    const counter = document.getElementById("picSingleCounter");
    if (nav) {
      nav.style.display = isPaged && fullCatList.length > 0 ? "flex" : "none";
      if (counter && fullCatList.length > 0) {
        const pageSize = Number(countVal);
        const start = currentPicSingleIdx * pageSize + 1;
        const end = Math.min(fullCatList.length, start + list.length - 1);
        counter.textContent = start === end ? `${start} / ${fullCatList.length}` : `${start}〜${end} / ${fullCatList.length}`;
      }
    }

    grid.innerHTML = list
      .map((card) => {
        const isRev = revealedPicIds.has(card.id);
        return `
          <div class="pic-card ${isRev ? "revealed" : ""}" data-pic-id="${card.id}">
            <div class="pic-cat-tag">${escapeHtml(card.categoryLabel)}</div>
            <div class="pic-svg-wrap">${SVGS[card.iconKey] || ""}</div>
            <div class="pic-meta">
              ${
                isRev
                  ? `<div class="pic-zh zh">${escapeHtml(card.zh)}</div>
                     <div class="pic-py py">${escapeHtml(card.py)}</div>
                     <div class="pic-ja">${escapeHtml(card.ja)}</div>
                     <div style="margin-top:6px;">
                       <button type="button" class="btn btn-sm btn-audio" data-pic-sentence="${escapeHtml(card.sentence)}">🔊 例文で聴く</button>
                     </div>`
                  : `<span class="pic-hidden-hint">👆 押して中国語を表示</span>`
              }
            </div>
          </div>`;
      })
      .join("");
  }

  // ==================== 4. ペアワーク A/B ====================
  function setupPairWorkHeader() {
    const b1 = document.getElementById("btnPw1");
    const b2 = document.getElementById("btnPw2");
    b1.textContent = "① " + (DATA.pairWork[0] ? DATA.pairWork[0].title.replace(/^ペアワーク①：/, "").slice(0, 14) : "タスク1");
    b2.textContent = "② " + (DATA.pairWork[1] ? DATA.pairWork[1].title.replace(/^ペアワーク②：/, "").slice(0, 14) : "タスク2");
    b1.classList.add("btn-primary");
    b2.classList.remove("btn-primary");
    document.querySelectorAll("#pwRoleSelector .role-card-btn").forEach((b) => {
      b.classList.remove("active-a", "active-b", "active-all");
      if (b.dataset.role === "A") b.classList.add("active-a");
    });
  }

  function renderPairWork() {
    const pw = DATA.pairWork.find((p) => p.id === currentPwId) || DATA.pairWork[0];
    const box = document.getElementById("pairWorkContent");

    const hintsHtml = `
      <details style="margin:12px 0;background:#f8fafc;border:1px solid var(--border);border-radius:12px;padding:10px 14px;">
        <summary style="cursor:pointer;font-weight:800;font-size:0.88rem;color:var(--primary-dark);">💡 使える質問フレーズ・ヒントを見る（押すと音声も再生）</summary>
        <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
          ${pw.hints
            .map(
              (h) => `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;padding:8px 10px;border-radius:8px;border:1px solid var(--border);">
              <div>
                <div class="zh" style="font-weight:700;">${escapeHtml(h.zh)}</div>
                <div class="py" style="font-size:0.82rem;">${escapeHtml(h.py)} ／ ${escapeHtml(h.ja)}</div>
              </div>
              <button type="button" class="btn btn-sm btn-audio" data-speak="${escapeHtml(h.zh)}">🔊</button>
            </div>`
            )
            .join("")}
        </div>
      </details>`;

    if (pw.rows) {
      const renderCell = (cell, key) => {
        const show = currentPwRole === "ALL" || cell.visibleTo === currentPwRole;
        if (show) {
          return `
            <td class="pw-cell-known">
              <div class="zh" style="font-weight:800;font-size:0.98rem;cursor:pointer;" data-speak="${escapeHtml(cell.zh)}">🔊 ${escapeHtml(cell.zh)}</div>
              <div class="py" style="font-size:0.78rem;">${escapeHtml(cell.py)}</div>
              <div style="font-size:0.78rem;color:var(--text-sub);">${escapeHtml(cell.ja)}</div>
            </td>`;
        }
        return `
          <td class="pw-cell-gap">
            <span class="pw-gap-badge">？ 相手に中国語で聞こう</span>
            <input type="text" class="pw-input" placeholder="聞き取った内容メモ..." data-pw-memo="${key}" />
          </td>`;
      };

      box.innerHTML = `
        <h3 style="margin:0 0 4px;font-size:1.05rem;">${escapeHtml(pw.title)}</h3>
        <p style="margin:0 0 8px;font-size:0.86rem;color:var(--text-sub);">${escapeHtml(pw.subtitle)}</p>
        ${hintsHtml}
        <div class="pw-table-wrap">
          <table class="pw-table">
            <thead>
              <tr>${pw.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${pw.rows
                .map(
                  (r, idx) => `
                <tr>
                  <td style="font-weight:800;">${escapeHtml(r.person)}</td>
                  ${renderCell(r.doing, `d_${idx}`)}
                  ${renderCell(r.wearing, `w_${idx}`)}
                  ${renderCell(r.club, `c_${idx}`)}
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>`;
    } else {
      const renderRoleCard = (roleKey) => {
        const rc = pw.roleCards[roleKey];
        return `
          <div class="pw-mission-box ${roleKey === "A" ? "role-a" : "role-b"}" style="margin-bottom:12px;">
            <h4 style="margin:0 0 6px;font-size:1.05rem;">${escapeHtml(rc.roleName)}</h4>
            <p style="margin:0 0 10px;font-size:0.88rem;line-height:1.55;">${escapeHtml(rc.mission)}</p>
            <ol style="margin:0;padding-left:20px;line-height:1.7;font-size:0.88rem;">
              ${rc.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ol>
            <div class="secret-box">${escapeHtml(rc.secretInfo)}</div>
            ${
              roleKey === "A"
                ? `<div style="margin-top:12px;">
                     <label style="display:block;font-size:0.82rem;font-weight:800;margin-bottom:4px;">📝 会話メモ欄（相手から聞き取った内容）</label>
                     <textarea id="pw2MemoArea" class="pw-input" rows="3" placeholder="メモを残しておこう...">${escapeHtml(state.pw2Memo)}</textarea>
                   </div>`
                : ""
            }
          </div>`;
      };

      box.innerHTML = `
        <h3 style="margin:0 0 4px;font-size:1.05rem;">${escapeHtml(pw.title)}</h3>
        <p style="margin:0 0 8px;font-size:0.86rem;color:var(--text-sub);">${escapeHtml(pw.subtitle)}</p>
        ${hintsHtml}
        ${currentPwRole === "ALL" ? renderRoleCard("A") + renderRoleCard("B") : renderRoleCard(currentPwRole)}`;

      const memoEl = document.getElementById("pw2MemoArea");
      if (memoEl) {
        memoEl.addEventListener("input", (e) => {
          state.pw2Memo = e.target.value;
          saveState();
        });
      }
    }
  }

  // ==================== 5. 3段階『台本で話す』 ====================
  function setupSpeakingControls() {
    const sceneSel = document.getElementById("speakSceneSelect");
    sceneSel.innerHTML =
      DATA.dialogues
        .map((d) => `<option value="${d.id}">${escapeHtml(d.title)}（${escapeHtml(d.scene)}）</option>`)
        .join("") + `<option value="rt">读一读，译一译（音読まとめ）</option>`;
    sceneSel.value = DATA.dialogues[0].id;

    document.querySelectorAll("#speakLevelPills .level-pill").forEach((p) => {
      p.classList.toggle("active", Number(p.dataset.level) === speakLevel);
    });
    populateSpeakRoles();
  }

  function getSpeakLines() {
    const scene = document.getElementById("speakSceneSelect").value;
    if (scene === "rt") {
      return DATA.readTranslate.sentences.map((s, i) => ({
        id: "rt_" + i,
        speaker: "音読",
        zh: s.zh,
        py: s.py,
        ja: s.ja
      }));
    }
    const dlg = DATA.dialogues.find((d) => d.id === scene);
    return dlg ? dlg.lines : [];
  }

  function populateSpeakRoles() {
    const scene = document.getElementById("speakSceneSelect").value;
    const roleSel = document.getElementById("speakRoleSelect");
    if (scene === "rt") {
      roleSel.innerHTML = `<option value="ALL">すべて自分のパート</option>`;
      return;
    }
    const dlg = DATA.dialogues.find((d) => d.id === scene);
    roleSel.innerHTML =
      `<option value="ALL">全役シャドーイング</option>` +
      (dlg ? dlg.roles : []).map((r) => `<option value="${escapeHtml(r)}">${escapeHtml(r)} 役を担当</option>`).join("");
  }

  function stripPunct(s) {
    return (s || "").replace(/[。，、！？!?,.\s：:；;（）()「」『』“”""'']/g, "");
  }

  function evaluatePronunciation(targetZh, recognizedZh) {
    const tChars = Array.from(stripPunct(targetZh));
    const rChars = Array.from(stripPunct(recognizedZh));
    const n = tChars.length;
    const m = rChars.length;

    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        if (tChars[i] === rChars[j]) dp[i][j] = dp[i + 1][j + 1] + 1;
        else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }

    const matchedFlags = new Array(n).fill(false);
    const rMatchedFlags = new Array(m).fill(false);
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (tChars[i] === rChars[j]) {
        matchedFlags[i] = true;
        rMatchedFlags[j] = true;
        i++;
        j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        i++;
      } else {
        j++;
      }
    }

    const okCount = matchedFlags.filter(Boolean).length;
    const score = n ? Math.round((okCount / n) * 100) : 0;

    const feedbacks = [];
    const unmatchedR = rChars.filter((_, idx) => !rMatchedFlags[idx]);
    let rCursor = 0;
    const pMap = DATA.pinyinMap || {};
    tChars.forEach((ch, idx) => {
      if (!matchedFlags[idx]) {
        const expectedPy = pMap[ch] || "";
        const heardChar = unmatchedR[rCursor++];
        if (heardChar) {
          const heardPy = pMap[heardChar] || "";
          const expLabel = expectedPy ? `${ch} (${expectedPy})` : ch;
          const heardLabel = heardPy ? `${heardChar} (${heardPy})` : heardChar;
          feedbacks.push(`「${expLabel}」が「${heardLabel}」に聞こえました`);
        } else {
          const expLabel = expectedPy ? `${ch} (${expectedPy})` : ch;
          feedbacks.push(`「${expLabel}」が聞き取れませんでした`);
        }
      }
    });

    const coloredHtml = tChars
      .map((ch, idx) => `<span class="${matchedFlags[idx] ? "char-ok" : "char-ng"}">${escapeHtml(ch)}</span>`)
      .join("");

    return { score, coloredHtml, feedbacks, recognizedZh };
  }

  function renderSpeaking() {
    const notice = document.getElementById("speechSupportNotice");
    if (!VOICE.isRecognitionSupported()) {
      notice.innerHTML = `<div class="negation-note">⚠️ お使いのブラウザはマイク音声認識（Web Speech API）非対応です。Chrome / Edge でのご利用をおすすめします（下の「⌨️ 模擬チェック」で動作を試せます）。</div>`;
    } else {
      notice.innerHTML = "";
    }

    const lines = getSpeakLines();
    const myRole = document.getElementById("speakRoleSelect").value;
    const listEl = document.getElementById("speakingList");

    listEl.innerHTML = lines
      .map((line) => {
        const isMine = myRole === "ALL" || line.speaker === myRole;
        const isCleared = state.clearedSpeakLines.includes(line.id);
        let promptHtml = "";
        if (speakLevel === 1) {
          promptHtml = `
            <div class="line-zh zh">${escapeHtml(line.zh)}</div>
            <div class="line-py py">${escapeHtml(line.py)}</div>
            <div class="line-ja">${escapeHtml(line.ja)}</div>`;
        } else if (speakLevel === 2) {
          promptHtml = `
            <div class="line-zh zh">${escapeHtml(line.zh)}</div>
            <div class="line-ja">${escapeHtml(line.ja)}</div>`;
        } else {
          promptHtml = `
            <div style="font-size:1.05rem;font-weight:800;color:var(--primary-dark);">${escapeHtml(line.ja)}</div>
            <details style="margin-top:6px;">
              <summary style="cursor:pointer;font-size:0.8rem;color:var(--text-sub);">💡 正解ヒントを見る</summary>
              <div class="zh" style="margin-top:4px;font-weight:700;">${escapeHtml(line.zh)}</div>
              <div class="py" style="font-size:0.84rem;">${escapeHtml(line.py)}</div>
            </details>`;
        }

        return `
          <div class="speak-card ${!isMine ? "is-partner" : ""} ${isCleared ? "is-cleared" : ""}" id="speak-card-${line.id}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="speaker-badge">${escapeHtml(line.speaker)}</span>
                ${!isMine ? `<span style="font-size:0.78rem;color:var(--text-sub);font-weight:700;">（相手のセリフ）</span>` : ""}
                ${isCleared ? `<span style="font-size:0.8rem;font-weight:800;color:#15803d;">★ クリア！</span>` : ""}
              </div>
              <div class="toolbar-group">
                <button type="button" class="btn btn-sm btn-audio" data-speak="${escapeHtml(line.zh)}">🔊 お手本</button>
                ${
                  isMine
                    ? `<button type="button" class="btn btn-sm btn-accent" data-mic-line="${line.id}">🎤 声でチェック</button>
                       <button type="button" class="btn btn-sm" data-sim-line="${line.id}" title="マイクなしで発音診断を試す">⌨️ 模擬チェック</button>`
                    : ""
                }
              </div>
            </div>
            ${promptHtml}
            <div id="speak-res-${line.id}"></div>
          </div>`;
      })
      .join("");
  }

  function showSpeakingResult(lineId, targetZh, spokenText) {
    const resBox = document.getElementById("speak-res-" + lineId);
    if (!resBox) return;
    if (!spokenText || !spokenText.trim()) {
      resBox.innerHTML = `<div class="diff-result">音声が聞き取れませんでした。もう一度はっきり発音してみてください。</div>`;
      return;
    }
    const ev = evaluatePronunciation(targetZh, spokenText);
    const cleared = ev.score >= 75;
    if (cleared && !state.clearedSpeakLines.includes(lineId)) {
      state.clearedSpeakLines.push(lineId);
      saveState();
      earnStamp("speaking", `第${currentLessonNum}課「台本で話す」クリア！`);
      const card = document.getElementById("speak-card-" + lineId);
      if (card) card.classList.add("is-cleared");
    }

    resBox.innerHTML = `
      <div class="diff-result">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
          <strong>判定スコア：${ev.score}点 ${cleared ? "🎉 ★クリア！" : "（75点以上でクリア）"}</strong>
          <span style="font-size:0.8rem;color:var(--text-sub);">認識結果：<span class="zh">${escapeHtml(spokenText)}</span></span>
        </div>
        <div class="zh" style="font-size:1.2rem;line-height:1.8;">${ev.coloredHtml}</div>
        ${
          ev.feedbacks.length
            ? `<ul class="feedback-list">${ev.feedbacks.slice(0, 5).map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>`
            : `<div style="margin-top:6px;color:#15803d;font-weight:700;font-size:0.86rem;">とてもクリアな発音です！</div>`
        }
      </div>`;
  }

  // ==================== 6. 単語・AI TODO・Can-Do ====================
  function setupVocabHeader() {
    document.getElementById("vocabCardTitle").textContent =
      `🃏 4語チャンク単語学習（第${currentLessonNum}課 全${DATA.vocab.length}語）`;
    const tracks = Array.isArray(DATA.vocabAudioTracks) ? DATA.vocabAudioTracks : [];
    document.getElementById("vocabTrackButtons").innerHTML = tracks
      .map((t) => `<button type="button" class="btn btn-sm btn-audio" data-track="${t.src}">🔊 ${escapeHtml(t.label)}</button>`)
      .join("");
    document.getElementById("btnVocabStudy").classList.add("btn-primary");
    document.getElementById("btnVocabQuiz").classList.remove("btn-primary");
  }

  function renderVocabChips() {
    const chips = document.getElementById("vocabStepChips");
    chips.innerHTML = vocabChunks
      .map((_, idx) => {
        const done = state.vocabStepsDone.includes(idx);
        return `<button type="button" class="step-chip ${idx === currentVocabStep ? "active" : ""} ${done ? "done" : ""}" data-vstep="${idx}">
          Step ${idx + 1} ${done ? "✓" : ""}
        </button>`;
      })
      .join("");
    document.getElementById("vocabProgressLabel").textContent =
      `クリア済み：${state.vocabStepsDone.length} / ${vocabChunks.length} ステップ`;
  }

  function renderVocabStage() {
    renderVocabChips();
    const stage = document.getElementById("vocabStage");
    const words = vocabChunks[currentVocabStep] || [];

    if (vocabMode === "study") {
      stage.innerHTML = `
        <div class="vocab-grid">
          ${words
            .map(
              (w) => `
            <div class="vocab-card" data-speak="${escapeHtml(w.zh)}">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:0.74rem;color:var(--text-sub);font-weight:700;">#${w.id}</span>
                <span style="font-size:0.9rem;">🔊</span>
              </div>
              <div class="vocab-zh zh">${escapeHtml(w.zh)}</div>
              <div class="vocab-py py">${escapeHtml(w.py)}</div>
              <div class="vocab-ja">${escapeHtml(w.ja)}</div>
            </div>`
            )
            .join("")}
        </div>
        <div style="margin-top:14px;text-align:right;">
          <button type="button" class="btn btn-primary" id="btnStartStepQuiz">この${words.length}語をチェックテストする →</button>
        </div>`;
      document.getElementById("btnStartStepQuiz").addEventListener("click", () => {
        vocabMode = "quiz";
        quizIndex = 0;
        quizCorrect = 0;
        document.getElementById("btnVocabQuiz").classList.add("btn-primary");
        document.getElementById("btnVocabStudy").classList.remove("btn-primary");
        renderVocabStage();
      });
    } else {
      if (quizIndex >= words.length) {
        const passed = quizCorrect === words.length;
        if (passed && !state.vocabStepsDone.includes(currentVocabStep)) {
          state.vocabStepsDone.push(currentVocabStep);
          saveState();
          earnStamp("vocabai", `単語Step ${currentVocabStep + 1}を全問正解！`);
        }
        stage.innerHTML = `
          <div style="text-align:center;padding:20px;background:var(--primary-soft);border-radius:14px;">
            <div style="font-size:1.3rem;font-weight:800;color:var(--primary-dark);">
              ${passed ? "🎉 完璧！Step " + (currentVocabStep + 1) + " クリア！" : `結果：${quizCorrect} / ${words.length} 問正解`}
            </div>
            <p style="font-size:0.88rem;color:var(--text-sub);">${passed ? "次のステップに進みましょう。" : "全問正解でステップクリアになります。もう一度挑戦！"}</p>
            <div class="toolbar-group" style="justify-content:center;margin-top:10px;">
              <button type="button" class="btn" id="btnRetryQuiz">🔁 もういちど</button>
              ${
                currentVocabStep < vocabChunks.length - 1
                  ? `<button type="button" class="btn btn-primary" id="btnNextStep">次のStep ${currentVocabStep + 2}へ →</button>`
                  : ""
              }
            </div>
          </div>`;
        document.getElementById("btnRetryQuiz").addEventListener("click", () => {
          quizIndex = 0;
          quizCorrect = 0;
          renderVocabStage();
        });
        const nextBtn = document.getElementById("btnNextStep");
        if (nextBtn) {
          nextBtn.addEventListener("click", () => {
            currentVocabStep++;
            vocabMode = "study";
            document.getElementById("btnVocabStudy").classList.add("btn-primary");
            document.getElementById("btnVocabQuiz").classList.remove("btn-primary");
            renderVocabStage();
          });
        }
        return;
      }

      const target = words[quizIndex];
      const distractors = DATA.vocab
        .filter((w) => w.id !== target.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      const options = [target, ...distractors].sort(() => Math.random() - 0.5);

      stage.innerHTML = `
        <div style="background:#f8fafc;border:1.5px solid var(--border);border-radius:14px;padding:18px;">
          <div style="font-size:0.8rem;color:var(--text-sub);font-weight:700;">問題 ${quizIndex + 1} / ${words.length}</div>
          <div style="display:flex;align-items:center;gap:12px;margin:8px 0 14px;">
            <span class="zh" style="font-size:1.8rem;font-weight:800;">${escapeHtml(target.zh)}</span>
            <span class="py" style="font-size:1rem;">${escapeHtml(target.py)}</span>
            <button type="button" class="btn btn-sm btn-audio" data-speak="${escapeHtml(target.zh)}">🔊 発音</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;">
            ${options
              .map(
                (opt) => `
              <button type="button" class="btn" style="padding:12px;justify-content:flex-start;" data-quiz-opt="${opt.id}">
                ${escapeHtml(opt.ja)}
              </button>`
              )
              .join("")}
          </div>
        </div>`;

      stage.querySelectorAll("[data-quiz-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const picked = Number(btn.dataset.quizOpt);
          if (picked === target.id) {
            quizCorrect++;
            showToast("⭕ 正解！");
          } else {
            showToast(`❌ 正解は「${target.ja}」`);
          }
          quizIndex++;
          renderVocabStage();
        });
      });
    }
  }

  function setupAiButtons() {
    document.getElementById("btnAiRoleplay").classList.toggle("btn-primary", aiMode === "roleplay");
    document.getElementById("btnAiEssay").classList.toggle("btn-primary", aiMode === "essay");
  }

  function buildAiPrompt() {
    const ai = DATA.aiPrompts || {};
    if (aiMode === "roleplay") {
      return ai.roleplay || "";
    }
    const draft = (state.essayDraft || "").trim() || "（ここに自分の中国語文を入れてください）";
    return `あなたは大学の中国語教師です。以下の学生のミニスピーチ（『じわじわ身につく中国語』第${currentLessonNum}課の課題）を添削してください。

【目標文法】
${ai.essayGrammar || ""}

【学生の中国語文】
${draft}

【出力形式（日本語でわかりやすく）】
1. 良い点（褒めるポイント）
2. 自然な中国語への添削案（簡体字＋ピンイン＋日本語訳）
3. 修正した理由（初級学習者向けのやさしい解説）
4. もう1文付け足すとしたらどんな表現がおすすめか（第${currentLessonNum}課の文法を使用）`;
  }

  function renderAiTodo() {
    const box = document.getElementById("aiTodoContent");
    const promptText = buildAiPrompt();

    box.innerHTML = `
      ${
        aiMode === "essay"
          ? `<div style="margin-bottom:12px;">
               <label style="display:block;font-size:0.84rem;font-weight:800;margin-bottom:5px;">✍️ 第${currentLessonNum}課のミニスピーチ・作文を入力</label>
               <textarea id="essayDraftInput" class="pw-input zh" rows="3">${escapeHtml(state.essayDraft)}</textarea>
             </div>`
          : ""
      }
      <label style="display:block;font-size:0.82rem;font-weight:800;color:var(--text-sub);margin-bottom:5px;">
        生成された専用プロンプト（このままコピーして外部AIに貼り付け）
      </label>
      <textarea id="aiPromptOutput" class="prompt-preview" readonly>${escapeHtml(promptText)}</textarea>
      <div class="toolbar-group" style="margin-top:10px;">
        <button type="button" class="btn btn-primary" id="btnCopyAiPrompt">📋 プロンプトをコピー</button>
        <a href="https://gemini.google.com/" target="_blank" rel="noopener" class="btn btn-sm" style="text-decoration:none;">✨ Gemini を開く ↗</a>
        <a href="https://chatgpt.com/" target="_blank" rel="noopener" class="btn btn-sm" style="text-decoration:none;">💬 ChatGPT を開く ↗</a>
      </div>
      <p style="font-size:0.78rem;color:var(--text-sub);margin:8px 0 0;">※ 個人情報（氏名・学籍番号など）は外部AIに入力しないでください。</p>`;

    const draftEl = document.getElementById("essayDraftInput");
    if (draftEl) {
      draftEl.addEventListener("input", (e) => {
        state.essayDraft = e.target.value;
        saveState();
        document.getElementById("aiPromptOutput").value = buildAiPrompt();
      });
    }

    document.getElementById("btnCopyAiPrompt").addEventListener("click", () => {
      const txt = document.getElementById("aiPromptOutput").value;
      navigator.clipboard
        .writeText(txt)
        .then(() => {
          showToast("📋 AIプロンプトをコピーしました！GeminiやChatGPTに貼り付けてください");
          earnStamp("vocabai", "AI TODOプロンプトを活用しました");
        })
        .catch(() => {
          document.getElementById("aiPromptOutput").select();
          document.execCommand("copy");
          showToast("📋 コピーしました");
        });
    });
  }

  function renderCanDo() {
    const box = document.getElementById("canDoContent");
    const levels = ["できた", "だいたい", "もう少し"];
    box.innerHTML = `
      ${DATA.canDoItems
        .map((item) => {
          const cur = state.canDo[item.id] || "";
          return `
            <div class="cando-row">
              <div style="font-size:0.88rem;font-weight:600;flex:1;min-width:220px;">${escapeHtml(item.text)}</div>
              <div class="cando-btns">
                ${levels
                  .map(
                    (lv) =>
                      `<button type="button" class="cando-btn ${cur === lv ? "selected" : ""}" data-cd-id="${item.id}" data-cd-val="${lv}">${lv}</button>`
                  )
                  .join("")}
              </div>
            </div>`;
        })
        .join("")}
      <div style="margin-top:12px;">
        <label style="display:block;font-size:0.84rem;font-weight:800;margin-bottom:5px;">❓ わからない点・次の授業で先生に聞きたいメモ</label>
        <textarea id="questionMemoInput" class="pw-input" rows="3" placeholder="次の授業で確認したいことをメモしておきましょう">${escapeHtml(state.questionMemo)}</textarea>
      </div>
      <div class="toolbar-group" style="margin-top:10px;">
        <button type="button" class="btn btn-primary" id="btnCopyReport">📤 先生・LMS提出用まとめをコピー</button>
      </div>`;

    box.querySelectorAll("[data-cd-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.canDo[btn.dataset.cdId] = btn.dataset.cdVal;
        saveState();
        renderCanDo();
      });
    });

    document.getElementById("questionMemoInput").addEventListener("input", (e) => {
      state.questionMemo = e.target.value;
      saveState();
    });

    document.getElementById("btnCopyReport").addEventListener("click", () => {
      const lines = [
        `【じわじわ身につく中国語 第${currentLessonNum}課 ふりかえり】`,
        `単語ステップ完了：${state.vocabStepsDone.length} / ${vocabChunks.length}`,
        `台本で話すクリア：${state.clearedSpeakLines.length} 文`,
        "--- Can-Do 自己評価 ---",
        ...DATA.canDoItems.map((i) => `・${i.text} → ${state.canDo[i.id] || "未評価"}`),
        "--- 不明点メモ ---",
        state.questionMemo || "（特になし）",
        "--- ミニスピーチ下書き ---",
        state.essayDraft || "（未記入）"
      ];
      navigator.clipboard
        .writeText(lines.join("\n"))
        .then(() => showToast("📤 提出用まとめをコピーしました！LMS等に貼り付けて提出できます"))
        .catch(() => showToast("コピーに失敗しました"));
    });
  }

  // ==================== イベント委譲（1回のみバインド） ====================
  function bindAllEventsOnce() {
    // 課セレクター（セレクトボックス＋前後ボタン）
    const switcherEl = document.getElementById("lessonSwitcher");
    switcherEl.addEventListener("change", (e) => {
      const sel = e.target.closest("#lessonSelectPicker");
      if (!sel) return;
      const num = Number(sel.value);
      if (num && num !== currentLessonNum) loadLesson(num, { notify: true });
    });
    switcherEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lesson]");
      if (!btn || btn.disabled) return;
      const num = Number(btn.dataset.lesson);
      if (num && num !== currentLessonNum) loadLesson(num, { notify: true });
    });

    // 3ステップバー
    document.querySelectorAll(".step-phase-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const st = btn.dataset.step;
        const firstTab = st === "p1" ? "kaiwa" : st === "p2" ? "pictures" : "speaking";
        switchTab(firstTab);
      });
    });

    // ヘッダー
    document.getElementById("btnModeKaiwa").addEventListener("click", () => switchTab("kaiwa"));
    document.getElementById("btnModeBunpo").addEventListener("click", () => switchTab("bunpo"));
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
    document.querySelectorAll(".speed-control button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const r = Number(btn.dataset.rate);
        VOICE.setRate(r);
        document.querySelectorAll(".speed-control button").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        showToast(`🔊 再生速度を ${r}x にしました`);
      });
    });
    document.getElementById("btnStopAudio").addEventListener("click", () => {
      VOICE.stopAll();
      showToast("⏹ 音声を停止しました");
    });

    // 会話篇
    const kaiwaBox = document.getElementById("kaiwaContent");
    kaiwaBox.addEventListener("click", (e) => {
      const trackBtn = e.target.closest("[data-track]");
      if (trackBtn) {
        VOICE.playTrack(trackBtn.dataset.track, trackBtn);
        earnStamp("kaiwa", `第${currentLessonNum}課の公式音声を聴きました`);
        return;
      }
      const speakEl = e.target.closest("[data-speak]");
      if (speakEl) {
        VOICE.speakZh(speakEl.dataset.speak, { btnEl: speakEl.tagName === "BUTTON" ? speakEl : null });
        earnStamp("kaiwa", `第${currentLessonNum}課の会話篇を学習しました`);
        return;
      }
      const gBtn = e.target.closest("[data-jump-grammar]");
      if (gBtn) {
        jumpToGrammar(gBtn.dataset.jumpGrammar);
        return;
      }
      const goSpeak = e.target.closest("[data-goto-speak]");
      if (goSpeak) {
        document.getElementById("speakSceneSelect").value = goSpeak.dataset.gotoSpeak;
        populateSpeakRoles();
        renderSpeaking();
        switchTab("speaking");
      }
    });
    document.getElementById("toggleKaiwaPy").addEventListener("change", (e) => {
      kaiwaBox.classList.toggle("hide-py", !e.target.checked);
    });
    document.getElementById("toggleKaiwaJa").addEventListener("change", (e) => {
      kaiwaBox.classList.toggle("hide-ja", !e.target.checked);
    });

    // 文法篇
    const bunpoBox = document.getElementById("bunpoContent");
    bunpoBox.addEventListener("click", (e) => {
      const trackBtn = e.target.closest("[data-track]");
      if (trackBtn) {
        VOICE.playTrack(trackBtn.dataset.track, trackBtn);
        return;
      }
      const speakEl = e.target.closest("[data-speak]");
      if (speakEl) {
        VOICE.speakZh(speakEl.dataset.speak, { btnEl: speakEl.tagName === "BUTTON" ? speakEl : null });
        return;
      }
      const lineBtn = e.target.closest("[data-jump-line]");
      if (lineBtn) {
        jumpToDialogueLine(lineBtn.dataset.jumpLine);
        return;
      }
      const drillBtn = e.target.closest("[data-toggle-drill]");
      if (drillBtn) {
        const box = document.getElementById("drill-" + drillBtn.dataset.toggleDrill);
        if (box) {
          const isOpen = box.classList.toggle("open");
          drillBtn.textContent = isOpen ? "🙈 かくす" : "💡 答え・解説を見る";
        }
      }
    });
    document.getElementById("toggleBunpoPy").addEventListener("change", (e) => {
      bunpoBox.classList.toggle("hide-py", !e.target.checked);
    });
    document.getElementById("toggleBunpoJa").addEventListener("change", (e) => {
      bunpoBox.classList.toggle("hide-ja", !e.target.checked);
    });

    // 授業で見せる絵
    document.getElementById("pictureGrid").addEventListener("click", (e) => {
      const sentBtn = e.target.closest("[data-pic-sentence]");
      if (sentBtn) {
        e.stopPropagation();
        VOICE.speakZh(sentBtn.dataset.picSentence, { btnEl: sentBtn });
        return;
      }
      const cardEl = e.target.closest("[data-pic-id]");
      if (!cardEl) return;
      const id = cardEl.dataset.picId;
      const card = DATA.pictureCards.find((p) => p.id === id);
      if (!card) return;
      if (revealedPicIds.has(id)) {
        revealedPicIds.delete(id);
      } else {
        revealedPicIds.add(id);
        if (document.getElementById("togglePicSpeak").checked) {
          VOICE.speakZh(card.zh);
        }
      }
      renderPictures();
    });
    document.getElementById("picCategoryFilter").addEventListener("change", () => {
      currentPicSingleIdx = 0;
      renderPictures();
    });
    document.getElementById("picCountSelect").addEventListener("change", () => {
      currentPicSingleIdx = 0;
      renderPictures();
    });
    document.getElementById("btnPicPrev").addEventListener("click", () => {
      currentPicSingleIdx--;
      renderPictures();
    });
    document.getElementById("btnPicNext").addEventListener("click", () => {
      currentPicSingleIdx++;
      renderPictures();
    });
    document.addEventListener("keydown", (e) => {
      const cv = document.getElementById("picCountSelect").value;
      if (currentTab !== "pictures" || (cv !== "1" && cv !== "2")) return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        currentPicSingleIdx--;
        renderPictures();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        currentPicSingleIdx++;
        renderPictures();
      } else if (e.key === " ") {
        e.preventDefault();
        const curList = getFilteredPictures();
        if (!curList.length) return;
        const allRev = curList.every((c) => revealedPicIds.has(c.id));
        if (allRev) curList.forEach((c) => revealedPicIds.delete(c.id));
        else {
          curList.forEach((c) => revealedPicIds.add(c.id));
          if (curList.length === 1 && document.getElementById("togglePicSpeak").checked) {
            VOICE.speakZh(curList[0].zh);
          }
        }
        renderPictures();
      }
    });
    document.getElementById("btnPicShuffle").addEventListener("click", () => {
      for (let i = currentPictures.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [currentPictures[i], currentPictures[j]] = [currentPictures[j], currentPictures[i]];
      }
      currentPicSingleIdx = 0;
      renderPictures();
      showToast("🔀 カードをシャッフルしました");
    });
    document.getElementById("btnPicShowAll").addEventListener("click", () => {
      getFilteredPictures().forEach((c) => revealedPicIds.add(c.id));
      renderPictures();
    });
    document.getElementById("btnPicHideAll").addEventListener("click", () => {
      revealedPicIds.clear();
      renderPictures();
    });
    const stage = document.getElementById("pictureStage");
    const fsBtn = document.getElementById("btnFullscreenPic");
    fsBtn.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        if (stage.requestFullscreen) {
          stage.requestFullscreen().catch(() => showToast("全画面表示がブロックされました"));
        }
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });
    document.addEventListener("fullscreenchange", () => {
      fsBtn.textContent = document.fullscreenElement ? "✕ 全画面を終了" : "⛶ 全画面で映す";
    });

    // ペアワーク
    document.getElementById("btnPw1").addEventListener("click", () => {
      currentPwId = "pw1";
      document.getElementById("btnPw1").classList.add("btn-primary");
      document.getElementById("btnPw2").classList.remove("btn-primary");
      renderPairWork();
    });
    document.getElementById("btnPw2").addEventListener("click", () => {
      currentPwId = "pw2";
      document.getElementById("btnPw2").classList.add("btn-primary");
      document.getElementById("btnPw1").classList.remove("btn-primary");
      renderPairWork();
    });
    document.getElementById("pwRoleSelector").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-role]");
      if (!btn) return;
      currentPwRole = btn.dataset.role;
      document.querySelectorAll("#pwRoleSelector .role-card-btn").forEach((b) => {
        b.classList.remove("active-a", "active-b", "active-all");
      });
      if (currentPwRole === "A") btn.classList.add("active-a");
      if (currentPwRole === "B") btn.classList.add("active-b");
      if (currentPwRole === "ALL") btn.classList.add("active-all");
      renderPairWork();
    });
    document.getElementById("pairWorkContent").addEventListener("click", (e) => {
      const sp = e.target.closest("[data-speak]");
      if (sp) VOICE.speakZh(sp.dataset.speak, { btnEl: sp.tagName === "BUTTON" ? sp : null });
    });

    // 台本で話す
    document.getElementById("speakSceneSelect").addEventListener("change", () => {
      populateSpeakRoles();
      renderSpeaking();
    });
    document.getElementById("speakRoleSelect").addEventListener("change", renderSpeaking);
    document.getElementById("speakLevelPills").addEventListener("click", (e) => {
      const pill = e.target.closest("[data-level]");
      if (!pill) return;
      speakLevel = Number(pill.dataset.level);
      document.querySelectorAll("#speakLevelPills .level-pill").forEach((p) => {
        p.classList.toggle("active", p === pill);
      });
      renderSpeaking();
    });
    document.getElementById("speakingList").addEventListener("click", (e) => {
      const spBtn = e.target.closest("[data-speak]");
      if (spBtn) {
        VOICE.speakZh(spBtn.dataset.speak, { btnEl: spBtn });
        return;
      }
      const simBtn = e.target.closest("[data-sim-line]");
      if (simBtn) {
        const lineId = simBtn.dataset.simLine;
        const line = getSpeakLines().find((l) => l.id === lineId);
        if (!line) return;
        const input = prompt(`発音認識の模擬テスト：中国語を入力してください\n正解：${line.zh}`, line.zh);
        if (input !== null) showSpeakingResult(lineId, line.zh, input);
        return;
      }
      const micBtn = e.target.closest("[data-mic-line]");
      if (micBtn) {
        const lineId = micBtn.dataset.micLine;
        const line = getSpeakLines().find((l) => l.id === lineId);
        if (!line) return;

        if (activeRecognition) {
          try { activeRecognition.stop(); } catch (_) {}
          activeRecognition = null;
        }
        const resBox = document.getElementById("speak-res-" + lineId);
        micBtn.classList.add("is-playing-audio");
        micBtn.textContent = "🎙️ 聞いています...";
        resBox.innerHTML = `<div class="diff-result">🎙️ マイクに向かって中国語で話してください...</div>`;

        activeRecognition = VOICE.startRecognition({
          onInterim: (txt) => {
            resBox.innerHTML = `<div class="diff-result">🎙️ 認識中：<span class="zh">${escapeHtml(txt)}</span></div>`;
          },
          onResult: (finalTxt) => {
            showSpeakingResult(lineId, line.zh, finalTxt);
          },
          onError: (err) => {
            micBtn.classList.remove("is-playing-audio");
            micBtn.textContent = "🎤 声でチェック";
            resBox.innerHTML = `<div class="diff-result">⚠️ マイク認識エラー（${escapeHtml(err)}）。マイク権限を確認するか「⌨️ 模擬チェック」をお試しください。</div>`;
          },
          onEnd: (finalTxt) => {
            micBtn.classList.remove("is-playing-audio");
            micBtn.textContent = "🎤 声でチェック";
            activeRecognition = null;
            if (!finalTxt) {
              resBox.innerHTML = `<div class="diff-result">音声が検出されませんでした。もう一度お試しください。</div>`;
            }
          }
        });
      }
    });

    // 単語・AI TODO
    document.getElementById("vocabStepChips").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-vstep]");
      if (!chip) return;
      currentVocabStep = Number(chip.dataset.vstep);
      quizIndex = 0;
      quizCorrect = 0;
      renderVocabStage();
    });
    document.getElementById("btnVocabStudy").addEventListener("click", () => {
      vocabMode = "study";
      document.getElementById("btnVocabStudy").classList.add("btn-primary");
      document.getElementById("btnVocabQuiz").classList.remove("btn-primary");
      renderVocabStage();
    });
    document.getElementById("btnVocabQuiz").addEventListener("click", () => {
      vocabMode = "quiz";
      quizIndex = 0;
      quizCorrect = 0;
      document.getElementById("btnVocabQuiz").classList.add("btn-primary");
      document.getElementById("btnVocabStudy").classList.remove("btn-primary");
      renderVocabStage();
    });
    document.getElementById("vocabStage").addEventListener("click", (e) => {
      const sp = e.target.closest("[data-speak]");
      if (sp) VOICE.speakZh(sp.dataset.speak, { btnEl: sp.tagName === "BUTTON" ? sp : null });
    });
    document.getElementById("panel-vocabai").addEventListener("click", (e) => {
      const tr = e.target.closest("[data-track]");
      if (tr) VOICE.playTrack(tr.dataset.track, tr);
    });
    document.getElementById("btnAiRoleplay").addEventListener("click", () => {
      aiMode = "roleplay";
      setupAiButtons();
      renderAiTodo();
    });
    document.getElementById("btnAiEssay").addEventListener("click", () => {
      aiMode = "essay";
      setupAiButtons();
      renderAiTodo();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (window.JiwajiwaGames) {
      window.JiwajiwaGames.init({
        getData: () => DATA,
        getLessonNum: () => currentLessonNum,
        getSvgs: () => SVGS,
        getVoice: () => VOICE,
        onToast: showToast,
        onEarnGameStamp: () => earnStamp("pairwork", `第${currentLessonNum}課の演習ゲームをクリアしました`)
      });
    }
    bindAllEventsOnce();
    loadLesson(currentLessonNum, { notify: false });
    switchTab("kaiwa");
  });
})();
