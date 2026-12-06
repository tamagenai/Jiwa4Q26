/**
 * プロジェクター用『授業で見せる絵』高精細SVGイラスト集（第16課〜第20課・全60種）
 * ベクター描画＋鮮やかなイラスト構成で教室後方の席からも直感的に状況がわかります。
 */
(function () {
  "use strict";

  function sceneCard(bg, accent, emojiMain, subEmoji, badge, captionHint, decorType) {
    let decor = "";
    if (decorType === "waves") {
      decor = `<path d="M0 124 Q60 106 120 124 T240 124 L240 160 L0 160 Z" fill="${accent}" opacity="0.16"/>`;
    } else if (decorType === "dots") {
      decor = `<circle cx="32" cy="30" r="18" fill="${accent}" opacity="0.14"/>
               <circle cx="208" cy="130" r="24" fill="${accent}" opacity="0.14"/>`;
    } else if (decorType === "frame") {
      decor = `<rect x="14" y="14" width="212" height="132" rx="12" fill="none" stroke="${accent}" stroke-width="2.5" stroke-dasharray="6,5" opacity="0.35"/>`;
    } else {
      decor = `<ellipse cx="120" cy="138" rx="74" ry="10" fill="${accent}" opacity="0.16"/>`;
    }

    const badgeSvg = badge
      ? `<rect x="14" y="14" width="${Math.max(54, badge.length * 13 + 18)}" height="24" rx="12" fill="${accent}"/>
         <text x="23" y="30" font-size="11.5" font-weight="800" fill="#FFFFFF" font-family="Noto Sans JP, sans-serif">${badge}</text>`
      : "";

    const subSvg = subEmoji
      ? `<circle cx="176" cy="52" r="24" fill="#FFFFFF" stroke="${accent}" stroke-width="2.5"/>
         <text x="176" y="61" text-anchor="middle" font-size="26">${subEmoji}</text>`
      : "";

    const hintSvg = captionHint
      ? `<rect x="52" y="124" width="136" height="24" rx="12" fill="#FFFFFF" opacity="0.92"/>
         <text x="120" y="140" text-anchor="middle" font-size="12" font-weight="800" fill="${accent}" font-family="Noto Sans JP, sans-serif">${captionHint}</text>`
      : "";

    return `
      <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
        <rect width="240" height="160" rx="16" fill="${bg}"/>
        ${decor}
        ${badgeSvg}
        <circle cx="110" cy="78" r="42" fill="#FFFFFF" opacity="0.92"/>
        <text x="110" y="96" text-anchor="middle" font-size="54">${emojiMain}</text>
        ${subSvg}
        ${hintSvg}
      </svg>`;
  }

  const L16_20_ICONS = {
    // ===== 第16課（可能補語・才/就・AI・不但…而且…）=====
    l16_read: sceneCard("#EEF2FF", "#4F46E5", "📖", "❓", "可能補語", "読んで分かる？", "dots"),
    l16_listen: sceneCard("#E0F2FE", "#0284C7", "🎧", "⭕", "可能補語", "聞き取れる？", "waves"),
    l16_finish: sceneCard("#ECFDF5", "#059669", "📋", "✅", "可能補語", "今日中に完了？", "frame"),
    l16_clock: sceneCard("#FEF2F2", "#DC2626", "⏰", "🏃", "来得及/不及", "間に合う？", "dots"),
    l16_wakeup: sceneCard("#FFF7ED", "#EA580C", "🛏️", "🕔", "5:00 AM", "起きられない！", "waves"),
    l16_train: sceneCard("#EFF6FF", "#2563EB", "🚅", "🏠", "新幹線", "当日帰れる！", "waves"),
    l16_house: sceneCard("#FEFCE8", "#CA8A04", "🏠", "💸", "太贵了", "高くて買えない", "dots"),
    l16_eat: sceneCard("#FFF1F2", "#E11D48", "🍱", "😵", "太多了", "食べきれない！", "frame"),
    l16_study: sceneCard("#F5F3FF", "#7C3AED", "📚", "💡", "1日復習→才", "やっと分かった", "dots"),
    l16_ai: sceneCard("#ECFEFF", "#0891B2", "🤖", "⚡", "AI活用", "効率アップ！", "frame"),
    l16_lang: sceneCard("#F0FDF4", "#16A34A", "🗣️", "🌐", "不但…而且…", "中国語＋スペイン語", "dots"),
    l16_humble: sceneCard("#FFF7ED", "#D97706", "🙇", "✨", "謙遜表現", "いえいえまだまだ", "waves"),

    // ===== 第17課（存現文・随着・越来越・因为所以・二重目的語）=====
    l17_tourists: sceneCard("#FFF7ED", "#EA580C", "🏪", "🧳", "存現文", "観光客がいっぱい", "dots"),
    l17_sns: sceneCard("#EEF2FF", "#4F46E5", "📱", "📈", "随着〜", "SNSで有名に！", "waves"),
    l17_popular: sceneCard("#FFF1F2", "#E11D48", "⭐", "❤️", "因为…所以…", "特色あり→大人気", "dots"),
    l17_video: sceneCard("#ECFEFF", "#0284C7", "🎬", "🔤", "動画撮影", "中英字幕つき！", "frame"),
    l17_hotpot: sceneCard("#FEF2F2", "#DC2626", "🍲", "📄", "存現文", "机の上に火鍋広告", "waves"),
    l17_coupon: sceneCard("#FEFCE8", "#CA8A04", "🎟️", "🎁", "二重目的語", "割引券を2枚！", "frame"),
    l17_crowd: sceneCard("#F5F3FF", "#7C3AED", "🌙", "👥", "越X越Y", "遅いほど人が多い", "dots"),
    l17_gym: sceneCard("#ECFDF5", "#059669", "🏟️", "🧑‍🎓", "存現文", "体育館に大勢の学生", "waves"),
    l17_autumn: sceneCard("#FFF7ED", "#C2410C", "🍁", "🍂", "随着〜", "寒くなり紅葉に", "dots"),
    l17_tech: sceneCard("#EFF6FF", "#2563EB", "💻", "🚀", "随着〜", "技術進歩で便利に", "frame"),
    l17_exchange: sceneCard("#F0FDF4", "#15803D", "🤝", "💬", "二重目的語", "日中お互いに学習", "dots"),
    l17_gift: sceneCard("#FDF2F8", "#DB2777", "🎄", "🎁", "二重目的語", "クリスマス贈物", "waves"),

    // ===== 第18課（比較・跟一样・除了以外・一就）=====
    l18_temp: sceneCard("#EFF6FF", "#1D4ED8", "🌡️", "❄️", "比(-5℃)", "昨日より5度低い", "waves"),
    l18_coat: sceneCard("#FEF3C7", "#B45309", "🧥", "🛍️", "一件", "コートを1着", "dots"),
    l18_scarf: sceneCard("#FFF1F2", "#E11D48", "🧣", "🧤", "除了…还…", "マフラーと手袋も", "frame"),
    l18_down: sceneCard("#E0F2FE", "#0369A1", "🦺", "❄️", "一件", "ダウンジャケット", "dots"),
    l18_snow: sceneCard("#F0F9FF", "#0284C7", "⛄", "❄️", "跟〜一样", "去年と同じく大雪", "waves"),
    l18_ski: sceneCard("#ECFEFF", "#0891B2", "⛷️", "🏔️", "冬の楽しみ", "スキー場へ！", "waves"),
    l18_cold: sceneCard("#FEF2F2", "#DC2626", "🤧", "😷", "一〜就〜", "冬は風邪に注意", "dots"),
    l18_wash: sceneCard("#ECFDF5", "#059669", "🧼", "🚰", "除了…也…", "手洗いとうがい", "frame"),
    l18_cafeteria: sceneCard("#FFF7ED", "#EA580C", "🔔", "🍛", "一〜就〜", "授業後すぐ食堂", "dots"),
    l18_sleep: sceneCard("#EEF2FF", "#4338CA", "🏠", "😴", "一〜就〜", "帰宅後すぐ寝る", "waves"),
    l18_map: sceneCard("#F0F9FF", "#2563EB", "🗾", "❄️", "比(-10℃)", "北海道 vs 金沢", "frame"),
    l18_app: sceneCard("#F5F3FF", "#7C3AED", "📲", "⚙️", "比", "こっちが複雑…", "dots"),

    // ===== 第19課（把構文・被構文・不是而是）=====
    l19_praise: sceneCard("#FEFCE8", "#CA8A04", "🎤", "👏", "被構文", "先生に褒められた！", "dots"),
    l19_review: sceneCard("#EFF6FF", "#2563EB", "📘", "🔁", "把構文", "参考書を一通り復習", "frame"),
    l19_ebook: sceneCard("#ECFEFF", "#0891B2", "📱", "📚", "不是…而是…", "紙でなく電子版！", "dots"),
    l19_award: sceneCard("#FFF7ED", "#D97706", "🏆", "✨", "被構文", "年間優秀製品！", "waves"),
    l19_chat: sceneCard("#ECFDF5", "#059669", "💬", "📢", "把構文", "社内グループへ送信", "dots"),
    l19_clean: sceneCard("#F0FDF4", "#16A34A", "🧹", "✨", "把構文", "部屋をきれいに掃除", "waves"),
    l19_date: sceneCard("#FEF2F2", "#DC2626", "📅", "✏️", "把構文", "日付を書き間違い", "frame"),
    l19_submit: sceneCard("#EEF2FF", "#4F46E5", "📝", "⬆️", "把構文", "答案用紙を提出", "dots"),
    l19_cake: sceneCard("#FFF1F2", "#E11D48", "🍰", "😋", "被構文", "弟に食べられた！", "dots"),
    l19_bear: sceneCard("#FEF3C7", "#92400E", "🐻", "🤫", "没被〜", "熊に気付かれず", "waves"),
    l19_eco: sceneCard("#ECFDF5", "#15803D", "🌍", "🌱", "不是…而是…", "今から環境保護", "waves"),
    l19_exp: sceneCard("#F5F3FF", "#7C3AED", "💡", "🚀", "不是…而是…", "失敗でなく経験！", "frame"),

    // ===== 第20課（好像一样・使役・祝・正月と春節）=====
    l20_pronounce: sceneCard("#FFF7ED", "#EA580C", "🗣️", "🌟", "好像〜一样", "発音が中国人のよう", "dots"),
    l20_confident: sceneCard("#FEFCE8", "#CA8A04", "😊", "💪", "使役：让", "褒められ自信アップ", "waves"),
    l20_growth: sceneCard("#ECFDF5", "#059669", "📈", "🤝", "使役：使", "交流で大きく成長", "dots"),
    l20_okinawa: sceneCard("#E0F2FE", "#0284C7", "✈️", "🌺", "使役：让", "沖縄へ出張！", "waves"),
    l20_sun: sceneCard("#FFFBEB", "#D97706", "☀️", "💛", "好像〜一样", "太陽のように温かい", "dots"),
    l20_grad: sceneCard("#EEF2FF", "#4F46E5", "🎓", "🎊", "祝〜！", "学業成就を祈る", "frame"),
    l20_friend: sceneCard("#FDF2F8", "#DB2777", "🤗", "💖", "祝〜！", "友情よ永遠に！", "dots"),
    l20_flight: sceneCard("#EFF6FF", "#2563EB", "🛫", "🌈", "祝〜！", "道中ご無事で", "waves"),
    l20_cheers: sceneCard("#FFF7ED", "#DC2626", "🥂", "🎉", "干杯！", "新年おめでとう！", "dots"),
    l20_shogatsu: sceneCard("#FFF1F2", "#E11D48", "⛩️", "🎍", "日本的正月", "おせち・初詣・福袋", "frame"),
    l20_chunjie: sceneCard("#FEF2F2", "#B91C1C", "🏮", "🥟", "中国的春节", "年夜飯と餃子！", "waves"),
    l20_hongbao: sceneCard("#FEF2F2", "#DC2626", "🧧", "📱", "新时尚", "スマホで紅包送信", "dots")
  };

  window.JIWA_SVG_ICONS = Object.assign(window.JIWA_SVG_ICONS || {}, L16_20_ICONS);
})();
