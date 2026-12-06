/**
 * 『じわじわ身につく中国語』第16課 教材データ
 */
window.JIWA_LESSONS = window.JIWA_LESSONS || {};
window.JIWA_LESSONS[16] = {
  meta: {
    lessonNum: 16,
    lessonLabel: "第 16 课",
    lessonPinyin: "Dì shí liù kè",
    titleZh: "你看得懂吗？",
    titlePy: "Nǐ kàndedǒng ma?",
    titleJa: "あなたは見て分かりますか",
    grammarTagsSummary: "可能補語(1)(2)・副詞の“才”と“就”・“不但X，而且Y”",
    bookTitle: "じわじわ身につく中国語",
    mascots: {
      beibei: "assets/img/beibei.jpg",
      jiajia: "assets/img/jiajia.jpg",
      fan: "assets/img/panda_fan.jpg"
    }
  },

  dialogues: [
    {
      id: "d1",
      title: "会話一",
      scene: "キャンパス：試験前の復習について話し合う",
      audioTrack: "assets/audio/172.mp3",
      audioLabel: "Track 172（会話一）",
      roles: ["王", "佐藤"],
      lines: [
        {
          id: "d1_1",
          speaker: "王",
          zh: "这篇文章太难了，我看不懂。你看得懂吗？",
          py: "Zhè piān wénzhāng tài nán le, wǒ kànbudǒng. Nǐ kàndedǒng ma?",
          ja: "この文章は難しすぎて、私には読んで分かりません。あなたは分かりますか。",
          grammarRefs: ["g1"]
        },
        {
          id: "d1_2",
          speaker: "佐藤",
          zh: "我复习了一天，才看懂了一点儿。",
          py: "Wǒ fùxí le yì tiān, cái kàndǒng le yìdiǎnr.",
          ja: "私は1日復習して、やっと少し理解できました。",
          grammarRefs: ["g3"]
        },
        {
          id: "d1_3",
          speaker: "王",
          zh: "明天就要考试了，来不及了。怎么办？",
          py: "Míngtiān jiùyào kǎoshì le, láibují le. Zěnmebàn?",
          ja: "明日はもう試験なのに、間に合わないよ。どうしよう？",
          grammarRefs: ["g2"]
        },
        {
          id: "d1_4",
          speaker: "佐藤",
          zh: "从现在开始做，还来得及。",
          py: "Cóng xiànzài kāishǐ zuò, hái láidejí.",
          ja: "今から始めれば、まだ間に合いますよ。",
          grammarRefs: ["g2"]
        },
        {
          id: "d1_5",
          speaker: "王",
          zh: "说起来容易，做起来难啊。",
          py: "Shuō qǐlai róngyì, zuò qǐlai nán a.",
          ja: "言うのは簡単だけど、やるのは難しいなあ。",
          grammarRefs: []
        },
        {
          id: "d1_6",
          speaker: "佐藤",
          zh: "我们一起复习吧。",
          py: "Wǒmen yìqǐ fùxí ba.",
          ja: "一緒に復習しましょう。",
          grammarRefs: []
        }
      ]
    },
    {
      id: "d2",
      title: "会話二",
      scene: "会社：仕事の効率化について話し合う",
      audioTrack: "assets/audio/175.mp3",
      audioLabel: "Track 175（会話二）",
      roles: ["周", "石川"],
      lines: [
        {
          id: "d2_1",
          speaker: "周",
          zh: "这个计划今天做得完吗？",
          py: "Zhège jìhuà jīntiān zuòdewán ma?",
          ja: "この計画は今日中にやり終えられますか。",
          grammarRefs: ["g1"]
        },
        {
          id: "d2_2",
          speaker: "石川",
          zh: "我们有效利用AI就做得完。",
          py: "Wǒmen yǒuxiào lìyòng AI jiù zuòdewán.",
          ja: "私たちがAIを有効に活用すれば、やり終えられますよ。",
          grammarRefs: ["g1", "g3"]
        },
        {
          id: "d2_3",
          speaker: "周",
          zh: "你不但汉语说得好，而且工作做得很出色。",
          py: "Nǐ búdàn Hànyǔ shuō de hǎo, érqiě gōngzuò zuò de hěn chūsè.",
          ja: "あなたは中国語を話すのが上手なだけでなく、仕事もとても素晴らしいですね。",
          grammarRefs: ["g4"]
        },
        {
          id: "d2_4",
          speaker: "石川",
          zh: "哪里哪里。还差得远呢。",
          py: "Nǎli nǎli. Hái chà de yuǎn ne.",
          ja: "いえいえ、まだまだです（ほど遠いですよ）。",
          grammarRefs: []
        }
      ]
    }
  ],

  readTranslate: {
    id: "rt1",
    title: "读一读，译一译",
    audioTrack: "assets/audio/174.mp3",
    audioLabel: "Track 174（读一读，译一译）",
    sentences: [
      {
        zh: "这篇文章太难了，王平看不懂。",
        py: "Zhè piān wénzhāng tài nán le, Wáng Píng kànbudǒng.",
        ja: "この文章は難しすぎて、王平さんには理解できません。",
        grammarRefs: ["g1"]
      },
      {
        zh: "佐藤复习了一天，才看懂了一点儿。",
        py: "Zuǒténg fùxí le yì tiān, cái kàndǒng le yìdiǎnr.",
        ja: "佐藤さんは1日復習して、やっと少し理解できました。",
        grammarRefs: ["g3"]
      },
      {
        zh: "明天就要考试了，王平担心来不及。",
        py: "Míngtiān jiùyào kǎoshì le, Wáng Píng dānxīn láibují.",
        ja: "明日はもう試験なので、王平さんは間に合わないと心配しています。",
        grammarRefs: ["g2"]
      },
      {
        zh: "他们一起复习，从现在开始做，还来得及。",
        py: "Tāmen yìqǐ fùxí, cóng xiànzài kāishǐ zuò, hái láidejí.",
        ja: "2人で一緒に復習すれば、今から始めてもまだ間に合います。",
        grammarRefs: ["g2"]
      }
    ]
  },

  grammarPoints: [
    {
      id: "g1",
      number: "1",
      shortTag: "可能補語(1) 得/不",
      title: "1. 可能補語（1）：動詞＋得／不＋結果補語・方向補語",
      bunpoRef: "文法篇 第16課 学習ポイント①",
      audioTrack: "assets/audio/178.mp3",
      audioLabel: "Track 178（可能補語1）",
      summary: "動詞と結果補語・方向補語の間に“得（肯定）”または“不（否定）”を挟むと、「〜できる／〜できない」という可能・不可能の表現になります。",
      formula: "(1) 動詞＋得/不＋結果補語：听得懂/听不懂、做得完/做不完、找得到/找不到\n(2) 動詞＋得/不＋方向補語：进得去/进不去、回得来/回不来、起得来/起不来",
      negation: "疑問形は「〜吗？」または反復疑問文「看得懂看不懂？」を使います。",
      dialogueLinks: [
        { dialogueId: "d1", lineId: "d1_1", label: "会話一：我看不懂。你看得懂吗？" },
        { dialogueId: "d2", lineId: "d2_1", label: "会話二：这个计划今天做得完吗？" }
      ],
      examples: [
        { zh: "这篇文章太难了，我看不懂。你看得懂吗？", py: "Zhè piān wénzhāng tài nán le, wǒ kànbudǒng. Nǐ kàndedǒng ma?", ja: "この文章はとても難しくて、私は理解できません。あなたは分かりますか。" },
        { zh: "这个计划今天做得完吗？", py: "Zhège jìhuà jīntiān zuòdewán ma?", ja: "この計画は今日中にやり終えられますか。" }
      ],
      drill: {
        title: "【即トレ1】中国語を日本語に訳してみよう（可能補語1・2）",
        items: [
          { zh: "五点出发太早，我起不来。", py: "Wǔ diǎn chūfā tài zǎo, wǒ qǐbulái.", ja: "5時出発は早すぎて、私は起きられません。", tip: "起不来＝起きられない（方向補語の可能形）" },
          { zh: "坐新干线当天回得来。", py: "Zuò Xīngànxiàn dāngtiān huídelái.", ja: "新幹線に乗ればその日のうちに帰って来られます。", tip: "回得来＝帰って来られる" },
          { zh: "房子太贵，我买不起。", py: "Fángzi tài guì, wǒ mǎibuqǐ.", ja: "家が高すぎて、私には買えません。", tip: "买不起＝金銭的に買う余裕がない" }
        ]
      }
    },
    {
      id: "g2",
      number: "2",
      shortTag: "可能補語(2) 了/起/及",
      title: "2. 可能補語（2）：動詞＋得／不＋了(liǎo)・起・及",
      bunpoRef: "文法篇 第16課 学習ポイント②",
      audioTrack: "assets/audio/179.mp3",
      audioLabel: "Track 179（可能補語2）",
      summary: "可能補語だけでよく使われる“了(liǎo)（〜しきれる）”・“起（経済的余裕がある）”・“及（間に合う）”のセット表現です。※完了の“了(le)”とは読み方が異なるので注意！",
      formula: "・吃得/不了 (chī de/bu liǎo)：食べきれる／食べきれない\n・买得/不起 (mǎi de/bu qǐ)：買える／買えない（高すぎて）\n・来得/不及 (lái de/bu jí)：間に合う／間に合わない",
      negation: "注意：“了”は必ず第3声の liǎo と発音します。",
      dialogueLinks: [
        { dialogueId: "d1", lineId: "d1_3", label: "会話一：明天就要考试了，来不及了。" },
        { dialogueId: "d1", lineId: "d1_4", label: "会話一：从现在开始做，还来得及。" }
      ],
      examples: [
        { zh: "明天就要考试了，来不及了。", py: "Míngtiān jiùyào kǎoshì le, láibují le.", ja: "明日はもう試験です。もう間に合わない。" },
        { zh: "从现在开始做，还来得及。", py: "Cóng xiànzài kāishǐ zuò, hái láidejí.", ja: "今から始めれば、まだ間に合う。" }
      ],
      drill: {
        title: "【確認ドリル】よく使う可能補語(2)を声に出してみよう",
        items: [
          { zh: "菜太多了，我吃不了。", py: "Cài tài duō le, wǒ chībuliǎo.", ja: "料理が多すぎて、食べきれません。", tip: "吃不了＝食べきれない" },
          { zh: "今天人太多，我进不去。", py: "Jīntiān rén tài duō, wǒ jìnbuqù.", ja: "今日は人が多すぎて、入れません。", tip: "进不去＝入っていけない" }
        ]
      }
    },
    {
      id: "g3",
      number: "3",
      shortTag: "副詞の“才”と“就”",
      title: "3. 副詞の“才”(ようやく) と“就”(すでに・もう)",
      bunpoRef: "文法篇 第16課 学習ポイント③",
      audioTrack: "assets/audio/180.mp3",
      audioLabel: "Track 180（才と就）",
      summary: "話し手が「事態の発生が早い・容易・少ない」と感じる場合は“就”、「遅い・大変・多い」と感じる場合は“才”を使います。",
      formula: "・早い／順調：主語 ＋ 時間・条件 ＋ 就 ＋ 動詞 (＋了)\n・遅い／やっと：主語 ＋ 時間・条件 ＋ 才 ＋ 動詞",
      negation: "ポイント：“才”を使う文では、文末に変化の“了”を付けないことが多いです。",
      dialogueLinks: [
        { dialogueId: "d1", lineId: "d1_2", label: "会話一：我复习了一天，才看懂了一点儿。" },
        { dialogueId: "d2", lineId: "d2_2", label: "会話二：我们有效利用AI就做得完。" }
      ],
      examples: [
        { zh: "我复习了一天，才看懂了一点儿。", py: "Wǒ fùxí le yì tiān, cái kàndǒng le yìdiǎnr.", ja: "私は1日復習して、やっと少し理解できた。" },
        { zh: "你是什么时候知道的？——我是昨天才知道的。", py: "Nǐ shì shénme shíhou zhīdào de? — Wǒ shì zuótiān cái zhīdào de.", ja: "いつ知ったのですか。——昨日になって（やっと）知った。" },
        { zh: "我昨天就知道了。", py: "Wǒ zuótiān jiù zhīdào le.", ja: "私は昨日にはもう知っていた。" }
      ],
      drill: {
        title: "【使い分けチェック】早い“就”か、遅い“才”か確認しよう",
        items: [
          { zh: "他七点就来了。", py: "Tā qī diǎn jiù lái le.", ja: "彼は7時にはもう来ました。（早い！）", tip: "予想より早い → 就" },
          { zh: "他十点才来。", py: "Tā shí diǎn cái lái.", ja: "彼は10時になってやっと来ました。（遅い！）", tip: "予想より遅い → 才" }
        ]
      }
    },
    {
      id: "g4",
      number: "4",
      shortTag: "不但X，而且Y",
      title: "4. “不但X，而且Y”「〜だけでなく、しかも…」",
      bunpoRef: "文法篇 第16課 学習ポイント④",
      audioTrack: "assets/audio/181.mp3",
      audioLabel: "Track 181（不但…而且…）",
      summary: "前の事柄にさらに付け加える（漸層・累加）複文です。主語の位置によって“不但”の置き場所が変わる点が重要です。",
      formula: "・主語が同じ：主語 ＋ 不但 X，而且 Y\n・主語が違う：不但 ＋ 主語1 X，而且 ＋ 主語2 也/还 Y",
      negation: "“而且”の後ろには“也 / 还”を併用することがよくあります。",
      dialogueLinks: [
        { dialogueId: "d2", lineId: "d2_3", label: "会話二：你不但汉语说得好，而且工作做得很出色。" }
      ],
      examples: [
        { zh: "你不但汉语说得好，而且工作做得很出色。", py: "Nǐ búdàn Hànyǔ shuō de hǎo, érqiě gōngzuò zuò de hěn chūsè.", ja: "あなたは中国語を話すのが上手なだけでなく、仕事もとても優秀にこなしています。" },
        { zh: "不但我去，而且他也去。", py: "Búdàn wǒ qù, érqiě tā yě qù.", ja: "私が行くだけでなく、彼も行く。" }
      ],
      drill: {
        title: "【即トレ2】中国語を日本語に訳してみよう",
        items: [
          { zh: "她不但会中文，而且还会西班牙语。", py: "Tā búdàn huì Zhōngwén, érqiě hái huì Xībānyáyǔ.", ja: "彼女は中国語ができるだけでなく、さらにスペイン語もできます。", tip: "同一主語 → 主語の直後に不但" },
          { zh: "她不但漂亮，而且聪明。", py: "Tā búdàn piàoliang, érqiě cōngming.", ja: "彼女はきれいなだけでなく、頭もいいです。", tip: "形容詞の並列" },
          { zh: "他不但学习好，而且性格也好。", py: "Tā búdàn xuéxí hǎo, érqiě xìnggé yě hǎo.", ja: "彼は勉強ができるだけでなく、性格もいいです。", tip: "しかも〜も良い（而且…也…）" }
        ]
      }
    }
  ],

  vocabAudioTracks: [
    { src: "assets/audio/173.mp3", label: "Track 173 (1-7)" },
    { src: "assets/audio/176.mp3", label: "Track 176 (8-15)" },
    { src: "assets/audio/177.mp3", label: "Track 177 (学習語句)" }
  ],

  vocab: [
    { id: 1, group: "d1", zh: "篇", py: "piān", ja: "【量】〜編（文章などを数える）" },
    { id: 2, group: "d1", zh: "文章", py: "wénzhāng", ja: "文章" },
    { id: 3, group: "d1", zh: "来不及", py: "láibují", ja: "間に合わない" },
    { id: 4, group: "d1", zh: "怎么办", py: "zěnmebàn", ja: "どうしよう、どうすればいいか" },
    { id: 5, group: "d1", zh: "开始", py: "kāishǐ", ja: "始める、開始する" },
    { id: 6, group: "d1", zh: "来得及", py: "láidejí", ja: "間に合う" },
    { id: 7, group: "d1", zh: "容易", py: "róngyì", ja: "簡単だ、容易だ" },
    { id: 8, group: "d2", zh: "有效", py: "yǒuxiào", ja: "有効に、効果的に" },
    { id: 9, group: "d2", zh: "利用", py: "lìyòng", ja: "利用する" },
    { id: 10, group: "d2", zh: "不但", py: "búdàn", ja: "〜だけでなく（「而且」と呼応）" },
    { id: 11, group: "d2", zh: "而且", py: "érqiě", ja: "そのうえ、しかも" },
    { id: 12, group: "d2", zh: "出色", py: "chūsè", ja: "素晴らしい、際立っている" },
    { id: 13, group: "d2", zh: "哪里哪里", py: "nǎli nǎli", ja: "いえいえ（謙遜）" },
    { id: 14, group: "d2", zh: "差", py: "chà", ja: "劣る、不足している" },
    { id: 15, group: "d2", zh: "远", py: "yuǎn", ja: "（差などが）かけ離れている、遠い" },
    { id: 16, group: "point", zh: "进去", py: "jìnqu", ja: "入っていく" },
    { id: 17, group: "point", zh: "了", py: "liǎo", ja: "（可能補語で）〜しきれる、〜できる" },
    { id: 18, group: "point", zh: "起", py: "qǐ", ja: "（买不起などで）〜する金銭的余裕がある" },
    { id: 19, group: "point", zh: "当天", py: "dāngtiān", ja: "当日、その日" },
    { id: 20, group: "point", zh: "房子", py: "fángzi", ja: "家、部屋" },
    { id: 21, group: "point", zh: "贵", py: "guì", ja: "（値段が）高い" },
    { id: 22, group: "point", zh: "知道", py: "zhīdào", ja: "知っている、分かる" },
    { id: 23, group: "point", zh: "西班牙语", py: "Xībānyáyǔ", ja: "スペイン語" },
    { id: 24, group: "point", zh: "性格", py: "xìnggé", ja: "性格" }
  ],

  pictureCategories: [
    { value: "all", label: "すべて（12枚）" },
    { value: "potential", label: "可能補語(1)(2)（7枚）" },
    { value: "time", label: "才・就・時間（2枚）" },
    { value: "budan", label: "AI・不但…而且…（3枚）" }
  ],

  pictureCards: [
    { id: "p16_1", category: "potential", categoryLabel: "可能補語(1)", zh: "看不懂 / 看得懂", py: "kànbudǒng / kàndedǒng", ja: "読んで分からない／分かる", sentence: "这篇文章太难了，我看不懂。", iconKey: "l16_read" },
    { id: "p16_2", category: "potential", categoryLabel: "可能補語(1)", zh: "听得懂 / 听不懂", py: "tīngdedǒng / tīngbudǒng", ja: "聞き取れる／聞き取れない", sentence: "中文新闻你听得懂吗？", iconKey: "l16_listen" },
    { id: "p16_3", category: "potential", categoryLabel: "可能補語(1)", zh: "做得完 / 做不完", py: "zuòdewán / zuòbuwán", ja: "やり終えられる／終えられない", sentence: "这个计划今天做得完吗？", iconKey: "l16_finish" },
    { id: "p16_4", category: "potential", categoryLabel: "可能補語(2)", zh: "来不及 / 来得及", py: "láibují / láidejí", ja: "間に合わない／間に合う", sentence: "从现在开始做，还来得及。", iconKey: "l16_clock" },
    { id: "p16_5", category: "potential", categoryLabel: "可能補語(1)", zh: "起不来", py: "qǐbulái", ja: "起きられない（早すぎて）", sentence: "五点出发太早，我起不来。", iconKey: "l16_wakeup" },
    { id: "p16_6", category: "potential", categoryLabel: "可能補語(1)", zh: "当天回得来", py: "dāngtiān huídelái", ja: "その日のうちに帰って来られる", sentence: "坐新干线当天回得来。", iconKey: "l16_train" },
    { id: "p16_7", category: "potential", categoryLabel: "可能補語(2)", zh: "买不起", py: "mǎibuqǐ", ja: "高すぎて買えない", sentence: "房子太贵，我买不起。", iconKey: "l16_house" },
    { id: "p16_8", category: "potential", categoryLabel: "可能補語(2)", zh: "吃不了", py: "chībuliǎo", ja: "食べきれない", sentence: "菜太多了，我吃不了。", iconKey: "l16_eat" },
    { id: "p16_9", category: "time", categoryLabel: "才・就", zh: "复习了一天，才看懂", py: "fùxí le yì tiān, cái kàndǒng", ja: "1日復習してやっと分かった", sentence: "我复习了一天，才看懂了一点儿。", iconKey: "l16_study" },
    { id: "p16_10", category: "budan", categoryLabel: "会話二・AI活用", zh: "有效利用AI", py: "yǒuxiào lìyòng AI", ja: "AIを有効に利用する", sentence: "我们有效利用AI就做得完。", iconKey: "l16_ai" },
    { id: "p16_11", category: "budan", categoryLabel: "不但…而且…", zh: "不但会中文，而且会西班牙语", py: "búdàn huì Zhōngwén, érqiě huì Xībānyáyǔ", ja: "中国語だけでなくスペイン語もできる", sentence: "她不但会中文，而且还会西班牙语。", iconKey: "l16_lang" },
    { id: "p16_12", category: "budan", categoryLabel: "謙遜表現", zh: "哪里哪里，还差得远呢", py: "nǎli nǎli, hái chà de yuǎn ne", ja: "いえいえ、まだまだです", sentence: "哪里哪里。还差得远呢。", iconKey: "l16_humble" }
  ],

  pairWork: [
    {
      id: "pw1",
      title: "ペアワーク①：試験前＆旅行の『できる／できない』チェック",
      subtitle: "隣の席の人と A役／B役に分かれ、4人の状況（可能補語）を中国語で聞き合って表を完成させよう！",
      hints: [
        { zh: "王平看得懂这篇文章吗？", py: "Wáng Píng kàndedǒng zhè piān wénzhāng ma?", ja: "王平さんはこの文章が読んで分かりますか。" },
        { zh: "她今天做得完作业吗？", py: "Tā jīntiān zuòdewán zuòyè ma?", ja: "彼女は今日中に宿題を終えられますか。" },
        { zh: "他五点起得来吗？", py: "Tā wǔ diǎn qǐdelái ma?", ja: "彼は5時に起きられますか。" },
        { zh: "明天出发还来得及吗？", py: "Míngtiān chūfā hái láidejí ma?", ja: "明日出発でまだ間に合いますか。" }
      ],
      columns: ["名前", "文章・課題（看得懂/做得完）", "時間・行動（起得来/来得及）", "特技・強み（不但…而且…）"],
      rows: [
        {
          person: "王平",
          doing: { zh: "看不懂这篇文章", py: "kànbudǒng zhè piān wénzhāng", ja: "この文章は読んで分からない", visibleTo: "A" },
          wearing: { zh: "从现在开始还来得及", py: "cóng xiànzài kāishǐ hái láidejí", ja: "今から始めれば間に合う", visibleTo: "B" },
          club: { zh: "不但学习好，而且性格好", py: "búdàn xuéxí hǎo, érqiě xìnggé hǎo", ja: "勉強だけでなく性格も良い", visibleTo: "A" }
        },
        {
          person: "佐藤",
          doing: { zh: "复习了一天才看懂一点儿", py: "fùxí le yì tiān cái kàndǒng yìdiǎnr", ja: "1日復習してやっと少し分かった", visibleTo: "B" },
          wearing: { zh: "坐新干线当天回得来", py: "zuò Xīngànxiàn dāngtiān huídelái", ja: "新幹線で当日帰れる", visibleTo: "A" },
          club: { zh: "不但会中文，而且会西班牙语", py: "búdàn huì Zhōngwén, érqiě huì Xībānyáyǔ", ja: "中国語だけでなくスペイン語も可", visibleTo: "B" }
        },
        {
          person: "石川",
          doing: { zh: "有效利用AI就做得完", py: "yǒuxiào lìyòng AI jiù zuòdewán", ja: "AI活用で今日中に終えられる", visibleTo: "A" },
          wearing: { zh: "五点出发起不来", py: "wǔ diǎn chūfā qǐbulái", ja: "5時出発は起きられない", visibleTo: "B" },
          club: { zh: "不但汉语说得好，而且工作很出色", py: "búdàn Hànyǔ shuō de hǎo, érqiě gōngzuò hěn chūsè", ja: "中国語も仕事も素晴らしい", visibleTo: "B" }
        },
        {
          person: "田中",
          doing: { zh: "菜太多，吃不了", py: "cài tài duō, chībuliǎo", ja: "料理が多すぎて食べきれない", visibleTo: "B" },
          wearing: { zh: "房子太贵，买不起", py: "fángzi tài guì, mǎibuqǐ", ja: "家が高すぎて買えない", visibleTo: "A" },
          club: { zh: "不但聪明，而且很努力", py: "búdàn cōngming, érqiě hěn nǔlì", ja: "賢いだけでなく努力家", visibleTo: "A" }
        }
      ]
    },
    {
      id: "pw2",
      title: "ペアワーク②：オフィスでAI効率化＆ほめ言葉に謙遜する",
      subtitle: "先輩（A役：周）と後輩（B役：石川）になって、締切の確認とほめ・謙遜のやり取りをしよう！",
      hints: [
        { zh: "这个计划今天做得完吗？", py: "Zhège jìhuà jīntiān zuòdewán ma?", ja: "この計画は今日中に終わりますか。" },
        { zh: "有效利用AI就做得完。", py: "Yǒuxiào lìyòng AI jiù zuòdewán.", ja: "AIを有効利用すれば終わります。" },
        { zh: "哪里哪里，还差得远呢。", py: "Nǎli nǎli, hái chà de yuǎn ne.", ja: "いえいえ、まだまだです。" }
      ],
      roleCards: {
        A: {
          roleName: "A役：先輩・周さん（Zhōu）",
          mission: "後輩（B役）に仕事の進み具合を聞き、相手を「不但…而且…」で2点ほめましょう。",
          checklist: [
            "① この計画は今日中に終わるか聞く（这个计划今天做得完吗？）",
            "② 相手がAIを使うと答えたら、「いつ知ったの？（你是什么时候知道的？）」と追加質問してみる",
            "③ 「中国語が上手なだけでなく、仕事も素晴らしい」とほめる（你不但…，而且…）"
          ],
          secretInfo: "【追加チャレンジ】相手の良いところをもう1つ考えて「不但…而且…」でほめてみよう！"
        },
        B: {
          roleName: "B役：後輩・石川さん（Shíchuān）",
          mission: "AIを活用して今日中に終わることを伝え、ほめられたら中国式に謙遜して答えましょう。",
          checklist: [
            "① AIを有効活用すれば終わると答える（我们有效利用AI就做得完。）",
            "② いつAIの使い方を知ったか聞かれたら、「昨日やっと知った（才）」または「前から知っていた（就）」で答える",
            "③ ほめられたら謙遜して返す（哪里哪里。还差得远呢。）"
          ],
          secretInfo: "【極秘メモ】実は昨日の夜にAIツールを試して「30分で資料ができた（三十分钟就做好了）」！"
        }
      }
    }
  ],

  aiPrompts: {
    roleplay: `あなたは中国人大学生の友人（王平）です。私は初級中国語を学ぶ日本の大学生です。
『じわじわ身につく中国語』第16課の復習として、試験前の勉強やAI活用について中国語でロールプレイ会話をしてください。

【ルール】
1. 1回の返答は1〜2文のやさしい中国語（簡体字＋ピンイン＋日本語訳）にしてください。
2. 次の第16課の文法を自然に引き出す質問をしてください：
   ・可能補語（看得懂/看不懂、做得完/做不完、来得及/来不及、起不来、买不起 など）
   ・副詞の“才”（やっと）と“就”（もう）
   ・“不但X，而且Y”（〜だけでなくしかも）
3. 私の返答のあとに、日本語で1行だけやさしいアドバイスを添えてください。
4. 合計5往復したら、良かった点と改善点をまとめて終了してください。

では「明日の試験の文章、難しくて読めないよ（这篇文章太难了，我看不懂。你看得懂吗？）」から話しかけてください！`,
    defaultEssay: "这篇文章太难了，我复习了一天才看懂。我们有效利用AI，不但学习很快，而且做得很出色。",
    essayGrammar: "・可能補語（看得懂/做得完/来得及/起不来/买不起 等）\n・副詞の“才”と“就”\n・“不但X，而且Y”"
  },

  pinyinMap: {
    "这": "zhè", "篇": "piān", "文": "wén", "章": "zhāng", "太": "tài", "难": "nán", "了": "le",
    "我": "wǒ", "看": "kàn", "不": "bù", "懂": "dǒng", "你": "nǐ", "得": "de", "吗": "ma",
    "复": "fù", "习": "xí", "一": "yī", "天": "tiān", "才": "cái", "点": "diǎn", "儿": "r",
    "明": "míng", "就": "jiù", "要": "yào", "考": "kǎo", "试": "shì", "来": "lái", "及": "jí",
    "怎": "zěn", "么": "me", "办": "bàn", "从": "cóng", "现": "xiàn", "在": "zài", "开": "kāi",
    "始": "shǐ", "做": "zuò", "还": "hái", "说": "shuō", "起": "qǐ", "容": "róng", "易": "yì",
    "啊": "a", "们": "men", "吧": "ba", "个": "gè", "计": "jì", "划": "huà", "今": "jīn",
    "完": "wán", "有": "yǒu", "效": "xiào", "利": "lì", "用": "yòng", "但": "dàn", "汉": "hàn",
    "语": "yǔ", "好": "hǎo", "而": "ér", "且": "qiě", "工": "gōng", "作": "zuò", "很": "hěn",
    "出": "chū", "色": "sè", "哪": "nǎ", "里": "lǐ", "差": "chà", "远": "yuǎn", "呢": "ne",
    "王": "wáng", "平": "píng", "佐": "zuǒ", "藤": "téng", "担": "dān", "心": "xīn", "他": "tā",
    "她": "tā", "五": "wǔ", "发": "fā", "早": "zǎo", "坐": "zuò", "新": "xīn", "干": "gàn",
    "线": "xiàn", "当": "dāng", "回": "huí", "房": "fáng", "子": "zi", "贵": "guì", "买": "mǎi",
    "知": "zhī", "道": "dào", "昨": "zuó", "西": "xī", "班": "bān", "牙": "yá", "性": "xìng", "格": "gé"
  },

  canDoItems: [
    { id: "cd1", text: "「看得懂／看不懂」「做得完／做不完」など、可能補語を使ってできる・できないを表現できる。" },
    { id: "cd2", text: "「来得及／来不及」「买不起」「吃不了」などのよく使う可能補語(2)を場面に合わせて使える。" },
    { id: "cd3", text: "「才（やっと）」と「就（もう）」の違いを意識して使い分けられる。" },
    { id: "cd4", text: "「不但X，而且Y」を使って、人や物の長所を2つ以上挙げて紹介・称賛できる。" }
  ]
};
