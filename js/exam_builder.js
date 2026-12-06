/**
 * 先生用：小テスト・試験自動作成エンジン（静的HTML/JS版）
 * - 第15課〜第20課の教材データから6形式の問題を自動生成
 * - 1問ごとの差し替え・インライン編集・削除・音声確認
 * - A4印刷／PDF保存（問題用紙・模範解答）＆ Word (.doc) ダウンロード
 */
(function () {
  "use strict";

  const LESSONS = window.JIWA_LESSONS || {};
  const LESSON_NUMS = Object.keys(LESSONS).map(Number).sort((a, b) => a - b);
  const VOICE = window.JiwajiwaVoice;

  // 各課の重要文法キーワード（穴埋め問題の自動抽出に使用）
  const GRAMMAR_KEYS = [
    "正在", "听着", "戴着", "看着", "穿着", "躺着", "坐着", "关着", "开着", "看起来", "听起来", "记下来", "住下去",
    "看得懂", "看不懂", "做得完", "来不及", "来得及", "起不来", "回得来", "买不起", "不但", "而且", "才",
    "随着", "越来越", "因为", "所以", "放着", "坐着", "送了",
    "比", "没有", "一样", "除了", "以外",
    "把", "被", "不是", "而是",
    "好像", "让", "使", "叫", "祝"
  ];

  // 各課から自動編成した語順並べ替え用の自然チャンク問題バンク
  const ORDER_BANK = {
    15: [
      { chunks: ["她们", "戴着耳机，", "听着音乐", "在跳呢。"], answer: "她们戴着耳机，听着音乐在跳呢。", ja: "彼女たちはイヤホンをつけて、音楽を聴きながら踊っている。" },
      { chunks: ["她们", "看起来", "非常有", "活力。"], answer: "她们看起来非常有活力。", ja: "彼女たちは見たところとても活力がある。" },
      { chunks: ["你们", "正在讨论", "今年的", "营业计划吗？"], answer: "你们正在讨论今年的营业计划吗？", ja: "あなたたちはちょうど今年の営業計画を話し合っていますか。" },
      { chunks: ["有好的", "想法", "就", "记下来。"], answer: "有好的想法就记下来。", ja: "良いアイデアがあったらすぐメモしておいてください。" }
    ],
    16: [
      { chunks: ["我", "复习了", "一天，", "才看懂了一点儿。"], answer: "我复习了一天，才看懂了一点儿。", ja: "私は1日復習して、やっと少し理解できた。" },
      { chunks: ["从现在", "开始做，", "还", "来得及。"], answer: "从现在开始做，还来得及。", ja: "今から始めれば、まだ間に合う。" },
      { chunks: ["这个计划", "今天", "做得完", "吗？"], answer: "这个计划今天做得完吗？", ja: "この計画は今日中にやり終えられますか。" },
      { chunks: ["你", "不但汉语说得好，", "而且", "工作做得很出色。"], answer: "你不但汉语说得好，而且工作做得很出色。", ja: "あなたは中国語が上手なだけでなく、仕事も素晴らしい。" }
    ],
    17: [
      { chunks: ["随着", "社交网站的介绍，", "这里", "越来越有名了。"], answer: "随着社交网站的介绍，这里越来越有名了。", ja: "SNSでの紹介につれて、ここはますます有名になった。" },
      { chunks: ["因为", "这里有特色，", "所以", "很有人气。"], answer: "因为这里有特色，所以很有人气。", ja: "ここは特色があるので、とても人気がある。" },
      { chunks: ["休息室的", "桌子上", "放着", "一张火锅广告。"], answer: "休息室的桌子上放着一张火锅广告。", ja: "休憩室のテーブルの上に火鍋の広告が1枚置いてある。" },
      { chunks: ["刚才", "刘经理", "送了我", "两张优惠券。"], answer: "刚才刘经理送了我两张优惠券。", ja: "さっき劉マネージャーが私に割引券を2枚くれた。" }
    ],
    18: [
      { chunks: ["今天的", "气温", "比昨天", "低五度。"], answer: "今天的气温比昨天低五度。", ja: "今日の気温は昨日より5度低い。" },
      { chunks: ["今年", "跟去年", "一样", "雪很多。"], answer: "今年跟去年一样雪很多。", ja: "今年は去年と同じように雪が多い。" },
      { chunks: ["除了", "大衣以外，", "还买了", "围巾和手套。"], answer: "除了大衣以外，还买了围巾和手套。", ja: "コートのほかに、マフラーと手袋も買った。" },
      { chunks: ["一到", "冬天，", "就", "容易感冒。"], answer: "一到冬天，就容易感冒。", ja: "冬になると、すぐ風邪をひきやすい。" }
    ],
    19: [
      { chunks: ["昨天", "我的发表", "被老师", "表扬了！"], answer: "昨天我的发表被老师表扬了！", ja: "昨日私の発表は先生に褒められた！" },
      { chunks: ["我提前", "把参考书", "复习了", "一遍。"], answer: "我提前把参考书复习了一遍。", ja: "私は前もって参考書を一通り復習した。" },
      { chunks: ["那", "不是纸质书，", "而是", "电子版的。"], answer: "那不是纸质书，而是电子版的。", ja: "それは紙の本ではなく、電子版だ。" },
      { chunks: ["快把", "这个好消息", "发到", "公司群里吧。"], answer: "快把这个好消息发到公司群里吧。", ja: "早くこの良い知らせを社内グループに送りましょう。" }
    ],
    20: [
      { chunks: ["你的", "发音", "好像", "中国人一样。"], answer: "你的发音好像中国人一样。", ja: "あなたの発音はまるで中国人のようだ。" },
      { chunks: ["你的", "夸奖", "让我", "更有自信了。"], answer: "你的夸奖让我更有自信了。", ja: "あなたの褒め言葉でさらに自信がついた。" },
      { chunks: ["这一年的", "交流", "使我们", "进步很大。"], answer: "这一年的交流使我们进步很大。", ja: "この1年間の交流によって私たちは大きく進歩した。" },
      { chunks: ["祝大家", "新年快乐，", "身体健康，", "工作顺利！"], answer: "祝大家新年快乐，身体健康，工作顺利！", ja: "皆さん、新年おめでとう、健康で仕事が順調でありますように！" }
    ]
  };

  let previewMode = "student"; // "student" | "answer"
  let currentExam = null; // { title, lessons, sections: [ { key, title, ptsPerQ, wordBank, items: [...] } ] }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2500);
  }

  function escapeHtml(s) {
    return String(s || "")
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

  function getSelectedLessons() {
    return Array.from(document.querySelectorAll("#lessonCheckboxes input:checked"))
      .map((el) => Number(el.value))
      .sort((a, b) => a - b);
  }

  function getConfig() {
    const types = ["zh2ja", "ja2zh", "py2zh", "fill", "order", "trans"];
    const cfg = {};
    types.forEach((t) => {
      cfg[t] = {
        cnt: Math.max(0, Number(document.getElementById("cnt_" + t).value) || 0),
        pts: Math.max(1, Number(document.getElementById("pts_" + t).value) || 1)
      };
    });
    return cfg;
  }

  function updateTotalDisplay() {
    const cfg = getConfig();
    let totalQ = 0;
    let totalPts = 0;
    Object.values(cfg).forEach((v) => {
      totalQ += v.cnt;
      totalPts += v.cnt * v.pts;
    });
    document.getElementById("totalScoreDisplay").textContent = `${totalQ}問 / ${totalPts}点`;
  }

  // 指定課の素材プールを構築
  function buildPools(lessonNums) {
    const vocabPool = [];
    const dialogueSentences = [];
    const grammarSentences = [];
    const fillPool = [];
    const orderPool = [];

    lessonNums.forEach((num) => {
      const d = LESSONS[num];
      if (!d) return;

      d.vocab.forEach((v) => {
        vocabPool.push({ ...v, lesson: num });
      });

      d.dialogues.forEach((dlg) => {
        dlg.lines.forEach((line) => {
          if (line.zh.length >= 6) {
            dialogueSentences.push({ zh: line.zh, py: line.py, ja: line.ja, lesson: num, src: `第${num}課 ${dlg.title}` });
          }
        });
      });

      d.grammarPoints.forEach((g) => {
        g.examples.forEach((ex) => {
          if (ex.zh.length >= 6) {
            grammarSentences.push({ zh: ex.zh, py: ex.py, ja: ex.ja, lesson: num, src: `第${num}課 文法` });
          }
        });
        if (g.drill && g.drill.items) {
          g.drill.items.forEach((it) => {
            if (it.zh.length >= 6) {
              grammarSentences.push({ zh: it.zh, py: it.py, ja: it.ja, lesson: num, src: `第${num}課 即トレ` });
            }
          });
        }
      });

      // 穴埋め候補生成
      const allSents = [
        ...d.dialogues.flatMap((dlg) => dlg.lines.map((l) => ({ zh: l.zh, py: l.py, ja: l.ja, src: `第${num}課 ${dlg.title}` }))),
        ...d.grammarPoints.flatMap((g) => g.examples.map((ex) => ({ zh: ex.zh, py: ex.py, ja: ex.ja, src: `第${num}課 文法` })))
      ];
      const usedFill = new Set();
      allSents.forEach((s) => {
        if (usedFill.has(s.zh)) return;
        for (const key of GRAMMAR_KEYS) {
          if (s.zh.includes(key) && s.zh.length > key.length + 3) {
            const blanked = s.zh.replace(key, "（　　　）");
            fillPool.push({
              prompt: blanked,
              ja: s.ja,
              answer: key,
              fullZh: s.zh,
              py: s.py,
              lesson: num,
              src: s.src
            });
            usedFill.add(s.zh);
            break;
          }
        }
      });

      // 並べ替え候補
      (ORDER_BANK[num] || []).forEach((o) => {
        orderPool.push({ ...o, lesson: num, src: `第${num}課` });
      });
    });

    return { vocabPool, dialogueSentences, grammarSentences, fillPool, orderPool };
  }

  function makeQuestionFromPool(type, pool, excludePrompts) {
    const showPy = document.getElementById("optShowPyOnZh2Ja").checked;
    const candidates = shuffle(pool).filter((item) => {
      const key = item.zh || item.prompt || item.answer;
      if (excludePrompts.has(key)) return false;
      if (type === "fill" && item.answer && excludePrompts.has("ans:" + item.answer)) return false;
      return true;
    });
    const picked = candidates[0] || shuffle(pool)[0];
    if (!picked) return null;

    if (type === "zh2ja") {
      return {
        prompt: showPy ? `${picked.zh}　（${picked.py}）` : picked.zh,
        answer: picked.ja,
        speakZh: picked.zh,
        src: `第${picked.lesson}課`,
        rawKey: picked.zh
      };
    }
    if (type === "ja2zh") {
      return {
        prompt: picked.ja,
        answer: `${picked.zh}（${picked.py}）`,
        speakZh: picked.zh,
        src: `第${picked.lesson}課`,
        rawKey: picked.zh
      };
    }
    if (type === "py2zh") {
      return {
        prompt: `${picked.py}　【ヒント：${picked.ja}】`,
        answer: picked.zh,
        speakZh: picked.zh,
        src: `第${picked.lesson}課`,
        rawKey: picked.zh
      };
    }
    if (type === "fill") {
      return {
        prompt: `${picked.prompt}　【訳：${picked.ja}】`,
        answer: `${picked.answer}　（全文：${picked.fullZh}）`,
        shortAnswer: picked.answer,
        speakZh: picked.fullZh,
        src: picked.src,
        rawKey: picked.fullZh
      };
    }
    if (type === "order") {
      const shuffledChunks = shuffle(picked.chunks);
      // 元の語順と同じになったら先頭と末尾を入れ替え
      if (shuffledChunks.join("") === picked.chunks.join("") && shuffledChunks.length > 1) {
        [shuffledChunks[0], shuffledChunks[shuffledChunks.length - 1]] = [
          shuffledChunks[shuffledChunks.length - 1],
          shuffledChunks[0]
        ];
      }
      return {
        prompt: `[ ${shuffledChunks.join(" ／ ")} ]　（訳：${picked.ja}）`,
        answer: picked.answer,
        speakZh: picked.answer,
        src: picked.src,
        rawKey: picked.answer
      };
    }
    if (type === "trans") {
      return {
        prompt: picked.zh,
        answer: `${picked.ja}（${picked.py}）`,
        speakZh: picked.zh,
        src: picked.src,
        rawKey: picked.zh
      };
    }
    return null;
  }

  function generateExam() {
    const lessonNums = getSelectedLessons();
    if (!lessonNums.length) {
      showToast("⚠️ 出題範囲の課を1つ以上選んでください");
      return;
    }
    const cfg = getConfig();
    const pools = buildPools(lessonNums);
    const transMode = document.getElementById("optTransSource").value;
    const transPool =
      transMode === "dialogue"
        ? pools.dialogueSentences
        : transMode === "grammar"
        ? pools.grammarSentences
        : [...pools.dialogueSentences, ...pools.grammarSentences];

    const spec = [
      { key: "zh2ja", title: "次の中国語（単語）の日本語訳を書きなさい。", pool: pools.vocabPool },
      { key: "ja2zh", title: "次の日本語にあたる中国語（簡体字とピンイン）を書きなさい。", pool: pools.vocabPool },
      { key: "py2zh", title: "次のピンインを簡体字で書きなさい。", pool: pools.vocabPool },
      { key: "fill", title: "次の（　　　）に入る最も適切な語句を書きなさい。", pool: pools.fillPool },
      { key: "order", title: "次の語句を正しい語順に並べ替えて、中国語の文を完成させなさい。", pool: pools.orderPool },
      { key: "trans", title: "次の中国語を自然な日本語に訳しなさい。", pool: transPool }
    ];

    const sections = [];
    const usedVocabGlobal = new Set();

    spec.forEach((s) => {
      const { cnt, pts } = cfg[s.key];
      if (!cnt || !s.pool.length) return;
      const items = [];
      const localUsed = new Set();
      for (let i = 0; i < cnt; i++) {
        const exclude = s.key === "zh2ja" || s.key === "ja2zh" || s.key === "py2zh" ? new Set([...usedVocabGlobal, ...localUsed]) : localUsed;
        const q = makeQuestionFromPool(s.key, s.pool, exclude);
        if (q) {
          items.push(q);
          localUsed.add(q.rawKey);
          if (q.shortAnswer) localUsed.add("ans:" + q.shortAnswer);
          if (s.key === "zh2ja" || s.key === "ja2zh" || s.key === "py2zh") {
            usedVocabGlobal.add(q.rawKey);
          }
        }
      }
      const wordBank =
        s.key === "fill" && document.getElementById("optWordBank").checked
          ? shuffle(Array.from(new Set(items.map((it) => it.shortAnswer).filter(Boolean))))
          : null;
      sections.push({
        key: s.key,
        title: s.title,
        ptsPerQ: pts,
        pool: s.pool,
        wordBank,
        items
      });
    });

    const titleInput = document.getElementById("examTitleInput").value.trim() || "中国語 小テスト";
    currentExam = {
      title: titleInput,
      lessons: lessonNums,
      sections
    };
    renderExamPaper();
    renderAudioTray(lessonNums);
    showToast(`🎲 第${lessonNums.join("・")}課から試験を自動編成しました`);
  }

  function calcCurrentTotal() {
    if (!currentExam) return { q: 0, pts: 0 };
    let q = 0;
    let pts = 0;
    currentExam.sections.forEach((s) => {
      q += s.items.length;
      pts += s.items.length * s.ptsPerQ;
    });
    return { q, pts };
  }

  function renderExamPaper() {
    const paper = document.getElementById("examPaper");
    if (!currentExam || !currentExam.sections.length) {
      paper.innerHTML = `<p style="color:var(--text-sub);">左のパネルで問題数を1以上にして「問題を自動で組む」を押してください。</p>`;
      return;
    }

    const totals = calcCurrentTotal();
    const rangeLabel = `範囲：第${currentExam.lessons.join("・")}課`;
    const roman = ["一", "二", "三", "四", "五", "六"];

    let html = `
      <div class="paper-head">
        <div>
          <h1 class="paper-title">${escapeHtml(currentExam.title)}</h1>
          <div style="font-size:0.85rem;color:#4b5563;margin-top:4px;">${escapeHtml(rangeLabel)}　｜　全${totals.q}問（${totals.pts}点満点）</div>
        </div>
        <div class="paper-meta-boxes">
          <div class="meta-box">学籍番号：</div>
          <div class="meta-box" style="min-width:160px;">氏名：</div>
          <div class="meta-box" style="min-width:95px;">得点：　　 / ${totals.pts}</div>
        </div>
      </div>`;

    currentExam.sections.forEach((sec, sIdx) => {
      const secPts = sec.items.length * sec.ptsPerQ;
      html += `
        <div class="sec-block">
          <h2 class="sec-heading">
            <span>${roman[sIdx] || sIdx + 1}． ${escapeHtml(sec.title)}</span>
            <span style="font-size:0.84rem;color:#374151;">（各${sec.ptsPerQ}点 × ${sec.items.length}問 ＝ ${secPts}点）</span>
          </h2>
          ${
            sec.wordBank && sec.wordBank.length
              ? `<div class="word-bank">【語群】　<span class="zh">${sec.wordBank.map(escapeHtml).join("　／　")}</span></div>`
              : ""
          }
          ${sec.items
            .map(
              (item, qIdx) => `
            <div class="q-item">
              <div class="q-row-top">
                <div class="q-prompt">
                  (${qIdx + 1}) <span class="zh">${escapeHtml(item.prompt)}</span>
                  <span class="q-source-tag">${escapeHtml(item.src)}</span>
                </div>
                <div class="q-actions no-print">
                  <button type="button" class="btn btn-sm btn-audio" data-speak="${escapeHtml(item.speakZh || item.prompt)}" title="音声確認">🔊</button>
                  <button type="button" class="btn btn-sm" data-reroll="${sIdx}:${qIdx}" title="別の問題に差し替え">🔄</button>
                  <button type="button" class="btn btn-sm" data-edit="${sIdx}:${qIdx}" title="問題・解答を編集">✏️</button>
                  <button type="button" class="btn btn-sm" data-del="${sIdx}:${qIdx}" title="削除">🗑️</button>
                </div>
              </div>
              ${previewMode === "student" ? `<div class="q-blank-line"></div>` : ""}
              <div class="q-answer-box" style="${previewMode === "answer" ? "display:block;" : "display:none;"}">
                【解答】 <span class="zh">${escapeHtml(item.answer)}</span>
              </div>
            </div>`
            )
            .join("")}
        </div>`;
    });

    paper.innerHTML = html;
  }

  function renderAudioTray(lessonNums) {
    const tray = document.getElementById("examAudioTray");
    const btns = [];
    lessonNums.forEach((num) => {
      const d = LESSONS[num];
      if (!d) return;
      d.dialogues.forEach((dlg) => {
        btns.push(`<button type="button" class="btn btn-sm btn-audio" data-track="${dlg.audioTrack}">🔊 第${num}課 ${escapeHtml(dlg.title)}</button>`);
      });
      btns.push(`<button type="button" class="btn btn-sm btn-audio" data-track="${d.readTranslate.audioTrack}">🔊 第${num}課 读一读</button>`);
    });
    tray.innerHTML = btns.join("");
  }

  // Word (.doc) ダウンロード生成（サーバー不要・MS Word互換HTML形式）
  function downloadWord(includeAnswers) {
    if (!currentExam || !currentExam.sections.length) {
      showToast("⚠️ 先に問題を生成してください");
      return;
    }
    const totals = calcCurrentTotal();
    const roman = ["一", "二", "三", "四", "五", "六"];
    const suffix = includeAnswers ? "【模範解答】" : "【問題用紙】";

    let bodyHtml = `
      <h1 style="font-size:16pt;border-bottom:2pt solid #000;padding-bottom:6pt;margin-bottom:8pt;">
        ${escapeHtml(currentExam.title)} ${suffix}
      </h1>
      <p style="font-size:10pt;margin:0 0 12pt;">
        範囲：第${currentExam.lessons.join("・")}課　／　全${totals.q}問（${totals.pts}点満点）
        &nbsp;&nbsp;&nbsp;&nbsp;学籍番号：＿＿＿＿＿＿＿＿　氏名：＿＿＿＿＿＿＿＿＿＿　得点：＿＿＿ / ${totals.pts}
      </p>`;

    currentExam.sections.forEach((sec, sIdx) => {
      bodyHtml += `
        <h2 style="font-size:11.5pt;background:#eef3f8;padding:4pt 6pt;border-left:4pt solid #2b6cb0;margin:14pt 0 6pt;">
          ${roman[sIdx] || sIdx + 1}． ${escapeHtml(sec.title)}（各${sec.ptsPerQ}点 × ${sec.items.length}問）
        </h2>`;
      if (sec.wordBank && sec.wordBank.length) {
        bodyHtml += `<p style="border:1pt solid #999;padding:4pt 8pt;font-size:10.5pt;">【語群】 ${sec.wordBank.map(escapeHtml).join(" ／ ")}</p>`;
      }
      sec.items.forEach((it, qIdx) => {
        bodyHtml += `<p style="font-size:11pt;margin:6pt 0 2pt;">(${qIdx + 1}) ${escapeHtml(it.prompt)}</p>`;
        if (includeAnswers) {
          bodyHtml += `<p style="font-size:10.5pt;color:#b91c1c;margin:0 0 8pt 18pt;"><b>【解答】</b> ${escapeHtml(it.answer)} <span style="color:#666;font-size:9pt;">（${escapeHtml(it.src)}）</span></p>`;
        } else {
          bodyHtml += `<p style="margin:2pt 0 12pt 18pt;border-bottom:0.75pt solid #888;">&nbsp;</p>`;
        }
      });
    });

    const wordDoc = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="ja">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(currentExam.title)}</title>
<style>
  @page { size: A4 portrait; margin: 18mm; }
  body { font-family: "Yu Mincho", "MS Mincho", "SimSun", serif; line-height: 1.5; }
</style>
</head>
<body>${bodyHtml}</body>
</html>`;

    const blob = new Blob(["\ufeff", wordDoc], { type: "application/msword;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const fileLabel = includeAnswers ? "解答付" : "問題用紙";
    a.href = url;
    a.download = `じわじわ中国語_第${currentExam.lessons.join("-")}課_${fileLabel}.doc`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`📄 Wordファイル（${fileLabel}）をダウンロードしました`);
  }

  function printExam(asAnswerKey) {
    if (!currentExam || !currentExam.sections.length) {
      showToast("⚠️ 先に問題を生成してください");
      return;
    }
    document.body.classList.toggle("print-answer-key", asAnswerKey);
    document.body.classList.toggle("print-student-only", !asAnswerKey);
    window.print();
    setTimeout(() => {
      document.body.classList.remove("print-answer-key", "print-student-only");
    }, 500);
  }

  function init() {
    // 課チェックボックス生成（デフォルト全選択）
    const box = document.getElementById("lessonCheckboxes");
    box.innerHTML = LESSON_NUMS.map(
      (num) => `
      <label class="check-pill">
        <input type="checkbox" value="${num}" checked />
        <span>第${num}課</span>
      </label>`
    ).join("");

    document.getElementById("btnSelectAllLessons").addEventListener("click", () => {
      box.querySelectorAll("input").forEach((i) => (i.checked = true));
    });
    document.getElementById("btnClearLessons").addEventListener("click", () => {
      box.querySelectorAll("input").forEach((i) => (i.checked = false));
    });

    document.querySelectorAll(".qtype-table input").forEach((inp) => {
      inp.addEventListener("input", updateTotalDisplay);
    });
    updateTotalDisplay();

    document.getElementById("btnGenerateExam").addEventListener("click", generateExam);
    document.getElementById("btnPrintStudent").addEventListener("click", () => printExam(false));
    document.getElementById("btnPrintAnswer").addEventListener("click", () => printExam(true));
    document.getElementById("btnWordStudent").addEventListener("click", () => downloadWord(false));
    document.getElementById("btnWordAnswer").addEventListener("click", () => downloadWord(true));

    document.getElementById("btnPreviewStudent").addEventListener("click", () => {
      previewMode = "student";
      document.getElementById("btnPreviewStudent").classList.add("btn-primary");
      document.getElementById("btnPreviewAnswer").classList.remove("btn-primary");
      renderExamPaper();
    });
    document.getElementById("btnPreviewAnswer").addEventListener("click", () => {
      previewMode = "answer";
      document.getElementById("btnPreviewAnswer").classList.add("btn-primary");
      document.getElementById("btnPreviewStudent").classList.remove("btn-primary");
      renderExamPaper();
    });

    document.getElementById("examPaper").addEventListener("click", (e) => {
      const sp = e.target.closest("[data-speak]");
      if (sp) {
        VOICE.speakZh(sp.dataset.speak, { btnEl: sp });
        return;
      }
      const rr = e.target.closest("[data-reroll]");
      if (rr && currentExam) {
        const [sIdx, qIdx] = rr.dataset.reroll.split(":").map(Number);
        const sec = currentExam.sections[sIdx];
        const exclude = new Set(sec.items.map((it) => it.rawKey));
        const nextQ = makeQuestionFromPool(sec.key, sec.pool, exclude);
        if (nextQ) {
          sec.items[qIdx] = nextQ;
          if (sec.key === "fill" && document.getElementById("optWordBank").checked) {
            sec.wordBank = shuffle(Array.from(new Set(sec.items.map((it) => it.shortAnswer).filter(Boolean))));
          }
          renderExamPaper();
          showToast("🔄 別の問題に差し替えました");
        }
        return;
      }
      const ed = e.target.closest("[data-edit]");
      if (ed && currentExam) {
        const [sIdx, qIdx] = ed.dataset.edit.split(":").map(Number);
        const item = currentExam.sections[sIdx].items[qIdx];
        const newPrompt = prompt("問題文を編集：", item.prompt);
        if (newPrompt === null) return;
        const newAns = prompt("模範解答を編集：", item.answer);
        if (newAns === null) return;
        item.prompt = newPrompt;
        item.answer = newAns;
        renderExamPaper();
        showToast("✏️ 問題を更新しました");
        return;
      }
      const dl = e.target.closest("[data-del]");
      if (dl && currentExam) {
        const [sIdx, qIdx] = dl.dataset.del.split(":").map(Number);
        currentExam.sections[sIdx].items.splice(qIdx, 1);
        if (!currentExam.sections[sIdx].items.length) {
          currentExam.sections.splice(sIdx, 1);
        }
        renderExamPaper();
        showToast("🗑️ 問題を削除しました");
      }
    });

    document.getElementById("examAudioTray").addEventListener("click", (e) => {
      const tr = e.target.closest("[data-track]");
      if (tr) VOICE.playTrack(tr.dataset.track, tr);
    });
    document.getElementById("btnStopExamAudio").addEventListener("click", () => VOICE.stopAll());

    // 初回自動生成
    generateExam();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
