/**
 * 『じわじわ身につく中国語』第15課〜第20課 2D Canvas 案内ゲーム 課別データ
 * 共通エンジン js/canvas_game_kit.js から ?lesson=15..20 で読み込まれる
 */
window.JIWA_CANVAS_GAMES = {
  15: {
    lessonNum: 15,
    pageTitle: "第15課 2D『那些学生在干什么？』案内ゲーム",
    bannerTitle: "🏫 キャンパス＆オフィス実況・活動ボード案内",
    subtitle: "学生や同僚の中国語を聞いて、正しい表現・活動ボードへドラッグ（またはボードをタップ）して案内しよう！",
    bgTop: "#f0fdf4",
    bgMid: "#fefce8",
    bgBot: "#ecfeff",
    accentColor: "#1f6141",
    samples: [
      { label: "正在跳舞 (進行)", zh: "那些学生正在跳舞。" },
      { label: "戴着耳机 (持続)", zh: "他戴着耳机听音乐。" },
      { label: "看起来… (派生義)", zh: "他们看起来非常有活力。" },
      { label: "记下来 (派生義)", zh: "请把要点记下来。" }
    ],
    tables: [
      { id: "ing", zh: "進行・在 / 正在", ja: "〜している最中", icon: "🎵", x: 170, y: 195, color: "#0f766e", bg: "#ccfbf1" },
      { id: "zhe", zh: "持続・动词+着", ja: "〜したまま・状態", icon: "🎧", x: 395, y: 195, color: "#2563eb", bg: "#dbeafe" },
      { id: "dir", zh: "方向補語派生", ja: "看起来・记下来", icon: "📝", x: 625, y: 195, color: "#d97706", bg: "#fef3c7" },
      { id: "club", zh: "サークル・会議", ja: "社团・营业计划", icon: "🏓", x: 850, y: 195, color: "#7c3aed", bg: "#ede9fe" }
    ],
    rounds: [
      {
        title: "ラウンド 1：進行表現と状態（基本）",
        timeSec: 42,
        guests: [
          { name: "贝贝", country: "🐼", target: "ing", shirt: "#0f766e", hair: "#1e293b", zh: "那些学生正在跳舞呢。", py: "Nàxiē xuésheng zhèngzài tiàowǔ ne.", ja: "あの学生たちはちょうどダンスをしていますよ。" },
          { name: "加加", country: "🐼", target: "zhe", shirt: "#2563eb", hair: "#334155", zh: "他戴着耳机听音乐。", py: "Tā dàizhe ěrjī tīng yīnyuè.", ja: "彼はイヤホンをつけて音楽を聴いています。" },
          { name: "林明", country: "CN", target: "dir", shirt: "#d97706", hair: "#1e293b", zh: "他们看起来非常有活力。", py: "Tāmen kàn qǐlái fēicháng yǒu huólì.", ja: "彼らは見たところとても元気があります。" }
        ]
      },
      {
        title: "ラウンド 2：オフィス・サークル場面",
        timeSec: 38,
        guests: [
          { name: "佐藤", country: "JP", target: "club", shirt: "#7c3aed", hair: "#3f2718", zh: "我想参加乒乓球社团。", py: "Wǒ xiǎng cānjiā pīngpāngqiú shètuán.", ja: "卓球サークルに参加したいです。" },
          { name: "王丽", country: "CN", target: "ing", shirt: "#059669", hair: "#1e293b", zh: "大家正在讨论营业计划。", py: "Dàjiā zhèngzài tǎolùn yíngyè jìhuà.", ja: "みんなちょうど営業計画を話し合っています。" },
          { name: "陈浩", country: "CN", target: "zhe", shirt: "#3b82f6", hair: "#0f172a", zh: "她看着市场数据在分析。", py: "Tā kànzhe shìchǎng shùjù zài fēnxī.", ja: "彼女は市場データを見ながら分析しています。" }
        ]
      },
      {
        title: "ラウンド 3：総仕上げチャレンジ",
        timeSec: 34,
        guests: [
          { name: "田中", country: "JP", target: "dir", shirt: "#ea580c", hair: "#451a03", zh: "请把重要的话记下来。", py: "Qǐng bǎ zhòngyào de huà jì xiàlái.", ja: "大事な話を書き留めておいてください。" },
          { name: "美咲", country: "JP", target: "ing", shirt: "#14b8a6", hair: "#5c3317", zh: "弟弟正在房间里看漫画。", py: "Dìdi zhèngzài fángjiān lǐ kàn mànhuà.", ja: "弟はちょうど部屋で漫画を読んでいます。" },
          { name: "李雪", country: "CN", target: "club", shirt: "#9333ea", hair: "#1e293b", zh: "下周我们开会讨论新项目。", py: "Xià zhōu wǒmen kāihuì tǎolùn xīn xiàngmù.", ja: "来週、会議を開いて新プロジェクトを話し合います。" }
        ]
      }
    ]
  },

  16: {
    lessonNum: 16,
    pageTitle: "第16課 2D『你看得懂吗？』可能補語仕分けゲーム",
    bannerTitle: "🔍 可能補語（〜できる／できない）仕分けセンター",
    subtitle: "会話の中国語を聞いて、どのタイプの可能補語かを聞き取り、正しいボードへ案内しよう！",
    bgTop: "#eff6ff",
    bgMid: "#f0fdf4",
    bgBot: "#fefce8",
    accentColor: "#1d4ed8",
    samples: [
      { label: "看得懂 / 听不懂", zh: "这篇文章我看不懂。" },
      { label: "来得及 / 来不及", zh: "快点儿，不然来不及了！" },
      { label: "做得完 / 起不来", zh: "今天的作业我做得完。" },
      { label: "买不起 / 吃不了", zh: "太贵了，我买不起。" }
    ],
    tables: [
      { id: "sense", zh: "見る・聞く（懂）", ja: "看得懂・听不懂", icon: "👀", x: 170, y: 195, color: "#2563eb", bg: "#dbeafe" },
      { id: "time", zh: "時間・間に合う", ja: "来不及・回得来", icon: "⏱️", x: 395, y: 195, color: "#0f766e", bg: "#ccfbf1" },
      { id: "finish", zh: "完了・起きる", ja: "做得完・起不来", icon: "💪", x: 625, y: 195, color: "#d97706", bg: "#fef3c7" },
      { id: "limit", zh: "無理・限界", ja: "买不起・吃不了", icon: "💰", x: 850, y: 195, color: "#e11d48", bg: "#ffe4e6" }
    ],
    rounds: [
      {
        title: "ラウンド 1：基本の可能補語",
        timeSec: 42,
        guests: [
          { name: "贝贝", country: "🐼", target: "sense", shirt: "#2563eb", hair: "#1e293b", zh: "这本中文书你看得懂吗？", py: "Zhè běn Zhōngwén shū nǐ kàn de dǒng ma?", ja: "この中国語の本は読んで分かりますか？" },
          { name: "加加", country: "🐼", target: "time", shirt: "#0f766e", hair: "#334155", zh: "快走吧，不然来不及了！", py: "Kuài zǒu ba, bùrán lái bu jí le!", ja: "急いで行こう、さもないと間に合わないよ！" },
          { name: "佐藤", country: "JP", target: "finish", shirt: "#d97706", hair: "#3f2718", zh: "今天的报告我做得完。", py: "Jīntiān de bàogào wǒ zuò de wán.", ja: "今日のレポートはやり終えられます。" }
        ]
      },
      {
        title: "ラウンド 2：日常の「できない！」",
        timeSec: 38,
        guests: [
          { name: "林明", country: "CN", target: "limit", shirt: "#e11d48", hair: "#1e293b", zh: "这个包太贵了，我买不起。", py: "Zhège bāo tài guì le, wǒ mǎi bu qǐ.", ja: "このバッグは高すぎて買えません。" },
          { name: "美咲", country: "JP", target: "sense", shirt: "#3b82f6", hair: "#5c3317", zh: "说得太快，我听不懂。", py: "Shuō de tài kuài, wǒ tīng bu dǒng.", ja: "話すのが速すぎて聞き取れません。" },
          { name: "田中", country: "JP", target: "finish", shirt: "#ea580c", hair: "#451a03", zh: "明天太早了，我起不来。", py: "Míngtiān tài zǎo le, wǒ qǐ bu lái.", ja: "明日は早すぎて起きられません。" }
        ]
      },
      {
        title: "ラウンド 3：実戦リスニング",
        timeSec: 34,
        guests: [
          { name: "王丽", country: "CN", target: "time", shirt: "#059669", hair: "#1e293b", zh: "坐新干线，当天回得来。", py: "Zuò xīngànxiàn, dàngtiān huí de lái.", ja: "新幹線に乗れば、その日のうちに帰って来られます。" },
          { name: "陈浩", country: "CN", target: "limit", shirt: "#be123c", hair: "#0f172a", zh: "菜太多了，我们吃不了。", py: "Cài tài duō le, wǒmen chī bu liǎo.", ja: "料理が多すぎて、私たちは食べきれません。" },
          { name: "李雪", country: "CN", target: "sense", shirt: "#1d4ed8", hair: "#1e293b", zh: "慢一点儿说，我听得懂。", py: "Màn yìdiǎnr shuō, wǒ tīng de dǒng.", ja: "もう少しゆっくり話してもらえれば聞き取れます。" }
        ]
      }
    ]
  },

  17: {
    lessonNum: 17,
    pageTitle: "第17課 2D『这里越来越有名了』人気スポット案内ゲーム",
    bannerTitle: "🏮 人気スポット＆存現文・変化表現ボード案内",
    subtitle: "街の話題やSNSの中国語を聞いて、当てはまる文型ボードへ案内しよう！",
    bgTop: "#fff7ed",
    bgMid: "#f0fdf4",
    bgBot: "#fef2f2",
    accentColor: "#c2410c",
    samples: [
      { label: "放着 / 坐着 (存現文)", zh: "桌子上放着一张火锅广告。" },
      { label: "越来越 / 越…越…", zh: "这里越来越有名了。" },
      { label: "随着… (〜につれて)", zh: "随着社交网站的介绍，客人变多了。" },
      { label: "送了我两张… (二重目的語)", zh: "店员送了我两张优惠券。" }
    ],
    tables: [
      { id: "exist", zh: "存現文・放着/坐着", ja: "〜が置いてある・いる", icon: "🏮", x: 170, y: 195, color: "#ea580c", bg: "#ffedd5" },
      { id: "more", zh: "越来越・越…越…", ja: "ますます・〜ほど", icon: "📈", x: 395, y: 195, color: "#0f766e", bg: "#ccfbf1" },
      { id: "sns", zh: "随着・SNS動画", ja: "〜につれて・字幕", icon: "📱", x: 625, y: 195, color: "#2563eb", bg: "#dbeafe" },
      { id: "gift", zh: "送る・クーポン", ja: "二重目的語・优惠券", icon: "🎁", x: 850, y: 195, color: "#9333ea", bg: "#f3e8ff" }
    ],
    rounds: [
      {
        title: "ラウンド 1：存現文と変化表現",
        timeSec: 42,
        guests: [
          { name: "贝贝", country: "🐼", target: "exist", shirt: "#ea580c", hair: "#1e293b", zh: "这家店来了很多游客。", py: "Zhè jiā diàn lái le hěn duō yóukè.", ja: "この店に観光客がたくさん来ました。" },
          { name: "加加", country: "🐼", target: "more", shirt: "#0f766e", hair: "#334155", zh: "这里越来越有名了。", py: "Zhèlǐ yuèláiyuè yǒumíng le.", ja: "ここはますます有名になっています。" },
          { name: "王丽", country: "CN", target: "gift", shirt: "#9333ea", hair: "#1e293b", zh: "朋友送了我两张优惠券。", py: "Péngyou sòng le wǒ liǎng zhāng yōuhuìquàn.", ja: "友達が私にクーポン券を2枚くれました。" }
        ]
      },
      {
        title: "ラウンド 2：SNS紹介とお店の様子",
        timeSec: 38,
        guests: [
          { name: "林明", country: "CN", target: "sns", shirt: "#2563eb", hair: "#1e293b", zh: "随着社交网站的介绍，人气很高。", py: "Suízhe shèjiāo wǎngzhàn de jièshào, rénqì hěn gāo.", ja: "SNSでの紹介につれて、とても人気が高いです。" },
          { name: "佐藤", country: "JP", target: "exist", shirt: "#d97706", hair: "#3f2718", zh: "桌子上放着一张火锅广告。", py: "Zhuōzi shàng fàngzhe yì zhāng huǒguō guǎnggào.", ja: "机の上に火鍋の広告が1枚置いてあります。" },
          { name: "美咲", country: "JP", target: "more", shirt: "#059669", hair: "#5c3317", zh: "时间越晚，店里的人越多。", py: "Shíjiān yuè wǎn, diàn lǐ de rén yuè duō.", ja: "時間が遅くなるほど、お店の人が多くなります。" }
        ]
      },
      {
        title: "ラウンド 3：総まとめリスニング",
        timeSec: 34,
        guests: [
          { name: "陈浩", country: "CN", target: "sns", shirt: "#1d4ed8", hair: "#0f172a", zh: "我们拍个视频，加上中英文字幕吧。", py: "Wǒmen pāi ge shìpín, jiā shàng Zhōng-Yīngwén zìmù ba.", ja: "動画を撮って、中英字幕を付けましょう。" },
          { name: "田中", country: "JP", target: "exist", shirt: "#c2410c", hair: "#451a03", zh: "体育馆里坐着很多学生。", py: "Tǐyùguǎn lǐ zuòzhe hěn duō xuésheng.", ja: "体育館の中に大勢の学生が座っています。" },
          { name: "李雪", country: "CN", target: "gift", shirt: "#7c3aed", hair: "#1e293b", zh: "老板给了我们一张地图。", py: "Lǎobǎn gěi le wǒmen yì zhāng dìtú.", ja: "店主が私たちに地図を1枚くれました。" }
        ]
      }
    ]
  },

  18: {
    lessonNum: 18,
    pageTitle: "第18課 2D『今天比昨天冷』冬の天気・比較案内ゲーム",
    bannerTitle: "❄️ 冬の天気・比較文＆防寒ステーション案内",
    subtitle: "冬や天気についての中国語を聞いて、正しい比較表現・冬支度ボードへ案内しよう！",
    bgTop: "#ecfeff",
    bgMid: "#eff6ff",
    bgBot: "#f0fdf4",
    accentColor: "#0369a1",
    samples: [
      { label: "今天比昨天冷 (比)", zh: "今天气温比昨天低五度。" },
      { label: "跟去年一样 (同等)", zh: "今年跟去年一样雪很多。" },
      { label: "大衣・羽绒服 (防寒)", zh: "太冷了，穿一件羽绒服吧。" },
      { label: "一到冬天就… (一…就…)", zh: "一到冬天就容易感冒。" }
    ],
    tables: [
      { id: "bi", zh: "比較・比", ja: "AはBより〜だ", icon: "🌡️", x: 170, y: 195, color: "#0284c7", bg: "#e0f2fe" },
      { id: "same", zh: "同等・跟…一样", ja: "〜と同じく…", icon: "❄️", x: 395, y: 195, color: "#4f46e5", bg: "#e0e7ff" },
      { id: "wear", zh: "冬服・防寒着", ja: "大衣・围巾・羽绒服", icon: "🧥", x: 625, y: 195, color: "#d97706", bg: "#fef3c7" },
      { id: "care", zh: "一…就…・予防", ja: "感冒・洗手漱口", icon: "😷", x: 850, y: 195, color: "#0f766e", bg: "#ccfbf1" }
    ],
    rounds: [
      {
        title: "ラウンド 1：比較文と防寒着",
        timeSec: 42,
        guests: [
          { name: "贝贝", country: "🐼", target: "bi", shirt: "#0284c7", hair: "#1e293b", zh: "今天的气温比昨天低五度。", py: "Jīntiān de qìwēn bǐ zuótiān dī wǔ dù.", ja: "今日の気温は昨日より5度低いです。" },
          { name: "加加", country: "🐼", target: "same", shirt: "#4f46e5", hair: "#334155", zh: "今年跟去年一样，雪很多。", py: "Jīnnián gēn qùnián yíyàng, xuě hěn duō.", ja: "今年は去年と同じく、雪が多いです。" },
          { name: "美咲", country: "JP", target: "wear", shirt: "#d97706", hair: "#5c3317", zh: "出门的时候戴上围巾和手套吧。", py: "Chūmén de shíhou dài shàng wéijīn hé shǒutào ba.", ja: "出かけるときにマフラーと手袋を着けましょう。" }
        ]
      },
      {
        title: "ラウンド 2：風邪予防とスキー計画",
        timeSec: 38,
        guests: [
          { name: "佐藤", country: "JP", target: "care", shirt: "#0f766e", hair: "#3f2718", zh: "我一到冬天就容易感冒。", py: "Wǒ yí dào dōngtiān jiù róngyì gǎnmào.", ja: "私は冬になるとすぐ風邪をひきやすいです。" },
          { name: "王丽", country: "CN", target: "wear", shirt: "#ea580c", hair: "#1e293b", zh: "我想买一件暖和的羽绒服。", py: "Wǒ xiǎng mǎi yí jiàn nuǎnhuo de yǔróngfú.", ja: "暖かいダウンジャケットを1着買いたいです。" },
          { name: "林明", country: "CN", target: "bi", shirt: "#0369a1", hair: "#1e293b", zh: "北海道比东京冷得多。", py: "Běihǎidào bǐ Dōngjīng lěng de duō.", ja: "北海道は東京よりずっと寒いです。" }
        ]
      },
      {
        title: "ラウンド 3：冬の総復習",
        timeSec: 34,
        guests: [
          { name: "田中", country: "JP", target: "care", shirt: "#059669", hair: "#451a03", zh: "一回家就要洗手和漱口。", py: "Yì huíjiā jiù yào xǐshǒu hé shùkǒu.", ja: "家に帰ったらすぐ手洗いとうがいをしましょう。" },
          { name: "陈浩", country: "CN", target: "same", shirt: "#4338ca", hair: "#0f172a", zh: "他滑雪滑得跟专业选手一样好。", py: "Tā huáxuě huá de gēn zhuānyè xuǎnshǒu yíyàng hǎo.", ja: "彼はプロ選手と同じくらいスキーが上手です。" },
          { name: "李雪", country: "CN", target: "wear", shirt: "#b45309", hair: "#1e293b", zh: "这件大衣很适合冬天穿。", py: "Zhè jiàn dàyī hěn shìhé dōngtiān chuān.", ja: "このコートは冬に着るのにぴったりです。" }
        ]
      }
    ]
  },

  19: {
    lessonNum: 19,
    pageTitle: "第19課 2D『被・把構文』マスター案内ゲーム",
    bannerTitle: "👏 受け身（被）＆処置（把）構文仕分けステージ",
    subtitle: "発表や日常の中国語を聞いて、「被構文」「把構文」「不是…而是…」を見分けよう！",
    bgTop: "#fdf2f8",
    bgMid: "#fff7ed",
    bgBot: "#f0fdf4",
    accentColor: "#be185d",
    samples: [
      { label: "被老师表扬了 (被)", zh: "我的发表被老师表扬了！" },
      { label: "把书复习一遍 (把)", zh: "我把参考书复习了一遍。" },
      { label: "不是…而是…", zh: "这不是纸质书，而是电子版。" },
      { label: "被选为优秀产品", zh: "这个产品被选为年度优秀产品。" }
    ],
    tables: [
      { id: "bei", zh: "受け身・被構文", ja: "〜された（表扬/选为）", icon: "👏", x: 170, y: 195, color: "#db2777", bg: "#fce7f3" },
      { id: "ba", zh: "処置・把構文", ja: "〜を…した（打扫/复习）", icon: "🧹", x: 395, y: 195, color: "#0f766e", bg: "#ccfbf1" },
      { id: "notbut", zh: "不是…而是…", ja: "AではなくBだ", icon: "📱", x: 625, y: 195, color: "#2563eb", bg: "#dbeafe" },
      { id: "err", zh: "ミス・提出（把）", ja: "写错了・交上来", icon: "📄", x: 850, y: 195, color: "#d97706", bg: "#fef3c7" }
    ],
    rounds: [
      {
        title: "ラウンド 1：被構文と把構文の見分け",
        timeSec: 42,
        guests: [
          { name: "贝贝", country: "🐼", target: "bei", shirt: "#db2777", hair: "#1e293b", zh: "我的发表被老师表扬了！", py: "Wǒ de fābiǎo bèi lǎoshī biǎoyáng le!", ja: "私の発表、先生に褒められました！" },
          { name: "加加", country: "🐼", target: "ba", shirt: "#0f766e", hair: "#334155", zh: "我把参考书复习了一遍。", py: "Wǒ bǎ cānkǎoshū fùxí le yí biàn.", ja: "参考書を一通り復習しました。" },
          { name: "佐藤", country: "JP", target: "notbut", shirt: "#2563eb", hair: "#3f2718", zh: "这不是纸质书，而是电子版。", py: "Zhè bú shì zhǐzhìshū, érshì diànzǐbǎn.", ja: "これは紙の本ではなく、電子版です。" }
        ]
      },
      {
        title: "ラウンド 2：会社・教室でのやり取り",
        timeSec: 38,
        guests: [
          { name: "王丽", country: "CN", target: "bei", shirt: "#be185d", hair: "#1e293b", zh: "这个商品被选为年度优秀产品。", py: "Zhège shāngpǐn bèi xuǎn wéi niándù yōuxiù chǎnpǐn.", ja: "この商品は年間優秀製品に選ばれました。" },
          { name: "林明", country: "CN", target: "ba", shirt: "#059669", hair: "#1e293b", zh: "我已经把房间打扫干净了。", py: "Wǒ yǐjīng bǎ fángjiān dǎsǎo gānjìng le.", ja: "私はもう部屋をきれいに掃除しました。" },
          { name: "田中", country: "JP", target: "err", shirt: "#d97706", hair: "#451a03", zh: "糟糕，我把日期写错了！", py: "Zāogāo, wǒ bǎ rìqī xiě cuò le!", ja: "しまった、日付を書き間違えました！" }
        ]
      },
      {
        title: "ラウンド 3：実戦スピードチャレンジ",
        timeSec: 34,
        guests: [
          { name: "美咲", country: "JP", target: "err", shirt: "#ea580c", hair: "#5c3317", zh: "请大家把考试卷交上来。", py: "Qǐng dàjiā bǎ kǎoshìjuàn jiāo shànglái.", ja: "皆さん、答案用紙を提出してください。" },
          { name: "陈浩", country: "CN", target: "ba", shirt: "#0d9488", hair: "#0f172a", zh: "请把好消息发到公司群里。", py: "Qǐng bǎ hǎo xiāoxi fā dào gōngsī qún lǐ.", ja: "良い知らせを社内グループに送ってください。" },
          { name: "李雪", country: "CN", target: "notbut", shirt: "#1d4ed8", hair: "#1e293b", zh: "成功不是偶然的，而是努力的结果。", py: "Chénggōng bú shì ǒurán de, érshì nǔlì de jiéguǒ.", ja: "成功は偶然ではなく、努力の結果です。" }
        ]
      }
    ]
  },

  20: {
    lessonNum: 20,
    pageTitle: "第20課 2D『祝我们学业有成！』修了パーティー案内ゲーム",
    bannerTitle: "🎓 修了パーティー：比喩・使役・祝福ボード案内",
    subtitle: "最終課のまとめ！比喩（好像…一样）・使役（让/使）・祝福（祝…）を聞き分けて案内しよう！",
    bgTop: "#fefce8",
    bgMid: "#f0fdf4",
    bgBot: "#fdf2f8",
    accentColor: "#15803d",
    samples: [
      { label: "好像…一样 (比喩)", zh: "你的发音好像中国人一样。" },
      { label: "让 / 使 (使役)", zh: "你的夸奖让我更有自信。" },
      { label: "祝我们… (祝福)", zh: "祝我们学业有成，友谊长存！" },
      { label: "去冲绳出差", zh: "公司派我去冲绳出差。" }
    ],
    tables: [
      { id: "like", zh: "比喩・好像…一样", ja: "まるで〜のようだ", icon: "✨", x: 170, y: 195, color: "#7c3aed", bg: "#ede9fe" },
      { id: "make", zh: "使役・让 / 使", ja: "〜に…させる", icon: "💪", x: 395, y: 195, color: "#0f766e", bg: "#ccfbf1" },
      { id: "wish", zh: "祝福・祝…", ja: "学业有成・一路平安", icon: "🎉", x: 625, y: 195, color: "#ea580c", bg: "#ffedd5" },
      { id: "trip", zh: "交流・出張", ja: "进步很大・冲绳出差", icon: "✈️", x: 850, y: 195, color: "#2563eb", bg: "#dbeafe" }
    ],
    rounds: [
      {
        title: "ラウンド 1：比喩・使役・祝福の基本",
        timeSec: 42,
        guests: [
          { name: "贝贝", country: "🐼", target: "like", shirt: "#7c3aed", hair: "#1e293b", zh: "你的发音好像中国人一样标准。", py: "Nǐ de fāyīn hǎoxiàng Zhōngguórén yíyàng biāozhǔn.", ja: "あなたの発音はまるで中国人のように正確です。" },
          { name: "加加", country: "🐼", target: "make", shirt: "#0f766e", hair: "#334155", zh: "大家的夸奖让我更有自信。", py: "Dàjiā de kuājiǎng ràng wǒ gèng yǒu zìxìn.", ja: "みんなの褒め言葉が私にもっと自信をくれました。" },
          { name: "王丽", country: "CN", target: "wish", shirt: "#ea580c", hair: "#1e293b", zh: "祝我们学业有成！", py: "Zhù wǒmen xuéyè yǒuchéng!", ja: "私たちの学業が成就しますように！" }
        ]
      },
      {
        title: "ラウンド 2：交流と旅立ち",
        timeSec: 38,
        guests: [
          { name: "佐藤", country: "JP", target: "trip", shirt: "#2563eb", hair: "#3f2718", zh: "下个月公司让我去冲绳出差。", py: "Xià ge yuè gōngsī ràng wǒ qù Chōngshéng chūchāi.", ja: "来月、会社から沖縄へ出張に行かせてもらいます。" },
          { name: "林明", country: "CN", target: "like", shirt: "#9333ea", hair: "#1e293b", zh: "你的笑容好像太阳一样温暖。", py: "Nǐ de xiàoróng hǎoxiàng tàiyáng yíyàng wēnnuǎn.", ja: "あなたの笑顔は太陽のように温かいです。" },
          { name: "美咲", country: "JP", target: "wish", shirt: "#d97706", hair: "#5c3317", zh: "祝你一路平安，顺顺利利！", py: "Zhù nǐ yílù píng'ān, shùnshùn-lìlì!", ja: "道中ご無事で、すべて順調でありますように！" }
        ]
      },
      {
        title: "ラウンド 3：グランドフィナーレ",
        timeSec: 34,
        guests: [
          { name: "陈浩", country: "CN", target: "make", shirt: "#059669", hair: "#0f172a", zh: "这次交流使我们进步很大。", py: "Zhè cì jiāoliú shǐ wǒmen jìnbù hěn dà.", ja: "今回の交流によって私たちは大きく進歩しました。" },
          { name: "田中", country: "JP", target: "wish", shirt: "#c2410c", hair: "#451a03", zh: "祝我们友谊长存，干杯！", py: "Zhù wǒmen yǒuyì chángcún, gānbēi!", ja: "私たちの友情がいつまでも続きますように、乾杯！" },
          { name: "李雪", country: "CN", target: "trip", shirt: "#1d4ed8", hair: "#1e293b", zh: "希望以后还能一起交流学习。", py: "Xīwàng yǐhòu hái néng yìqǐ jiāoliú xuéxí.", ja: "これからも一緒に交流して学べることを願っています。" }
        ]
      }
    ]
  }
};
