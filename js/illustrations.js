/**
 * プロジェクター用『授業で見せる絵』高精細SVGイラスト集（第15課・全16種）
 * ベクター描画なのでプロジェクターの大画面全画面投影でも一切ぼやけません。
 */
window.JIWA_SVG_ICONS = {
  dance: `
    <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="160" rx="16" fill="#FFF3E6"/>
      <circle cx="52" cy="40" r="18" fill="#FFD166" opacity="0.5"/>
      <text x="176" y="42" font-size="24" fill="#E17D42">♪</text>
      <text x="198" y="64" font-size="18" fill="#F29E4C">♫</text>
      <!-- Dancer 1 -->
      <circle cx="90" cy="44" r="14" fill="#3D405B"/>
      <circle cx="90" cy="46" r="11" fill="#FDE2CF"/>
      <path d="M84 58 L96 58 L104 96 L76 96 Z" fill="#E07A5F" rx="6"/>
      <path d="M84 66 L58 50" stroke="#3D405B" stroke-width="5" stroke-linecap="round"/>
      <path d="M96 66 L120 46" stroke="#3D405B" stroke-width="5" stroke-linecap="round"/>
      <path d="M84 96 L74 132" stroke="#3D405B" stroke-width="5" stroke-linecap="round"/>
      <path d="M96 96 L112 128" stroke="#3D405B" stroke-width="5" stroke-linecap="round"/>
      <!-- Dancer 2 -->
      <circle cx="152" cy="48" r="14" fill="#3D405B"/>
      <circle cx="152" cy="50" r="11" fill="#FDE2CF"/>
      <path d="M145 62 L159 62 L166 98 L138 98 Z" fill="#2A9D8F"/>
      <path d="M145 70 L124 56" stroke="#3D405B" stroke-width="5" stroke-linecap="round"/>
      <path d="M159 70 L184 52" stroke="#3D405B" stroke-width="5" stroke-linecap="round"/>
      <path d="M146 98 L134 132" stroke="#3D405B" stroke-width="5" stroke-linecap="round"/>
      <path d="M158 98 L170 132" stroke="#3D405B" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="120" cy="142" rx="76" ry="7" fill="#E8D5C4"/>
    </svg>`,

  earphone: `
    <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="160" rx="16" fill="#EBF8F2"/>
      <path d="M74 86 C74 42, 166 42, 166 86" fill="none" stroke="#2D6A4F" stroke-width="10" stroke-linecap="round"/>
      <circle cx="120" cy="92" r="34" fill="#FDE2CF" stroke="#3D405B" stroke-width="3"/>
      <circle cx="108" cy="88" r="3.5" fill="#3D405B"/>
      <circle cx="132" cy="88" r="3.5" fill="#3D405B"/>
      <path d="M110 104 Q120 113 130 104" fill="none" stroke="#E07A5F" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Earphones -->
      <rect x="74" y="76" width="16" height="34" rx="8" fill="#E17D42"/>
      <rect x="150" y="76" width="16" height="34" rx="8" fill="#E17D42"/>
      <!-- Music notes -->
      <text x="36" y="54" font-size="28" fill="#2A9D8F">♫</text>
      <text x="184" y="50" font-size="24" fill="#E17D42">♪</text>
      <text x="192" y="96" font-size="20" fill="#457B9D">♬</text>
    </svg>`,

  pingpong: `
    <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="160" rx="16" fill="#E8F4FD"/>
      <!-- Table -->
      <polygon points="36,112 204,112 220,144 20,144" fill="#1D6FA5"/>
      <line x1="20" y1="128" x2="220" y2="128" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="5,4"/>
      <rect x="116" y="94" width="8" height="44" fill="#FFFFFF" opacity="0.9"/>
      <!-- Red Paddle -->
      <g transform="translate(56,34) rotate(-25)">
        <ellipse cx="28" cy="26" rx="24" ry="26" fill="#E63946"/>
        <rect x="22" y="48" width="12" height="28" rx="4" fill="#D4A373"/>
      </g>
      <!-- Blue Paddle -->
      <g transform="translate(136,42) rotate(22)">
        <ellipse cx="28" cy="26" rx="24" ry="26" fill="#2A9D8F"/>
        <rect x="22" y="48" width="12" height="28" rx="4" fill="#D4A373"/>
      </g>
      <!-- Ball + arc -->
      <path d="M90 54 Q120 20 152 58" fill="none" stroke="#F4A261" stroke-width="3" stroke-dasharray="5,5"/>
      <circle cx="122" cy="36" r="10" fill="#FFD166" stroke="#E76F51" stroke-width="2"/>
    </svg>`,

  energy: `
    <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="160" rx="16" fill="#FFF8DC"/>
      <!-- Sunburst -->
      <circle cx="120" cy="84" r="54" fill="#FFE699" opacity="0.6"/>
      <polygon points="120,16 126,34 114,34" fill="#F4A261"/>
      <polygon points="184,40 170,54 164,44" fill="#F4A261"/>
      <polygon points="56,40 70,54 76,44" fill="#F4A261"/>
      <!-- Jumping happy person -->
      <circle cx="120" cy="54" r="18" fill="#FDE2CF" stroke="#3D405B" stroke-width="3"/>
      <path d="M112 58 Q120 66 128 58" fill="none" stroke="#E63946" stroke-width="3" stroke-linecap="round"/>
      <circle cx="113" cy="50" r="2.8" fill="#3D405B"/>
      <circle cx="127" cy="50" r="2.8" fill="#3D405B"/>
      <path d="M106 74 L134 74 L138 110 L102 110 Z" fill="#E76F51" rx="8"/>
      <path d="M106 80 L74 52" stroke="#3D405B" stroke-width="6" stroke-linecap="round"/>
      <path d="M134 80 L166 52" stroke="#3D405B" stroke-width="6" stroke-linecap="round"/>
      <path d="M110 110 L96 138" stroke="#3D405B" stroke-width="6" stroke-linecap="round"/>
      <path d="M130 110 L144 138" stroke="#3D405B" stroke-width="6" stroke-linecap="round"/>
      <text x="38" y="100" font-size="24" fill="#E76F51">★</text>
      <text x="184" y="102" font-size="24" fill="#2A9D8F">★</text>
    </svg>`,

  meeting: `
    <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="160" rx="16" fill="#EEF4FA"/>
      <!-- Whiteboard -->
      <rect x="64" y="16" width="112" height="58" rx="6" fill="#FFFFFF" stroke="#457B9D" stroke-width="3"/>
      <polyline points="78,60 98,46 118,52 142,30 162,24" fill="none" stroke="#E63946" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Table -->
      <rect x="34" y="106" width="172" height="34" rx="8" fill="#8D99AE"/>
      <!-- People -->
      <circle cx="72" cy="84" r="13" fill="#FDE2CF" stroke="#2B2D42" stroke-width="2.5"/>
      <path d="M56 106 Q72 94 88 106 Z" fill="#1D3557"/>
      <circle cx="120" cy="82" r="13" fill="#FDE2CF" stroke="#2B2D42" stroke-width="2.5"/>
      <path d="M104 106 Q120 94 136 106 Z" fill="#457B9D"/>
      <circle cx="168" cy="84" r="13" fill="#FDE2CF" stroke="#2B2D42" stroke-width="2.5"/>
      <path d="M152 106 Q168 94 184 106 Z" fill="#2A9D8F"/>
      <!-- Speech bubble -->
      <rect x="178" y="24" width="44" height="24" rx="10" fill="#FFD166"/>
      <text x="190" y="41" font-size="13" font-weight="bold" fill="#2B2D42">計画</text>
    </svg>`,

  data: `
    <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="160" rx="16" fill="#EDF6F9"/>
      <!-- Monitor -->
      <rect x="38" y="20" width="164" height="102" rx="10" fill="#1D3557"/>
      <rect x="48" y="30" width="144" height="82" rx="4" fill="#FFFFFF"/>
      <rect x="64" y="82" width="18" height="24" fill="#A8DADC"/>
      <rect x="92" y="66" width="18" height="40" fill="#457B9D"/>
      <rect x="120" y="54" width="18" height="52" fill="#2A9D8F"/>
      <rect x="148" y="38" width="18" height="68" fill="#E76F51"/>
      <polyline points="68,78 100,60 128,48 160,34" fill="none" stroke="#E63946" stroke-width="3"/>
      <rect x="104" y="122" width="32" height="12" fill="#457B9D"/>
      <rect x="82" y="134" width="76" height="8" rx="4" fill="#1D3557"/>
      <!-- Magnifier -->
      <circle cx="176" cy="96" r="18" fill="#FFD166" fill-opacity="0.35" stroke="#E76F51" stroke-width="4"/>
      <line x1="189" y1="109" x2="206" y2="126" stroke="#E76F51" stroke-width="6" stroke-linecap="round"/>
    </svg>`,

  memo: `
    <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="160" rx="16" fill="#FFF9E6"/>
      <!-- Notepad -->
      <rect x="54" y="22" width="106" height="122" rx="10" fill="#FFFFFF" stroke="#E17D42" stroke-width="3"/>
      <rect x="54" y="22" width="106" height="22" rx="8" fill="#E17D42"/>
      <line x1="72" y1="64" x2="142" y2="64" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/>
      <line x1="72" y1="84" x2="136" y2="84" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/>
      <line x1="72" y1="104" x2="124" y2="104" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/>
      <line x1="72" y1="124" x2="140" y2="124" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/>
      <!-- Pencil -->
      <g transform="translate(154,48) rotate(32)">
        <rect x="0" y="0" width="16" height="72" rx="3" fill="#FFD166" stroke="#3D405B" stroke-width="2"/>
        <polygon points="0,72 16,72 8,88" fill="#FDE2CF" stroke="#3D405B" stroke-width="2"/>
        <polygon points="5,82 11,82 8,88" fill="#3D405B"/>
      </g>
      <!-- Lightbulb idea -->
      <circle cx="192" cy="36" r="14" fill="#FFD166"/>
      <text x="184" y="42" font-size="16" font-weight="bold" fill="#B45309">!</text>
    </svg>`,

  manga: `
    <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="160" rx="16" fill="#F5F0FF"/>
      <!-- Open Manga Book -->
      <path d="M36 42 Q78 30 120 44 L120 132 Q78 120 36 132 Z" fill="#FFFFFF" stroke="#5A4FCF" stroke-width="3"/>
      <path d="M204 42 Q162 30 120 44 L120 132 Q162 120 204 132 Z" fill="#FFFFFF" stroke="#5A4FCF" stroke-width="3"/>
      <!-- Comic panels left -->
      <rect x="48" y="54" width="60" height="28" fill="#E0E7FF" stroke="#5A4FCF" stroke-width="1.5"/>
      <rect x="48" y="88" width="28" height="30" fill="#FFE4E6" stroke="#5A4FCF" stroke-width="1.5"/>
      <rect x="80" y="88" width="28" height="30" fill="#FEF3C7" stroke="#5A4FCF" stroke-width="1.5"/>
      <!-- Comic panels right -->
      <rect x="132" y="54" width="60" height="36" fill="#DCFCE7" stroke="#5A4FCF" stroke-width="1.5"/>
      <circle cx="162" cy="72" r="10" fill="#FDE2CF" stroke="#3D405B" stroke-width="1.5"/>
      <rect x="132" y="96" width="60" height="22" fill="#E0F2FE" stroke="#5A4FCF" stroke-width="1.5"/>
      <text x="144" y="112" font-size="12" font-weight="bold" fill="#5A4FCF">漫画!</text>
    </svg>`,

  game: `
    <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="160" rx="16" fill="#EEF2FF"/>
      <!-- Gamepad -->
      <path d="M54 68 C42 68 34 86 38 112 C42 132 58 134 72 118 L86 106 L154 106 L168 118 C182 134 198 132 202 112 C206 86 198 68 186 68 Z" fill="#3B82F6" stroke="#1E3A8A" stroke-width="3.5"/>
      <!-- D-pad -->
      <rect x="64" y="82" width="26" height="8" rx="2" fill="#FFFFFF"/>
      <rect x="73" y="73" width="8" height="26" rx="2" fill="#FFFFFF"/>
      <!-- Buttons -->
      <circle cx="162" cy="79" r="5.5" fill="#FACC15"/>
      <circle cx="174" cy="89" r="5.5" fill="#EF4444"/>
      <circle cx="150" cy="89" r="5.5" fill="#22C55E"/>
      <circle cx="162" cy="99" r="5.5" fill="#F97316"/>
      <!-- Sparks -->
      <text x="106" y="46" font-size="22" font-weight="bold" fill="#1E3A8A">GAME</text>
    </svg>`,

  videochat: `
    <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="160" rx="16" fill="#E0F7FA"/>
      <!-- Smartphone -->
      <rect x="76" y="16" width="88" height="130" rx="14" fill="#1E293B"/>
      <rect x="84" y="28" width="72" height="102" rx="6" fill="#BAE6FD"/>
      <!-- Remote person -->
      <circle cx="120" cy="66" r="18" fill="#FDE2CF" stroke="#1E293B" stroke-width="2"/>
      <path d="M96 108 Q120 88 144 108 Z" fill="#2A9D8F"/>
      <!-- Small self PIP -->
      <rect x="130" y="96" width="22" height="28" rx="4" fill="#FEF08A" stroke="#1E293B" stroke-width="1.5"/>
      <circle cx="141" cy="107" r="5" fill="#FDE2CF"/>
      <!-- Call waves -->
      <path d="M56 64 Q44 80 56 96" fill="none" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/>
      <path d="M184 64 Q196 80 184 96" fill="none" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/>
    </svg>`,

  radio: `
    <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="160" rx="16" fill="#ECFDF5"/>
      <!-- Sky sun -->
      <circle cx="196" cy="34" r="16" fill="#FBBF24"/>
      <!-- Ground -->
      <rect x="0" y="128" width="240" height="32" rx="0" fill="#A7F3D0"/>
      <!-- Person 1 stretching -->
      <circle cx="80" cy="58" r="12" fill="#FDE2CF" stroke="#065F46" stroke-width="2.5"/>
      <rect x="72" y="72" width="16" height="28" rx="5" fill="#10B981"/>
      <path d="M72 76 L50 50 M88 76 L110 50" stroke="#065F46" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M75 100 L68 128 M85 100 L92 128" stroke="#065F46" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Person 2 stretching -->
      <circle cx="146" cy="58" r="12" fill="#FDE2CF" stroke="#065F46" stroke-width="2.5"/>
      <rect x="138" y="72" width="16" height="28" rx="5" fill="#3B82F6"/>
      <path d="M138 76 L116 50 M154 76 L176 50" stroke="#065F46" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M141 100 L134 128 M151 100 L158 128" stroke="#065F46" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Radio -->
      <rect x="18" y="102" width="30" height="22" rx="4" fill="#EF4444"/>
      <circle cx="28" cy="113" r="5" fill="#FEE2E2"/>
      <text x="26" y="92" font-size="18" fill="#EF4444">♪</text>
    </svg>`,

  doorwin: `
    <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="160" rx="16" fill="#FEF3C7"/>
      <!-- Closed Door -->
      <rect x="30" y="26" width="64" height="114" rx="4" fill="#92400E" stroke="#451A03" stroke-width="3"/>
      <rect x="40" y="38" width="44" height="40" fill="#B45309"/>
      <rect x="40" y="86" width="44" height="42" fill="#B45309"/>
      <circle cx="84" cy="84" r="4.5" fill="#FDE047"/>
      <rect x="42" y="14" width="40" height="16" rx="4" fill="#DC2626"/>
      <text x="50" y="26" font-size="10" fill="#FFFFFF" font-weight="bold">关着</text>
      <!-- Open Window -->
      <rect x="122" y="34" width="88" height="72" rx="4" fill="#7DD3FC" stroke="#0369A1" stroke-width="3"/>
      <polygon points="122,34 146,44 146,114 122,106" fill="#E0F2FE" stroke="#0369A1" stroke-width="2.5"/>
      <polygon points="210,34 186,44 186,114 210,106" fill="#E0F2FE" stroke="#0369A1" stroke-width="2.5"/>
      <!-- Wind breeze -->
      <path d="M150 64 Q166 56 180 64" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
      <path d="M152 80 Q168 72 182 80" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
      <rect x="146" y="14" width="40" height="16" rx="4" fill="#16A34A"/>
      <text x="154" y="26" font-size="10" fill="#FFFFFF" font-weight="bold">开着</text>
    </svg>`,

  eattv: `
    <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="160" rx="16" fill="#FFF7ED"/>
      <!-- TV -->
      <rect x="132" y="24" width="86" height="58" rx="8" fill="#334155"/>
      <rect x="140" y="32" width="70" height="42" rx="3" fill="#38BDF8"/>
      <circle cx="175" cy="53" r="10" fill="#FDE047"/>
      <rect x="164" y="82" width="22" height="8" fill="#64748B"/>
      <!-- Rice bowl + chopsticks -->
      <path d="M36 96 A38 32 0 0 0 112 96 Z" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>
      <ellipse cx="74" cy="96" rx="36" ry="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
      <line x1="66" y1="90" x2="106" y2="54" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>
      <line x1="76" y1="94" x2="116" y2="62" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>
      <!-- Table -->
      <rect x="20" y="128" width="200" height="14" rx="5" fill="#D97706"/>
    </svg>`,

  liegame: `
    <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="160" rx="16" fill="#F0F9FF"/>
      <!-- Sofa / Floor cushion -->
      <rect x="26" y="108" width="188" height="28" rx="12" fill="#93C5FD" stroke="#2563EB" stroke-width="2.5"/>
      <!-- Lying person -->
      <circle cx="66" cy="90" r="14" fill="#FDE2CF" stroke="#1E3A8A" stroke-width="2.5"/>
      <rect x="82" y="86" width="66" height="22" rx="10" fill="#F97316"/>
      <path d="M148 96 L186 106 M148 102 L182 86" stroke="#1E3A8A" stroke-width="6" stroke-linecap="round"/>
      <!-- Holding phone/console -->
      <path d="M88 92 L72 68" stroke="#1E3A8A" stroke-width="5" stroke-linecap="round"/>
      <rect x="46" y="48" width="38" height="22" rx="6" fill="#1E293B"/>
      <rect x="52" y="52" width="26" height="14" rx="2" fill="#4ADE80"/>
    </svg>`,

  suit: `
    <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="160" rx="16" fill="#F1F5F9"/>
      <!-- Head -->
      <circle cx="120" cy="48" r="22" fill="#FDE2CF" stroke="#1E293B" stroke-width="2.5"/>
      <!-- Glasses -->
      <rect x="102" y="42" width="15" height="11" rx="3" fill="#E0F2FE" stroke="#0F172A" stroke-width="2.5"/>
      <rect x="123" y="42" width="15" height="11" rx="3" fill="#E0F2FE" stroke="#0F172A" stroke-width="2.5"/>
      <line x1="117" y1="47" x2="123" y2="47" stroke="#0F172A" stroke-width="2.5"/>
      <!-- Suit & Tie -->
      <path d="M74 146 L86 78 L120 74 L154 78 L166 146 Z" fill="#1E293B"/>
      <polygon points="104,76 136,76 120,122" fill="#FFFFFF"/>
      <polygon points="116,80 124,80 126,118 120,126 114,118" fill="#DC2626"/>
    </svg>`,

  song: `
    <svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="160" rx="16" fill="#FDF2F8"/>
      <!-- Vinyl / Speaker -->
      <circle cx="88" cy="84" r="46" fill="#1E293B"/>
      <circle cx="88" cy="84" r="34" fill="none" stroke="#475569" stroke-width="2"/>
      <circle cx="88" cy="84" r="16" fill="#EC4899"/>
      <circle cx="88" cy="84" r="5" fill="#FFFFFF"/>
      <!-- Floating familiar notes -->
      <text x="148" y="64" font-size="34" fill="#DB2777">♫</text>
      <text x="184" y="96" font-size="28" fill="#8B5CF6">♪</text>
      <text x="154" y="124" font-size="22" fill="#F59E0B">★</text>
    </svg>`
};
