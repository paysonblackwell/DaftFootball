import * as THREE from 'three';
import { PlayerLikeness, PlayerSpec, TeamData } from '../types';

export interface PlayerWearState {
  tired: boolean;
  head: number; // 0..2
  arms: number; // 0..2
  legs: number; // 0..2
  dead: boolean;
}

const DEFAULT_LIKENESS: PlayerLikeness = {
  skin: '#C6865A',
  hairStyle: 'short',
  hairColor: '#18181B',
  facialHair: 'none',
  accessory: 'none',
  build: 'normal',
};

function renderHair(likeness: PlayerLikeness): string {
  const c = likeness.hairColor;
  switch (likeness.hairStyle) {
    case 'dreads':
      return `
        <path d="M84 88 C84 52 172 52 172 88 Z" fill="${c}" stroke="#111" stroke-width="5"/>
        <rect x="74" y="84" width="12" height="44" rx="5" fill="${c}" stroke="#111" stroke-width="4"/>
        <rect x="86" y="88" width="11" height="40" rx="5" fill="${c}" stroke="#111" stroke-width="4"/>
        <rect x="170" y="84" width="12" height="44" rx="5" fill="${c}" stroke="#111" stroke-width="4"/>
        <rect x="159" y="88" width="11" height="40" rx="5" fill="${c}" stroke="#111" stroke-width="4"/>
      `;
    case 'afro':
      return `<circle cx="128" cy="78" r="52" fill="${c}" stroke="#111" stroke-width="6"/>`;
    case 'flow':
      return `
        <path d="M74 134 C66 48 190 48 182 134 Q170 116 164 90 Q128 74 92 90 Q86 116 74 134 Z" fill="${c}" stroke="#111" stroke-width="5"/>
      `;
    case 'mohawk':
      return `
        <path d="M114 42 Q128 32 142 42 L146 78 L110 78 Z" fill="${c}" stroke="#111" stroke-width="5"/>
      `;
    case 'spiky':
      return `
        <polygon points="86,86 92,50 110,68 128,42 146,68 164,50 170,86" fill="${c}" stroke="#111" stroke-width="5" stroke-linejoin="round"/>
      `;
    case 'curly':
      return `
        <circle cx="96" cy="70" r="16" fill="${c}" stroke="#111" stroke-width="4"/>
        <circle cx="116" cy="60" r="18" fill="${c}" stroke="#111" stroke-width="4"/>
        <circle cx="140" cy="60" r="18" fill="${c}" stroke="#111" stroke-width="4"/>
        <circle cx="160" cy="70" r="16" fill="${c}" stroke="#111" stroke-width="4"/>
      `;
    case 'bald':
      return `<path d="M112 72 Q122 65 132 70" fill="none" stroke="#FFF" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`;
    default: // short
      return `<path d="M88 90 C88 54 168 54 168 90 Q128 78 88 90 Z" fill="${c}" stroke="#111" stroke-width="5"/>`;
  }
}

function renderFacialHair(likeness: PlayerLikeness): string {
  const c = likeness.hairColor;
  if (likeness.facialHair === 'beard') {
    return `<path d="M90 114 Q128 156 166 114 Q128 130 90 114 Z" fill="${c}" stroke="#111" stroke-width="4"/>`;
  }
  if (likeness.facialHair === 'mustache') {
    return `<path d="M106 122 Q128 112 150 122 Q128 128 106 122 Z" fill="${c}" stroke="#111" stroke-width="3"/>`;
  }
  if (likeness.facialHair === 'goatee') {
    return `<ellipse cx="128" cy="134" rx="14" ry="10" fill="${c}" stroke="#111" stroke-width="3"/>`;
  }
  return '';
}

function renderAccessory(likeness: PlayerLikeness, teamColor: string): string {
  switch (likeness.accessory) {
    case 'headband':
      return `<rect x="86" y="76" width="84" height="12" rx="4" fill="${teamColor}" stroke="#111" stroke-width="3.5"/>`;
    case 'visor':
      return `<rect x="92" y="90" width="72" height="20" rx="6" fill="rgba(15,23,42,0.82)" stroke="#38BDF8" stroke-width="4"/>`;
    case 'shades':
      return `
        <rect x="92" y="92" width="32" height="18" rx="4" fill="#111" stroke="#FACC15" stroke-width="3"/>
        <rect x="132" y="92" width="32" height="18" rx="4" fill="#111" stroke="#FACC15" stroke-width="3"/>
        <line x1="124" y1="98" x2="132" y2="98" stroke="#FACC15" stroke-width="3"/>
      `;
    case 'eyeblack':
      return `
        <rect x="98" y="112" width="18" height="5" rx="2" fill="#111"/>
        <rect x="140" y="112" width="18" height="5" rx="2" fill="#111"/>
      `;
    case 'chain':
      return `<path d="M102 152 Q128 176 154 152" fill="none" stroke="#FACC15" stroke-width="7" stroke-linecap="round"/>`;
    default:
      return '';
  }
}

export function getPlayerSvg(team: TeamData, player: PlayerSpec, wear: PlayerWearState): string {
  const lk = player.likeness ?? DEFAULT_LIKENESS;
  const p = team.primaryColor;
  const s = team.secondaryColor;
  const isLightPrimary = ['#FFB612', '#D3BC8D', '#FACC15'].includes(p.toUpperCase());
  const textFill = isLightPrimary ? '#111111' : '#FFFFFF';

  const torsoW = lk.build === 'tank' ? 116 : lk.build === 'slim' ? 88 : 102;
  const leftX = 128 - torsoW / 2;
  const rightX = 128 + torsoW / 2;

  // Eyes based on Dead / Head Trauma / Normal!
  let eyesHtml = '';
  if (wear.dead) {
    eyesHtml = `
      <g stroke="#111" stroke-width="5" stroke-linecap="round">
        <line x1="102" y1="94" x2="118" y2="110"/><line x1="118" y1="94" x2="102" y2="110"/>
        <line x1="138" y1="94" x2="154" y2="110"/><line x1="154" y1="94" x2="138" y2="110"/>
      </g>
    `;
  } else if (wear.head > 0) {
    // Concussed / rattled swirling derpy eyes!
    eyesHtml = `
      <circle cx="110" cy="102" r="11" fill="#FEF08A" stroke="#111" stroke-width="4"/>
      <circle cx="146" cy="100" r="13" fill="#FEF08A" stroke="#111" stroke-width="4"/>
      <circle cx="113" cy="98" r="4.5" fill="#DC2626"/>
      <circle cx="143" cy="104" r="5" fill="#DC2626"/>
    `;
  } else if (lk.accessory !== 'visor' && lk.accessory !== 'shades') {
    eyesHtml = `
      <circle cx="110" cy="102" r="10" fill="#FFF" stroke="#111" stroke-width="4"/>
      <circle cx="146" cy="101" r="11.5" fill="#FFF" stroke="#111" stroke-width="4"/>
      <circle cx="112" cy="103" r="4.5" fill="#111"/>
      <circle cx="144" cy="103" r="4.5" fill="#111"/>
    `;
  }

  // Mouth based on dead / tired / normal
  const mouthHtml = wear.dead
    ? `<ellipse cx="128" cy="130" rx="10" ry="7" fill="#EF4444" stroke="#111" stroke-width="3"/>`
    : wear.tired
      ? `<ellipse cx="128" cy="128" rx="12" ry="9" fill="#7F1D1D" stroke="#111" stroke-width="3.5"/>`
      : `<path d="M114 126 Q128 134 142 126" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round"/>`;

  // Visual Wear & Trauma Overlays directly on the avatar!
  const sweatHtml = wear.tired && !wear.dead
    ? `
      <path d="M74 96 Q80 108 74 114 Q68 108 74 96 Z" fill="#38BDF8" stroke="#111" stroke-width="2.5"/>
      <path d="M182 88 Q188 100 182 106 Q176 100 182 88 Z" fill="#38BDF8" stroke="#111" stroke-width="2.5"/>
    `
    : '';

  const headTraumaHtml = wear.head > 0
    ? `
      <!-- Forehead bandage & orbiting concussion stars -->
      <rect x="94" y="76" width="68" height="14" rx="4" fill="#FFFFFF" stroke="#111" stroke-width="3" transform="rotate(-5 128 83)"/>
      <line x1="128" y1="76" x2="128" y2="90" stroke="#DC2626" stroke-width="4"/>
      <text x="72" y="64" font-size="22">⭐</text>
      <text x="164" y="60" font-size="22">💫</text>
    `
    : '';

  const armInjuryHtml = wear.arms > 0
    ? `
      <!-- White bandage / sling around injured arm -->
      <rect x="${leftX - 24}" y="162" width="28" height="22" rx="6" fill="#FFFFFF" stroke="#DC2626" stroke-width="4" transform="rotate(-18 ${leftX - 10} 173)"/>
      <line x1="${leftX - 20}" y1="168" x2="${leftX}" y2="178" stroke="#DC2626" stroke-width="3"/>
    `
    : '';

  const legInjuryHtml = wear.legs > 0
    ? `
      <!-- Injured leg cast / red knee brace -->
      <rect x="136" y="216" width="34" height="22" rx="6" fill="#FFFFFF" stroke="#DC2626" stroke-width="4"/>
      <line x1="142" y1="227" x2="164" y2="227" stroke="#DC2626" stroke-width="4"/>
    `
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
  <!-- Cleats / Legs -->
  <ellipse cx="104" cy="232" rx="20" ry="12" fill="#1F2937" stroke="#111" stroke-width="5"/>
  <ellipse cx="152" cy="232" rx="20" ry="12" fill="#1F2937" stroke="#111" stroke-width="5"/>
  ${legInjuryHtml}
  <!-- Arms -->
  <ellipse cx="${leftX - 10}" cy="176" rx="17" ry="13" fill="${lk.skin}" stroke="#111" stroke-width="5" transform="rotate(-22 ${leftX - 10} 176)"/>
  <ellipse cx="${rightX + 10}" cy="176" rx="17" ry="13" fill="${lk.skin}" stroke="#111" stroke-width="5" transform="rotate(22 ${rightX + 10} 176)"/>
  ${armInjuryHtml}
  <!-- Padded Football Jersey Torso -->
  <path d="M${leftX} 148 Q128 134 ${rightX} 148 L${rightX - 8} 222 Q128 232 ${leftX + 8} 222 Z" fill="${p}" stroke="#111" stroke-width="6" stroke-linejoin="round"/>
  <!-- Shoulder Pad Stripes -->
  <path d="M${leftX + 3} 160 L${leftX + 24} 154 M${rightX - 3} 160 L${rightX - 24} 154" stroke="${s}" stroke-width="9" stroke-linecap="round"/>
  <!-- Actual Player Jersey Number! -->
  <text x="128" y="206" text-anchor="middle" font-family="Arial Black, Impact, sans-serif" font-size="38" font-weight="900" fill="${textFill}" stroke="#111" stroke-width="2.5">${player.number}</text>
  <!-- Hair Behind (for afro/flow) -->
  ${lk.hairStyle === 'afro' || lk.hairStyle === 'flow' ? renderHair(lk) : ''}
  <!-- Head -->
  <circle cx="128" cy="104" r="42" fill="${lk.skin}" stroke="#111" stroke-width="6"/>
  <!-- Hair Front -->
  ${lk.hairStyle !== 'afro' && lk.hairStyle !== 'flow' ? renderHair(lk) : ''}
  ${renderFacialHair(lk)}
  ${eyesHtml}
  ${mouthHtml}
  ${renderAccessory(lk, s)}
  ${sweatHtml}
  ${headTraumaHtml}
</svg>`;
}

export function getPlayerDataUrl(team: TeamData, player: PlayerSpec, wear: PlayerWearState): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(getPlayerSvg(team, player, wear))}`;
}

const playerTexCache = new Map<string, THREE.CanvasTexture>();

export function getPlayerTexture(team: TeamData, player: PlayerSpec, wear: PlayerWearState): THREE.CanvasTexture {
  const key = `${team.id}_${player.name}_${player.number}_${wear.tired ? 1 : 0}_${wear.head}_${wear.arms}_${wear.legs}_${wear.dead ? 1 : 0}`;
  const existing = playerTexCache.get(key);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = team.primaryColor;
  ctx.beginPath();
  ctx.arc(128, 128, 86, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFF';
  ctx.font = 'bold 54px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(player.number), 128, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  playerTexCache.set(key, tex);

  const img = new Image();
  img.onload = () => {
    ctx.clearRect(0, 0, 256, 256);
    ctx.drawImage(img, 0, 0, 256, 256);
    tex.needsUpdate = true;
  };
  img.src = getPlayerDataUrl(team, player, wear);

  return tex;
}

// =========================================================================
// SIDELINE CAST: CHEERLEADERS, HEAD COACHES & BLIND STRIPED REFEREE!
// =========================================================================
const castTexCache = new Map<string, THREE.CanvasTexture>();

function svgToCachedTexture(key: string, svg: string): THREE.CanvasTexture {
  const existing = castTexCache.get(key);
  if (existing) return existing;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  castTexCache.set(key, tex);
  const img = new Image();
  img.onload = () => {
    ctx.clearRect(0, 0, 256, 256);
    ctx.drawImage(img, 0, 0, 256, 256);
    tex.needsUpdate = true;
  };
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  return tex;
}

export function getCheerleaderTexture(team: TeamData): THREE.CanvasTexture {
  const p = team.primaryColor;
  const s = team.secondaryColor;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
    <!-- Giant Pom-Poms raised! -->
    <circle cx="52" cy="110" r="30" fill="${s}" stroke="#111" stroke-width="5" stroke-dasharray="10 6"/>
    <circle cx="204" cy="110" r="30" fill="${p}" stroke="#111" stroke-width="5" stroke-dasharray="10 6"/>
    <!-- Skirt & Top -->
    <polygon points="94,144 162,144 176,222 80,222" fill="${p}" stroke="#111" stroke-width="6" stroke-linejoin="round"/>
    <line x1="88" y1="184" x2="168" y2="184" stroke="${s}" stroke-width="10"/>
    <!-- Ponytail + Head -->
    <ellipse cx="170" cy="88" rx="18" ry="26" fill="#D97706" stroke="#111" stroke-width="5"/>
    <circle cx="128" cy="100" r="38" fill="#F8D5C2" stroke="#111" stroke-width="6"/>
    <path d="M90 92 C92 54 164 54 166 92 Z" fill="#D97706" stroke="#111" stroke-width="5"/>
    <circle cx="114" cy="100" r="7" fill="#111"/><circle cx="142" cy="100" r="7" fill="#111"/>
    <path d="M114 118 Q128 130 142 118" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round"/>
  </svg>`;
  return svgToCachedTexture(`cheer_${team.id}`, svg);
}

export function getCoachTexture(team: TeamData): THREE.CanvasTexture {
  const p = team.primaryColor;
  const s = team.secondaryColor;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
    <!-- Hoodie / Windbreaker -->
    <path d="M72 146 Q128 132 184 146 L176 226 Q128 236 80 226 Z" fill="${p}" stroke="#111" stroke-width="6"/>
    <!-- Clipboard -->
    <rect x="176" y="156" width="38" height="48" rx="4" fill="#B45309" stroke="#111" stroke-width="4"/>
    <rect x="182" y="164" width="26" height="32" fill="#FFF"/>
    <!-- Head + Headset + Visor -->
    <circle cx="128" cy="102" r="40" fill="#F8D5C2" stroke="#111" stroke-width="6"/>
    <path d="M84 88 C84 52 172 52 172 88 Z" fill="${s}" stroke="#111" stroke-width="5"/>
    <rect x="78" y="84" width="100" height="10" rx="4" fill="${p}" stroke="#111" stroke-width="4"/>
    <!-- Angry yelling mouth & Headset mic -->
    <circle cx="112" cy="104" r="6" fill="#111"/><circle cx="144" cy="104" r="6" fill="#111"/>
    <path d="M100 94 L120 100 M156 94 L136 100" stroke="#111" stroke-width="4"/>
    <ellipse cx="128" cy="126" rx="14" ry="10" fill="#7F1D1D" stroke="#111" stroke-width="4"/>
    <rect x="78" y="94" width="14" height="24" rx="4" fill="#111"/>
    <path d="M84 114 Q102 128 118 124" fill="none" stroke="#111" stroke-width="4"/>
  </svg>`;
  return svgToCachedTexture(`coach_${team.id}`, svg);
}

export function getRefereeTexture(): THREE.CanvasTexture {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
    <!-- Striped Referee Jersey -->
    <path d="M78 148 Q128 136 178 148 L172 224 Q128 232 84 224 Z" fill="#FFFFFF" stroke="#111" stroke-width="6"/>
    <line x1="100" y1="146" x2="98" y2="224" stroke="#111" stroke-width="11"/>
    <line x1="128" y1="144" x2="128" y2="226" stroke="#111" stroke-width="11"/>
    <line x1="156" y1="146" x2="158" y2="224" stroke="#111" stroke-width="11"/>
    <!-- Yellow Penalty Flag -->
    <polygon points="180,160 218,144 214,184 176,178" fill="#FFE600" stroke="#111" stroke-width="4"/>
    <!-- Head + Ref Cap + Dark "Blind Ref" Sunglasses! -->
    <circle cx="128" cy="102" r="40" fill="#FDE68A" stroke="#111" stroke-width="6"/>
    <path d="M86 86 C86 52 170 52 170 86 Z" fill="#111" stroke="#111" stroke-width="5"/>
    <line x1="112" y1="58" x2="112" y2="86" stroke="#FFF" stroke-width="5"/>
    <line x1="144" y1="58" x2="144" y2="86" stroke="#FFF" stroke-width="5"/>
    <!-- Blind Ref Dark Shades -->
    <rect x="92" y="94" width="32" height="18" rx="4" fill="#111" stroke="#FFF" stroke-width="2.5"/>
    <rect x="132" y="94" width="32" height="18" rx="4" fill="#111" stroke="#FFF" stroke-width="2.5"/>
    <line x1="124" y1="101" x2="132" y2="101" stroke="#111" stroke-width="4"/>
    <path d="M114 126 Q128 122 142 126" fill="none" stroke="#111" stroke-width="4"/>
  </svg>`;
  return svgToCachedTexture('referee_blind', svg);
}
