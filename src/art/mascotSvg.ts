import * as THREE from 'three';
import { TeamData } from '../types';

export type MascotMood = 'normal' | 'ko';

function renderEyes(mood: MascotMood, cxLeft: number, cxRight: number, cy: number, color = '#111', angry = false): string {
  if (mood === 'ko') {
    return `
      <g stroke="#111" stroke-width="5" stroke-linecap="round">
        <line x1="${cxLeft - 8}" y1="${cy - 8}" x2="${cxLeft + 8}" y2="${cy + 8}"/>
        <line x1="${cxLeft + 8}" y1="${cy - 8}" x2="${cxLeft - 8}" y2="${cy + 8}"/>
        <line x1="${cxRight - 8}" y1="${cy - 8}" x2="${cxRight + 8}" y2="${cy + 8}"/>
        <line x1="${cxRight + 8}" y1="${cy - 8}" x2="${cxRight - 8}" y2="${cy + 8}"/>
      </g>
    `;
  }
  const brows = angry
    ? `<path d="M${cxLeft - 12} ${cy - 16} L${cxLeft + 10} ${cy - 9} M${cxRight + 12} ${cy - 16} L${cxRight - 10} ${cy - 9}" stroke="#111" stroke-width="5" stroke-linecap="round"/>`
    : '';
  // Intentionally slightly lopsided derpy eyes!
  return `
    <circle cx="${cxLeft}" cy="${cy}" r="11" fill="#FFF" stroke="#111" stroke-width="4"/>
    <circle cx="${cxRight}" cy="${cy - 1}" r="13" fill="#FFF" stroke="#111" stroke-width="4"/>
    <circle cx="${cxLeft + 3}" cy="${cy + 1}" r="5" fill="${color}"/>
    <circle cx="${cxRight - 2}" cy="${cy + 2}" r="5.5" fill="${color}"/>
    <circle cx="${cxLeft + 4}" cy="${cy - 1}" r="2" fill="#FFF"/>
    <circle cx="${cxRight - 1}" cy="${cy}" r="2" fill="#FFF"/>
    ${brows}
  `;
}

function renderTeamHeadAndProp(team: TeamData, mood: MascotMood): string {
  const p = team.primaryColor;
  const s = team.secondaryColor;
  const a = team.accentColor;

  switch (team.id) {
    case 'SEA': // Soggy Seahawk in yellow raincoat clutching coffee
      return `
        <!-- Yellow Raincoat Hood -->
        <path d="M68 128 C60 54 196 54 188 128 Z" fill="#FACC15" stroke="#111" stroke-width="6"/>
        <ellipse cx="128" cy="108" rx="46" ry="38" fill="${p}" stroke="#111" stroke-width="5"/>
        <!-- Neon crest -->
        <path d="M98 76 Q128 60 156 76" fill="none" stroke="${s}" stroke-width="8" stroke-linecap="round"/>
        ${renderEyes(mood, 110, 144, 102, '#111', false)}
        <!-- Tired eye bags -->
        <path d="M98 116 Q110 123 120 115 M134 115 Q146 123 156 115" fill="none" stroke="#60A5FA" stroke-width="3.5"/>
        <!-- Beak -->
        <polygon points="118,116 142,116 128,136" fill="#F59E0B" stroke="#111" stroke-width="4" stroke-linejoin="round"/>
        <!-- Raindrop -->
        <path d="M180 62 Q186 74 180 80 Q174 74 180 62 Z" fill="#60A5FA" stroke="#111" stroke-width="3"/>
        <!-- Coffee Cup Prop -->
        <rect x="184" y="152" width="28" height="34" rx="4" fill="#FFF" stroke="#111" stroke-width="4"/>
        <rect x="182" y="147" width="32" height="8" rx="3" fill="#22C55E" stroke="#111" stroke-width="3"/>
        <circle cx="198" cy="169" r="6" fill="#15803D"/>
      `;

    case 'GB': // Sentient Wedge of Swiss Cheese with angry brows
      return `
        <polygon points="58,136 128,46 198,136" fill="#FACC15" stroke="#111" stroke-width="6" stroke-linejoin="round"/>
        <polygon points="58,136 198,136 190,152 66,152" fill="#EAB308" stroke="#111" stroke-width="5" stroke-linejoin="round"/>
        <!-- Swiss holes -->
        <circle cx="96" cy="118" r="9" fill="#CA8A04"/>
        <circle cx="162" cy="112" r="11" fill="#CA8A04"/>
        <circle cx="128" cy="74" r="7" fill="#CA8A04"/>
        ${renderEyes(mood, 110, 146, 106, '#111', true)}
        <path d="M114 132 Q128 122 142 132" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/>
        <!-- $300 Stock Paper Prop -->
        <rect x="184" y="144" width="34" height="26" fill="#FEF9C3" stroke="#111" stroke-width="4" transform="rotate(10 198 156)"/>
        <text x="190" y="162" font-size="11" font-weight="900" fill="#166534">$300</text>
      `;

    case 'BUF': // Blue Bison holding a folding table overhead
      return `
        <!-- Folding Table held overhead -->
        <rect x="64" y="28" width="128" height="16" rx="4" fill="#E5E7EB" stroke="#111" stroke-width="5"/>
        <line x1="82" y1="44" x2="72" y2="66" stroke="#555" stroke-width="5"/>
        <line x1="174" y1="44" x2="184" y2="66" stroke="#555" stroke-width="5"/>
        <!-- Bison Horns -->
        <path d="M76 92 Q54 70 76 58" fill="none" stroke="#FFF" stroke-width="11" stroke-linecap="round"/>
        <path d="M180 92 Q202 70 180 58" fill="none" stroke="#FFF" stroke-width="11" stroke-linecap="round"/>
        <ellipse cx="128" cy="108" rx="54" ry="44" fill="${p}" stroke="#111" stroke-width="6"/>
        <!-- Red charging stripe -->
        <path d="M88 86 L168 92" stroke="${s}" stroke-width="8" stroke-linecap="round"/>
        ${renderEyes(mood, 108, 148, 104, '#111', true)}
        <!-- Snout & Ring -->
        <ellipse cx="128" cy="130" rx="22" ry="14" fill="#1E3A8A" stroke="#111" stroke-width="4"/>
        <circle cx="128" cy="138" r="7" fill="none" stroke="#FACC15" stroke-width="4"/>
      `;

    case 'CLE': // Depressed Dawg wearing a brown paper bag
      return `
        <!-- Paper Bag -->
        <path d="M78 144 L84 56 L102 64 L116 54 L128 64 L142 54 L156 64 L172 56 L178 144 Z" fill="#C69C6D" stroke="#111" stroke-width="6" stroke-linejoin="round"/>
        <!-- Crooked cut eyeholes -->
        <circle cx="108" cy="100" r="14" fill="#291A0D"/>
        <circle cx="148" cy="104" r="14" fill="#291A0D"/>
        ${mood === 'ko'
          ? renderEyes('ko', 108, 148, 102, '#FFF')
          : `<circle cx="108" cy="100" r="6" fill="#FFF"/><circle cx="148" cy="104" r="6" fill="#FFF"/><circle cx="109" cy="101" r="3" fill="#111"/><circle cx="147" cy="105" r="3" fill="#111"/>`
        }
        <!-- Sharpie frown -->
        <path d="M108 130 Q128 118 148 130" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/>
        <text x="96" y="80" font-size="14" font-weight="900" fill="#FF3C00">1-31</text>
      `;

    case 'PHI': // Manic Eagle holding a D-cell battery
      return `
        <circle cx="128" cy="104" r="48" fill="#FFF" stroke="#111" stroke-width="6"/>
        <!-- Feathers -->
        <path d="M84 74 L70 58 L98 66 L108 46 L124 62 L144 46 L152 66 L180 58 L168 76" fill="${p}" stroke="#111" stroke-width="5" stroke-linejoin="round"/>
        ${renderEyes(mood, 108, 148, 98, '#111', true)}
        <!-- Hooked Beak -->
        <path d="M112 114 Q128 106 144 114 L128 144 Z" fill="#FACC15" stroke="#111" stroke-width="5" stroke-linejoin="round"/>
        <!-- D-Cell Battery Prop -->
        <rect x="184" y="142" width="24" height="36" rx="4" fill="#111" stroke="#111" stroke-width="4"/>
        <rect x="184" y="142" width="24" height="12" rx="2" fill="#D97706"/>
        <rect x="191" y="136" width="10" height="6" fill="#9CA3AF" stroke="#111" stroke-width="3"/>
      `;

    case 'KC': // Red Wolf wearing a Ref Hat & Whistle
      return `
        <!-- Wolf Ears -->
        <polygon points="82,88 74,48 112,72" fill="#9CA3AF" stroke="#111" stroke-width="5"/>
        <polygon points="174,88 182,48 144,72" fill="#9CA3AF" stroke="#111" stroke-width="5"/>
        <ellipse cx="128" cy="108" rx="48" ry="42" fill="#9CA3AF" stroke="#111" stroke-width="6"/>
        <!-- Ref Hat! -->
        <path d="M90 74 Q128 44 166 74 Z" fill="#FFF" stroke="#111" stroke-width="5"/>
        <line x1="108" y1="60" x2="108" y2="74" stroke="#111" stroke-width="6"/>
        <line x1="128" y1="54" x2="128" y2="74" stroke="#111" stroke-width="6"/>
        <line x1="148" y1="60" x2="148" y2="74" stroke="#111" stroke-width="6"/>
        <path d="M84 74 Q128 84 172 74" fill="none" stroke="#111" stroke-width="7"/>
        ${renderEyes(mood, 110, 146, 102, '#111', false)}
        <ellipse cx="128" cy="126" rx="20" ry="12" fill="#E5E7EB" stroke="#111" stroke-width="4"/>
        <circle cx="128" cy="120" r="6" fill="#111"/>
        <!-- Yellow Penalty Flag Prop -->
        <path d="M188 156 L216 144 L212 174 L184 168 Z" fill="#FFE600" stroke="#111" stroke-width="4"/>
      `;

    case 'LV': // Skeletal Pirate with Eye Patch + Mark Davis Blond Bowl Cut!
      return `
        <circle cx="128" cy="106" r="46" fill="#E5E7EB" stroke="#111" stroke-width="6"/>
        <!-- Iconic Blond Bowl Cut -->
        <path d="M78 96 C78 46 178 46 178 96 Z" fill="#FDE047" stroke="#111" stroke-width="6"/>
        <!-- Pirate Eye Patch -->
        <line x1="84" y1="96" x2="172" y2="112" stroke="#111" stroke-width="5"/>
        <circle cx="110" cy="104" r="14" fill="#111"/>
        ${mood === 'ko'
          ? `<line x1="140" y1="96" x2="156" y2="112" stroke="#111" stroke-width="5"/><line x1="156" y1="96" x2="140" y2="112" stroke="#111" stroke-width="5"/>`
          : `<circle cx="148" cy="106" r="12" fill="#FFF" stroke="#111" stroke-width="4"/><circle cx="148" cy="106" r="5" fill="#111"/>`
        }
        <!-- Grin -->
        <rect x="108" y="126" width="40" height="12" rx="4" fill="#FFF" stroke="#111" stroke-width="4"/>
        <line x1="120" y1="126" x2="120" y2="138" stroke="#111" stroke-width="3"/>
        <line x1="136" y1="126" x2="136" y2="138" stroke="#111" stroke-width="3"/>
      `;

    case 'DAL': // Smug Star Face + Giant Cowboy Hat + 1996 VHS Tape
      return `
        <!-- Giant Cowboy Hat -->
        <path d="M52 84 Q128 98 204 84 Q170 68 158 42 Q128 54 98 42 Q86 68 52 84 Z" fill="#F3F4F6" stroke="#111" stroke-width="6" stroke-linejoin="round"/>
        <!-- Star Head -->
        <polygon points="128,62 142,96 178,96 148,118 160,152 128,132 96,152 108,118 78,96 114,96" fill="${p}" stroke="#FFF" stroke-width="5" stroke-linejoin="round"/>
        ${renderEyes(mood, 114, 142, 108, '#111', false)}
        <path d="M116 126 Q128 134 140 124" fill="none" stroke="#FFF" stroke-width="4" stroke-linecap="round"/>
        <!-- 1996 VHS Tape Prop -->
        <rect x="178" y="146" width="40" height="24" rx="3" fill="#1F2937" stroke="#111" stroke-width="4"/>
        <text x="183" y="163" font-size="11" font-weight="900" fill="#FFF">1996</text>
      `;

    case 'MIA': // Sunburned Teal Dolphin wearing Neon Shades
      return `
        <!-- Dorsal fin -->
        <path d="M120 62 Q132 34 150 64 Z" fill="${p}" stroke="#111" stroke-width="5"/>
        <ellipse cx="128" cy="108" rx="52" ry="40" fill="${p}" stroke="#111" stroke-width="6"/>
        <!-- Dolphin snout with sunburn -->
        <ellipse cx="128" cy="126" rx="26" ry="13" fill="#FF6B6B" stroke="#111" stroke-width="4"/>
        <!-- Cool Shades -->
        ${mood === 'ko'
          ? renderEyes('ko', 108, 148, 102)
          : `<rect x="88" y="90" width="34" height="20" rx="5" fill="#111" stroke="${s}" stroke-width="4"/>
             <rect x="134" y="90" width="34" height="20" rx="5" fill="#111" stroke="${s}" stroke-width="4"/>
             <line x1="122" y1="98" x2="134" y2="98" stroke="${s}" stroke-width="4"/>`
        }
        <path d="M114 132 Q128 140 142 132" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round"/>
      `;

    case 'NE': // Smug Colonial Tricorne Patriot + Dunkin Iced Coffee
      return `
        <circle cx="128" cy="112" r="42" fill="#FDE68A" stroke="#111" stroke-width="6"/>
        <!-- Tricorne Hat -->
        <path d="M64 90 Q128 32 192 90 Q128 102 64 90 Z" fill="${p}" stroke="#111" stroke-width="6" stroke-linejoin="round"/>
        <polygon points="128,54 134,70 122,70" fill="${s}"/>
        ${renderEyes(mood, 112, 144, 108, '#111', true)}
        <path d="M112 130 Q128 122 144 130" fill="none" stroke="#111" stroke-width="5"/>
        <!-- Dunkin Cup -->
        <polygon points="184,144 212,144 206,182 190,182" fill="#FF671F" stroke="#111" stroke-width="4"/>
        <line x1="198" y1="130" x2="202" y2="144" stroke="#EC4899" stroke-width="5"/>
      `;

    case 'NYJ': // Jet Fighter Helmet with Stubby Wings + Forehead Band-Aid
      return `
        <!-- Tiny stubby plane wings -->
        <polygon points="44,116 86,100 86,126" fill="${p}" stroke="#111" stroke-width="5"/>
        <polygon points="212,116 170,100 170,126" fill="${p}" stroke="#111" stroke-width="5"/>
        <circle cx="128" cy="108" r="46" fill="${p}" stroke="#111" stroke-width="6"/>
        <!-- Forehead Band-Aid (Johnson & Johnson!) -->
        <rect x="104" y="68" width="48" height="16" rx="6" fill="#FDBA74" stroke="#111" stroke-width="3.5" transform="rotate(-6 128 76)"/>
        <rect x="120" y="69" width="16" height="14" fill="#FED7AA"/>
        ${renderEyes(mood, 108, 148, 108, '#111', false)}
        <path d="M114 132 Q128 124 142 132" fill="none" stroke="#FFF" stroke-width="4"/>
      `;

    case 'BAL': // Goth Purple Raven with Old Bay Tin
      return `
        <circle cx="128" cy="106" r="46" fill="${p}" stroke="#111" stroke-width="6"/>
        <!-- Goth Hair Bangs -->
        <path d="M84 88 Q106 54 142 82 Q156 62 174 88 L156 58 Q128 44 96 62 Z" fill="#111"/>
        ${renderEyes(mood, 108, 146, 102, '#EF4444', true)}
        <polygon points="116,118 140,118 128,144" fill="${s}" stroke="#111" stroke-width="4"/>
        <!-- Old Bay Can -->
        <rect x="182" y="142" width="30" height="36" rx="3" fill="#FACC15" stroke="#111" stroke-width="4"/>
        <rect x="182" y="142" width="30" height="10" fill="#1D4ED8"/>
        <text x="185" y="168" font-size="9" font-weight="900" fill="#DC2626">BAY</text>
      `;

    case 'CIN': // Striped Tiger with Bowl of Chili on Head
      return `
        <circle cx="90" cy="72" r="14" fill="${p}" stroke="#111" stroke-width="5"/>
        <circle cx="166" cy="72" r="14" fill="${p}" stroke="#111" stroke-width="5"/>
        <circle cx="128" cy="108" r="48" fill="${p}" stroke="#111" stroke-width="6"/>
        <!-- Tiger Stripes -->
        <path d="M84 96 L102 100 M84 114 L100 112 M172 96 L154 100 M172 114 L156 112" stroke="#111" stroke-width="6" stroke-linecap="round"/>
        <!-- Skyline Chili mound on top -->
        <ellipse cx="128" cy="64" rx="28" ry="12" fill="#FACC15" stroke="#111" stroke-width="4"/>
        <path d="M104 66 Q128 76 152 66" fill="#7C2D12"/>
        ${renderEyes(mood, 110, 146, 106, '#111', true)}
        <ellipse cx="128" cy="128" rx="18" ry="11" fill="#FFF" stroke="#111" stroke-width="4"/>
        <polygon points="122,122 134,122 128,130" fill="#111"/>
      `;

    case 'PIT': // Hard-Hat Steel Worker waving Terrible Towel
      return `
        <!-- Hard Hat -->
        <path d="M78 92 C78 44 178 44 178 92 Z" fill="${p}" stroke="#111" stroke-width="6"/>
        <rect x="70" y="88" width="116" height="12" rx="5" fill="${p}" stroke="#111" stroke-width="5"/>
        <!-- Square Chin Head -->
        <rect x="86" y="96" width="84" height="52" rx="14" fill="#FDBA74" stroke="#111" stroke-width="6"/>
        ${renderEyes(mood, 110, 146, 112, '#111', true)}
        <rect x="108" y="130" width="40" height="8" rx="3" fill="#FFF" stroke="#111" stroke-width="3"/>
        <!-- Terrible Towel Prop -->
        <path d="M180 132 Q204 120 220 144 Q206 164 184 172 Z" fill="#FFB612" stroke="#111" stroke-width="4"/>
      `;

    case 'HOU': // Fierce Navy Bull with Nose Ring
      return `
        <path d="M78 88 Q46 58 70 42 Q80 62 96 72" fill="#FFF" stroke="#111" stroke-width="5"/>
        <path d="M178 88 Q210 58 186 42 Q176 62 160 72" fill="#FFF" stroke="#111" stroke-width="5"/>
        <ellipse cx="128" cy="108" rx="50" ry="44" fill="${p}" stroke="#111" stroke-width="6"/>
        <path d="M128 64 L128 152" stroke="${s}" stroke-width="5" stroke-dasharray="8 6"/>
        ${renderEyes(mood, 108, 148, 102, '#EF4444', true)}
        <ellipse cx="128" cy="130" rx="24" ry="14" fill="${s}" stroke="#111" stroke-width="4"/>
        <circle cx="128" cy="140" r="8" fill="none" stroke="#FACC15" stroke-width="4"/>
      `;

    case 'IND': // Derpy Buck-Toothed Blue Horse
      return `
        <polygon points="88,78 78,42 108,66" fill="${p}" stroke="#111" stroke-width="5"/>
        <polygon points="168,78 178,42 148,66" fill="${p}" stroke="#111" stroke-width="5"/>
        <ellipse cx="128" cy="108" rx="44" ry="46" fill="#2563EB" stroke="#111" stroke-width="6"/>
        <!-- White Horseshoe Forehead -->
        <path d="M114 68 A14 14 0 1 0 142 68" fill="none" stroke="#FFF" stroke-width="6"/>
        ${renderEyes(mood, 110, 146, 100, '#111', false)}
        <!-- Big Goofy Snout + Buck Teeth -->
        <ellipse cx="128" cy="132" rx="28" ry="16" fill="#93C5FD" stroke="#111" stroke-width="4"/>
        <rect x="116" y="138" width="11" height="12" fill="#FFF" stroke="#111" stroke-width="3"/>
        <rect x="129" y="138" width="11" height="12" fill="#FFF" stroke="#111" stroke-width="3"/>
      `;

    case 'JAX': // Spotted Gold/Teal Jaguar with Shades + Molotov Bottle
      return `
        <circle cx="88" cy="74" r="14" fill="${s}" stroke="#111" stroke-width="5"/>
        <circle cx="168" cy="74" r="14" fill="${s}" stroke="#111" stroke-width="5"/>
        <circle cx="128" cy="108" r="46" fill="${s}" stroke="#111" stroke-width="6"/>
        <!-- Spots -->
        <circle cx="96" cy="92" r="5" fill="#111"/>
        <circle cx="160" cy="92" r="5" fill="#111"/>
        <circle cx="128" cy="74" r="5" fill="#111"/>
        ${renderEyes(mood, 110, 146, 104, '#111', true)}
        <!-- Teal tongue! -->
        <ellipse cx="128" cy="134" rx="12" ry="9" fill="${p}" stroke="#111" stroke-width="4"/>
        <!-- Flame Bottle -->
        <rect x="188" y="148" width="20" height="32" rx="6" fill="#10B981" stroke="#111" stroke-width="4"/>
        <path d="M198 148 Q206 130 194 128 Q190 138 198 148 Z" fill="#F97316" stroke="#111" stroke-width="3"/>
      `;

    case 'TEN': // T-Rac the Trash Panda Raccoon in a Greek Laurel Crown
      return `
        <polygon points="84,82 76,48 110,68" fill="#6B7280" stroke="#111" stroke-width="5"/>
        <polygon points="172,82 180,48 146,68" fill="#6B7280" stroke="#111" stroke-width="5"/>
        <ellipse cx="128" cy="108" rx="48" ry="42" fill="#9CA3AF" stroke="#111" stroke-width="6"/>
        <!-- Bandit Mask -->
        <ellipse cx="108" cy="104" rx="22" ry="15" fill="#111"/>
        <ellipse cx="148" cy="104" rx="22" ry="15" fill="#111"/>
        <!-- Greek Gold Crown -->
        <path d="M88 74 Q128 58 168 74" fill="none" stroke="#FACC15" stroke-width="8" stroke-dasharray="10 4"/>
        ${renderEyes(mood, 108, 148, 104, '#111', false)}
        <polygon points="118,124 138,124 128,136" fill="#111"/>
      `;

    case 'DEN': // Blucifer-eyed Bronco
      return `
        <!-- Wild Orange Mane -->
        <path d="M96 66 L108 42 L124 60 L140 40 L152 64 L168 48 L166 76 Z" fill="${p}" stroke="#111" stroke-width="5"/>
        <ellipse cx="128" cy="108" rx="46" ry="44" fill="#3B82F6" stroke="#111" stroke-width="6"/>
        <!-- Glowing Red Blucifer Eyes -->
        ${mood === 'ko'
          ? renderEyes('ko', 108, 148, 102)
          : `<circle cx="108" cy="102" r="12" fill="#FF0033" stroke="#111" stroke-width="4"/>
             <circle cx="148" cy="102" r="12" fill="#FF0033" stroke="#111" stroke-width="4"/>
             <circle cx="108" cy="102" r="4" fill="#FFF"/>
             <circle cx="148" cy="102" r="4" fill="#FFF"/>`
        }
        <ellipse cx="128" cy="130" rx="24" ry="14" fill="#DBEAFE" stroke="#111" stroke-width="4"/>
        <circle cx="118" cy="128" r="3" fill="#111"/><circle cx="138" cy="128" r="3" fill="#111"/>
      `;

    case 'LAC': // Boltman Lightning-Bolt Head + $1 Rent Bill
      return `
        <!-- Lightning Head -->
        <polygon points="134,34 84,106 120,106 94,158 172,94 134,94" fill="${s}" stroke="#111" stroke-width="6" stroke-linejoin="round"/>
        ${renderEyes(mood, 114, 144, 104, '#0080C6', true)}
        <!-- $1 Rent Check -->
        <rect x="178" y="146" width="38" height="24" rx="3" fill="#86EFAC" stroke="#111" stroke-width="4"/>
        <text x="188" y="164" font-size="15" font-weight="900" fill="#14532D">$1</text>
      `;

    case 'NYG': // Confused Helmet-Man holding One Medium Pepsi
      return `
        <!-- Giant Blue Football Helmet -->
        <circle cx="128" cy="106" r="48" fill="${p}" stroke="#111" stroke-width="6"/>
        <rect x="122" y="58" width="12" height="32" fill="${s}"/>
        <rect x="86" y="114" width="84" height="30" rx="8" fill="#E5E7EB" stroke="#111" stroke-width="5"/>
        <line x1="86" y1="128" x2="170" y2="128" stroke="#6B7280" stroke-width="4"/>
        ${renderEyes(mood, 110, 146, 98, '#111', false)}
        <!-- Medium Pepsi Prop -->
        <polygon points="184,142 212,142 208,180 188,180" fill="#1D4ED8" stroke="#111" stroke-width="4"/>
        <circle cx="198" cy="160" r="8" fill="#EF4444"/>
        <path d="M190 162 Q198 156 206 162" fill="none" stroke="#FFF" stroke-width="3"/>
      `;

    case 'WAS': // Major Tuddy Pig in Combat Helmet
      return `
        <!-- Pig Ears -->
        <polygon points="84,88 70,66 96,72" fill="#FDA4AF" stroke="#111" stroke-width="5"/>
        <polygon points="172,88 186,66 160,72" fill="#FDA4AF" stroke="#111" stroke-width="5"/>
        <circle cx="128" cy="110" r="46" fill="#FDA4AF" stroke="#111" stroke-width="6"/>
        <!-- Military Helmet -->
        <path d="M78 96 C78 46 178 46 178 96 Z" fill="${p}" stroke="#111" stroke-width="6"/>
        <text x="116" y="78" font-size="22" font-weight="900" fill="${s}">W</text>
        ${renderEyes(mood, 108, 148, 106, '#111', true)}
        <!-- Pig Snout -->
        <ellipse cx="128" cy="130" rx="22" ry="15" fill="#FB7185" stroke="#111" stroke-width="4"/>
        <ellipse cx="120" cy="130" rx="4" ry="6" fill="#111"/>
        <ellipse cx="136" cy="130" rx="4" ry="6" fill="#111"/>
      `;

    case 'CHI': // Grizzly Bear with Ditka Mustache & Deep Dish Slice
      return `
        <circle cx="88" cy="74" r="15" fill="#78350F" stroke="#111" stroke-width="5"/>
        <circle cx="168" cy="74" r="15" fill="#78350F" stroke="#111" stroke-width="5"/>
        <circle cx="128" cy="108" r="48" fill="#78350F" stroke="#111" stroke-width="6"/>
        ${renderEyes(mood, 110, 146, 100, '#111', true)}
        <!-- Ditka Mustache -->
        <path d="M98 130 Q128 112 158 130 Q128 140 98 130 Z" fill="#111"/>
        <!-- Deep Dish Pizza Prop -->
        <polygon points="180,148 218,144 202,182" fill="#DC2626" stroke="#D97706" stroke-width="5" stroke-linejoin="round"/>
      `;

    case 'DET': // Scrappy Blue Lion with Wild Mane & Kneecap Fangs
      return `
        <!-- Spiky Mane -->
        <circle cx="128" cy="106" r="56" fill="#1E3A8A" stroke="#111" stroke-width="6" stroke-dasharray="14 6"/>
        <circle cx="128" cy="108" r="42" fill="${p}" stroke="#111" stroke-width="5"/>
        ${renderEyes(mood, 110, 146, 102, '#111', true)}
        <!-- Big Chomp Fangs -->
        <path d="M104 128 L152 128" stroke="#111" stroke-width="5"/>
        <polygon points="110,128 118,142 124,128" fill="#FFF" stroke="#111" stroke-width="3"/>
        <polygon points="132,128 140,142 146,128" fill="#FFF" stroke="#111" stroke-width="3"/>
      `;

    case 'MIN': // Braided Blond Viking with Horned Helmet
      return `
        <!-- Viking Horns -->
        <path d="M80 86 Q44 64 62 40 Q74 62 94 72" fill="#FFF" stroke="#111" stroke-width="5"/>
        <path d="M176 86 Q212 64 194 40 Q182 62 162 72" fill="#FFF" stroke="#111" stroke-width="5"/>
        <circle cx="128" cy="110" r="44" fill="#FDE68A" stroke="#111" stroke-width="6"/>
        <path d="M82 94 C82 52 174 52 174 94 Z" fill="${p}" stroke="#111" stroke-width="6"/>
        <!-- Yellow Braids -->
        <rect x="74" y="106" width="14" height="40" rx="6" fill="${s}" stroke="#111" stroke-width="4"/>
        <rect x="168" y="106" width="14" height="40" rx="6" fill="${s}" stroke="#111" stroke-width="4"/>
        ${renderEyes(mood, 110, 146, 106, '#111', true)}
        <!-- Big Blond Mustache -->
        <path d="M98 134 Q128 118 158 134" fill="none" stroke="${s}" stroke-width="10" stroke-linecap="round"/>
      `;

    case 'ATL': // Falcon holding a $2 Hot Dog with a Sweatdrop
      return `
        <circle cx="128" cy="106" r="46" fill="#1F2937" stroke="#111" stroke-width="6"/>
        <path d="M92 78 L128 54 L164 78" fill="${p}" stroke="#111" stroke-width="5"/>
        ${renderEyes(mood, 110, 146, 102, '#111', true)}
        <polygon points="116,118 140,118 128,142" fill="#FACC15" stroke="#111" stroke-width="4"/>
        <!-- Nervous 28-3 Sweatdrop -->
        <path d="M168 72 Q176 86 168 92 Q160 86 168 72 Z" fill="#38BDF8" stroke="#111" stroke-width="3"/>
        <!-- $2 Hot Dog -->
        <ellipse cx="198" cy="162" rx="18" ry="10" fill="#FDBA74" stroke="#111" stroke-width="4" transform="rotate(-25 198 162)"/>
        <ellipse cx="198" cy="162" rx="16" ry="5" fill="#B91C1C" transform="rotate(-25 198 162)"/>
      `;

    case 'CAR': // Black Panther wearing Cam Newton Giant Hat
      return `
        <circle cx="128" cy="112" r="44" fill="#1F2937" stroke="#111" stroke-width="6"/>
        <!-- Giant Eccentric Fedora -->
        <ellipse cx="128" cy="76" rx="64" ry="12" fill="${p}" stroke="#111" stroke-width="5"/>
        <path d="M92 74 L102 42 L154 42 L164 74 Z" fill="#111" stroke="#111" stroke-width="5"/>
        <rect x="96" y="62" width="64" height="10" fill="${p}"/>
        ${renderEyes(mood, 110, 146, 108, '#38BDF8', true)}
        <polygon points="120,126 136,126 128,135" fill="#F472B6"/>
      `;

    case 'NO': // Gumbo Dog with Mardi Gras Beads + Fleur Cap
      return `
        <!-- Floppy Dog Ears -->
        <ellipse cx="76" cy="116" rx="16" ry="30" fill="#92400E" stroke="#111" stroke-width="5"/>
        <ellipse cx="180" cy="116" rx="16" ry="30" fill="#92400E" stroke="#111" stroke-width="5"/>
        <circle cx="128" cy="108" r="46" fill="#D97706" stroke="#111" stroke-width="6"/>
        <!-- Gold Crown Cap -->
        <path d="M90 76 L108 50 L128 68 L148 50 L166 76 Z" fill="${p}" stroke="#111" stroke-width="5" stroke-linejoin="round"/>
        ${renderEyes(mood, 110, 146, 104, '#111', false)}
        <ellipse cx="128" cy="128" rx="18" ry="12" fill="#FEF3C7" stroke="#111" stroke-width="4"/>
        <circle cx="128" cy="123" r="6" fill="#111"/>
        <!-- Mardi Gras Beads -->
        <circle cx="104" cy="156" r="6" fill="#9333EA" stroke="#111" stroke-width="2"/>
        <circle cx="120" cy="162" r="6" fill="#22C55E" stroke="#111" stroke-width="2"/>
        <circle cx="136" cy="162" r="6" fill="#FACC15" stroke="#111" stroke-width="2"/>
        <circle cx="152" cy="156" r="6" fill="#9333EA" stroke="#111" stroke-width="2"/>
      `;

    case 'TB': // Captain Fear Pirate with Bandana & Cannonball
      return `
        <circle cx="128" cy="110" r="46" fill="#FDBA74" stroke="#111" stroke-width="6"/>
        <!-- Pirate Bandana -->
        <path d="M80 96 C82 52 174 52 176 96 Z" fill="${p}" stroke="#111" stroke-width="6"/>
        <circle cx="128" cy="72" r="8" fill="#FFF"/>
        ${renderEyes(mood, 110, 146, 108, '#111', true)}
        <!-- Wild Pirate Beard -->
        <path d="M86 124 Q128 164 170 124 Q128 138 86 124 Z" fill="#111"/>
        <!-- Cannonball Prop -->
        <circle cx="198" cy="162" r="16" fill="#1F2937" stroke="#111" stroke-width="4"/>
        <path d="M204 146 Q214 134 218 140" fill="none" stroke="#F97316" stroke-width="4"/>
      `;

    case 'ARI': // Feisty Cardinal wearing Gaming Headset (Double XP!)
      return `
        <!-- Gaming Headset Band -->
        <path d="M74 106 C74 44 182 44 182 106" fill="none" stroke="#111" stroke-width="9"/>
        <circle cx="128" cy="108" r="46" fill="${p}" stroke="#111" stroke-width="6"/>
        <!-- Cardinal Crest -->
        <polygon points="114,66 128,36 146,66" fill="${p}" stroke="#111" stroke-width="5"/>
        <!-- Headset Earcups -->
        <rect x="68" y="94" width="16" height="32" rx="6" fill="#22C55E" stroke="#111" stroke-width="4"/>
        <rect x="172" y="94" width="16" height="32" rx="6" fill="#22C55E" stroke="#111" stroke-width="4"/>
        ${renderEyes(mood, 110, 146, 102, '#111', true)}
        <polygon points="116,118 140,118 128,140" fill="${a}" stroke="#111" stroke-width="4"/>
      `;

    case 'LAR': // Curly Gold-Horned Ram with Hollywood Sunglasses
      return `
        <!-- Giant Curly Gold Horns -->
        <path d="M88 86 C44 64 46 126 84 126" fill="none" stroke="${s}" stroke-width="15" stroke-linecap="round"/>
        <path d="M168 86 C212 64 210 126 172 126" fill="none" stroke="${s}" stroke-width="15" stroke-linecap="round"/>
        <circle cx="128" cy="108" r="46" fill="${p}" stroke="#111" stroke-width="6"/>
        ${mood === 'ko'
          ? renderEyes('ko', 110, 146, 104)
          : `<polygon points="108,88 114,100 126,102 117,110 119,122 108,116 97,122 99,110 90,102 102,100" fill="${s}" stroke="#111" stroke-width="3"/>
             <polygon points="148,88 154,100 166,102 157,110 159,122 148,116 137,122 139,110 130,102 142,100" fill="${s}" stroke="#111" stroke-width="3"/>`
        }
        <path d="M116 132 Q128 140 140 132" fill="none" stroke="#FFF" stroke-width="4" stroke-linecap="round"/>
      `;

    case 'SF': // Sourdough Sam Prospector with Pickaxe & Beard
      return `
        <!-- Prospector Hat -->
        <ellipse cx="128" cy="80" rx="64" ry="12" fill="#92400E" stroke="#111" stroke-width="5"/>
        <path d="M90 78 C92 44 164 44 166 78 Z" fill="#B45309" stroke="#111" stroke-width="5"/>
        <circle cx="128" cy="112" r="42" fill="#FDE68A" stroke="#111" stroke-width="6"/>
        ${renderEyes(mood, 110, 146, 106, '#111', true)}
        <!-- Big Prospector Beard -->
        <path d="M86 118 Q128 168 170 118 Q128 134 86 118 Z" fill="#D97706" stroke="#111" stroke-width="5"/>
        <!-- Pickaxe Prop -->
        <line x1="186" y1="184" x2="206" y2="140" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>
        <path d="M188 136 Q206 132 222 150" fill="none" stroke="#9CA3AF" stroke-width="7" stroke-linecap="round"/>
      `;

    default:
      return `
        <circle cx="128" cy="108" r="46" fill="${p}" stroke="#111" stroke-width="6"/>
        ${renderEyes(mood, 110, 146, 104, '#111', false)}
      `;
  }
}

export function getMascotSvg(team: TeamData, mood: MascotMood = 'normal'): string {
  const p = team.primaryColor;
  const s = team.secondaryColor;
  // Choose legible jersey text color
  const isLightPrimary = ['#FFB612', '#D3BC8D', '#FACC15'].includes(p.toUpperCase());
  const textFill = isLightPrimary ? '#111111' : '#FFFFFF';

  const head = renderTeamHeadAndProp(team, mood);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
  <!-- Feet / Cleats -->
  <ellipse cx="102" cy="232" rx="22" ry="12" fill="#1F2937" stroke="#111" stroke-width="5"/>
  <ellipse cx="154" cy="232" rx="22" ry="12" fill="#1F2937" stroke="#111" stroke-width="5"/>
  <!-- Stubby Arms -->
  <ellipse cx="64" cy="176" rx="18" ry="13" fill="${p}" stroke="#111" stroke-width="5" transform="rotate(-24 64 176)"/>
  <ellipse cx="192" cy="176" rx="18" ry="13" fill="${p}" stroke="#111" stroke-width="5" transform="rotate(24 192 176)"/>
  <!-- Football Jersey Torso -->
  <path d="M74 152 Q128 136 182 152 L174 222 Q128 232 82 222 Z" fill="${p}" stroke="#111" stroke-width="6" stroke-linejoin="round"/>
  <!-- Shoulder Stripes -->
  <path d="M78 164 L98 158 M178 164 L158 158" stroke="${s}" stroke-width="9" stroke-linecap="round"/>
  <!-- Jersey Abbr -->
  <text x="128" y="204" text-anchor="middle" font-family="Arial Black, Impact, sans-serif" font-size="32" font-weight="900" fill="${textFill}" stroke="#111" stroke-width="2">${team.id}</text>
  <!-- Head & Props -->
  ${head}
</svg>`;
}

export function getMascotDataUrl(team: TeamData, mood: MascotMood = 'normal'): string {
  const svg = getMascotSvg(team, mood);
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// Texture cache for Three.js sprites
const textureCache = new Map<string, THREE.CanvasTexture>();

export function getMascotTexture(team: TeamData, mood: MascotMood = 'normal'): THREE.CanvasTexture {
  const key = `${team.id}_${mood}`;
  const existing = textureCache.get(key);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Draw crisp placeholder circle immediately while SVG Image decodes (usually <2ms)
  ctx.fillStyle = team.primaryColor;
  ctx.beginPath();
  ctx.arc(128, 128, 96, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#111';
  ctx.stroke();
  ctx.fillStyle = '#FFF';
  ctx.font = 'bold 54px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(team.id, 128, 128);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  textureCache.set(key, texture);

  const img = new Image();
  img.onload = () => {
    ctx.clearRect(0, 0, 256, 256);
    ctx.drawImage(img, 0, 0, 256, 256);
    texture.needsUpdate = true;
  };
  img.src = getMascotDataUrl(team, mood);

  return texture;
}

// Emoji / Icon texture cache for projectiles & props
const iconTextureCache = new Map<string, THREE.CanvasTexture>();

export function getIconTexture(icon: string, bgHex?: string): THREE.CanvasTexture {
  const key = `${icon}_${bgHex || ''}`;
  const existing = iconTextureCache.get(key);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  if (bgHex) {
    ctx.fillStyle = bgHex;
    ctx.beginPath();
    ctx.arc(64, 64, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#111';
    ctx.stroke();
  }

  ctx.font = '76px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(icon, 64, 68);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  iconTextureCache.set(key, tex);
  return tex;
}
