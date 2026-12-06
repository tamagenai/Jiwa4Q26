/**
 * 『じわじわ身につく中国語』第15課 教材データ
 * データとプログラムを分離する設計（他の課を追加する際はこのファイルを複製して差し替えます）
 */
window.JIWA_LESSONS = window.JIWA_LESSONS || {};
window.JIWA_L15_DATA = window.JIWA_LESSONS[15] = {
  meta: {
    lessonNum: 15,
    lessonLabel: "第 15 课",
    lessonPinyin: "Dì shí wǔ kè",
    titleZh: "那些学生在干什么？",
    titlePy: "Nàxiē xuésheng zài gàn shénme?",
    titleJa: "あれらの学生達は何をしていますか",
    grammarTagsSummary: "進行表現・動詞＋着・方向補語の派生義",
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
      scene: "キャンパス：サークル活動について話し合う",
      audioTrack: "assets/audio/163.mp3",
      audioLabel: "Track 163（会話一）",
      roles: ["王", "佐藤"],
      lines: [
        {
          id: "d1_1",
          speaker: "王",
          zh: "那些学生在干什么？",
          py: "Nàxiē xuésheng zài gàn shénme?",
          ja: "あれらの学生たちは何をしていますか。",
          grammarRefs: ["g1"]
        },
        {
          id: "d1_2",
          speaker: "佐藤",
          zh: "她们在跳舞。",
          py: "Tāmen zài tiào wǔ.",
          ja: "彼女たちはダンスをしています。",
          grammarRefs: ["g1"]
        },
        {
          id: "d1_3",
          speaker: "王",
          zh: "她们戴着耳机，听着音乐在跳呢。",
          py: "Tāmen dài zhe ěrjī, tīng zhe yīnyuè zài tiào ne.",
          ja: "彼女たちはイヤホンをつけて、音楽を聴きながら踊っているね。",
          grammarRefs: ["g2", "g1"]
        },
        {
          id: "d1_4",
          speaker: "佐藤",
          zh: "她们看起来非常有活力。",
          py: "Tāmen kànqǐlai fēicháng yǒu huólì.",
          ja: "彼女たちは見たところとても活力（元気）があるね。",
          grammarRefs: ["g3"]
        },
        {
          id: "d1_5",
          speaker: "王",
          zh: "你加入了什么社团？",
          py: "Nǐ jiārù le shénme shètuán?",
          ja: "あなたはどんなサークルに入りましたか。",
          grammarRefs: []
        },
        {
          id: "d1_6",
          speaker: "佐藤",
          zh: "我加入了乒乓球社团。",
          py: "Wǒ jiārù le pīngpāngqiú shètuán.",
          ja: "私は卓球サークルに入りました。",
          grammarRefs: []
        }
      ]
    },
    {
      id: "d2",
      title: "会話二",
      scene: "会社：営業計画について話し合う",
      audioTrack: "assets/audio/166.mp3",
      audioLabel: "Track 166（会話二）",
      roles: ["部长", "石川"],
      lines: [
        {
          id: "d2_1",
          speaker: "部长",
          zh: "你们正在讨论今年的营业计划吗？",
          py: "Nǐmen zhèngzài tǎolùn jīnnián de yíngyè jìhuà ma?",
          ja: "あなたたちはちょうど今年の営業計画を話し合っているところですか。",
          grammarRefs: ["g1"]
        },
        {
          id: "d2_2",
          speaker: "石川",
          zh: "是的，我们看着市场数据在分析呢。今年的业绩很好！",
          py: "Shì de, wǒmen kàn zhe shìchǎng shùjù zài fēnxī ne. Jīnnián de yèjì hěn hǎo!",
          ja: "はい、私たちは市場データを見ながら分析しているところです。今年の業績はとても良いです！",
          grammarRefs: ["g2", "g1"]
        },
        {
          id: "d2_3",
          speaker: "部长",
          zh: "太好了！有好的想法就记下来。",
          py: "Tài hǎo le! Yǒu hǎo de xiǎngfǎ jiù jì xiàlái.",
          ja: "それはよかった！良いアイデアがあったらすぐメモしておいてください。",
          grammarRefs: ["g3"]
        },
        {
          id: "d2_4",
          speaker: "石川",
          zh: "好的。",
          py: "Hǎo de.",
          ja: "かしこまりました。",
          grammarRefs: []
        }
      ]
    }
  ],

  readTranslate: {
    id: "rt1",
    title: "读一读，译一译",
    audioTrack: "assets/audio/165.mp3",
    audioLabel: "Track 165（读一读，译一译）",
    sentences: [
      {
        zh: "一些学生戴着耳机，听着音乐在跳舞。",
        py: "Yìxiē xuéshēng dàizhe ěrjī, tīngzhe yīnyuè zài tiàowǔ.",
        ja: "何人かの学生がイヤホンをつけて、音楽を聴きながら踊っています。",
        grammarRefs: ["g2", "g1"]
      },
      {
        zh: "她们看起来非常有活力。",
        py: "Tāmen kànqǐlái fēicháng yǒu huólì.",
        ja: "彼女たちは見たところ非常に元気があります。",
        grammarRefs: ["g3"]
      },
      {
        zh: "佐藤加入了乒乓球社团。",
        py: "Zuǒténg jiārù le pīngpāngqiú shètuán.",
        ja: "佐藤さんは卓球サークルに入りました。",
        grammarRefs: []
      }
    ]
  },

  grammarPoints: [
    {
      id: "g1",
      number: "1",
      shortTag: "進行表現（正/在/呢）",
      title: "1. 進行表現：正・在・正在・〜呢",
      bunpoRef: "文法篇 第15課 学習ポイント①",
      audioTrack: "assets/audio/169.mp3",
      audioLabel: "Track 169（進行表現）",
      summary: "動作の進行は副詞“正”、“在”、“正在”、文末の“呢”で表します。「ちょうど…している／〜している最中」。否定は“没有”（または“没在”）を使います。",
      formula: "主語 ＋ (正 / 在 / 正在) ＋ 動詞(＋目的語) ＋ (呢)",
      negation: "否定：主語 ＋ 没(有) ＋ (在) ＋ 動詞（× 不在〜）",
      dialogueLinks: [
        { dialogueId: "d1", lineId: "d1_1", label: "会話一：那些学生在干什么？" },
        { dialogueId: "d1", lineId: "d1_2", label: "会話一：她们在跳舞。" },
        { dialogueId: "d2", lineId: "d2_1", label: "会話二：你们正在讨论今年的营业计划吗？" }
      ],
      examples: [
        { zh: "那些学生在干什么？", py: "Nàxiē xuésheng zài gàn shénme?", ja: "あれらの学生たちは何をしていますか。" },
        { zh: "她们在跳舞。", py: "Tāmen zài tiào wǔ.", ja: "彼女たちはダンスしている。" },
        { zh: "她们正在/正/在干什么(呢)？", py: "Tāmen zhèngzài / zhèng / zài gàn shénme (ne)?", ja: "彼女たちは今、何をしていますか。" },
        { zh: "哥哥没在学习，在玩儿呢。", py: "Gēge méi zài xuéxí, zài wánr ne.", ja: "兄は勉強していなくて、遊んでいるよ。" }
      ],
      drill: {
        title: "【即トレ1】日本語訳・中国語表現を確認しよう（⑤は自分の答えも作ろう）",
        items: [
          { zh: "他正在看漫画。", py: "Tā zhèngzài kàn mànhuà.", ja: "彼はちょうど漫画を読んでいるところです。", tip: "正在＋動詞：ちょうど〜している最中" },
          { zh: "弟弟在打游戏。", py: "Dìdi zài dǎ yóuxì.", ja: "弟はゲームをしています。", tip: "ゲームをする＝打游戏" },
          { zh: "他们正视频聊天呢。", py: "Tāmen zhèng shìpín liáotiān ne.", ja: "彼らはちょうどビデオ通話でおしゃべりしているよ。", tip: "正〜呢 の組み合わせ" },
          { zh: "小学生们做广播体操呢。", py: "Xiǎoxuéshēngmen zuò guǎngbō tǐcāo ne.", ja: "小学生たちがラジオ体操をしていますよ。", tip: "文末の“呢”だけでも進行を表せる" },
          { zh: "你在干什么？", py: "Nǐ zài gàn shénme?", ja: "あなたは何をしていますか。（回答例：我在学习汉语呢。／我在听音乐呢。）", tip: "自分の今の行動を「我在〜呢。」で答えてみよう！" }
        ]
      }
    },
    {
      id: "g2",
      number: "2",
      shortTag: "継続・持続（動詞＋着）",
      title: "2. 継続・持続表現：動詞＋“着” zhe",
      bunpoRef: "文法篇 第15課 学習ポイント②",
      audioTrack: "assets/audio/170.mp3",
      audioLabel: "Track 170（動詞＋着）",
      summary: "動詞の直後に軽声の“着 (zhe)”を置き、動作の結果による状態の持続「…ている／…てある」や、付帯状況「…して（…する）／…しながら（…する）」を表します。否定は“没有”を使います。",
      formula: "① 状態の持続：主語 ＋ 動詞＋着(＋目的語)\n② 付帯状況：動詞1＋着(＋目的語) ＋ 動詞2",
      negation: "否定：主語 ＋ 没(有) ＋ 動詞＋着（例：门没关着。）",
      dialogueLinks: [
        { dialogueId: "d1", lineId: "d1_3", label: "会話一：她们戴着耳机，听着音乐在跳呢。" },
        { dialogueId: "d2", lineId: "d2_2", label: "会話二：我们看着市场数据在分析呢。" }
      ],
      examples: [
        { zh: "她们戴着耳机，听着音乐在跳呢。", py: "Tāmen dàizhe ěrjī, tīng zhe yīnyuè zài tiào ne.", ja: "彼女達はイヤホンをつけて、音楽を聴きながら踊っている。" },
        { zh: "门关着，窗户开着。", py: "Mén guānzhe, chuānghu kāizhe.", ja: "ドアが閉まってあり、窓が開いている。" },
        { zh: "一家人吃着饭看电视。", py: "Yìjiārén chī zhe fàn kàn diànshì.", ja: "家族がご飯を食べながらテレビを見ている。" }
      ],
      drill: {
        title: "【即トレ2】中国語を日本語に訳してみよう",
        items: [
          { zh: "别站着，坐着说吧。", py: "Bié zhànzhe, zuòzhe shuō ba.", ja: "立っていないで、座って話しましょう。", tip: "坐着说＝座った状態で話す" },
          { zh: "他们躺着打游戏。", py: "Tāmen tǎngzhe dǎ yóuxì.", ja: "彼らは寝転んでゲームをしている。", tip: "躺着＝横になった状態で" },
          { zh: "他穿着西装，戴着眼镜。", py: "Tā chuānzhe xīzhuāng, dàizhe yǎnjìng.", ja: "彼はスーツを着て、眼鏡をかけている。", tip: "服は“穿”、眼鏡・アクセサリーは“戴”" }
        ]
      }
    },
    {
      id: "g3",
      number: "3",
      shortTag: "方向補語の派生義",
      title: "3. 方向補語の派生義（1）：起来・下来・下去",
      bunpoRef: "文法篇 第15課 学習ポイント③",
      audioTrack: "assets/audio/171.mp3",
      audioLabel: "Track 171（方向補語の派生義）",
      summary: "複合方向補語（起来、上来、下来、下去など）には物理的な移動・方向を表す以外に、評価・記録・継続といった重要な派生義があります。",
      formula: "・知覚動詞＋起来：見た/聞いた印象「〜してみると…そうだ」（看起来 / 听起来）\n・動詞＋下来：固定・保存「〜しておく」（记下来）\n・動詞＋下去：動作の継続「これからも〜し続ける」（住下去）",
      negation: "ポイント：派生義の“起来 / 下来 / 下去”は軽声気味に滑らかにつなげて発音します。",
      dialogueLinks: [
        { dialogueId: "d1", lineId: "d1_4", label: "会話一：她们看起来非常有活力。" },
        { dialogueId: "d2", lineId: "d2_3", label: "会話二：有好的想法就记下来。" }
      ],
      examples: [
        { zh: "她们看起来非常有活力。", py: "Tāmen kànqǐlai fēicháng yǒu huólì.", ja: "彼女たちはとても活力があるように見える。" },
        { zh: "这首歌听起来很熟悉。", py: "Zhè shǒu gē tīng qǐlái hěn shúxī.", ja: "この歌は聞くととてもなじみがある（聞き覚えがある）感じがする。" },
        { zh: "有好的想法就记下来。", py: "Yǒu hǎo de xiǎngfǎ jiù jì xiàlái.", ja: "いい考えがあったら、すぐに書き留めてください（メモしてください）。" },
        { zh: "我想在这里住下去。", py: "Wǒ xiǎng zài zhèlǐ zhù xiàqu.", ja: "私はここに住み続けたいと思う。" }
      ],
      drill: {
        title: "【派生義チェック】日本語に合う方向補語を選んで声に出してみよう",
        items: [
          { zh: "这个菜看起来很好吃。", py: "Zhège cài kànqǐlai hěn hǎochī.", ja: "この料理は見たところとてもおいしそうだ。", tip: "見た目の印象 → 看起来" },
          { zh: "请把电话号码记下来。", py: "Qǐng bǎ diànhuà hàomǎ jì xiàlái.", ja: "電話番号をメモしておいてください。", tip: "書き留めて保存 → 记下来" },
          { zh: "我想把汉语学下去。", py: "Wǒ xiǎng bǎ Hànyǔ xué xiàqu.", ja: "これからも中国語を学び続けたい。", tip: "未来への継続 → 下去" }
        ]
      }
    }
  ],

  vocabAudioTracks: [
    { src: "assets/audio/164.mp3", label: "Track 164 (1-11)" },
    { src: "assets/audio/167.mp3", label: "Track 167 (12-22)" },
    { src: "assets/audio/168.mp3", label: "Track 168 (学習語句)" }
  ],

  pictureCategories: [
    { value: "all", label: "すべて（16枚）" },
    { value: "campus", label: "会話一・キャンパス（3枚）" },
    { value: "office", label: "会話二・会社（2枚）" },
    { value: "action", label: "進行・着の表現（8枚）" },
    { value: "derived", label: "方向補語の派生義（3枚）" }
  ],

  aiPrompts: {
    roleplay: `あなたは中国人大学生の友人（王平）です。私は初級中国語を学ぶ日本の大学生です。
『じわじわ身につく中国語』第15課の復習として、キャンパスでのサークル活動について中国語でロールプレイ会話をしてください。

【ルール】
1. 1回の返答は1〜2文のやさしい中国語（簡体字＋ピンイン＋日本語訳）にしてください。
2. 次の第15課の文法を自然に引き出す質問をしてください：
   ・進行表現（正在 / 在〜呢）
   ・継続表現（动词＋着：戴着耳机、穿着西装 など）
   ・方向補語の派生義（看起来、听起来、记下来 など）
3. 私の中国語に不自然な点があれば、会話のあとに日本語で1行だけやさしくアドバイスしてください。
4. 合計5往復したら、良かった点と改善点をまとめて終了してください。

では、あなたから「那些学生在干什么？」のようにキャンパスで見かけた様子を話題にして話しかけてください！`,
    defaultEssay: "那些学生是舞蹈社团的，在跳舞。她们戴着耳机，听着音乐在跳。她们看起来非常有活力。",
    essayGrammar: "・進行表現（正在 / 在〜呢）\n・継続・持続表現（动词＋着）\n・方向補語の派生義（看起来 / 听起来 / 记下来 / 下去）"
  },

  vocab: [
    // 会話一 (1-11)
    { id: 1, group: "d1", zh: "那些", py: "nàxiē", ja: "あれらの、あそこの（複数）" },
    { id: 2, group: "d1", zh: "干", py: "gàn", ja: "する、やる" },
    { id: 3, group: "d1", zh: "跳舞", py: "tiào wǔ", ja: "踊る、ダンスをする" },
    { id: 4, group: "d1", zh: "戴", py: "dài", ja: "（身に）つける、かける" },
    { id: 5, group: "d1", zh: "着", py: "zhe", ja: "【助】〜している（動作・状態の持続）" },
    { id: 6, group: "d1", zh: "耳机", py: "ěrjī", ja: "イヤホン" },
    { id: 7, group: "d1", zh: "看起来", py: "kànqilai", ja: "見たところ〜そうだ" },
    { id: 8, group: "d1", zh: "活力", py: "huólì", ja: "活力、元気" },
    { id: 9, group: "d1", zh: "加入", py: "jiārù", ja: "加入する、入る" },
    { id: 10, group: "d1", zh: "社团", py: "shètuán", ja: "サークル、団体" },
    { id: 11, group: "d1", zh: "乒乓球", py: "pīngpāngqiú", ja: "卓球" },
    // 会話二 (12-22)
    { id: 12, group: "d2", zh: "正在", py: "zhèngzài", ja: "ちょうど〜している" },
    { id: 13, group: "d2", zh: "讨论", py: "tǎolùn", ja: "討論する、話し合う" },
    { id: 14, group: "d2", zh: "营业", py: "yíngyè", ja: "営業" },
    { id: 15, group: "d2", zh: "计划", py: "jìhuà", ja: "計画" },
    { id: 16, group: "d2", zh: "市场", py: "shìchǎng", ja: "市場、マーケット" },
    { id: 17, group: "d2", zh: "数据", py: "shùjù", ja: "データ" },
    { id: 18, group: "d2", zh: "分析", py: "fēnxī", ja: "分析する" },
    { id: 19, group: "d2", zh: "业绩", py: "yèjì", ja: "業績" },
    { id: 20, group: "d2", zh: "想法", py: "xiǎngfǎ", ja: "考え、アイデア" },
    { id: 21, group: "d2", zh: "记", py: "jì", ja: "記録する、メモする" },
    { id: 22, group: "d2", zh: "下来", py: "xiàlai", ja: "（方向補語）〜しておく（固定・保存）" },
    // 学習ポイント・即トレ語句 (23-38)
    { id: 23, group: "point", zh: "正", py: "zhèng", ja: "ちょうど〜している" },
    { id: 24, group: "point", zh: "漫画", py: "mànhuà", ja: "漫画" },
    { id: 25, group: "point", zh: "游戏", py: "yóuxì", ja: "ゲーム" },
    { id: 26, group: "point", zh: "广播体操", py: "guǎngbō tǐcāo", ja: "ラジオ体操" },
    { id: 27, group: "point", zh: "门", py: "mén", ja: "ドア" },
    { id: 28, group: "point", zh: "关", py: "guān", ja: "閉める、閉まる" },
    { id: 29, group: "point", zh: "窗户", py: "chuānghu", ja: "窓" },
    { id: 30, group: "point", zh: "站", py: "zhàn", ja: "立つ" },
    { id: 31, group: "point", zh: "躺", py: "tǎng", ja: "横になる" },
    { id: 32, group: "point", zh: "穿", py: "chuān", ja: "着る、履く" },
    { id: 33, group: "point", zh: "西装", py: "xīzhuāng", ja: "スーツ" },
    { id: 34, group: "point", zh: "眼镜", py: "yǎnjìng", ja: "眼鏡" },
    { id: 35, group: "point", zh: "首", py: "shǒu", ja: "【量】歌や詩を数える" },
    { id: 36, group: "point", zh: "熟悉", py: "shúxī", ja: "よく知っている、なじみがある" },
    { id: 37, group: "point", zh: "住", py: "zhù", ja: "住む、泊まる" },
    { id: 38, group: "point", zh: "下去", py: "xiàqu", ja: "（方向補語）〜していく（動作の継続）" }
  ],

  /**
   * プロジェクター用『授業で見せる絵』16枚
   * 各カードは高精細カスタムSVGで描画されるため、オフライン・大画面投影でもくっきり鮮明！
   */
  pictureCards: [
    {
      id: "pic_dance",
      category: "campus",
      categoryLabel: "会話一・キャンパス",
      zh: "在跳舞",
      py: "zài tiào wǔ",
      ja: "ダンスをしている",
      sentence: "她们在跳舞。",
      iconKey: "dance"
    },
    {
      id: "pic_earphone",
      category: "campus",
      categoryLabel: "会話一・キャンパス",
      zh: "戴着耳机听音乐",
      py: "dài zhe ěrjī tīng yīnyuè",
      ja: "イヤホンをつけて音楽を聴いている",
      sentence: "她们戴着耳机，听着音乐在跳呢。",
      iconKey: "earphone"
    },
    {
      id: "pic_pingpong",
      category: "campus",
      categoryLabel: "会話一・キャンパス",
      zh: "乒乓球社团",
      py: "pīngpāngqiú shètuán",
      ja: "卓球サークル",
      sentence: "我加入了乒乓球社团。",
      iconKey: "pingpong"
    },
    {
      id: "pic_energy",
      category: "derived",
      categoryLabel: "方向補語の派生義",
      zh: "看起来非常有活力",
      py: "kànqǐlai fēicháng yǒu huólì",
      ja: "見たところとても元気がある",
      sentence: "她们看起来非常有活力。",
      iconKey: "energy"
    },
    {
      id: "pic_meeting",
      category: "office",
      categoryLabel: "会話二・会社",
      zh: "正在讨论营业计划",
      py: "zhèngzài tǎolùn yíngyè jìhuà",
      ja: "ちょうど営業計画を話し合っている",
      sentence: "你们正在讨论今年的营业计划吗？",
      iconKey: "meeting"
    },
    {
      id: "pic_data",
      category: "office",
      categoryLabel: "会話二・会社",
      zh: "看着市场数据在分析",
      py: "kàn zhe shìchǎng shùjù zài fēnxī",
      ja: "市場データを見ながら分析している",
      sentence: "我们看着市场数据在分析呢。",
      iconKey: "data"
    },
    {
      id: "pic_memo",
      category: "derived",
      categoryLabel: "方向補語の派生義",
      zh: "记下来",
      py: "jì xiàlái",
      ja: "書き留める・メモしておく",
      sentence: "有好的想法就记下来。",
      iconKey: "memo"
    },
    {
      id: "pic_manga",
      category: "action",
      categoryLabel: "進行・着の表現",
      zh: "正在看漫画",
      py: "zhèngzài kàn mànhuà",
      ja: "ちょうど漫画を読んでいる",
      sentence: "他正在看漫画。",
      iconKey: "manga"
    },
    {
      id: "pic_game",
      category: "action",
      categoryLabel: "進行・着の表現",
      zh: "在打游戏",
      py: "zài dǎ yóuxì",
      ja: "ゲームをしている",
      sentence: "弟弟在打游戏。",
      iconKey: "game"
    },
    {
      id: "pic_videochat",
      category: "action",
      categoryLabel: "進行・着の表現",
      zh: "正视频聊天呢",
      py: "zhèng shìpín liáotiān ne",
      ja: "ちょうどビデオ通話中だよ",
      sentence: "他们正视频聊天呢。",
      iconKey: "videochat"
    },
    {
      id: "pic_radio",
      category: "action",
      categoryLabel: "進行・着の表現",
      zh: "做广播体操呢",
      py: "zuò guǎngbō tǐcāo ne",
      ja: "ラジオ体操をしている",
      sentence: "小学生们做广播体操呢。",
      iconKey: "radio"
    },
    {
      id: "pic_doorwin",
      category: "action",
      categoryLabel: "進行・着の表現",
      zh: "门关着，窗户开着",
      py: "mén guānzhe, chuānghu kāizhe",
      ja: "ドアが閉まっていて、窓が開いている",
      sentence: "门关着，窗户开着。",
      iconKey: "doorwin"
    },
    {
      id: "pic_eattv",
      category: "action",
      categoryLabel: "進行・着の表現",
      zh: "吃着饭看电视",
      py: "chī zhe fàn kàn diànshì",
      ja: "ご飯を食べながらテレビを見る",
      sentence: "一家人吃着饭看电视。",
      iconKey: "eattv"
    },
    {
      id: "pic_liegame",
      category: "action",
      categoryLabel: "進行・着の表現",
      zh: "躺着打游戏",
      py: "tǎngzhe dǎ yóuxì",
      ja: "寝転んでゲームをしている",
      sentence: "他们躺着打游戏。",
      iconKey: "liegame"
    },
    {
      id: "pic_suit",
      category: "action",
      categoryLabel: "進行・着の表現",
      zh: "穿着西装，戴着眼镜",
      py: "chuānzhe xīzhuāng, dàizhe yǎnjìng",
      ja: "スーツを着て、眼鏡をかけている",
      sentence: "他穿着西装，戴着眼镜。",
      iconKey: "suit"
    },
    {
      id: "pic_song",
      category: "derived",
      categoryLabel: "方向補語の派生義",
      zh: "听起来很熟悉",
      py: "tīng qǐlái hěn shúxī",
      ja: "聞くと聞き覚えがある",
      sentence: "这首歌听起来很熟悉。",
      iconKey: "song"
    }
  ],

  /**
   * 教室TODO：スマホ対応ペアワーク A/Bカード（インフォメーションギャップ）
   */
  pairWork: [
    {
      id: "pw1",
      title: "ペアワーク①：放課後のキャンパス観察",
      subtitle: "隣の席の人と A役／B役に分かれ、空欄（？）を中国語で聞き合って表を完成させよう！",
      targetGrammar: ["〜在干什么？", "他穿着／戴着〜", "他加入了什么社团？"],
      hints: [
        { zh: "王平现在在干什么？", py: "Wáng Píng xiànzài zài gàn shénme?", ja: "王平さんは今何をしていますか。" },
        { zh: "她戴着／穿着什么？", py: "Tā dàizhe / chuānzhe shénme?", ja: "彼女は何をつけて／着ていますか。" },
        { zh: "他加入了什么社团？", py: "Tā jiārù le shénme shètuán?", ja: "彼は何のサークルに入りましたか。" },
        { zh: "他看起来怎么样？", py: "Tā kànqǐlai zěnmeyàng?", ja: "彼は見たところどうですか。" }
      ],
      columns: ["名前", "今していること（在〜呢）", "身につけている物・様子（着）", "所属サークル（加入了〜）"],
      rows: [
        {
          person: "王平（Wáng Píng）",
          doing: { zh: "在看漫画", py: "zài kàn mànhuà", ja: "漫画を読んでいる", visibleTo: "A" },
          wearing: { zh: "戴着眼镜", py: "dàizhe yǎnjìng", ja: "眼鏡をかけている", visibleTo: "B" },
          club: { zh: "乒乓球社团", py: "pīngpāngqiú shètuán", ja: "卓球サークル", visibleTo: "A" }
        },
        {
          person: "佐藤（Zuǒténg）",
          doing: { zh: "在跳舞", py: "zài tiào wǔ", ja: "ダンスをしている", visibleTo: "B" },
          wearing: { zh: "戴着耳机，听着音乐", py: "dàizhe ěrjī, tīngzhe yīnyuè", ja: "イヤホンをつけて音楽を聴いている", visibleTo: "A" },
          club: { zh: "舞蹈社团", py: "wǔdǎo shètuán", ja: "ダンスサークル", visibleTo: "B" }
        },
        {
          person: "田中（Tiánzhōng）",
          doing: { zh: "躺着打游戏", py: "tǎngzhe dǎ yóuxì", ja: "寝転んでゲームをしている", visibleTo: "A" },
          wearing: { zh: "穿着西装", py: "chuānzhe xīzhuāng", ja: "スーツを着ている", visibleTo: "B" },
          club: { zh: "电脑社团", py: "diànnǎo shètuán", ja: "パソコンサークル", visibleTo: "B" }
        },
        {
          person: "李明（Lǐ Míng）",
          doing: { zh: "正视频聊天呢", py: "zhèng shìpín liáotiān ne", ja: "ビデオ通話中", visibleTo: "B" },
          wearing: { zh: "坐着喝茶", py: "zuòzhe hē chá", ja: "座ってお茶を飲んでいる", visibleTo: "A" },
          club: { zh: "音乐社团", py: "yīnyuè shètuán", ja: "音楽サークル", visibleTo: "A" }
        }
      ]
    },
    {
      id: "pw2",
      title: "ペアワーク②：会社ミーティング＆アイデアメモ",
      subtitle: "部長（A役）と社員・石川（B役）になりきって、状況確認とアイデア共有をしよう！",
      targetGrammar: ["你们正在〜吗？", "看着〜在分析呢", "有好的想法就记下来"],
      hints: [
        { zh: "你们正在讨论什么？", py: "Nǐmen zhèngzài tǎolùn shénme?", ja: "何について話し合っているのですか。" },
        { zh: "今年的业绩怎么样？", py: "Jīnnián de yèjì zěnmeyàng?", ja: "今年の業績はどうですか。" },
        { zh: "有好的想法就记下来。", py: "Yǒu hǎo de xiǎngfǎ jiù jì xiàlái.", ja: "良いアイデアがあったらメモしておいて。" }
      ],
      roleCards: {
        A: {
          roleName: "A役：部長（Bùzhǎng）",
          mission: "会議室に入り、部下（B役）に次の3点を中国語で質問し、出てきたアイデアを下のメモ欄に書き留めましょう。",
          checklist: [
            "① 今ちょうど「今年の営業計画」を話し合っているところか確認する（正在讨论〜吗？）",
            "② 今年の業績が良いか悪いか聞く（今年的业绩怎么样？）",
            "③ 相手が出したアイデアを褒めて、「良い考えはメモしておいて」と伝える（太好了！有好的想法就记下来。）"
          ],
          secretInfo: "【部長の心の中】業績が良ければ『太好了！(Tài hǎo le!)』と笑顔で褒めよう！"
        },
        B: {
          roleName: "B役：社員・石川（Shíchuān）",
          mission: "市場データ画面を見ながら、部長（A役）の質問に中国語で答え、最後に自分の新しい営業アイデアを1つ提案しましょう。",
          checklist: [
            "① はい、市場データを見ながら分析しているところです（是的，我们看着市场数据在分析呢。）",
            "② 今年の業績はとても良いです！（今年的业绩很好！）",
            "③ 新しいアイデアを1つ伝える（例：利用社交网站介绍产品／拍中文视频介绍 等）",
            "④ 部長に「メモして」と言われたら『好的。(Hǎo de.)』と答える"
          ],
          secretInfo: "【市場データ極秘メモ】今年の売上：昨年比＋135%！特にSNS動画（视频）を見た若い客が急増中。"
        }
      }
    }
  ],

  /**
   * 発音チェック用：第15課頻出漢字ピンイン辞書（誤認識時の発音フィードバック生成用）
   */
  pinyinMap: {
    "那": "nà", "些": "xiē", "学": "xué", "生": "shēng", "在": "zài", "干": "gàn", "什": "shén", "么": "me",
    "她": "tā", "他": "tā", "们": "men", "跳": "tiào", "舞": "wǔ", "戴": "dài", "带": "dài", "着": "zhe",
    "耳": "ěr", "机": "jī", "听": "tīng", "音": "yīn", "乐": "yuè", "呢": "ne", "看": "kàn", "起": "qǐ",
    "来": "lái", "非": "fēi", "常": "cháng", "有": "yǒu", "活": "huó", "力": "lì", "你": "nǐ", "加": "jiā",
    "入": "rù", "了": "le", "社": "shè", "团": "tuán", "我": "wǒ", "乒": "pīng", "乓": "pāng", "球": "qiú",
    "一": "yī", "佐": "zuǒ", "藤": "téng", "正": "zhèng", "讨": "tǎo", "论": "lùn", "今": "jīn", "年": "nián",
    "的": "de", "营": "yíng", "业": "yè", "计": "jì", "划": "huà", "吗": "ma", "是": "shì", "市": "shì",
    "场": "chǎng", "数": "shù", "据": "jù", "分": "fēn", "析": "xī", "绩": "jì", "很": "hěn", "好": "hǎo",
    "太": "tài", "想": "xiǎng", "法": "fǎ", "就": "jiù", "记": "jì", "下": "xià", "去": "qù", "漫": "màn",
    "画": "huà", "打": "dǎ", "游": "yóu", "戏": "xì", "广": "guǎng", "播": "bō", "体": "tǐ", "操": "cāo",
    "门": "mén", "关": "guān", "窗": "chuāng", "户": "hù", "开": "kāi", "站": "zhàn", "坐": "zuò", "躺": "tǎng",
    "穿": "chuān", "西": "xī", "装": "zhuāng", "眼": "yǎn", "镜": "jìng", "首": "shǒu", "歌": "gē", "熟": "shú",
    "悉": "xī", "住": "zhù", "吃": "chī", "饭": "fàn", "电": "diàn", "视": "shì", "哥": "gē", "弟": "dì",
    "没": "méi", "玩": "wán", "儿": "r", "别": "bié", "说": "shuō", "吧": "ba", "这": "zhè", "里": "lǐ",
    // よくある誤認識漢字の補助辞書
    "哪": "nǎ", "在": "zài", "再": "zài", "看": "kàn", "干": "gàn", "感": "gǎn", "跟": "gēn", "给": "gěi",
    "跳": "tiào", "条": "tiáo", "调": "tiáo", "五": "wǔ", "午": "wǔ", "大": "dà", "代": "dài", "待": "dài",
    "这": "zhè", "者": "zhě", "而": "ér", "二": "èr", "鸡": "jī", "及": "jí", "急": "jí", "记": "jì",
    "停": "tíng", "挺": "tǐng", "因": "yīn", "银": "yín", "月": "yuè", "越": "yuè", "其": "qí", "气": "qì",
    "飞": "fēi", "长": "cháng", "唱": "chàng", "和": "hé", "火": "huǒ", "家": "jiā", "假": "jiǎ",
    "如": "rú", "设": "shè", "色": "sè", "平": "píng", "瓶": "píng", "胖": "pàng", "求": "qiú", "秋": "qiū",
    "真": "zhēn", "争": "zhēng", "整": "zhěng", "到": "dào", "道": "dào", "轮": "lún", "金": "jīn",
    "赢": "yíng", "影": "yǐng", "夜": "yè", "也": "yě", "几": "jǐ", "话": "huà", "花": "huā", "化": "huà",
    "事": "shì", "时": "shí", "十": "shí", "四": "sì", "长": "chǎng", "书": "shū", "树": "shù", "句": "jù",
    "份": "fèn", "粉": "fěn", "西": "xī", "洗": "xǐ", "系": "xì", "喜": "xǐ", "向": "xiàng", "像": "xiàng",
    "发": "fā", "九": "jiǔ", "旧": "jiù", "夏": "xià", "吓": "xià"
  },

  canDoItems: [
    { id: "cd1", text: "「正在／正／在〜呢」を使って、今していることを尋ねたり答えたりできる。" },
    { id: "cd2", text: "「動詞＋着」を使って、身につけている物や「〜しながら」の状態を説明できる。" },
    { id: "cd3", text: "「看起来」「听起来」「记下来」「住下去」などの方向補語の派生義を使い分けられる。" },
    { id: "cd4", text: "自分のサークルや最近の活動について、第15課の表現を使って3文以上で話せる。" }
  ]
};
