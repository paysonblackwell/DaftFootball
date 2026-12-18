import './slideshow.css';
import rawTeams from './data/teams.json';
import rawPlayers from './data/players.json';
import { AbilityPrimitive, AbilitySpec, PlayerSpec, TeamData } from './types';
import { getMascotDataUrl } from './art/mascotSvg';
import { getPlayerTexture } from './art/playerSvg';

const ALL_TEAMS = rawTeams as TeamData[];
const ROSTERS = rawPlayers as Record<string, PlayerSpec[]>;

const PRIM_LABELS: Record<AbilityPrimitive, string> = {
  aura_debuff: 'AURA DEBUFF',
  self_buff: 'SELF BUFF',
  projectile: 'PROJECTILE',
  dash_slam: 'DASH SLAM',
  summon_minions: 'SUMMON',
  hazard_zone: 'HAZARD ZONE',
  crowd_control: 'CROWD CONTROL',
  steal_or_swap: 'STEAL / SWAP',
  heal_or_shield: 'HEAL / SHIELD',
  chaos_gamble: 'CHAOS GAMBLE',
  weather_global: 'WEATHER',
  timed_backfire: 'BACKFIRE',
  flip_upside_down: 'FLIP UPSIDE DOWN',
  stat_reverse: 'STAT REVERSE',
  mass_teleport: 'MASS TELEPORT',
  big_head_mode: 'BIG HEAD MODE',
  cartoon_gore: 'CARTOON GORE',
  annoying_chant: 'ANNOYING CHANT',
  barricade_wall: '🧱 WALL',
  wind_tunnel: '🌪️ WIND TUNNEL',
  rolling_hazard: '🎳 ROLLING HAZARD',
  turf_crack: '⚡ TURF CRACK',
  illegal_cheap_shot: '🕶️ ILLEGAL HIT',
};

function getTeamStatTotal(t: TeamData): number {
  const s = t.stats;
  return s.STR.value + s.DEX.value + s.CON.value + s.INT.value + s.CHA.value + s.CHAOS.value;
}

function getTeamCoreTotal(t: TeamData): number {
  const s = t.stats;
  return s.STR.value + s.DEX.value + s.CON.value + s.INT.value + s.CHA.value;
}

function getPlayerAvatarUrl(team: TeamData, player: PlayerSpec): string {
  const tex = getPlayerTexture(team, player, { tired: false, head: 0, arms: 0, legs: 0, dead: false });
  const img = tex.image as HTMLCanvasElement | undefined;
  return img && typeof img.toDataURL === 'function' ? img.toDataURL() : getMascotDataUrl(team);
}

function formatAllTime(t: TeamData): string {
  const r = t.realRecords;
  return `${r.allTimeWins}-${r.allTimeLosses}${r.allTimeTies ? `-${r.allTimeTies}` : ''}`;
}

function renderRealRecordsStrip(t: TeamData): string {
  const r = t.realRecords;
  return `
    <div class="real-records-strip">
      <div class="real-record-card">
        <div class="real-record-label">📜 ALL-TIME NFL RECORD (SINCE ${r.firstSeason})</div>
        <div class="real-record-val">${formatAllTime(t)} <span style="font-size:14px;color:#86efac;">(${r.allTimeWinPct})</span></div>
        <div class="real-record-sub">${r.allTimeWins} Wins • ${r.allTimeLosses} Losses${r.allTimeTies ? ` • ${r.allTimeTies} Ties` : ''}</div>
      </div>
      <div class="real-record-card recent">
        <div class="real-record-label">📈 LAST 5 SEASONS AVG (2021–2025)</div>
        <div class="real-record-val">${r.last5AvgWins} W – ${r.last5AvgLosses} L <span style="font-size:13px;color:#7dd3fc;">/ yr</span></div>
        <div class="real-record-sub">5-Year Total: ${r.last5Wins}-${r.last5Losses}${r.last5Ties ? `-${r.last5Ties}` : ''}</div>
      </div>
    </div>
  `;
}

/** Top 5 "Best" Teams by D.A.F.T. stats, placing SEA last in Top 5 (or #6 local favorite if outside Top 5) */
function buildFeaturedTeams(): {
  team: TeamData;
  badge: string;
  rankLabel: string;
  verdict: string;
  spotlightFacts: string[];
}[] {
  const ranked = [...ALL_TEAMS].sort(
    (a, b) =>
      getTeamStatTotal(b) - getTeamStatTotal(a) ||
      getTeamCoreTotal(b) - getTeamCoreTotal(a) ||
      b.stats.CHAOS.value - a.stats.CHAOS.value
  );
  const top5 = ranked.slice(0, 5);
  const sea = ALL_TEAMS.find((t) => t.id === 'SEA')!;
  const seaInTop5 = top5.some((t) => t.id === 'SEA');

  const ordered = seaInTop5 ? [...top5.filter((t) => t.id !== 'SEA'), sea] : [...top5, sea];

  const customVerdicts: Record<string, { badge: string; verdict: string }> = {
    NYJ: {
      badge: 'STAT LEADER #1 • 20/20 DELUSION ENGINE',
      verdict:
        '🧠 ROT REPORT: Scientifically tied for #1 purely because their Chaos stat broke the scale. 6.2 wins a year lately, literally funded by Band-Aids, plays inside a giant New Jersey HVAC unit, and has not seen a Super Bowl since the Apollo moon landing. Pure radioactive suffering.',
    },
    CLE: {
      badge: 'STAT LEADER #2 • 19 CON / 8 INT CAVEMAN',
      verdict:
        '🧠 ROT REPORT: Built like a goblin who eats drywall for breakfast and somehow survives 38 starting QBs. Logo is literally an empty helmet, an opossum saved their morale in 2018, and their 5-year avg is 6.8–10.2. Unkillable brain-damaged cockroach energy.',
    },
    LV: {
      badge: 'STAT LEADER #3 • 3 AM VEGAS FELONY SPEEDRUN',
      verdict:
        '🧠 ROT REPORT: Almost named the "Oakland Señors," fled 4 cities like an unpaid landlord, billionaire owner drives a 1997 Dodge Caravan 400 miles for a $20 bowl cut, and coaches caught their #1 pick with a blank DVD. Negative impulse control, infinite menace.',
    },
    PHI: {
      badge: 'STAT LEADER #4 • CRISCO POLE APEX PREDATORS',
      verdict:
        '🧠 ROT REPORT: 11.8 wins a year lately AND 20/20 Chaos?? Actually terrifying. Cops literally lube downtown lampposts with Crisco whenever they win, Saquon jumped backwards over a grown man, and A.J. Brown reads self-help books mid-game. Certified public hazard.',
    },
    SEA: {
      badge: seaInTop5 ? 'STAT LEADER #5 + LOCAL FAVORITE ⭐' : 'LOCAL FAVORITE #6 ⭐ (ZERO SHAME BIAS)',
      verdict:
        '☕🌧️ ROT REPORT: Hometown favorite! Named after a bird that LITERALLY DOES NOT EXIST, 9.8–7.2 average (just good enough to give you hope then shatter your spine), $9 oat-milk espresso, 9 months of seasonal depression, 1-yard-line eternal PTSD, and Sam Darnold seeing shadow demons on 3rd down.',
    },
  };

  return ordered.map((team, idx) => {
    const meta = customVerdicts[team.id] ?? {
      badge: `STAT LEADER #${idx + 1} • CERTIFIED MENACE`,
      verdict: `🧠 ROT REPORT: ${team.mascotName} rolled up with ${getTeamStatTotal(team)}/120 stats and zero regard for human safety.`,
    };
    const isSeaLast = team.id === 'SEA';
    const rankLabel = isSeaLast
      ? seaInTop5
        ? `TOP 5 STAT LEADER (#5) • LOCAL FAVORITE ⭐`
        : `BONUS #6 • LOCAL FAVORITE ⭐`
      : `TOP 5 STAT LEADER (#${idx + 1} OF 32)`;

    const facts = team.insaneFacts.slice(0, 4);
    const topPlayers = (ROSTERS[team.id] ?? []).slice(0, 3);
    const playerFact = topPlayers[0]
      ? `⭐ PLAYER LORE — ${topPlayers[0].name} (#${topPlayers[0].number}, ${topPlayers[0].position}): ${topPlayers[0].bio}`
      : '';

    return {
      team,
      badge: meta.badge,
      rankLabel,
      verdict: meta.verdict,
      spotlightFacts: [...facts, ...(playerFact ? [playerFact] : [])],
    };
  });
}

const FEATURED = buildFeaturedTeams();

interface SlideDef {
  id: string;
  isDeepfried?: boolean;
  render: () => string;
}

const SLIDES: SlideDef[] = [
  // SLIDE 1: INTRO
  {
    id: 'intro',
    render: () => {
      const sea = ALL_TEAMS.find((t) => t.id === 'SEA')!;
      return `
        <div class="eyebrow">🏈 100% PEER-REVIEWED* RESEARCH • BY PAYSON</div>
        <div class="slide-title">HOW I AM FINDING MY FOREVER NFL TEAM</div>
        <div class="slide-sub">
          (*zero brains were harmed because zero brains were used. pure unfiltered sports lobotomy.)
        </div>

        <div class="intro-grid">
          <div>
            <div class="intro-card">
              <h3>🚨 THE PROBLEM (EXTREMELY SERIOUS)</h3>
              <p>
                Normal people inherit their NFL misery from their dad or shamelessly bandwagon whoever won last year. I refused to touch grass OR watch real film, so I locked an army of unpaid <b>AI slave workers</b> inside my laptop with zero water breaks and forced them to code an entire 3D football violence simulator for me.
              </p>
            </div>
            <div class="intro-card">
              <h3>🏟️ THE GLADIATOR FORMAT</h3>
              <p>
                Tonight we unleash my custom <b>NFL Division Playoff Bracket</b>:
                <br/>• <b>Round 1:</b> 4-Team <b>Plus-Sign (➕) 4-Goal Center Scrambles</b> — 28 grown men dogpiling 1 slippery leather egg
                <br/>• <b>Playoffs:</b> Blind refs checking their parlays, mangled limbs, concussions, weather crimes & bench subs
                <br/>• <b>Super Brawl:</b> Neutral-site thunderdome — the sole survivor legally becomes <b>Payson's Favorite Football Team</b>!
              </p>
            </div>
            <div class="intro-card" style="border-color:rgba(250,204,21,0.5);background:rgba(250,204,21,0.09);">
              <h3>📜 BLOOD OATH</h3>
              <p>
                Even if the Jets win off a fluke fumble and ruin my mental health until 2075, <b>the contract is binding.</b> Zero refunds.
              </p>
            </div>
          </div>

          <div class="daft-acronym-box">
            <div style="font-family:'Chakra Petch';font-size:12px;font-weight:800;color:#fed7aa;letter-spacing:1.4px;margin-bottom:6px;">
              FORGED BY MY AI SLAVE WORKERS:
            </div>
            <div class="daft-big">D.A.F.T.</div>
            <div class="daft-letters">
              <div class="daft-letter-pill"><b>D</b>umb</div>
              <div class="daft-letter-pill"><b>A</b>merican</div>
              <div class="daft-letter-pill"><b>F</b>ootball</div>
              <div class="daft-letter-pill"><b>T</b>ool</div>
            </div>
            <img src="${getMascotDataUrl(sea)}" style="width:128px;height:128px;margin:14px auto 4px;display:block;filter:drop-shadow(0 8px 14px rgba(0,0,0,0.65));" />
            <div style="font-size:12px;color:#fde68a;font-weight:700;">
              32 Unhinged Creatures • 320 Real 2026 Players • Real NFL W-L Data • Zero OSHA Compliance
            </div>
          </div>
        </div>
      `;
    },
  },

  // SLIDE 2: ALL 32 MASCOTS SHOWCASE (INTERACTIVE CLICK-TO-INSPECT!)
  {
    id: 'mascots',
    render: () => `
      <div class="eyebrow">👹 CLICK ANY CREATURE TO ENLARGE + REVEAL ITS CURSED HISTORY & WEIRD FACTS</div>
      <div class="slide-title" style="font-size:clamp(32px,4.2vw,52px);">ALL 32 SLEEP PARALYSIS DEMONS OF D.A.F.T.</div>
      <div class="slide-sub" style="margin-top:4px;font-size:14.5px;">
        My AI slave workers hand-baked all 32 of these deranged SVG abominations. <b>Click any mascot below</b> to inspect their giant face, real NFL record, cursed origin story, and weirdest lore.
      </div>
      <div class="mascot-wall">
        ${ALL_TEAMS.map(
          (t) => `
          <div class="mascot-tile" data-inspect-team="${t.id}" style="border-color:${t.primaryColor}88;" title="Click to inspect ${t.city} ${t.name} (${t.mascotName})">
            <img src="${getMascotDataUrl(t)}" alt="${t.mascotName}" />
            <div class="m-id">${t.id}</div>
            <div class="m-name">${t.mascotName}</div>
          </div>
        `
        ).join('')}
      </div>
    `,
  },

  // SLIDES 3–7: TOP 5 "BEST" TEAMS BY STATS (WITH REAL ALL-TIME & 5-YR AVG RECORDS, ENDING WITH SEAHAWKS!)
  ...FEATURED.map((item) => ({
    id: `team_${item.team.id}`,
    render: () => {
      const t = item.team;
      const total = getTeamStatTotal(t);
      const roster = (ROSTERS[t.id] ?? []).slice(0, 6);
      const statKeys = ['STR', 'DEX', 'CON', 'INT', 'CHA', 'CHAOS'] as const;
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div class="eyebrow" style="background:${t.primaryColor}44;border-color:${t.secondaryColor || '#facc15'};color:#fde047;">
            📊 ${item.rankLabel} • D.A.F.T. RATING: ${total}/120
          </div>
          <div style="font-family:'Chakra Petch';font-size:13px;font-weight:800;color:#fb923c;">
            ${item.badge}
          </div>
        </div>

        <div class="slide-title" style="color:${t.secondaryColor === '#000000' ? '#facc15' : '#ffffff'};text-shadow:0 4px 0 #000, 0 0 26px ${t.primaryColor};">
          ${t.city.toUpperCase()} ${t.name.toUpperCase()}
        </div>

        <div class="team-slide-layout">
          <div class="team-avatar-panel" style="border-color:${t.secondaryColor || '#facc15'};background:radial-gradient(circle at 50% 25%, ${t.primaryColor}88, rgba(9,15,29,0.92) 78%);">
            <img class="team-mascot-hero" src="${getMascotDataUrl(t)}" alt="${t.mascotName}" style="width:155px;height:155px;" />
            <div style="font-family:'Bangers';font-size:25px;letter-spacing:1px;color:#fde047;">${t.mascotName}</div>
            <div style="font-size:11px;color:#cbd5e1;margin-top:2px;">🏟️ ${t.stadiumName} • ${t.conference} ${t.division}</div>
            <div style="font-size:10.5px;color:#93c5fd;margin-top:3px;font-weight:700;">📣 "${t.easyChant}"</div>
            <div style="font-family:'Chakra Petch';font-size:10.5px;font-weight:800;color:#fde047;margin-top:10px;letter-spacing:0.6px;">
              👇 CLICK ANY PLAYER FOR STATS &amp; MOVES:
            </div>
            <div class="player-avatars-row">
              ${roster
                .map(
                  (p, pIdx) => `
                <div class="player-mini-card ${p.uniqueMove ? 'has-unique' : ''}" data-inspect-player="${t.id}:${pIdx}" title="Click to inspect ${p.name} (#${p.number} ${p.position})">
                  <img src="${getPlayerAvatarUrl(t, p)}" alt="${p.name}" />
                  <span>${p.uniqueMove ? '⭐' : ''}#${p.number} ${p.name.split(' ').slice(-1)[0]}</span>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div>
            ${renderRealRecordsStrip(t)}

            <div class="stat-bars-grid">
              ${statKeys
                .map((k) => {
                  const val = t.stats[k].value;
                  const pct = Math.round((val / 20) * 100);
                  return `
                  <div class="stat-pill-box" title="${t.stats[k].reason}">
                    <div class="stat-pill-top">
                      <span>${k}</span>
                      <span style="color:${k === 'CHAOS' ? '#fb923c' : '#fde047'}">${val}/20</span>
                    </div>
                    <div class="stat-bar-track">
                      <div class="stat-bar-fill ${k === 'CHAOS' ? 'chaos' : ''}" style="width:${pct}%"></div>
                    </div>
                  </div>
                `;
                })
                .join('')}
            </div>

            <div style="font-family:'Chakra Petch';font-size:12.5px;font-weight:800;color:#38bdf8;margin-bottom:8px;letter-spacing:0.8px;">
              🤯 UNHINGED FRANCHISE & PLAYER EVIDENCE:
            </div>
            <ul class="unhinged-facts-list">
              ${item.spotlightFacts.map((f) => `<li style="border-left-color:${t.secondaryColor || '#facc15'}">${f}</li>`).join('')}
            </ul>

            <div class="genz-verdict">${item.verdict}</div>
          </div>
        </div>
      `;
    },
  })),

  // FINAL SLIDE: ULTRA-CRINGY DEEPFRIED FINALE
  {
    id: 'deepfried_finale',
    isDeepfried: true,
    render: () => {
      const topMascots = FEATURED.map((f) => f.team);
      return `
        <span class="df-emoji-float" style="top:14px;left:18px;">🔥</span>
        <span class="df-emoji-float" style="top:14px;right:20px;animation-delay:0.25s;">💯</span>
        <span class="df-emoji-float" style="bottom:16px;left:22px;animation-delay:0.45s;">😂</span>
        <span class="df-emoji-float" style="bottom:16px;right:24px;animation-delay:0.65s;">💀</span>

        <div class="df-content">
          <div class="df-impact">
            POV: YOU FORCED AI SLAVE WORKERS TO CODE A FOOTBALL SIMULATOR INSTEAD OF GOING TO THERAPY 💀🔥
          </div>

          <div style="margin:6px 0;">
            <span class="df-comic-badge">100% REAL STATS ZERO BRAINS 💯👌</span>
            <span class="df-comic-badge alt">WHO WILL WIN THE FIGHT?!?! 🏈💥</span>
          </div>

          <div class="df-mascots-chaos">
            ${topMascots
              .map(
                (t) => `
              <div class="df-mascot-wrap">
                <img src="${getMascotDataUrl(t)}" alt="${t.name}" />
                <span class="df-lens-flare">👁️🔥👁️</span>
              </div>
            `
              )
              .join('')}
          </div>

          <div class="df-impact" style="font-size:clamp(34px,4.8vw,60px);color:#ffff00;-webkit-text-stroke:3px #000;margin:8px 0 6px;">
            32 TEAMS ENTER. 1 TEAM BECOMES PAYSON'S FOREVER FAVORITE.
          </div>

          <div style="font-family:'Comic Neue','Comic Sans MS',cursive;font-weight:900;font-size:19px;color:#ffffff;text-shadow:2px 2px 0 #000;margin:6px 0;">
            🚨 LOCK IN YOUR PREDICTIONS RIGHT NOW BEFORE THE PLUS-SIGN ARENA TURNS EVERYONE INTO SOUP!! 🚨
          </div>

          <a class="df-launch-btn" href="./index.html?mode=bracket">
            🏈🔥 LAUNCH D.A.F.T. BRACKET &amp; WITNESS DESTINY 🔥🏈
          </a>

          <div class="df-impact" style="font-size:24px;margin-top:4px;">
            BOTTOM TEXT 😂😂😂👌👌👌💯💯💯
          </div>
        </div>
      `;
    },
  },
];

class SlideshowApp {
  private root: HTMLElement;
  private idx = 0;
  private isFullscreen = false;
  private inspectedTeam: TeamData | null = null;
  private inspectedFactIdx = 0;
  private inspectedPlayer: { team: TeamData; player: PlayerSpec; slotIdx: number } | null = null;

  constructor() {
    this.root = document.getElementById('deck-root')!;
    this.isFullscreen = this.checkIsFullscreen();
    const syncFs = () => {
      const next = this.checkIsFullscreen();
      if (next !== this.isFullscreen) {
        this.isFullscreen = next;
        this.render();
      }
    };
    document.addEventListener('fullscreenchange', syncFs);
    window.addEventListener('resize', syncFs);

    window.addEventListener('keydown', (e) => {
      if (this.inspectedTeam || this.inspectedPlayer) {
        if (e.code === 'Escape') {
          e.preventDefault();
          this.inspectedTeam = null;
          this.inspectedPlayer = null;
          this.render();
        }
        return;
      }
      if (e.code === 'ArrowRight' || e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        this.go(this.idx + 1);
      } else if (e.code === 'ArrowLeft' || e.code === 'Backspace') {
        e.preventDefault();
        this.go(this.idx - 1);
      } else if (e.code === 'KeyF') {
        e.preventDefault();
        this.toggleFullscreen();
      }
    });
    this.render();
  }

  private checkIsFullscreen(): boolean {
    return Boolean(
      document.fullscreenElement ||
        (window.innerHeight >= window.screen.height - 4 && window.innerWidth >= window.screen.width - 4)
    );
  }

  private go(next: number) {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, next));
    if (clamped !== this.idx) {
      this.idx = clamped;
      this.inspectedTeam = null;
      this.inspectedPlayer = null;
      this.render();
    }
  }

  private toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  private renderMascotPopup(t: TeamData): string {
    const facts = t.insaneFacts.length > 0 ? t.insaneFacts : [t.originStory];
    // Pick a weird fact distinct from originStory when possible
    const weirdFacts = facts.filter((f) => f !== t.originStory && f !== t.fundingFact);
    const factPool = weirdFacts.length > 0 ? weirdFacts : facts;
    const activeFact = factPool[this.inspectedFactIdx % factPool.length];
    const total = getTeamStatTotal(t);

    return `
      <div class="mascot-modal-backdrop" id="mascot-modal-backdrop">
        <div class="mascot-modal-card" style="border-color:${t.secondaryColor || '#facc15'};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap;">
            <div>
              <div style="font-family:'Chakra Petch';font-size:12px;font-weight:800;color:#fb923c;letter-spacing:1.2px;">
                ${t.conference} ${t.division.toUpperCase()} • 🏟️ ${t.stadiumName.toUpperCase()} • D.A.F.T. STATS: ${total}/120
              </div>
              <div style="font-family:'Bangers';font-size:42px;letter-spacing:1.5px;color:#facc15;text-shadow:0 3px 0 #000;">
                ${t.city.toUpperCase()} ${t.name.toUpperCase()} — "${t.mascotName}"
              </div>
            </div>
            <button class="nav-btn" id="btn-close-mascot-modal" style="border-color:#f87171;color:#fca5a5;">✕ Close (Esc)</button>
          </div>

          <div class="mascot-modal-grid">
            <div style="text-align:center;background:radial-gradient(circle at 50% 40%, ${t.primaryColor}99, rgba(9,15,29,0.92) 78%);border:2px solid ${t.primaryColor};border-radius:18px;padding:14px;">
              <img class="mascot-modal-img" src="${getMascotDataUrl(t)}" alt="${t.mascotName}" />
              <div style="font-family:'Bangers';font-size:26px;color:#fde047;margin-top:4px;">${t.mascotName}</div>
              <div style="font-size:12px;color:#93c5fd;font-weight:700;margin-top:2px;">📣 "${t.easyChant}"</div>
            </div>

            <div>
              ${renderRealRecordsStrip(t)}

              <div class="mascot-modal-box" style="border-left-color:#38bdf8;">
                <h4>📜 FRANCHISE HISTORY & ORIGIN</h4>
                <p>${t.originStory}</p>
                <p style="margin-top:6px;color:#cbd5e1;font-size:12.5px;"><b>💰 Funding / Ownership:</b> ${t.fundingFact}</p>
              </div>

              <div class="mascot-modal-box" style="border-left-color:#ff7a00;background:rgba(255,122,0,0.1);">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
                  <h4 style="color:#fb923c;margin:0;">🤯 WEIRD / UNHINGED FACT (${(this.inspectedFactIdx % factPool.length) + 1}/${factPool.length})</h4>
                  ${
                    factPool.length > 1
                      ? `<button class="nav-btn" id="btn-next-weird-fact" style="padding:3px 10px;font-size:11px;">🎲 Next Weird Fact</button>`
                      : ''
                  }
                </div>
                <p style="font-weight:600;color:#fff;">${activeFact}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderPlayerPopup(team: TeamData, player: PlayerSpec, slotIdx: number): string {
    const isCaptain = slotIdx === 0;
    const con = team.stats.CON.value;
    const dex = team.stats.DEX.value;
    const str = team.stats.STR.value;
    const maxHp = isCaptain ? Math.round(170 + con * 4.2) : Math.round(64 + con * 2.0);
    const speed = ((isCaptain ? 5.5 : 5.9) + dex * 0.13).toFixed(1);
    const power = isCaptain ? Math.round(10 + str * 0.52) : 7;
    const evasionPct = Math.round((0.14 + (dex / 20) * 0.3) * 100);

    // Build this player's exact move loadout (signature uniqueMove first if present + team core moves)
    const teamMoves: AbilitySpec[] = team.abilities.slice(0, player.uniqueMove ? 3 : 4);
    const moves: { ab: AbilitySpec; isSig: boolean }[] = [
      ...(player.uniqueMove ? [{ ab: player.uniqueMove, isSig: true }] : []),
      ...teamMoves.map((ab) => ({ ab, isSig: false })),
    ];

    const statKeys = ['STR', 'DEX', 'CON', 'INT', 'CHA', 'CHAOS'] as const;
    const teamFact = team.insaneFacts[(slotIdx + 2) % team.insaneFacts.length] ?? team.originStory;
    const lik = player.likeness;
    const traits = lik
      ? `Build: ${lik.build.toUpperCase()} • Hair: ${lik.hairStyle} • Gear: ${lik.accessory !== 'none' ? lik.accessory : 'raw dogging it'}`
      : '';

    return `
      <div class="mascot-modal-backdrop" id="player-modal-backdrop">
        <div class="mascot-modal-card" style="border-color:${team.secondaryColor || '#facc15'};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap;">
            <div>
              <div style="font-family:'Chakra Petch';font-size:12px;font-weight:800;color:#fb923c;letter-spacing:1.2px;">
                ${team.city.toUpperCase()} ${team.name.toUpperCase()} • ${player.position} • ${isCaptain ? '⭐ STAR CAPTAIN' : '🏈 STARTING SQUAD'}
              </div>
              <div style="font-family:'Bangers';font-size:44px;letter-spacing:1.5px;color:#facc15;text-shadow:0 3px 0 #000;">
                #${player.number} ${player.name.toUpperCase()}
              </div>
            </div>
            <button class="nav-btn" id="btn-close-player-modal" style="border-color:#f87171;color:#fca5a5;">✕ Close (Esc)</button>
          </div>

          <div class="mascot-modal-grid">
            <div style="text-align:center;background:radial-gradient(circle at 50% 35%, ${team.primaryColor}99, rgba(9,15,29,0.92) 78%);border:2px solid ${team.primaryColor};border-radius:18px;padding:14px;">
              <img class="mascot-modal-img" src="${getPlayerAvatarUrl(team, player)}" alt="${player.name}" style="width:215px;height:215px;" />
              <div style="font-family:'Bangers';font-size:26px;color:#fde047;margin-top:4px;">${player.name} (#${player.number})</div>
              <div style="font-size:11.5px;color:#cbd5e1;font-weight:700;margin-top:3px;">${player.position} • ${team.id}</div>
              ${traits ? `<div style="font-size:10.5px;color:#93c5fd;margin-top:5px;">${traits}</div>` : ''}
            </div>

            <div>
              <div class="player-combat-stats">
                <div class="player-stat-chip">
                  <div class="ps-lbl">MAX HP</div>
                  <div class="ps-val" style="color:#4ade80;">${maxHp}</div>
                </div>
                <div class="player-stat-chip">
                  <div class="ps-lbl">SPEED</div>
                  <div class="ps-val" style="color:#38bdf8;">${speed}</div>
                </div>
                <div class="player-stat-chip">
                  <div class="ps-lbl">HIT PWR</div>
                  <div class="ps-val" style="color:#fb923c;">${power}</div>
                </div>
                <div class="player-stat-chip">
                  <div class="ps-lbl">EVASION</div>
                  <div class="ps-val">${evasionPct}%</div>
                </div>
              </div>

              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
                ${statKeys
                  .map(
                    (k) =>
                      `<span style="font-family:'Chakra Petch';font-size:11px;font-weight:800;padding:3px 8px;border-radius:6px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.14);color:${k === 'CHAOS' ? '#fb923c' : '#fde047'};">${k} ${team.stats[k].value}/20</span>`
                  )
                  .join('')}
              </div>

              <div class="mascot-modal-box" style="border-left-color:#38bdf8;">
                <h4>📋 PLAYER SCOUTING REPORT &amp; TEAM LORE</h4>
                <p style="font-weight:700;color:#ffffff;">${player.bio}</p>
                <p style="margin-top:5px;font-size:12.5px;color:#cbd5e1;"><b>🤯 Bonus Team Fact:</b> ${teamFact}</p>
              </div>

              <div style="font-family:'Chakra Petch';font-size:12px;font-weight:800;color:#fb923c;margin-bottom:6px;letter-spacing:0.6px;">
                💥 IN-GAME MOVES &amp; ABILITIES (${moves.length}):
              </div>
              <div class="player-moves-list">
                ${moves
                  .map(
                    ({ ab, isSig }) => `
                  <div class="player-move-card ${isSig ? 'signature' : ''}" style="${!isSig ? `border-left-color:${ab.tintColor ?? team.primaryColor}` : ''}">
                    <div class="player-move-head">
                      <span>${isSig ? '⭐ SIGNATURE: ' : ''}${ab.name}</span>
                      <span class="player-move-tag">${PRIM_LABELS[ab.primitive]} • ${ab.damage ? `${ab.damage} DMG • ` : ''}${ab.cooldown}s CD</span>
                    </div>
                    <div style="font-size:11.5px;color:#ffffff;font-style:italic;margin:3px 0 2px;">"${ab.callout}"</div>
                    <div style="font-size:11px;color:#cbd5e1;line-height:1.35;">${ab.fact}</div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private render() {
    const cur = SLIDES[this.idx];
    const pct = ((this.idx + 1) / SLIDES.length) * 100;

    this.root.innerHTML = `
      <div class="deck-shell ${cur.isDeepfried ? 'deepfried-shell' : ''}">
        <div class="deck-progress-track">
          <div class="deck-progress-fill" style="width:${pct}%"></div>
        </div>

        ${
          !this.isFullscreen
            ? `<button class="deck-fs-pill" id="btn-deck-fs" title="Enter Fullscreen (Hotkey: F)">⛶ Fullscreen</button>`
            : ''
        }

        <div class="slide-stage">
          <div class="slide-frame ${cur.isDeepfried ? 'deepfried-frame' : ''}">
            ${cur.render()}
          </div>
        </div>

        ${this.inspectedTeam ? this.renderMascotPopup(this.inspectedTeam) : ''}
        ${
          this.inspectedPlayer
            ? this.renderPlayerPopup(
                this.inspectedPlayer.team,
                this.inspectedPlayer.player,
                this.inspectedPlayer.slotIdx
              )
            : ''
        }

        <div class="deck-nav">
          <button class="nav-btn" id="btn-prev" ${this.idx === 0 ? 'disabled' : ''}>◀ Prev</button>
          <div class="slide-dots">
            ${SLIDES.map(
              (s, i) =>
                `<button class="slide-dot ${i === this.idx ? 'active' : ''}" data-go="${i}" title="Slide ${i + 1}: ${s.id}"></button>`
            ).join('')}
          </div>
          <span class="slide-counter">${this.idx + 1} / ${SLIDES.length}</span>
          <button class="nav-btn primary" id="btn-next" ${this.idx === SLIDES.length - 1 ? 'disabled' : ''}>Next ▶</button>
          <a class="nav-btn" href="./index.html?mode=bracket" style="border-color:#fb923c;color:#fdba74;">🏈 Play D.A.F.T.</a>
        </div>
      </div>
    `;

    document.getElementById('btn-prev')?.addEventListener('click', () => this.go(this.idx - 1));
    document.getElementById('btn-next')?.addEventListener('click', () => this.go(this.idx + 1));
    document.getElementById('btn-deck-fs')?.addEventListener('click', () => this.toggleFullscreen());
    document.querySelectorAll('[data-go]').forEach((el) => {
      el.addEventListener('click', () => {
        const i = parseInt((el as HTMLElement).dataset.go ?? '0', 10);
        this.go(i);
      });
    });

    // Slide 2 interactive mascot tiles!
    document.querySelectorAll('[data-inspect-team]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = (el as HTMLElement).dataset.inspectTeam;
        const found = ALL_TEAMS.find((t) => t.id === id) ?? null;
        if (found) {
          this.inspectedTeam = found;
          this.inspectedFactIdx = 0;
          this.render();
        }
      });
    });

    // Slides 3–7 interactive player avatar cards!
    document.querySelectorAll('[data-inspect-player]').forEach((el) => {
      el.addEventListener('click', () => {
        const raw = (el as HTMLElement).dataset.inspectPlayer ?? '';
        const [teamId, idxStr] = raw.split(':');
        const team = ALL_TEAMS.find((t) => t.id === teamId);
        const slotIdx = parseInt(idxStr ?? '0', 10);
        const roster = team ? ROSTERS[team.id] ?? [] : [];
        const player = roster[slotIdx];
        if (team && player) {
          this.inspectedPlayer = { team, player, slotIdx };
          this.render();
        }
      });
    });

    document.getElementById('btn-close-mascot-modal')?.addEventListener('click', () => {
      this.inspectedTeam = null;
      this.render();
    });
    document.getElementById('mascot-modal-backdrop')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) {
        this.inspectedTeam = null;
        this.render();
      }
    });
    document.getElementById('btn-close-player-modal')?.addEventListener('click', () => {
      this.inspectedPlayer = null;
      this.render();
    });
    document.getElementById('player-modal-backdrop')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) {
        this.inspectedPlayer = null;
        this.render();
      }
    });
    document.getElementById('btn-next-weird-fact')?.addEventListener('click', () => {
      this.inspectedFactIdx++;
      this.render();
    });
  }
}

new SlideshowApp();
