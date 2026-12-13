/**
 * 『じわじわ身につく中国語』第15課〜第20課 演習ゲーム3種＆Excel対応CSVエンジン
 * ① 状況会話ミニゲーム / ② 絵カード神経衰弱 / ③ ペア採点バトル
 */
(function () {
  "use strict";

  const HIST_KEY = "jiwajiwa_games_csv_history_v1";

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getHistory() {
    try { return JSON.parse(localStorage.getItem(HIST_KEY) || "[]"); }
    catch (_) { return []; }
  }

  function pushHistory(row) {
    const list = getHistory();
    list.unshift(row);
    try { localStorage.setItem(HIST_KEY, JSON.stringify(list.slice(0, 100))); }
    catch (_) {}
  }

  const gState = {
    lessonNum: 15,
    activeGame: "situation", // "situation" | "memory" | "battle"

    // Game 1: Situation
    sitQuestions: [],
    sitIdx: 0,
    sitScore: 0,
    sitChosen: -1,
    sitBestByLesson: {},
    sitLogged: false,

    // Game 2: Memory
    memDeck: [],
    memOpen: [],
    memMatched: new Set(),
    memMoves: 0,
    memStartTs: 0,
    memElapsed: 0,
    memLock: false,
    memBestByLesson: {},
    memLogged: false,

    // Game 3: Pair Battle
    battle: {
      phase: "setup",
      responder: "Bさん",
      grader: "Aさん",
      count: 5,
      seconds: 8,
      deck: [],
      index: 0,
      answerShown: false,
      records: [],
      timerId: null
    },
    battleBestByLesson: {}
  };

  let ctx = {
    getData: () => null,
    getLessonNum: () => 15,
    getSvgs: () => ({}),
    getVoice: () => window.JiwajiwaVoice,
    onToast: () => {},
    onEarnGameStamp: () => {}
  };

  function stopTimer() {
    if (gState.battle.timerId) {
      clearInterval(gState.battle.timerId);
      gState.battle.timerId = null;
    }
  }

  function buildSituationQuestions(data) {
    const cards = data.pictureCards || [];
    const pool = shuffle(cards);
    const picked = pool.slice(0, Math.min(5, pool.length));
    return picked.map((target, idx) => {
      const distractors = shuffle(cards.filter((c) => c.id !== target.id)).slice(0, 2);
      const opts = shuffle([
        { zh: target.zh, py: target.py, ok: true, fb: `正解！「${target.sentence}」のように使います。` },
        ...distractors.map((d) => ({
          zh: d.zh,
          py: d.py,
          ok: false,
          fb: `「${d.zh}」は「${d.ja}」の意味です。正解は「${target.zh}」です。`
        }))
      ]);
      return {
        num: idx + 1,
        category: target.categoryLabel,
        iconKey: target.iconKey,
        prompt: `「${target.ja}」を中国語で言うと？`,
        options: opts
      };
    });
  }

  function initMemory(data) {
    const cards = shuffle(data.pictureCards || []).slice(0, 6);
    const deck = [];
    cards.forEach((c) => {
      deck.push({ uid: `${c.id}_svg`, pairId: c.id, kind: "svg", iconKey: c.iconKey, zh: c.zh });
      deck.push({ uid: `${c.id}_zh`, pairId: c.id, kind: "zh", zh: c.zh, py: c.py });
    });
    gState.memDeck = shuffle(deck);
    gState.memOpen = [];
    gState.memMatched = new Set();
    gState.memMoves = 0;
    gState.memStartTs = Date.now();
    gState.memElapsed = 0;
    gState.memLock = false;
    gState.memLogged = false;
  }

  function resetForLesson(num) {
    stopTimer();
    gState.lessonNum = num;
    const data = ctx.getData();
    gState.sitQuestions = data ? buildSituationQuestions(data) : [];
    gState.sitIdx = 0;
    gState.sitScore = 0;
    gState.sitChosen = -1;
    gState.sitLogged = false;

    gState.memDeck = [];
    gState.memOpen = [];
    gState.memMatched = new Set();
    gState.memMoves = 0;
    gState.memElapsed = 0;
    gState.memLock = false;
    gState.memLogged = false;

    gState.battle.phase = "setup";
    gState.battle.records = [];
  }

  function getSituationText(num) {
    if (gState.sitBestByLesson[num] !== undefined) return `${gState.sitBestByLesson[num]}点`;
    if (num === gState.lessonNum && (gState.sitIdx > 0 || gState.sitChosen !== -1)) {
      const done = gState.sitIdx + (gState.sitChosen !== -1 ? 1 : 0);
      return `実施中(${gState.sitScore}/${done}問)`;
    }
    return "未実施";
  }

  function getMemoryText(num) {
    if (gState.memBestByLesson[num]) return gState.memBestByLesson[num];
    if (num === gState.lessonNum && gState.memMoves > 0) {
      const total = Math.max(1, gState.memDeck.length / 2);
      return `実施中(${gState.memMatched.size}/${total}ペア・${gState.memMoves}手)`;
    }
    return "未実施";
  }

  function getBattleText(num) {
    if (gState.battleBestByLesson[num] !== undefined) return `${gState.battleBestByLesson[num]}点`;
    return "未実施";
  }

  function downloadCsv() {
    const num = ctx.getLessonNum();
    const hist = getHistory();
    const headers = ["種別", "日時", "課", "回答者", "採点役", "スコア(100点)", "素点/満点", "ランク", "状況会話", "神経衰弱"];
    const rows = [
      [
        "学習サマリー",
        new Date().toLocaleString("ja-JP", { hour12: false }),
        `第${num}課`,
        "学生",
        "-",
        getBattleText(num),
        "-",
        "-",
        getSituationText(num),
        getMemoryText(num)
      ],
      ...hist.map((h) => [
        h.type,
        h.date,
        h.lesson,
        h.responder,
        h.grader,
        `${h.score100}点`,
        `${h.raw}/${h.max}`,
        h.rank,
        h.sitVal || "",
        h.memVal || ""
      ])
    ];
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `じわじわ中国語_第${num}課_演習ゲーム集計_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    ctx.onToast("📥 Excel対応CSV（状況会話・神経衰弱・ペア採点収録）をダウンロードしました！");
  }

  function render() {
    const container = document.getElementById("gamesContent");
    if (!container) return;
    const num = ctx.getLessonNum();
    if (gState.lessonNum !== num) resetForLesson(num);

    const g = gState.activeGame;
    const canvasMeta = {
      15: { title: "🏫 第15課 2D『那些学生在干什么？』案内ゲーム", sub: "進行表現（正在）・持続（着）・方向補語派生を聞き取ってボードへ案内！" },
      16: { title: "🔍 第16課 2D『你看得懂吗？』可能補語仕分けゲーム", sub: "看得懂・来不及・做得完・买不起などの可能補語を聞き分けて案内！" },
      17: { title: "🏮 第17課 2D『这里越来越有名了』人気スポット案内ゲーム", sub: "存現文（放着/坐着）・越来越・随着・二重目的語を聞き分けて案内！" },
      18: { title: "❄️ 第18課 2D『今天比昨天冷』冬の天気・比較案内ゲーム", sub: "比較文（比）・同等比較（跟…一样）・冬服・一…就…を聞き分けて案内！" },
      19: { title: "👏 第19課 2D『被・把構文』マスター案内ゲーム", sub: "受け身（被）・処置（把）・不是…而是…を聞き分けて仕分けよう！" },
      20: { title: "🎓 第20課 2D『祝我们学业有成！』修了パーティー案内ゲーム", sub: "比喩（好像…一样）・使役（让/使）・祝福（祝…）を聞き分けて案内！" }
    };
    const cm = canvasMeta[num] || canvasMeta[15];

    container.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;background:linear-gradient(135deg,#f0fdf4,#eff6ff);border:2px solid #86efac;border-radius:16px;padding:14px 18px;margin-bottom:14px;">
        <div>
          <div style="font-weight:900;font-size:1.02rem;color:#14532d;">🌟 ${esc(cm.title)}</div>
          <div style="font-size:0.84rem;color:#475569;margin-top:3px;">${esc(cm.sub)}（ドラッグ＆タップ・効果音・聞き取り優先モード搭載）</div>
        </div>
        <a href="game.html?lesson=${num}" class="btn btn-primary" style="text-decoration:none;white-space:nowrap;">🐼 2Dゲームを起動 →</a>
      </div>
      <div class="game-switcher" role="tablist">
        <button type="button" class="game-tab-btn" data-jg="situation" aria-selected="${g === "situation"}">
          <strong>① 状況会話ミニゲーム</strong><br>
          <span>絵と場面から中国語を選択（${esc(getSituationText(num))}）</span>
        </button>
        <button type="button" class="game-tab-btn" data-jg="memory" aria-selected="${g === "memory"}">
          <strong>② 絵カード神経衰弱</strong><br>
          <span>絵と中国語をマッチング（${esc(getMemoryText(num))}）</span>
        </button>
        <button type="button" class="game-tab-btn" data-jg="battle" aria-selected="${g === "battle"}">
          <strong>③ 🏆 ペア採点バトル</strong><br>
          <span>タイマー＆4段階ワンタップ採点（${esc(getBattleText(num))}）</span>
        </button>
      </div>
      <div id="jiwaGameBody"></div>
    `;

    container.querySelectorAll("[data-jg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopTimer();
        gState.activeGame = btn.dataset.jg;
        render();
      });
    });

    const body = container.querySelector("#jiwaGameBody");
    if (g === "situation") renderSituation(body);
    else if (g === "memory") renderMemory(body);
    else renderBattle(body);
  }

  function renderSituation(body) {
    const data = ctx.getData();
    const svgs = ctx.getSvgs();
    const voice = ctx.getVoice();
    const num = ctx.getLessonNum();
    if (!gState.sitQuestions.length && data) gState.sitQuestions = buildSituationQuestions(data);
    const qs = gState.sitQuestions;

    if (gState.sitIdx >= qs.length) {
      const pct = Math.round((gState.sitScore / Math.max(1, qs.length)) * 100);
      if (gState.sitBestByLesson[num] === undefined || pct > gState.sitBestByLesson[num]) {
        gState.sitBestByLesson[num] = pct;
      }
      if (!gState.sitLogged) {
        gState.sitLogged = true;
        pushHistory({
          type: "状況会話",
          date: new Date().toLocaleString("ja-JP", { hour12: false }),
          lesson: `第${num}課`,
          responder: "学生",
          grader: "-",
          score100: pct,
          raw: gState.sitScore,
          max: qs.length,
          rank: pct >= 90 ? "S" : pct >= 75 ? "A" : pct >= 60 ? "B" : "C",
          sitVal: `${pct}点 (${gState.sitScore}/${qs.length})`,
          memVal: ""
        });
        ctx.onEarnGameStamp();
      }
      body.innerHTML = `
        <div class="card" style="text-align:center;padding:26px;">
          <div style="font-size:1.5rem;font-weight:900;color:var(--primary-dark);">🎉 状況会話ミニゲーム完了！</div>
          <div style="font-size:1.8rem;font-weight:900;margin:8px 0;">${gState.sitScore} / ${qs.length} 問正解（${pct}点）</div>
          <div class="toolbar-group" style="justify-content:center;margin-top:12px;">
            <button type="button" class="btn btn-primary" id="jg-sit-retry">🔁 もう1回挑戦</button>
            <button type="button" class="btn" id="jg-csv-1">📥 CSVダウンロード（Excel対応）</button>
          </div>
        </div>
      `;
      body.querySelector("#jg-sit-retry")?.addEventListener("click", () => {
        gState.sitQuestions = buildSituationQuestions(data);
        gState.sitIdx = 0; gState.sitScore = 0; gState.sitChosen = -1; gState.sitLogged = false;
        render();
      });
      body.querySelector("#jg-csv-1")?.addEventListener("click", downloadCsv);
      return;
    }

    const cur = qs[gState.sitIdx];
    const opts = cur.options
      .map((o, i) => {
        let cls = "";
        if (gState.sitChosen !== -1) {
          if (o.ok) cls = "is-ok";
          else if (i === gState.sitChosen) cls = "is-bad";
        }
        return `<button type="button" class="jg-choice ${cls}" data-jopt="${i}" ${gState.sitChosen !== -1 ? "disabled" : ""}>
          <div class="zh" style="font-size:1.05rem;font-weight:800;">${esc(o.zh)}</div>
          <div class="py" style="font-size:0.8rem;">${esc(o.py)}</div>
        </button>`;
      })
      .join("");

    body.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">① 第${num}課 状況会話ミニゲーム（${gState.sitIdx + 1} / ${qs.length}）</h3>
            <p class="card-subtitle">イラストと日本語の場面に合う中国語を選びましょう。</p>
          </div>
          <span style="font-weight:800;color:var(--primary-dark);">正解：${gState.sitScore}</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:16px;margin-bottom:14px;">
          <div style="width:180px;max-width:100%;aspect-ratio:3/2;background:#f8fafc;border:1px solid var(--border);border-radius:12px;padding:4px;flex-shrink:0;">
            ${svgs[cur.iconKey] || ""}
          </div>
          <div style="flex:1;min-width:220px;">
            <span class="hero-badge" style="margin-bottom:6px;display:inline-block;">${esc(cur.category)}</span>
            <div style="font-size:1.12rem;font-weight:800;">🎯 ${esc(cur.prompt)}</div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">${opts}</div>
        ${
          gState.sitChosen !== -1
            ? `<div style="margin-top:12px;padding:12px;border-radius:10px;background:#f8fafc;border:1px solid var(--border);">
                <strong>${cur.options[gState.sitChosen].ok ? "🌟 正解！" : "💡 解説："}</strong> ${esc(cur.options[gState.sitChosen].fb)}
                <div style="margin-top:10px;"><button type="button" class="btn btn-primary btn-sm" id="jg-sit-next">${gState.sitIdx + 1 < qs.length ? "次の問題へ →" : "結果を見る 🎉"}</button></div>
              </div>`
            : ""
        }
      </div>
    `;

    body.querySelectorAll("[data-jopt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.jopt);
        gState.sitChosen = idx;
        if (cur.options[idx].ok) {
          gState.sitScore++;
          voice?.speakZh(cur.options[idx].zh);
        }
        render();
      });
    });
    body.querySelector("#jg-sit-next")?.addEventListener("click", () => {
      gState.sitIdx++; gState.sitChosen = -1; render();
    });
  }

  function renderMemory(body) {
    const data = ctx.getData();
    const svgs = ctx.getSvgs();
    const voice = ctx.getVoice();
    const num = ctx.getLessonNum();
    if (!gState.memDeck.length && data) initMemory(data);
    const totalPairs = gState.memDeck.length / 2;
    const cleared = totalPairs > 0 && gState.memMatched.size === totalPairs;

    if (cleared) {
      if (!gState.memElapsed) gState.memElapsed = Math.max(1, Math.round((Date.now() - gState.memStartTs) / 1000));
      const recStr = `${gState.memMoves}手・${gState.memElapsed}秒`;
      gState.memBestByLesson[num] = recStr;
      if (!gState.memLogged) {
        gState.memLogged = true;
        pushHistory({
          type: "神経衰弱",
          date: new Date().toLocaleString("ja-JP", { hour12: false }),
          lesson: `第${num}課`,
          responder: "学生",
          grader: "-",
          score100: 100,
          raw: totalPairs,
          max: totalPairs,
          rank: gState.memMoves <= totalPairs + 3 ? "S" : gState.memMoves <= totalPairs + 6 ? "A" : "B",
          sitVal: "",
          memVal: recStr
        });
        ctx.onEarnGameStamp();
      }
    }

    const gridHtml = gState.memDeck
      .map((c, idx) => {
        const matched = gState.memMatched.has(c.pairId);
        const open = matched || gState.memOpen.includes(idx);
        let inner = `<span style="font-size:1.7rem;">🐼</span><span style="font-size:0.74rem;font-weight:800;color:var(--primary-dark);">めくる</span>`;
        if (open) {
          inner = c.kind === "svg"
            ? `<div style="width:100%;max-width:130px;aspect-ratio:3/2;">${svgs[c.iconKey] || ""}</div>`
            : `<div class="zh" style="font-weight:800;font-size:0.96rem;">${esc(c.zh)}</div><div class="py" style="font-size:0.72rem;margin-top:3px;">${esc(c.py)}</div>`;
        }
        return `<button type="button" class="jg-mem-card ${open ? "is-open" : ""} ${matched ? "is-matched" : ""}" data-jmem="${idx}" ${matched ? "disabled" : ""}>${inner}</button>`;
      })
      .join("");

    body.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">② 第${num}課 絵カード神経衰弱（6組マッチング）</h3>
            <p class="card-subtitle">成立ペア：<strong>${gState.memMatched.size} / ${totalPairs}</strong> ｜ めくった回数：<strong>${gState.memMoves}</strong>回</p>
          </div>
          <div class="toolbar-group">
            <button type="button" class="btn btn-sm btn-primary" id="jg-mem-reset">🔀 シャッフル</button>
            <button type="button" class="btn btn-sm" id="jg-csv-2">📥 CSV出力</button>
          </div>
        </div>
        ${cleared ? `<div style="padding:10px;border-radius:10px;background:#d1fae5;color:#065f46;font-weight:800;text-align:center;margin-bottom:10px;">🎉 全ペア完成！（${gState.memMoves}手・${gState.memElapsed}秒）</div>` : ""}
        <div class="jg-mem-grid">${gridHtml}</div>
      </div>
    `;

    body.querySelector("#jg-mem-reset")?.addEventListener("click", () => { initMemory(data); render(); });
    body.querySelector("#jg-csv-2")?.addEventListener("click", downloadCsv);
    body.querySelectorAll("[data-jmem]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (gState.memLock) return;
        const idx = Number(btn.dataset.jmem);
        if (gState.memOpen.includes(idx)) return;
        gState.memOpen.push(idx);
        if (gState.memOpen.length === 2) {
          gState.memMoves++;
          const [a, b] = gState.memOpen;
          const ca = gState.memDeck[a], cb = gState.memDeck[b];
          if (ca.pairId === cb.pairId) {
            gState.memMatched.add(ca.pairId);
            gState.memOpen = [];
            voice?.speakZh(ca.zh);
            render();
          } else {
            gState.memLock = true;
            render();
            setTimeout(() => {
              gState.memOpen = [];
              gState.memLock = false;
              render();
            }, 850);
          }
        } else {
          render();
        }
      });
    });
  }

  function startBattle() {
    stopTimer();
    const data = ctx.getData();
    const b = gState.battle;
    const pool = shuffle(data.pictureCards || []);
    b.deck = pool.slice(0, Math.min(b.count, pool.length));
    b.index = 0;
    b.records = [];
    b.answerShown = false;
    b.phase = "playing";
    render();
    if (b.seconds > 0) runBattleTimer();
  }

  function runBattleTimer() {
    stopTimer();
    const b = gState.battle;
    const total = b.seconds * 1000, t0 = Date.now();
    b.timerId = setInterval(() => {
      const rem = Math.max(0, total - (Date.now() - t0));
      const fill = document.getElementById("jg-bt-fill");
      const lbl = document.getElementById("jg-bt-lbl");
      if (fill) fill.style.width = `${(rem / total) * 100}%`;
      if (lbl) lbl.textContent = rem > 0 ? `残り ${(rem / 1000).toFixed(1)} 秒` : "⏰ タイムアップ！";
      if (rem <= 0) stopTimer();
    }, 80);
  }

  function gradeBattle(pts) {
    stopTimer();
    const b = gState.battle;
    const num = ctx.getLessonNum();
    const cur = b.deck[b.index];
    b.records.push({ card: cur, pts });
    if (b.index + 1 < b.deck.length) {
      b.index++; b.answerShown = false; render();
      if (b.seconds > 0) runBattleTimer();
    } else {
      const raw = b.records.reduce((s, r) => s + r.pts, 0);
      const max = b.records.length * 3;
      const score100 = Math.round((raw / max) * 100);
      const rank = score100 >= 90 ? "S" : score100 >= 75 ? "A" : score100 >= 60 ? "B" : "C";
      if (gState.battleBestByLesson[num] === undefined || score100 > gState.battleBestByLesson[num]) {
        gState.battleBestByLesson[num] = score100;
      }
      pushHistory({
        type: "ペア採点",
        date: new Date().toLocaleString("ja-JP", { hour12: false }),
        lesson: `第${num}課`,
        responder: b.responder,
        grader: b.grader,
        score100,
        raw,
        max,
        rank,
        sitVal: "",
        memVal: ""
      });
      ctx.onEarnGameStamp();
      b.phase = "result";
      render();
    }
  }

  function renderBattle(body) {
    const b = gState.battle;
    const svgs = ctx.getSvgs();
    const voice = ctx.getVoice();
    const num = ctx.getLessonNum();

    if (b.phase === "setup") {
      body.innerHTML = `
        <div class="card">
          <h3 class="card-title">③ 🏆 第${num}課 ペア採点バトル（Aが出題＆ワンタップ採点 ／ Bが即答）</h3>
          <p class="card-subtitle" style="margin-bottom:14px;">絵と日本語ヒントを見てBさんが中国語で即答！4段階ボタンで自動採点＆CSV出力できます。</p>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-bottom:14px;">
            <div><label style="font-size:0.78rem;font-weight:800;display:block;">回答者（B役）</label><input id="jg-r" type="text" value="${esc(b.responder)}" style="width:100%;padding:7px 9px;border:1px solid var(--border);border-radius:8px;" /></div>
            <div><label style="font-size:0.78rem;font-weight:800;display:block;">出題・採点役（A役）</label><input id="jg-g" type="text" value="${esc(b.grader)}" style="width:100%;padding:7px 9px;border:1px solid var(--border);border-radius:8px;" /></div>
            <div><label style="font-size:0.78rem;font-weight:800;display:block;">出題数</label><select id="jg-cnt" class="btn btn-sm" style="width:100%;"><option value="5" ${b.count === 5 ? "selected" : ""}>5問</option><option value="8" ${b.count === 8 ? "selected" : ""}>8問</option></select></div>
            <div><label style="font-size:0.78rem;font-weight:800;display:block;">制限時間</label><select id="jg-sec" class="btn btn-sm" style="width:100%;"><option value="5" ${b.seconds === 5 ? "selected" : ""}>5秒</option><option value="8" ${b.seconds === 8 ? "selected" : ""}>8秒</option><option value="0" ${b.seconds === 0 ? "selected" : ""}>なし</option></select></div>
          </div>
          <div class="toolbar-group">
            <button type="button" class="btn btn-primary" id="jg-bt-start">🚀 ペア採点バトル開始！</button>
            <button type="button" class="btn" id="jg-csv-3">📥 採点履歴をCSV出力（Excel対応）</button>
          </div>
        </div>
      `;
      body.querySelector("#jg-bt-start")?.addEventListener("click", () => {
        b.responder = body.querySelector("#jg-r").value.trim() || "Bさん";
        b.grader = body.querySelector("#jg-g").value.trim() || "Aさん";
        b.count = Number(body.querySelector("#jg-cnt").value) || 5;
        b.seconds = Number(body.querySelector("#jg-sec").value);
        startBattle();
      });
      body.querySelector("#jg-csv-3")?.addEventListener("click", downloadCsv);
      return;
    }

    if (b.phase === "playing") {
      const cur = b.deck[b.index];
      body.innerHTML = `
        <div class="card">
          <div class="toolbar">
            <div><span class="hero-badge">A:${esc(b.grader)}</span> <span class="hero-badge">B:${esc(b.responder)}</span></div>
            <div><strong>第 ${b.index + 1} / ${b.deck.length} 問</strong> <button type="button" class="btn btn-sm" id="jg-bt-quit">✕ 中断</button></div>
          </div>
          ${b.seconds > 0 ? `<div class="jg-timer-track"><div id="jg-bt-fill" class="jg-timer-fill" style="width:100%;"></div></div><div id="jg-bt-lbl" style="font-size:0.8rem;font-weight:700;color:var(--text-sub);margin-bottom:10px;">残り ${b.seconds}.0 秒</div>` : ""}
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:16px;padding:12px;border-radius:12px;background:#f8fafc;border:1px solid var(--border);margin-bottom:12px;">
            <div style="width:180px;aspect-ratio:3/2;background:#fff;border-radius:10px;padding:4px;border:1px solid var(--border);">${svgs[cur.iconKey] || ""}</div>
            <div>
              <div style="font-size:0.82rem;font-weight:800;color:var(--primary-dark);">🎯 Bさんへの即答お題（${esc(cur.categoryLabel)}）</div>
              <div style="font-size:1.2rem;font-weight:900;margin-top:4px;">「${esc(cur.ja)}」</div>
            </div>
          </div>
          <div style="padding:12px;border-radius:12px;background:#fff;border:1.5px dashed var(--border);margin-bottom:12px;">
            <div class="toolbar" style="margin-bottom:4px;">
              <strong style="font-size:0.84rem;">模範解答（A確認用）</strong>
              <div class="toolbar-group">
                <button type="button" class="btn btn-sm" id="jg-bt-rev">${b.answerShown ? "🙈 隠す" : "👁️ 模範解答を確認"}</button>
                <button type="button" class="btn btn-sm btn-audio" id="jg-bt-spk">🔊 音声で確認</button>
              </div>
            </div>
            ${b.answerShown ? `<div class="zh" style="font-size:1.3rem;font-weight:900;">${esc(cur.zh)}</div><div class="py" style="font-size:0.9rem;">${esc(cur.py)}</div>` : `<div style="font-size:0.84rem;color:var(--text-sub);">Bさんが声に出して答えたら確認し、下の4ボタンで採点してください。</div>`}
          </div>
          <div class="jg-score-grid">
            <button type="button" class="jg-score-btn s3" data-jgr="3">🌟 ◎ 即答<span>3点</span></button>
            <button type="button" class="jg-score-btn s2" data-jgr="2">👍 ○ 言えた<span>2点</span></button>
            <button type="button" class="jg-score-btn s1" data-jgr="1">💡 △ ヒント<span>1点</span></button>
            <button type="button" class="jg-score-btn s0" data-jgr="0">🔁 ✕ 要復習<span>0点</span></button>
          </div>
        </div>
      `;
      body.querySelector("#jg-bt-quit")?.addEventListener("click", () => { stopTimer(); b.phase = "setup"; render(); });
      body.querySelector("#jg-bt-rev")?.addEventListener("click", () => { b.answerShown = !b.answerShown; render(); });
      body.querySelector("#jg-bt-spk")?.addEventListener("click", () => voice?.speakZh(cur.zh));
      body.querySelectorAll("[data-jgr]").forEach((btn) => btn.addEventListener("click", () => gradeBattle(Number(btn.dataset.jgr))));
      return;
    }

    const raw = b.records.reduce((s, r) => s + r.pts, 0);
    const max = b.records.length * 3;
    const score100 = Math.round((raw / max) * 100);
    const rank = score100 >= 90 ? "S" : score100 >= 75 ? "A" : score100 >= 60 ? "B" : "C";
    body.innerHTML = `
      <div class="card" style="text-align:center;padding:24px;">
        <span class="hero-badge">🏆 ペア採点バトル完了（Rank ${rank}）</span>
        <div style="font-size:2rem;font-weight:900;margin:8px 0;">${score100} 点 <span style="font-size:1rem;color:var(--text-sub);">(${raw}/${max})</span></div>
        <p style="font-size:0.88rem;color:var(--text-sub);">回答者：${esc(b.responder)} ／ 採点役：${esc(b.grader)}</p>
        <div class="toolbar-group" style="justify-content:center;margin-top:14px;">
          <button type="button" class="btn btn-primary" id="jg-bt-swap">🔄 A・B役交代でもう1戦</button>
          <button type="button" class="btn" id="jg-csv-res">📥 CSVダウンロード（Excel対応）</button>
          <button type="button" class="btn" id="jg-bt-back">⚙️ 設定に戻る</button>
        </div>
      </div>
    `;
    body.querySelector("#jg-bt-swap")?.addEventListener("click", () => { const t = b.responder; b.responder = b.grader; b.grader = t; startBattle(); });
    body.querySelector("#jg-csv-res")?.addEventListener("click", downloadCsv);
    body.querySelector("#jg-bt-back")?.addEventListener("click", () => { b.phase = "setup"; render(); });
  }

  window.JiwajiwaGames = {
    init(options) { ctx = Object.assign(ctx, options || {}); },
    resetForLesson,
    render,
    downloadCsv,
    getSummary(num) {
      return {
        situation: getSituationText(num),
        memory: getMemoryText(num),
        battle: getBattleText(num)
      };
    }
  };
})();
