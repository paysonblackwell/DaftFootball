import './style.css';
import rawTeams from './data/teams.json';
import {
  AbilityPrimitive,
  BracketMatch,
  ChyronItem,
  FeedEntry,
  FootballFormat,
  GameMode,
  MatchRules,
  TeamData,
} from './types';
import { getMascotDataUrl } from './art/mascotSvg';
import { getPlayerDataUrl } from './art/playerSvg';
import { CameraMode, Stadium3D } from './engine/field3d';
import { BattleSimulation, MascotUnit, MatchResult } from './engine/simulation';
import { DivisionBracketManager, GauntletManager } from './engine/tournament';
import { sound } from './engine/audio';

const ALL_TEAMS = rawTeams as TeamData[];

function getPlaystyleSummary(t: TeamData): string {
  const str = t.stats.STR.value;
  const intel = t.stats.INT.value;
  const dex = t.stats.DEX.value;
  const chaos = t.stats.CHAOS.value;
  const runPct = Math.round(Math.min(75, Math.max(32, 48 + (str - intel) * 3)));
  const iq = intel >= 14 ? 'Smart Ability IQ' : intel <= 10 ? 'Reckless Chaos AI' : 'Balanced AI';
  const style =
    str >= 16 ? '💪 Ground & Pound' : dex >= 16 ? '⚡ Speed & Jukes' : chaos >= 18 ? '🎲 Pure Anarchy' : intel >= 15 ? '🧠 Tactical Air Raid' : '🏈 Smashmouth';
  return `${style} • ~${runPct}% Runs • ${iq}`;
}

const CAMERA_LABELS: Record<CameraMode, string> = {
  broadcast: '📺 Broadcast',
  third_person: '🎥 3rd-Person',
  action: '🏃 Action',
};

const PRIM_LABELS: Record<AbilityPrimitive, string> = {
  aura_debuff: '💧 AURA',
  self_buff: '🔥 BUFF',
  projectile: '🎯 THROW',
  dash_slam: '💨 SLAM',
  summon_minions: '👥 SUMMON',
  hazard_zone: '☣️ HAZARD',
  crowd_control: '🚩 CC',
  steal_or_swap: '🧲 STEAL',
  heal_or_shield: '🛡️ HEAL',
  chaos_gamble: '🎲 GAMBLE',
  weather_global: '⛈️ WEATHER',
  timed_backfire: '💣 BACKFIRE',
  flip_upside_down: '🙃 FLIP',
  stat_reverse: '🔄 INVERT',
  mass_teleport: '🌀 WARP',
  big_head_mode: '🗿 BIG HEAD',
  cartoon_gore: '🩸 GORE',
  annoying_chant: '📢 CHANT',
  barricade_wall: '🧱 WALL',
  wind_tunnel: '🌪️ WIND',
  rolling_hazard: '🎳 ROLL',
  turf_crack: '⚡ CRACK',
  illegal_cheap_shot: '🕶️ DIRTY',
};

interface PendingMatchConfig {
  sourceMode: GameMode;
  title: string;
  subtitle: string;
  sideAName: string;
  sideBName: string;
  sideAColor: string;
  sideBColor: string;
  sideATeams: TeamData[];
  sideBTeams: TeamData[];
  allTeams?: TeamData[];
  rules: MatchRules;
  canToggleRules: boolean;
  roundNumber: number;
  bracketMatchId?: string;
  isNeutralSite?: boolean;
}

class GridironBrawlApp {
  private stadium: Stadium3D;
  private sim: BattleSimulation;
  private gauntlet = new GauntletManager();
  private bracket = new DivisionBracketManager();

  private overlayEl: HTMLElement;
  private hudRoot: HTMLElement;

  private feed: FeedEntry[] = [];
  private chyron: ChyronItem = {
    tag: 'WELCOME TO D.A.F.T.',
    text: 'Dumb American Football Tool™ — Zero analytics, 100% brainrot. 32 cursed franchises, blind refs, limb trauma, 4-goal + scrambles & zero mercy!',
    color: '#FACC15',
  };

  private modalState: 'title' | 'vs' | 'bracket' | 'round_end' | 'champion' | 'codex' | 'none' = 'title';
  private prevModalState: 'title' | 'vs' | 'bracket' | 'round_end' | 'champion' | 'none' = 'title';
  private lastResult: MatchResult | null = null;
  private pendingMatch: PendingMatchConfig | null = null;
  private vsInspectedTeam: TeamData = ALL_TEAMS.find((t) => t.id === 'SEA') ?? ALL_TEAMS[0];
  private codexTeam: TeamData = ALL_TEAMS.find((t) => t.id === 'SEA') ?? ALL_TEAMS[0];
  private favoriteTeamId: string = 'SEA';
  private footballOpponentId: string = 'SF';
  private preferredPlayoffRules: MatchRules = 'football';
  private footballFormat: FootballFormat = 'quarters';
  private isFastSimming = false;
  private fastSimStatus = '';
  private fastSimLiveScore = '';
  private otherModesOpen = false;
  private isFullscreen = false;

  private checkIsFullscreen(): boolean {
    if (typeof document === 'undefined' || typeof window === 'undefined') return false;
    return Boolean(
      document.fullscreenElement ||
        (window.innerHeight >= window.screen.height - 4 && window.innerWidth >= window.screen.width - 4)
    );
  }

  // Cached DOM nodes for zero-flicker unit overlays!
  private unitTagMap = new Map<number, { el: HTMLElement; sig: string }>();
  private refTagEl: HTMLElement;
  private bannerLayerEl: HTMLElement;
  private lastBannerSig = '';
  private lastPhaseSeen = '';

  private lastFrameTime = performance.now();
  private hudThrottle = 0;

  constructor() {
    const canvasContainer = document.getElementById('canvas-container')!;
    this.overlayEl = document.getElementById('overlay-layer')!;
    this.hudRoot = document.getElementById('hud-root')!;
    this.bannerLayerEl = document.createElement('div');
    this.overlayEl.appendChild(this.bannerLayerEl);
    this.refTagEl = document.createElement('div');
    this.refTagEl.className = 'unit-tag';
    this.overlayEl.appendChild(this.refTagEl);

    this.stadium = new Stadium3D(canvasContainer);
    this.sim = new BattleSimulation(this.stadium, {
      onFeed: (entry) => {
        this.feed.unshift(entry);
        if (this.feed.length > 26) this.feed.pop();
      },
      onChyron: (item) => {
        this.chyron = item;
      },
      onMatchEnd: (res) => {
        this.handleMatchEnd(res);
      },
    });
    this.sim.favoriteTeamId = this.favoriteTeamId;

    // Keep top-right fullscreen indicator in sync whenever fullscreen or window size changes
    this.isFullscreen = this.checkIsFullscreen();
    const syncFs = () => {
      const next = this.checkIsFullscreen();
      if (next !== this.isFullscreen) {
        this.isFullscreen = next;
        this.renderHud();
      }
    };
    document.addEventListener('fullscreenchange', syncFs);
    window.addEventListener('resize', syncFs);

    // Click ANY player on the 3D field to inspect LIVE while playing OR while paused!
    this.stadium.renderer.domElement.addEventListener('pointerdown', (e) => {
      sound.unlock();
      if (this.modalState !== 'none') return;
      const picked = this.sim.pickUnitAtScreen(e.clientX, e.clientY);
      if (picked) {
        this.sim.selectedUid = picked.uid;
        this.renderHud();
      } else {
        this.sim.selectedUid = null;
        this.renderHud();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (this.modalState === 'none' && this.sim.matchActive) {
        if (e.code === 'KeyP') {
          this.sim.paused = !this.sim.paused;
          this.renderHud();
        } else if (e.code === 'KeyC') {
          this.cycleCameraMode();
        } else if (this.sim.controlledUid === null) {
          // Instant speed hotkeys when spectating (works in fullscreen & windowed!)
          const speedMap: Record<string, number> = {
            Digit1: 1,
            Digit2: 2,
            Digit3: 5,
            Digit4: 10,
            Digit5: 20,
          };
          if (speedMap[e.code] !== undefined) {
            this.sim.speedMultiplier = speedMap[e.code];
            this.renderHud();
          }
        }
      }
    });

    // Scenic Football Arcade preview behind Title Screen
    const sea = ALL_TEAMS.find((t) => t.id === 'SEA') ?? ALL_TEAMS[0];
    const sf = ALL_TEAMS.find((t) => t.id === 'SF') ?? ALL_TEAMS[1];
    this.sim.startFootballMatch([sea], [sf], sea.name, sf.name, sea.primaryColor, sf.primaryColor, this.footballFormat, false, true);
    this.sim.paused = true;

    // Support launching straight into the default NFL Division Playoff Bracket from the Slideshow (?mode=bracket)!
    const params = new URLSearchParams(window.location.search);
    if (params.get('mode') === 'bracket') {
      this.bracket.startNew(ALL_TEAMS);
      this.sim.paused = true;
      this.modalState = 'bracket';
    }

    this.renderHud();
    requestAnimationFrame(this.loop);
  }

  private cycleCameraMode() {
    const order: CameraMode[] = ['third_person', 'broadcast', 'action'];
    const next = order[(order.indexOf(this.stadium.cameraMode) + 1) % order.length];
    this.stadium.cameraMode = next;
    this.renderHud();
  }

  private loop = (now: number) => {
    const dt = Math.min(0.05, (now - this.lastFrameTime) / 1000);
    this.lastFrameTime = now;

    this.sim.update(dt);
    this.stadium.update(dt);
    this.renderUnitOverlays();

    // Automatically re-render HUD when playPhase transitions into/out of intro_home, intro_away, or halftime!
    const curPhase = this.sim.isFootballRules ? this.sim.fbState.playPhase : '';
    if (curPhase !== this.lastPhaseSeen && this.modalState === 'none') {
      const wasSpecial = ['intro_home', 'intro_away', 'halftime'].includes(this.lastPhaseSeen);
      const isSpecial = ['intro_home', 'intro_away', 'halftime'].includes(curPhase);
      this.lastPhaseSeen = curPhase;
      if (wasSpecial || isSpecial) {
        this.renderHud();
      }
    }

    this.hudThrottle += dt;
    if (this.hudThrottle >= 0.14) {
      this.hudThrottle = 0;
      if (this.modalState === 'none') {
        this.updateLiveHudNumbers();
      }
    }

    requestAnimationFrame(this.loop);
  };

  private openVsPage(cfg: PendingMatchConfig) {
    this.pendingMatch = cfg;
    const pool = cfg.allTeams && cfg.allTeams.length > 0 ? cfg.allTeams : [...cfg.sideATeams, ...cfg.sideBTeams];
    const favInPool = pool.find((t) => t.id === this.favoriteTeamId);
    this.vsInspectedTeam = favInPool ?? pool[0] ?? ALL_TEAMS[0];
    this.sim.paused = true;
    this.modalState = 'vs';
    this.renderHud();
  }

  private launchPendingMatch(skipIntro = false) {
    const cfg = this.pendingMatch;
    if (!cfg) return;
    sound.unlock();
    this.feed = [];
    this.sim.favoriteTeamId = this.favoriteTeamId;
    // Always start every match at 1x speed!
    this.sim.speedMultiplier = 1;
    sound.currentSpeed = 1;
    this.sim.paused = false;
    this.modalState = 'none';
    this.lastPhaseSeen = '';

    if (cfg.sourceMode === 'rumble') {
      this.sim.startRoyalRumble(ALL_TEAMS);
    } else if (cfg.sourceMode === 'chaos4' && cfg.allTeams && cfg.allTeams.length === 4) {
      this.sim.startChaos4Football(cfg.allTeams);
    } else if (cfg.sourceMode === 'bracket' && cfg.allTeams && cfg.allTeams.length === 4) {
      this.bracket.activeMatchId = cfg.bracketMatchId ?? null;
      this.sim.startDivisionPlusFootball(cfg.allTeams, cfg.title);
    } else if (cfg.rules === 'football') {
      if (cfg.bracketMatchId) this.bracket.activeMatchId = cfg.bracketMatchId;
      this.sim.startFootballMatch(
        cfg.sideATeams,
        cfg.sideBTeams,
        cfg.sideAName,
        cfg.sideBName,
        cfg.sideAColor,
        cfg.sideBColor,
        this.footballFormat,
        Boolean(cfg.isNeutralSite),
        skipIntro
      );
    } else {
      if (cfg.bracketMatchId) this.bracket.activeMatchId = cfg.bracketMatchId;
      this.sim.startGauntletMatch(
        cfg.sideATeams,
        cfg.sideBTeams,
        cfg.roundNumber,
        cfg.sideAName,
        cfg.sideBName,
        cfg.sideAColor,
        cfg.sideBColor
      );
    }

    this.renderHud();
  }

  private startQuickFootball() {
    sound.unlock();
    const teamA = ALL_TEAMS.find((t) => t.id === this.favoriteTeamId) ?? ALL_TEAMS[0];
    let teamB = ALL_TEAMS.find((t) => t.id === this.footballOpponentId && t.id !== teamA.id);
    if (!teamB) {
      teamB = ALL_TEAMS.find((t) => t.conference === teamA.conference && t.division === teamA.division && t.id !== teamA.id) ?? ALL_TEAMS[1];
      this.footballOpponentId = teamB.id;
    }
    this.openVsPage({
      sourceMode: 'football',
      title: `FOOTBALL ARCADE @ ${teamA.stadiumName.toUpperCase()}`,
      subtitle: `Home-Field Modifier: ${teamA.homeModifier.name} (${Math.round(teamA.homeFanRatio * 100)}% Home Crowd) • Real 2026 Players, Blind Refs, Limb Trauma & Weird Halftime Show!`,
      sideAName: teamA.name,
      sideBName: teamB.name,
      sideAColor: teamA.primaryColor,
      sideBColor: teamB.primaryColor,
      sideATeams: [teamA],
      sideBTeams: [teamB],
      rules: 'football',
      canToggleRules: true,
      roundNumber: 1,
      isNeutralSite: false,
    });
  }

  private startChaos4Mode() {
    sound.unlock();
    const fav = ALL_TEAMS.find((t) => t.id === this.favoriteTeamId) ?? ALL_TEAMS[0];
    // Pick 3 division rivals so it's a 4-Team Division Chaos Football war!
    const rivals = ALL_TEAMS.filter((t) => t.conference === fav.conference && t.division === fav.division && t.id !== fav.id);
    const quartet = [fav, ...rivals].slice(0, 4);
    this.openVsPage({
      sourceMode: 'chaos4',
      title: `4-TEAM CHAOS FOOTBALL: ${fav.conference} ${fav.division.toUpperCase()}`,
      subtitle: 'ALL 4 FRANCHISES ON ONE FIELD AT ONCE WITH TWO LIVE SLIPPERY 3D FOOTBALLS! First team to 21 pts wins!',
      sideAName: '4 TEAMS',
      sideBName: '2 BALLS',
      sideAColor: quartet[0].primaryColor,
      sideBColor: quartet[1].primaryColor,
      sideATeams: quartet,
      sideBTeams: [],
      allTeams: quartet,
      rules: 'football',
      canToggleRules: false,
      roundNumber: 1,
      isNeutralSite: true,
    });
  }

  private startDivisionBracket() {
    sound.unlock();
    this.bracket.startNew(ALL_TEAMS);
    this.sim.paused = true;
    this.modalState = 'bracket';
    this.renderHud();
  }

  private startHalvingGauntlet() {
    sound.unlock();
    const r1 = this.gauntlet.startNew(ALL_TEAMS);
    this.openVsPage({
      sourceMode: 'gauntlet',
      title: r1.title,
      subtitle: r1.subtitle,
      sideAName: r1.sideAName,
      sideBName: r1.sideBName,
      sideAColor: r1.sideAColor,
      sideBColor: r1.sideBColor,
      sideATeams: r1.sideATeams,
      sideBTeams: r1.sideBTeams,
      rules: 'football',
      canToggleRules: true,
      roundNumber: r1.roundNumber,
    });
  }

  private startRoyalRumbleVs() {
    sound.unlock();
    this.openVsPage({
      sourceMode: 'rumble',
      title: '32-MASCOT ROYAL RUMBLE',
      subtitle: 'All 32 franchises brawl simultaneously inside a shrinking Red Zone! Click any team below to inspect their 10-move pool & insane facts.',
      sideAName: 'ALL 32 NFL TEAMS',
      sideBName: '',
      sideAColor: '#1E293B',
      sideBColor: '#1E293B',
      sideATeams: ALL_TEAMS,
      sideBTeams: [],
      allTeams: ALL_TEAMS,
      rules: 'brawl',
      canToggleRules: false,
      roundNumber: 1,
    });
  }

  private openBracketMatchVs(m: BracketMatch) {
    if (!this.bracket.isMatchPlayable(m)) return;
    if (m.stage === 'division') {
      this.openVsPage({
        sourceMode: 'bracket',
        title: `${m.title.toUpperCase()} (4-GOAL + ARENA)`,
        subtitle: `4 FULL 7-PLAYER TEAMS (28 players) on a Plus-Sign (+) field! All 4 squads start near center scrambling for the middle ball — score in your team's end zone (W: ${m.teams[0]?.id} • E: ${m.teams[1]?.id} • N: ${m.teams[2]?.id} • S: ${m.teams[3]?.id})! First to 21 pts wins the Division Crown!`,
        sideAName: `${m.conference} ${m.division}`,
        sideBName: '4 GOALS (+)',
        sideAColor: m.teams[0].primaryColor,
        sideBColor: m.teams[1].primaryColor,
        sideATeams: m.teams,
        sideBTeams: [],
        allTeams: m.teams,
        rules: 'football',
        canToggleRules: false,
        roundNumber: 1,
        bracketMatchId: m.id,
        isNeutralSite: true,
      });
    } else {
      const a = m.teams[0];
      const b = m.teams[1];
      const isNeutral = m.stage === 'superbrawl';
      this.openVsPage({
        sourceMode: 'bracket',
        title: `${m.stageLabel}: ${a.city} vs ${b.city}`,
        subtitle: isNeutral
          ? '🏟️ NEUTRAL-SITE SUPER BRAWL CHAMPIONSHIP — Zero Home-Field Advantage! 50/50 Crowd Split!'
          : `Hosted at ${a.stadiumName} (${a.homeModifier.name}) — Winner advances in the NFL Playoffs!`,
        sideAName: a.name,
        sideBName: b.name,
        sideAColor: a.primaryColor,
        sideBColor: b.primaryColor,
        sideATeams: [a],
        sideBTeams: [b],
        rules: this.preferredPlayoffRules,
        canToggleRules: true,
        roundNumber: m.stage === 'superbrawl' ? 5 : m.stage === 'conference' ? 4 : 3,
        bracketMatchId: m.id,
        isNeutralSite: isNeutral,
      });
    }
  }

  private handleMatchEnd(res: MatchResult) {
    this.lastResult = res;
    const srcMode = this.pendingMatch?.sourceMode ?? this.sim.mode;

    if (srcMode === 'rumble' || srcMode === 'football' || srcMode === 'chaos4') {
      const champ = res.winnerTeam ?? res.mvpTeam;
      this.modalState = 'champion';
      sound.championshipFanfare(champ.name);
      this.renderHud();
      return;
    }

    if (srcMode === 'bracket' && this.bracket.activeMatchId) {
      const m = this.bracket.getMatch(this.bracket.activeMatchId);
      if (m) {
        const winTeam =
          res.winnerSide === 'FFA'
            ? res.winnerTeam ?? res.mvpTeam
            : res.winnerSide === 'A'
              ? m.teams[0]
              : m.teams[1] ?? res.mvpTeam;
        this.bracket.recordWinner(
          m.id,
          winTeam,
          res.scoreSummary ?? (res.winMethod === 'TOUCHDOWN' ? 'Touchdown Win' : 'Knockout Win')
        );
      }
      this.bracket.activeMatchId = null;
      if (this.bracket.champion) {
        this.modalState = 'champion';
        sound.championshipFanfare(this.bracket.champion.name);
      } else {
        this.modalState = 'bracket';
      }
      this.renderHud();
      return;
    }

    const { nextRound, champion } = this.gauntlet.recordWinner(
      res.winnerSide === 'B' ? 'B' : 'A',
      res.winMethod,
      res.mvpTeam
    );

    if (champion) {
      this.modalState = 'champion';
      sound.championshipFanfare(champion.name);
    } else if (nextRound) {
      this.modalState = 'round_end';
    }
    this.renderHud();
  }

  /** Plays a REAL bracket match at maximum speed inside BattleSimulation and records the real score! */
  private async runRealBracketSim(m: BracketMatch, labelPrefix = ''): Promise<MatchResult | null> {
    if (!this.bracket.isMatchPlayable(m)) return null;
    this.fastSimStatus = `${labelPrefix}Simulating REAL match: ${m.title}...`;
    this.fastSimLiveScore = 'Starting engine...';
    this.renderHud();

    const res = await this.sim.runFastMatchAsync(
      () => {
        if (m.stage === 'division') {
          this.sim.startDivisionPlusFootball(m.teams, m.title);
        } else {
          const a = m.teams[0];
          const b = m.teams[1];
          const isNeutral = m.stage === 'superbrawl';
          if (this.preferredPlayoffRules === 'football') {
            this.sim.startFootballMatch(
              [a],
              [b],
              a.name,
              b.name,
              a.primaryColor,
              b.primaryColor,
              this.footballFormat,
              isNeutral,
              true
            );
          } else {
            this.sim.startGauntletMatch(
              [a],
              [b],
              m.stage === 'superbrawl' ? 5 : m.stage === 'conference' ? 4 : 3,
              a.name,
              b.name,
              a.primaryColor,
              b.primaryColor
            );
          }
        }
      },
      () => {
        // Push real live ticking score straight to DOM without rebuilding modal!
        let liveTxt = '';
        if (this.sim.isChaos4Mode && this.sim.fbState.chaosScores) {
          liveTxt = this.sim.fbState.chaosScores.map((s) => `${s.teamId} ${s.score}`).join(' • ');
        } else if (this.sim.isFootballRules) {
          const a = m.teams[0];
          const b = m.teams[1];
          const qStr = this.sim.fbState.format === 'quarters' ? `Q${Math.min(4, this.sim.fbState.quarter)} ` : '';
          liveTxt = `${qStr}${a?.id ?? 'A'} ${this.sim.fbState.scoreA} - ${this.sim.fbState.scoreB} ${b?.id ?? 'B'}`;
        } else {
          const aAlive = this.sim.units.filter((u) => u.alive && !u.isSummon && u.side === 'A').length;
          const bAlive = this.sim.units.filter((u) => u.alive && !u.isSummon && u.side === 'B').length;
          liveTxt = `${m.teams[0]?.id ?? 'A'} (${aAlive}) vs ${m.teams[1]?.id ?? 'B'} (${bAlive})`;
        }
        this.fastSimLiveScore = liveTxt;
        const el = document.getElementById('fast-sim-live-score');
        if (el) el.textContent = liveTxt;
      }
    );

    const winTeam =
      res.winnerSide === 'FFA'
        ? res.winnerTeam ?? res.mvpTeam
        : res.winnerSide === 'A'
          ? m.teams[0]
          : m.teams[1] ?? res.mvpTeam;
    this.bracket.recordWinner(m.id, winTeam, res.scoreSummary ?? `${winTeam.id} Win`);
    return res;
  }

  private async simBracketMatchReal(matchId: string) {
    if (this.isFastSimming) return;
    const m = this.bracket.getMatch(matchId);
    if (!m || !this.bracket.isMatchPlayable(m)) return;
    sound.unlock();
    this.isFastSimming = true;
    try {
      const res = await this.runRealBracketSim(m);
      if (this.bracket.champion && res) {
        this.lastResult = res;
        this.pendingMatch = {
          sourceMode: 'bracket',
          title: 'SUPER BRAWL CHAMPIONSHIP',
          subtitle: '',
          sideAName: m.teams[0]?.name ?? '',
          sideBName: m.teams[1]?.name ?? '',
          sideAColor: m.teams[0]?.primaryColor ?? '#000',
          sideBColor: m.teams[1]?.primaryColor ?? '#000',
          sideATeams: m.teams[0] ? [m.teams[0]] : [],
          sideBTeams: m.teams[1] ? [m.teams[1]] : [],
          rules: this.preferredPlayoffRules,
          canToggleRules: false,
          roundNumber: 5,
          isNeutralSite: true,
        };
        this.modalState = 'champion';
        sound.championshipFanfare(this.bracket.champion.name);
      }
    } finally {
      this.isFastSimming = false;
      this.fastSimStatus = '';
      this.fastSimLiveScore = '';
      this.renderHud();
    }
  }

  private async simBracketStageReal() {
    if (this.isFastSimming) return;
    const firstOpen = this.bracket.getNextPlayableMatch();
    if (!firstOpen) return;
    sound.unlock();
    const targetStage = firstOpen.stage;
    const toSim = this.bracket.matches.filter((m) => m.stage === targetStage && this.bracket.isMatchPlayable(m));
    if (toSim.length === 0) return;

    this.isFastSimming = true;
    let lastRes: MatchResult | null = null;
    let lastMatch: BracketMatch = toSim[0];
    try {
      for (let i = 0; i < toSim.length; i++) {
        lastMatch = toSim[i];
        lastRes = await this.runRealBracketSim(toSim[i], `(${i + 1}/${toSim.length}) `);
      }
      if (this.bracket.champion && lastRes) {
        this.lastResult = lastRes;
        this.pendingMatch = {
          sourceMode: 'bracket',
          title: 'SUPER BRAWL CHAMPIONSHIP',
          subtitle: '',
          sideAName: lastMatch.teams[0]?.name ?? '',
          sideBName: lastMatch.teams[1]?.name ?? '',
          sideAColor: lastMatch.teams[0]?.primaryColor ?? '#000',
          sideBColor: lastMatch.teams[1]?.primaryColor ?? '#000',
          sideATeams: lastMatch.teams[0] ? [lastMatch.teams[0]] : [],
          sideBTeams: lastMatch.teams[1] ? [lastMatch.teams[1]] : [],
          rules: this.preferredPlayoffRules,
          canToggleRules: false,
          roundNumber: 5,
          isNeutralSite: true,
        };
        this.modalState = 'champion';
        sound.championshipFanfare(this.bracket.champion.name);
      }
    } finally {
      this.isFastSimming = false;
      this.fastSimStatus = '';
      this.fastSimLiveScore = '';
      this.renderHud();
    }
  }

  /** Zero-flicker DOM-cached projected overlays (players + blind ref callout)! */
  private renderUnitOverlays() {
    const chantText = this.sim.activeChant && this.modalState === 'none' ? this.sim.activeChant.text : '';
    const chantColor = this.sim.activeChant?.color ?? '#000';
    const phaseBanner =
      (this.sim.isFootballRules || this.sim.isChaos4Mode) && this.sim.fbState.phaseBanner && this.modalState === 'none'
        ? this.sim.fbState.phaseBanner
        : '';
    const bannerSig = `${chantText}|${chantColor}|${phaseBanner}`;
    if (bannerSig !== this.lastBannerSig) {
      this.lastBannerSig = bannerSig;
      let bHtml = '';
      if (chantText) bHtml += `<div class="chant-banner" style="background:${chantColor}">📢 ${chantText}</div>`;
      if (phaseBanner) bHtml += `<div class="fb-phase-banner">${phaseBanner}</div>`;
      this.bannerLayerEl.innerHTML = bHtml;
    }

    // Blind Referee callout overlay!
    const ref = this.sim.sidelineActors.find((a) => a.kind === 'ref');
    if (ref && ref.calloutTimer > 0 && ref.calloutText && this.modalState === 'none') {
      const rp = this.stadium.worldToScreen(ref.x, 2.8, ref.z);
      if (rp.visible) {
        this.refTagEl.style.display = 'flex';
        this.refTagEl.style.left = `${rp.x.toFixed(1)}px`;
        this.refTagEl.style.top = `${rp.y.toFixed(1)}px`;
        if (this.refTagEl.dataset.txt !== ref.calloutText) {
          this.refTagEl.dataset.txt = ref.calloutText;
          this.refTagEl.innerHTML = `<div class="speech-bubble" style="border-color:#FFE600;background:#FEF9C3">${ref.calloutText}</div>`;
        }
      } else {
        this.refTagEl.style.display = 'none';
      }
    } else {
      this.refTagEl.style.display = 'none';
    }

    const alive = this.sim.units.filter((u) => u.alive);
    const speakingUnits = alive
      .filter((u) => u.calloutTimer > 0 && u.calloutText)
      .sort((a, b) => b.calloutTimer - a.calloutTimer)
      .slice(0, 6);
    const speakSet = new Set(speakingUnits.map((u) => u.uid));
    const activeUids = new Set<number>();

    for (const u of alive) {
      const isCarrier = this.sim.football.carrierUid === u.uid || this.sim.extraBalls.some((b) => b.carrierUid === u.uid);
      const showTag =
        !u.isSummon &&
        (this.sim.isPlusDivisionMode
          ? !u.isMini || isCarrier || u.uid === this.sim.selectedUid
          : !u.isMini || u.hp < u.maxHp || isCarrier || this.sim.isFootballRules || this.sim.isChaos4Mode);
      if (!showTag && !speakSet.has(u.uid)) continue;

      const bigOffset = u.bigHeadTimer > 0 ? 1.4 : 0;
      const yOffset = (u.isSummon ? 1.8 : u.useHumanSprite ? 2.85 : u.isMini ? 2.1 : 3.25) + bigOffset;
      const pos = this.stadium.worldToScreen(u.x, u.y + u.pileupStackY + yOffset, u.z);
      if (!pos.visible) continue;

      activeUids.add(u.uid);

      const hpPct = Math.max(0, Math.min(100, Math.round((u.hp / u.maxHp) * 100)));
      const stabPct = Math.max(0, Math.min(100, Math.round(u.stability)));

      const badges: string[] = [];
      if (u.uid === this.sim.controlledUid) badges.push('🎮');
      else if (u.team.id === this.favoriteTeamId && !u.isMini) badges.push('⭐');
      if (isCarrier) badges.push('🏈');
      if (u.injuries.head > 0) badges.push('🧠');
      if (u.injuries.legs > 0) badges.push('🦵');
      if (u.injuries.arms > 0) badges.push('🩹');
      if (u.flippedTimer > 0) badges.push('🙃');
      if (u.invertedTimer > 0) badges.push('🔄');
      if (u.bigHeadTimer > 0) badges.push('🗿');
      if (u.bleedTimer > 0) badges.push('🩸');
      if (u.koTimer > 0) badges.push('💥KO');
      else if (u.flagRooted) badges.push('🚩');
      else if (u.stunTimer > 0) badges.push('💫');

      const bubbleText = speakSet.has(u.uid) ? u.calloutText : '';
      const lastName = u.playerName.split(' ').slice(-1)[0] ?? u.team.id;
      const pillText = (this.sim.isFootballRules || this.sim.isChaos4Mode) && u.role !== 'NONE'
        ? `${lastName} #${u.jerseyNumber}`
        : !u.isMini && !u.isSummon
          ? u.team.id
          : '';

      const sig = `${bubbleText}|${u.calloutColor}|${badges.join('')}|${hpPct}|${isCarrier ? stabPct : ''}|${pillText}|${this.sim.isFootballRules}`;

      let entry = this.unitTagMap.get(u.uid);
      if (!entry) {
        const el = document.createElement('div');
        el.className = 'unit-tag';
        this.overlayEl.appendChild(el);
        entry = { el, sig: '' };
        this.unitTagMap.set(u.uid, entry);
      }

      entry.el.style.left = `${pos.x.toFixed(1)}px`;
      entry.el.style.top = `${pos.y.toFixed(1)}px`;

      if (entry.sig !== sig) {
        entry.sig = sig;
        const hpClass = hpPct < 30 ? 'low' : hpPct < 60 ? 'mid' : '';
        const bubbleHtml = bubbleText
          ? `<div class="speech-bubble" style="border-color:${u.calloutColor}">${bubbleText}</div>`
          : '';
        const barHtml = !this.sim.isFootballRules && !this.sim.isChaos4Mode
          ? `<div class="unit-hp-wrap ${u.isMini ? 'mini' : ''}"><div class="unit-hp-fill ${hpClass}" style="width:${hpPct}%"></div></div>`
          : isCarrier && stabPct < 100
            ? `<div class="unit-hp-wrap"><div class="unit-hp-fill mid" style="width:${stabPct}%"></div></div>`
            : '';

        entry.el.innerHTML = `
          ${bubbleHtml}
          ${badges.length ? `<div class="unit-badges">${badges.join('')}</div>` : ''}
          ${barHtml}
          ${pillText ? `<div class="unit-name-pill">${pillText}</div>` : ''}
        `;
      }
    }

    for (const [uid, entry] of this.unitTagMap.entries()) {
      if (!activeUids.has(uid)) {
        entry.el.remove();
        this.unitTagMap.delete(uid);
      }
    }
  }

  private updateLiveHudNumbers() {
    const scoreAEl = document.getElementById('hud-count-a');
    const scoreBEl = document.getElementById('hud-count-b');
    const clockEl = document.getElementById('hud-clock');
    const metaSub = document.getElementById('hud-round-sub');
    const feedEl = document.getElementById('hud-feed-list');
    const chyronTag = document.getElementById('chyron-tag');
    const chyronText = document.getElementById('chyron-text');

    if (this.sim.isChaos4Mode && this.sim.fbState.chaosScores) {
      const strip = document.getElementById('chaos-score-strip');
      const dirs = ['W', 'E', 'N', 'S'];
      if (strip) {
        strip.innerHTML = this.sim.fbState.chaosScores
          .map(
            (s, idx) =>
              `<div class="side-pill" style="background:${s.color}"><span>${this.sim.isPlusDivisionMode ? `${dirs[idx] ?? ''} ` : ''}${s.teamId}</span><span class="side-count">${s.score}</span></div>`
          )
          .join('');
      }
      if (clockEl) {
        const s = Math.ceil(this.sim.fbState.clockRemaining);
        clockEl.textContent =
          this.sim.isPlusDivisionMode && s <= 0 ? 'OT' : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
      }
    } else if (this.sim.isFootballRules) {
      const fb = this.sim.fbState;
      if (scoreAEl) scoreAEl.textContent = `${fb.possession === 'A' ? '🏈 ' : ''}${fb.scoreA}`;
      if (scoreBEl) scoreBEl.textContent = `${fb.possession === 'B' ? '🏈 ' : ''}${fb.scoreB}`;
      if (clockEl) {
        const s = Math.ceil(fb.clockRemaining);
        const qStr = fb.format === 'quarters' ? (fb.quarter <= 4 ? `Q${fb.quarter} ` : 'OT ') : '';
        clockEl.textContent = `${qStr}${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
      }
      if (metaSub) {
        const ord = ['1ST', '2ND', '3RD', '4TH'][Math.min(3, fb.down - 1)];
        const site = fb.isNeutralSite ? 'NEUTRAL DOME' : fb.stadiumName.toUpperCase();
        metaSub.textContent = `${ord} & ${fb.yardsToGo} • ${fb.ballOnYard} YD • ${site}`;
      }
    } else if (this.sim.mode === 'gauntlet') {
      const aAlive = this.sim.units.filter((u) => u.alive && !u.isSummon && u.side === 'A').length;
      const bAlive = this.sim.units.filter((u) => u.alive && !u.isSummon && u.side === 'B').length;
      if (scoreAEl) scoreAEl.textContent = String(aAlive);
      if (scoreBEl) scoreBEl.textContent = String(bAlive);
      if (clockEl) {
        const secs = Math.floor(this.sim.matchTime);
        clockEl.textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
      }
    } else {
      const factions = new Set(this.sim.units.filter((u) => u.alive && !u.isSummon).map((u) => u.faction));
      if (scoreAEl) scoreAEl.textContent = `${factions.size} TEAMS`;
      if (scoreBEl) scoreBEl.textContent = `RING ${Math.round(this.sim.rumbleRadius)}yd`;
      if (clockEl) {
        const secs = Math.floor(this.sim.matchTime);
        clockEl.textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
      }
    }

    if (chyronTag && chyronText) {
      chyronTag.textContent = this.chyron.tag;
      chyronText.textContent = this.chyron.text;
    }

    if (feedEl) {
      feedEl.innerHTML = this.feed
        .slice(0, 12)
        .map((f) => `<div class="feed-item" style="border-left-color:${f.color}">${f.text}</div>`)
        .join('');
    }

    // LIVE-PLAYING INSPECTOR REFRESH (updates HP, Stamina, Stability, Evasion, Limb Trauma & Cooldowns live!)
    if (this.sim.selectedUid !== null) {
      const u = this.sim.units.find((x) => x.uid === this.sim.selectedUid);
      if (u) {
        const setTxt = (id: string, val: string) => {
          const el = document.getElementById(id);
          if (el) el.textContent = val;
        };
        setTxt('insp-hp', `${Math.ceil(u.hp)}/${u.maxHp}`);
        setTxt('insp-stam', `${Math.round(u.stamina)}%`);
        setTxt('insp-stab', `${Math.round(u.stability)}%`);
        setTxt('insp-eva', `${Math.round(this.sim.getEvasionChance(u) * 100)}%`);
        setTxt('insp-head', u.injuries.head === 0 ? 'OK' : u.injuries.head === 1 ? 'Rattled' : 'CONCUSSED');
        setTxt('insp-arms', u.injuries.arms === 0 ? 'OK' : u.injuries.arms === 1 ? 'Sprained' : 'BUTTERFINGERS');
        setTxt('insp-legs', u.injuries.legs === 0 ? 'OK' : u.injuries.legs === 1 ? 'Limping' : 'MANGLED');
        u.abilityCds.forEach((cd, idx) => {
          setTxt(`insp-cd-${idx}`, cd <= 0.05 ? 'READY' : `${cd.toFixed(1)}s`);
        });
      }
    }

    if (this.sim.controlledUid !== null) {
      const u = this.sim.units.find((x) => x.uid === this.sim.controlledUid);
      if (!u || !u.alive) {
        this.sim.controlledUid = null;
        this.renderHud();
      } else {
        u.abilityCds.forEach((cd, idx) => {
          const slot = document.getElementById(`ab-slot-${idx}`);
          const cdEl = document.getElementById(`ab-cd-${idx}`);
          if (slot && cdEl) {
            if (cd <= 0.05) {
              slot.classList.add('ready');
              cdEl.textContent = 'READY';
            } else {
              slot.classList.remove('ready');
              cdEl.textContent = `${cd.toFixed(1)}s`;
            }
          }
        });
      }
    }
  }

  private renderHud() {
    const cfg = this.pendingMatch;
    const isFb = this.sim.isFootballRules;
    const isChaos4 = this.sim.isChaos4Mode;
    const isGauntlet = this.sim.mode === 'gauntlet' && !isFb;

    const sideALabel = isFb || isGauntlet ? cfg?.sideAName ?? 'HOME' : this.sim.isDivisionFourWay ? 'DIVISION' : 'RUMBLE';
    const sideBLabel = isFb || isGauntlet ? cfg?.sideBName ?? 'AWAY' : 'STORM';
    const sideAColor = isFb || isGauntlet ? cfg?.sideAColor ?? '#00338D' : '#1E293B';
    const sideBColor = isFb || isGauntlet ? cfg?.sideBColor ?? '#A71930' : '#7F1D1D';

    const roundTitle = cfg?.title ?? (isFb ? 'D.A.F.T. ARCADE' : 'D.A.F.T.');
    const roundSub = isFb
      ? `CLICK ANY PLAYER LIVE TO INSPECT • ${this.sim.fbState.stadiumName.toUpperCase()}`
      : this.sim.isPlusDivisionMode
        ? '➕ 4 FULL TEAMS • 4 GOALS (W/E/N/S) • CENTER SCRAMBLE • FIRST TO 21'
        : isChaos4
          ? '4 TEAMS • 2 SLIPPERY 3D FOOTBALLS • FIRST TO 21'
          : 'Click ANY player live or paused to inspect!';

    const selectedUnit =
      this.sim.selectedUid !== null
        ? this.sim.units.find((u) => u.uid === this.sim.selectedUid) ?? null
        : null;
    const controlledUnit =
      this.sim.controlledUid !== null
        ? this.sim.units.find((u) => u.uid === this.sim.controlledUid && u.alive) ?? null
        : null;

    const showIntroCard = isFb && (this.sim.fbState.playPhase === 'intro_home' || this.sim.fbState.playPhase === 'intro_away') && this.modalState === 'none';
    const showHalftimeBar = isFb && this.sim.fbState.playPhase === 'halftime' && this.modalState === 'none';

    // Keep background arcade music synchronized with live game state!
    if (this.modalState === 'champion') {
      sound.setMusicMode('victory');
    } else if (
      this.modalState === 'none' &&
      !this.sim.paused &&
      !(this.sim.isFootballRules && this.sim.fbState.playPhase === 'halftime')
    ) {
      sound.setMusicMode('gameplay');
    } else {
      sound.setMusicMode('none');
    }

    this.hudRoot.innerHTML = `
      ${
        !this.isFullscreen
          ? `<button class="fullscreen-pill" id="btn-fullscreen" title="Enter Fullscreen">⛶ Fullscreen</button>`
          : ''
      }
      <div class="top-bar ${!this.isFullscreen ? 'with-fs-pad' : ''}">
        <div class="scorebug">
          <div class="brand-chip" data-action="home" title="D.A.F.T. — Dumb American Football Tool (Main Menu)">🏈 D.A.F.T.</div>
          ${
            isChaos4
              ? `<div class="chaos-score-strip" id="chaos-score-strip"></div>`
              : `
                <div class="side-pill" style="background:${sideAColor}">
                  <span>${sideALabel}</span>
                  <span class="side-count" id="hud-count-a">0</span>
                </div>
                <span class="vs-badge">VS</span>
                <div class="side-pill" style="background:${sideBColor}">
                  <span>${sideBLabel}</span>
                  <span class="side-count" id="hud-count-b">0</span>
                </div>
              `
          }
          <div class="round-meta">
            <span class="round-title">${roundTitle.length > 30 ? roundTitle.slice(0, 29) + '…' : roundTitle} • <span id="hud-clock">0:00</span></span>
            <span class="round-sub" id="hud-round-sub">${roundSub}</span>
          </div>
        </div>

        <div class="controls-bar">
          <button class="btn ${this.sim.paused ? 'active' : ''}" id="btn-pause">${this.sim.paused ? '▶' : '⏸'}</button>
          <button class="btn speed-btn ${this.sim.speedMultiplier === 0.05 ? 'active' : ''}" data-speed="0.05">.05x</button>
          <button class="btn speed-btn ${this.sim.speedMultiplier === 0.1 ? 'active' : ''}" data-speed="0.1">.1x</button>
          <button class="btn speed-btn ${this.sim.speedMultiplier === 0.25 ? 'active' : ''}" data-speed="0.25">.25x</button>
          <button class="btn speed-btn ${this.sim.speedMultiplier === 0.5 ? 'active' : ''}" data-speed="0.5">.5x</button>
          <button class="btn speed-btn ${this.sim.speedMultiplier === 1 ? 'active' : ''}" data-speed="1">1x</button>
          <button class="btn speed-btn ${this.sim.speedMultiplier === 2 ? 'active' : ''}" data-speed="2">2x</button>
          <button class="btn speed-btn ${this.sim.speedMultiplier === 5 ? 'active' : ''}" data-speed="5">5x</button>
          <button class="btn speed-btn ${this.sim.speedMultiplier === 10 ? 'active' : ''}" data-speed="10">10x</button>
          <button class="btn speed-btn ${this.sim.speedMultiplier === 20 ? 'active' : ''}" data-speed="20">20x</button>
          <button class="btn ${this.stadium.cameraMode === 'third_person' ? 'active' : ''}" id="btn-cam" title="Switch Camera Angle (Hotkey: C)">${CAMERA_LABELS[this.stadium.cameraMode]}</button>
          ${this.pendingMatch?.sourceMode === 'bracket' ? `<button class="btn" id="btn-open-bracket">🏆</button>` : ''}
          <button class="btn" id="btn-codex">📖 Vault</button>
          <button class="btn ${!sound.musicMuted ? 'active' : ''}" id="btn-music" title="Toggle Background Music">${sound.musicMuted ? '🎵✕' : '🎵'}</button>
          <button class="btn ${!sound.voiceMuted ? 'active' : ''}" id="btn-voice" title="Toggle Announcer Voice">${sound.voiceMuted ? '🗣️✕' : '🗣️'}</button>
          <button class="btn ${!sound.muted ? 'active' : ''}" id="btn-mute" title="Mute All Audio">${sound.muted ? '🔇' : '🔊'}</button>
        </div>
      </div>

      ${selectedUnit ? this.renderFullInspectorCard(selectedUnit) : ''}

      <div class="feed-panel">
        <div class="feed-header">
          <span>📺 LIVE PLAY-BY-PLAY</span>
          <span>${isChaos4 ? '4-TEAM' : isFb ? 'FOOTBALL' : 'CHAOS'}</span>
        </div>
        <div class="feed-list" id="hud-feed-list"></div>
      </div>

      ${controlledUnit ? this.renderPlayerBar(controlledUnit) : ''}

      ${showIntroCard ? this.renderOnFieldIntroCard() : ''}

      ${
        showHalftimeBar
          ? `<div class="halftime-bar">
              <div>
                <div style="font-family:'Bangers';font-size:24px;color:#facc15;letter-spacing:1px;">🕺 UNHINGED D.A.F.T. HALFTIME SHOW — LIVE FROM MIDFIELD 🪩</div>
                <div style="font-size:11.5px;color:#fbcfe8;">Mascots & cheerleaders are hitting the worst emotes imaginable under disco spotlights (no cap)...</div>
              </div>
              <button class="btn primary" id="btn-skip-halftime">⏭️ Skip to Q3</button>
            </div>`
          : ''
      }

      ${
        this.sim.paused && this.modalState === 'none'
          ? `<div class="pause-menu-bar">
              <span style="color:#facc15;font-weight:800;">⏸ PAUSED (LOCK IN)</span>
              <span style="color:#94a3b8;font-size:11.5px;">Click any victim to inspect their trauma</span>
              <button class="btn green" id="btn-pause-resume">▶ Resume (P)</button>
              <button class="btn active" id="btn-pause-restart">🔄 Restart Match</button>
              <button class="btn danger" data-action="home">🏠 Main Menu</button>
            </div>`
          : ''
      }

      <div class="chyron">
        <div class="chyron-live"><span class="live-dot"></span>D.A.F.T. NEWS</div>
        <div class="chyron-tag" id="chyron-tag">${this.chyron.tag}</div>
        <div class="chyron-text" id="chyron-text">${this.chyron.text}</div>
      </div>

      ${this.renderModal()}
    `;

    this.bindHudEvents();
    this.updateLiveHudNumbers();
  }

  /** On-Field 3D Pre-Game Intro Card (Home Team -> Away Team with stats, home-field modifier & insane facts!) */
  private renderOnFieldIntroCard(): string {
    const isHome = this.sim.fbState.playPhase === 'intro_home';
    const t = isHome ? this.sim.homeTeam : this.sim.awayTeam;
    if (!t) return '';
    const fact1 = t.insaneFacts[Math.floor(Math.random() * t.insaneFacts.length)] ?? t.originStory;
    const isNeutral = this.sim.fbState.isNeutralSite;

    return `
      <div class="intro-broadcast-card" style="border-color:${t.primaryColor}">
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
          <img src="${getMascotDataUrl(t)}" style="width:76px;height:76px;background:rgba(255,255,255,0.08);border-radius:14px;border:2px solid ${t.primaryColor};" />
          <div style="flex:1;min-width:240px;">
            <div style="font-size:11px;font-weight:800;color:${isHome ? '#38bdf8' : '#f87171'};letter-spacing:1px;">
              ${isHome ? (isNeutral ? '🏟️ NEUTRAL-SITE FINALIST #1' : `🏟️ INTRODUCING HOME TEAM @ ${t.stadiumName.toUpperCase()} (${Math.round(t.homeFanRatio * 100)}% HOME CROWD)`) : '✈️ INTRODUCING THE AWAY TEAM'}
            </div>
            <div style="font-family:'Bangers';font-size:34px;color:#facc15;letter-spacing:1.2px;line-height:1.05;">
              ${t.city.toUpperCase()} ${t.name.toUpperCase()} — "${t.easyChant}"
            </div>
            <div style="font-size:12px;color:#cbd5e1;margin-top:3px;">
              ${isHome && !isNeutral ? `<b>Home-Field Edge (${t.homeModifier.name}):</b> ${t.homeModifier.description}<br/>` : ''}
              <b>🤯 Insane Fact:</b> ${fact1}
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end;">
            <div style="font-size:11px;color:#94a3b8;font-weight:700;">STR ${t.stats.STR.value} • DEX ${t.stats.DEX.value} • INT ${t.stats.INT.value} • CHAOS ${t.stats.CHAOS.value}</div>
            <button class="btn primary" id="btn-skip-intro">⏭️ Skip Intro → Kickoff</button>
          </div>
        </div>
      </div>
    `;
  }

  /** Live-Updating Full Player Inspector (Works smoothly BOTH while playing live AND while paused!) */
  private renderFullInspectorCard(u: MascotUnit): string {
    const t = u.team;
    const isControlled = this.sim.controlledUid === u.uid;
    const portrait = u.useHumanSprite
      ? getPlayerDataUrl(t, u.playerSpec, { tired: u.stamina < 38, head: u.injuries.head, arms: u.injuries.arms, legs: u.injuries.legs, dead: !u.alive || u.koTimer > 0 })
      : getMascotDataUrl(t, u.alive ? 'normal' : 'ko');

    return `
      <div class="inspector-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span style="font-size:10.5px;font-weight:800;color:${this.sim.paused ? '#facc15' : '#22c55e'};letter-spacing:0.6px;">
            ${this.sim.paused ? '⏸ PAUSED SCOUTING REPORT' : '🟢 LIVE PLAYER INSPECTOR'}
          </span>
          <button class="btn" style="padding:2px 7px;font-size:11px;" id="btn-close-inspector">✕</button>
        </div>
        <div class="inspector-top">
          <img src="${portrait}" alt="${u.playerName}" />
          <div>
            <div style="font-family:'Chakra Petch';font-weight:800;font-size:16px;color:#facc15">${u.playerName} <span style="color:#94a3b8;font-size:12px;">#${u.jerseyNumber}</span></div>
            <div style="font-size:11px;color:#cbd5e1">${t.city} ${t.name}${u.role !== 'NONE' ? ` • ${u.role}` : ''}</div>
            <div style="font-size:11px;margin-top:2px;color:#94a3b8;">HP: <b style="color:#fff" id="insp-hp">${Math.ceil(u.hp)}/${u.maxHp}</b> • KOs: <b style="color:#fff">${u.kills}</b></div>
          </div>
        </div>

        <div class="meter-row">
          <div class="meter-box">Stamina<strong id="insp-stam">${Math.round(u.stamina)}%</strong></div>
          <div class="meter-box">Stability<strong style="color:#facc15" id="insp-stab">${Math.round(u.stability)}%</strong></div>
          <div class="meter-box">Evasion<strong style="color:#22c55e" id="insp-eva">${Math.round(this.sim.getEvasionChance(u) * 100)}%</strong></div>
        </div>

        <div class="injury-grid">
          <div class="injury-box ${u.injuries.head === 2 ? 'mangled' : u.injuries.head === 1 ? 'hurt' : ''}">
            🧠 Head<div id="insp-head">${u.injuries.head === 0 ? 'OK' : u.injuries.head === 1 ? 'Rattled' : 'CONCUSSED'}</div>
          </div>
          <div class="injury-box ${u.injuries.arms === 2 ? 'mangled' : u.injuries.arms === 1 ? 'hurt' : ''}">
            🩹 Arms<div id="insp-arms">${u.injuries.arms === 0 ? 'OK' : u.injuries.arms === 1 ? 'Sprained' : 'BUTTERFINGERS'}</div>
          </div>
          <div class="injury-box ${u.injuries.legs === 2 ? 'mangled' : u.injuries.legs === 1 ? 'hurt' : ''}">
            🦵 Legs<div id="insp-legs">${u.injuries.legs === 0 ? 'OK' : u.injuries.legs === 1 ? 'Limping' : 'MANGLED'}</div>
          </div>
        </div>

        <div style="font-size:11px;color:#e2e8f0;background:rgba(255,255,255,0.05);padding:5px 8px;border-radius:7px;margin-bottom:6px;">
          <b>Player Bio:</b> ${u.playerBio}
        </div>

        ${
          u.alive && !u.isSummon
            ? `<button class="btn ${isControlled ? 'danger' : 'green'}" style="width:100%;margin-bottom:8px;" id="btn-take-control">
                ${isControlled ? 'Release Control (ESC)' : '🎮 Take Control of This Player'}
              </button>`
            : ''
        }

        <div style="font-family:'Chakra Petch';font-size:11.5px;font-weight:800;color:#facc15;margin:6px 0 5px;">
          ${u.playerName.toUpperCase()}'S ACTIVE MOVES (${u.abilities.length}):
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;">
          ${u.abilities
            .map((ab, idx) => {
              const cd = u.abilityCds[idx] ?? 0;
              return `
                <div class="ability-card" style="border-left-color:${ab.tintColor ?? t.primaryColor}">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong>[${idx + 1}] ${ab.name}</strong>
                    <span class="prim-badge">${PRIM_LABELS[ab.primitive]}</span>
                  </div>
                  <div style="font-size:10px;color:#94a3b8;margin-bottom:2px;">CD: <span id="insp-cd-${idx}">${cd <= 0.05 ? 'READY' : `${cd.toFixed(1)}s`}</span> • "${ab.callout}"</div>
                  <div style="font-size:10.5px;color:#cbd5e1;line-height:1.3;">${ab.fact}</div>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  private renderPlayerBar(u: MascotUnit): string {
    return `
      <div class="player-bar">
        <div style="font-size:10.5px;padding-right:6px;border-right:1px solid rgba(255,255,255,0.2);white-space:nowrap;">
          <div style="font-weight:800;color:#22c55e">🎮 PILOTING ${u.playerName}</div>
          <div style="color:#94a3b8">WASD • SPACE ${this.sim.isFootballRules ? 'Pass/Tackle' : 'Tackle/Pass'} • 1-5</div>
        </div>
        ${u.abilities
          .map(
            (ab, idx) => `
          <div class="ability-slot ${u.abilityCds[idx] <= 0.05 ? 'ready' : ''}" id="ab-slot-${idx}" data-cast="${idx}" title="${ab.fact}">
            <span class="keycap">[${idx + 1}] ${PRIM_LABELS[ab.primitive].split(' ')[0]}</span>
            <span class="ab-name">${ab.name}</span>
            <span class="ab-cd" id="ab-cd-${idx}">${u.abilityCds[idx] <= 0.05 ? 'READY' : u.abilityCds[idx].toFixed(1) + 's'}</span>
          </div>
        `
          )
          .join('')}
        <button class="btn danger" id="btn-release-control">Spectate</button>
      </div>
    `;
  }

  private renderTeamScoutingDetail(t: TeamData, showFavBtn = false): string {
    return `
      <div class="codex-detail">
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
          <img src="${getMascotDataUrl(t)}" style="width:84px;height:84px;background:rgba(255,255,255,0.06);border-radius:14px;border:2px solid ${t.primaryColor};" />
          <div style="flex:1;min-width:240px;">
            <div style="font-family:'Bangers';font-size:30px;letter-spacing:1px;color:#facc15;">${t.city} ${t.name} — "${t.mascotName}" <span style="font-size:16px;color:#94a3b8;">(${t.conference} ${t.division})</span></div>
            <div style="font-size:11.5px;color:#38bdf8;font-weight:700;margin-top:2px;">
              🏟️ ${t.stadiumName} (${Math.round(t.homeFanRatio * 100)}% Home Crowd) • 📣 "${t.easyChant}" • ${getPlaystyleSummary(t)}
            </div>
            <div style="font-size:11.5px;color:#86efac;font-weight:700;margin-top:3px;">
              📊 Real NFL Record (since ${t.realRecords.firstSeason}): <b>${t.realRecords.allTimeWins}-${t.realRecords.allTimeLosses}${t.realRecords.allTimeTies ? `-${t.realRecords.allTimeTies}` : ''}</b> (${t.realRecords.allTimeWinPct}) • Last 5-Yr Avg: <b>${t.realRecords.last5AvgWins}-${t.realRecords.last5AvgLosses}/yr</b> (${t.realRecords.last5Wins}-${t.realRecords.last5Losses})
            </div>
            <div style="font-size:11.5px;color:#fde68a;margin-top:3px;"><b>Home-Field Edge (${t.homeModifier.name}):</b> ${t.homeModifier.description}</div>
          </div>
          ${
            showFavBtn
              ? `<button class="btn ${this.favoriteTeamId === t.id ? 'active' : ''}" id="btn-set-fav-codex">
                  ${this.favoriteTeamId === t.id ? '⭐ Rooted Team' : '⭐ Root For This Team'}
                </button>`
              : ''
          }
        </div>

        <div class="facts-vault">
          <div style="font-family:'Chakra Petch';font-size:11.5px;font-weight:800;color:#facc15;">🤯 INSANE FRANCHISE & CITY FACTS VAULT (${t.insaneFacts.length}):</div>
          <ul>
            ${t.insaneFacts.map((f) => `<li>${f}</li>`).join('')}
          </ul>
        </div>

        <div class="stat-grid" style="grid-template-columns:repeat(auto-fit,minmax(145px,1fr));margin-top:10px;">
          ${(['STR', 'DEX', 'CON', 'INT', 'CHA', 'CHAOS'] as const)
            .map(
              (k) => `
            <div class="stat-box">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-weight:800;color:#cbd5e1;">${k}</span>
                <strong style="font-size:14px;">${t.stats[k].value}/20</strong>
              </div>
              <div style="font-size:10px;color:#94a3b8;margin-top:2px;line-height:1.25;">${t.stats[k].reason}</div>
            </div>
          `
            )
            .join('')}
        </div>

        <div style="font-family:'Chakra Petch';font-size:11.5px;font-weight:800;color:#38bdf8;margin-top:10px;">
          TEAM 10-MOVE CHAOS POOL (Includes 🧱 Walls, 🌪️ Wind Tunnels, 🎳 Rolling Hazards, ⚡ Turf Cracks & 🕶️ Illegal Cheap Shots):
        </div>
        <div class="ability-list">
          ${(t.movePool ?? t.abilities)
            .map(
              (ab, idx) => `
            <div class="ability-card" style="border-left-color:${ab.tintColor ?? t.primaryColor}">
              <strong>[${idx + 1}] ${ab.name} <span class="prim-badge">${PRIM_LABELS[ab.primitive]}</span></strong>
              <div style="color:#fff;font-style:italic;margin-bottom:2px;font-size:11px;">"${ab.callout}"</div>
              <div style="color:#cbd5e1;font-size:10.5px;line-height:1.3;">${ab.fact}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  private renderModal(): string {
    if (this.modalState === 'none') return '';

    if (this.modalState === 'title') {
      const fav = ALL_TEAMS.find((t) => t.id === this.favoriteTeamId) ?? ALL_TEAMS[0];
      return `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">
              <div>
                <div class="hero-title" style="letter-spacing:2px;">🏈 D.A.F.T.</div>
                <div class="hero-sub">
                  <b style="color:#facc15;">Dumb American Football Tool</b> — 32 Cursed Franchises, 4-Goal Plus-Sign Scrambles, Blind Refs, Limb Trauma & Scientifically Terrible Vibes!
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;background:rgba(255,255,255,0.06);padding:7px 13px;border-radius:12px;border:1px solid rgba(250,204,21,0.4);">
                <img src="${getMascotDataUrl(fav)}" style="width:52px;height:52px;" />
                <div>
                  <div style="font-size:10px;color:#facc15;font-weight:800;">LOCAL / FAVORITE PICK (⭐)</div>
                  <div style="font-family:'Chakra Petch';font-weight:700;font-size:15px;">${fav.city} ${fav.name}</div>
                  <div style="font-size:10px;color:#94a3b8;">🏟️ ${fav.stadiumName}</div>
                </div>
              </div>
            </div>

            <!-- DEFAULT MAIN MODE: NFL DIVISION PLAYOFF BRACKET -->
            <div class="hero-default-mode" id="start-bracket">
              <div style="flex:1;min-width:260px;">
                <div style="font-family:'Chakra Petch';font-size:11px;font-weight:800;color:#fb923c;letter-spacing:1.2px;margin-bottom:3px;">
                  ★ DEFAULT D.A.F.T. MODE — CROWN YOUR FOREVER TEAM ★
                </div>
                <h2 style="font-family:'Bangers';font-size:34px;color:#facc15;letter-spacing:1.2px;margin:0 0 4px;">
                  🏆 NFL DIVISION PLAYOFF BRACKET
                </h2>
                <p style="font-size:13px;color:#e2e8f0;line-height:1.4;">
                  All 32 franchises enter; only <b>ONE</b> escapes with your undying loyalty. Begins with <b>4-Team Plus-Sign (➕) 4-Goal Center Scrambles</b> (28 real players fighting over 1 ball!) → Home-Field Playoffs → <b>Neutral-Site Super Brawl Championship</b>!
                </p>
              </div>
              <button class="btn primary" style="font-size:16px;padding:12px 22px;white-space:nowrap;">
                ▶ ENTER BRACKET
              </button>
            </div>

            <!-- SUBMENU BAR FOR OTHER MODES & SLIDESHOW -->
            <div class="submenu-bar">
              <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                <button class="btn ${this.otherModesOpen ? 'active' : ''}" id="btn-toggle-other-modes">
                  ${this.otherModesOpen ? '📂 Hide Other Modes ▴' : '📂 Other Modes (Arcade / Chaos / Rumble / Gauntlet) ▾'}
                </button>
                <a class="btn" href="./slideshow.html" style="text-decoration:none;border-color:#fb923c;color:#fdba74;">
                  📽️ Launch Slideshow
                </a>
              </div>
              <button class="btn" id="open-codex-from-title">🤯 32-Team Unhinged Lore Vault</button>
            </div>

            ${
              this.otherModesOpen
                ? `
                <div class="submenu-drawer">
                  <div class="mode-grid" style="margin-top:0;">
                    <div class="mode-card" id="start-football" style="border-color:rgba(250,204,21,0.5);background:rgba(250,204,21,0.07);">
                      <h3>🏈 FOOTBALL ARCADE (1v1)</h3>
                      <p>
                        7v7 real 2026 players, home-field modifiers, blind refs, limb trauma, on-field intros & unhinged disco halftime show!
                      </p>
                    </div>
                    <div class="mode-card" id="start-chaos4" style="border-color:rgba(56,189,248,0.45);background:rgba(56,189,248,0.07);">
                      <h3>🏟️💥 4-TEAM CHAOS FOOTBALL</h3>
                      <p>
                        All 4 division rivals on one field fighting over <b>TWO live slippery 3D footballs</b> at once! First to 21 wins!
                      </p>
                    </div>
                    <div class="mode-card" id="start-rumble">
                      <h3>⚔️ 32-MASCOT ROYAL RUMBLE</h3>
                      <p>
                        All 32 feral mascots trapped inside a shrinking Red Zone. No rules, only vibes.
                      </p>
                    </div>
                    <div class="mode-card" id="start-gauntlet-inline" style="border-color:rgba(248,113,113,0.45);">
                      <h3>🪓 16v16 HALVING GAUNTLET</h3>
                      <p>
                        AFC vs NFC (16v16) → winning conference betrays itself 8v8 → 4v4 → 2v2 → 1v1!
                      </p>
                    </div>
                  </div>
                </div>
                `
                : ''
            }

            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:6px;">
              <span style="font-family:'Chakra Petch';font-weight:700;font-size:12px;color:#facc15;">
                PICK YOUR STARRED TEAM (⭐):
              </span>
            </div>

            <div class="team-picker-grid">
              ${ALL_TEAMS.map(
                (t) => `
                <div class="team-chip ${t.id === this.favoriteTeamId ? 'selected' : ''}" data-pick-fav="${t.id}">
                  <img src="${getMascotDataUrl(t)}" alt="${t.name}" />
                  <span>${t.id} ${t.name}</span>
                </div>
              `
              ).join('')}
            </div>
          </div>
        </div>
      `;
    }

    if (this.modalState === 'vs' && this.pendingMatch) {
      const cfg = this.pendingMatch;
      const isMultiGroup = cfg.allTeams && cfg.allTeams.length > 0;
      const renderClickableTeam = (t: TeamData) => `
        <div class="team-chip ${this.vsInspectedTeam.id === t.id ? 'selected' : ''}" data-vs-team="${t.id}" style="width:94px;">
          <img src="${getMascotDataUrl(t)}" style="width:48px;height:48px;" />
          <span>${t.id} ${t.name}</span>
        </div>
      `;

      return `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
              <div>
                <div style="font-size:11px;font-weight:800;color:#22c55e;letter-spacing:1px;">
                  ${cfg.isNeutralSite ? '🏟️ NEUTRAL-SITE CHAMPIONSHIP • PRE-MATCH SCOUTING' : 'PRE-MATCH TALE OF THE TAPE'}
                </div>
                <div class="hero-title" style="font-size:36px;">${cfg.title}</div>
                <div class="hero-sub">${cfg.subtitle}</div>
              </div>
              <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">
                ${
                  cfg.canToggleRules
                    ? `<button class="btn ${cfg.rules === 'football' ? 'active' : ''}" id="btn-toggle-rules-fb">🏈 Football</button>
                       <button class="btn ${cfg.rules === 'brawl' ? 'active' : ''}" id="btn-toggle-rules-brawl">💥 Brawl</button>`
                    : ''
                }
                ${
                  cfg.rules === 'football' && cfg.sourceMode !== 'chaos4'
                    ? `<button class="btn ${this.footballFormat === 'quarters' ? 'active' : ''}" id="btn-fmt-quarters">⏱️ 4 Quarters</button>
                       <button class="btn ${this.footballFormat === 'first_to_21' ? 'active' : ''}" id="btn-fmt-21">🏆 First to 21</button>`
                    : ''
                }
                ${cfg.sourceMode === 'football' ? `<button class="btn" id="btn-swap-opponent">🎲 Random Opponent</button>` : ''}
                <button class="btn primary" id="btn-kickoff">🏈 KICKOFF!</button>
                <button class="btn" id="btn-vs-back">Back</button>
              </div>
            </div>

            ${
              isMultiGroup
                ? `
                <div class="vs-side-box" style="margin:12px 0;">
                  <div class="vs-side-title" style="color:#facc15;">COMPETING FRANCHISES (CLICK ANY TEAM TO SCOUT)</div>
                  <div class="vs-roster-grid" style="max-height:170px;overflow-y:auto;">
                    ${cfg.allTeams!.map(renderClickableTeam).join('')}
                  </div>
                </div>
                `
                : `
                <div class="vs-arena">
                  <div class="vs-side-box" style="border-color:${cfg.sideAColor}">
                    <div class="vs-side-title" style="color:#38bdf8;">${cfg.isNeutralSite ? cfg.sideAName : `🏠 HOME: ${cfg.sideAName}`}</div>
                    <div class="vs-roster-grid">${cfg.sideATeams.map(renderClickableTeam).join('')}</div>
                  </div>
                  <div class="vs-center-bolt">VS</div>
                  <div class="vs-side-box" style="border-color:${cfg.sideBColor}">
                    <div class="vs-side-title" style="color:#f87171;">${cfg.isNeutralSite ? cfg.sideBName : `✈️ AWAY: ${cfg.sideBName}`}</div>
                    <div class="vs-roster-grid">${cfg.sideBTeams.map(renderClickableTeam).join('')}</div>
                  </div>
                </div>
                `
            }

            ${this.renderTeamScoutingDetail(this.vsInspectedTeam, false)}
          </div>
        </div>
      `;
    }

    if (this.modalState === 'bracket') {
      const divMatches = this.bracket.matches.filter((m) => m.stage === 'division');
      const poMatches = this.bracket.matches.filter((m) => m.stage === 'divisional');
      const confMatches = this.bracket.matches.filter((m) => m.stage === 'conference');
      const sbMatch = this.bracket.matches.find((m) => m.stage === 'superbrawl')!;

      const renderMatchCard = (m: BracketMatch) => {
        const playable = this.bracket.isMatchPlayable(m);
        return `
          <div class="bracket-match-card ${playable ? 'playable' : m.winner ? 'done' : ''}">
            <div class="bm-title">
              <span>${m.title}${m.stage === 'superbrawl' ? ' (NEUTRAL)' : ''}</span>
              ${m.scoreSummary ? `<span style="color:#86efac">${m.scoreSummary}</span>` : ''}
            </div>
            <div class="bm-teams">
              ${
                m.teams.length === 0
                  ? `<span style="font-size:11px;color:#64748b;">TBD</span>`
                  : m.teams
                      .map(
                        (t) => `
                    <span class="bm-team-pill ${m.winner?.id === t.id ? 'winner' : ''}">
                      <img src="${getMascotDataUrl(t)}" />
                      ${t.id}${t.id === this.favoriteTeamId ? '⭐' : ''}
                    </span>
                  `
                      )
                      .join('')
              }
            </div>
            ${
              playable
                ? `<div style="display:flex;gap:5px;">
                    <button class="btn active" style="flex:1;padding:4px 6px;font-size:11px;" data-watch-bracket="${m.id}" ${this.isFastSimming ? 'disabled' : ''}>📺 Watch / VS</button>
                    <button class="btn" style="padding:4px 7px;font-size:11px;" data-sim-bracket="${m.id}" ${this.isFastSimming ? 'disabled' : ''}>⚡ Sim</button>
                  </div>`
                : ''
            }
          </div>
        `;
      };

      const nextPlayable = this.bracket.getNextPlayableMatch();

      return `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
              <div>
                <div class="hero-title" style="font-size:36px;">🏆 D.A.F.T. — NFL DIVISION BRACKET</div>
                <div class="hero-sub">Dumb American Football Tool • 4-Goal Plus-Sign Division Scrambles → Home-Field Playoffs → Neutral Super Brawl!</div>
              </div>
              <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">
                <button class="btn ${this.preferredPlayoffRules === 'football' ? 'active' : ''}" id="btn-br-rules-fb">🏈 Football</button>
                <button class="btn ${this.preferredPlayoffRules === 'brawl' ? 'active' : ''}" id="btn-br-rules-brawl">💥 Brawl</button>
                <button class="btn ${this.footballFormat === 'quarters' ? 'active' : ''}" id="btn-fmt-quarters">⏱️ 4 Quarters</button>
                <button class="btn ${this.footballFormat === 'first_to_21' ? 'active' : ''}" id="btn-fmt-21">🏆 First to 21</button>
                ${
                  nextPlayable
                    ? `<button class="btn primary" id="btn-br-next" ${this.isFastSimming ? 'disabled' : ''}>▶ Watch Next</button>
                       <button class="btn" id="btn-br-sim-stage" ${this.isFastSimming ? 'disabled' : ''}>${this.isFastSimming ? '⚡ Simming...' : '⚡ Sim Round'}</button>`
                    : ''
                }
                <button class="btn" data-action="home" ${this.isFastSimming ? 'disabled' : ''}>🏠 Main Menu</button>
              </div>
            </div>

            ${
              this.isFastSimming
                ? `<div class="fast-sim-banner">
                    <div style="font-weight:800;color:#fff;">⚡ ${this.fastSimStatus}</div>
                    <div class="fast-sim-score" id="fast-sim-live-score">${this.fastSimLiveScore}</div>
                  </div>`
                : ''
            }

            <div class="bracket-columns">
              <div><div class="bracket-col-title">1. Division Crowns • ➕ Map (8)</div>${divMatches.map(renderMatchCard).join('')}</div>
              <div><div class="bracket-col-title">2. Divisional Playoffs (4)</div>${poMatches.map(renderMatchCard).join('')}</div>
              <div><div class="bracket-col-title">3. Conference Titles (2)</div>${confMatches.map(renderMatchCard).join('')}</div>
              <div><div class="bracket-col-title">4. Neutral Super Brawl (1)</div>${renderMatchCard(sbMatch)}</div>
            </div>
          </div>
        </div>
      `;
    }

    if (this.modalState === 'round_end' && this.lastResult) {
      const prevRound = this.gauntlet.rounds[this.gauntlet.rounds.length - 2];
      const nextRound = this.gauntlet.currentRound!;
      const winName = prevRound.winner === 'A' ? prevRound.sideAName : prevRound.sideBName;
      return `
        <div class="modal-backdrop">
          <div class="modal-card" style="max-width:660px;text-align:center;">
            <div class="hero-title" style="font-size:42px;margin:4px 0;">${winName} ADVANCE!</div>
            <div style="margin:14px 0;padding:12px;border-radius:12px;background:rgba(250,204,21,0.08);border:1px solid rgba(250,204,21,0.35);">
              <div style="font-family:'Chakra Petch';font-weight:700;font-size:16px;color:#facc15;">UP NEXT: ${nextRound.title}</div>
              <div style="font-size:12.5px;color:#cbd5e1;margin-top:4px;">${nextRound.subtitle}</div>
            </div>
            <button class="btn primary" id="btn-next-round-vs">👀 PREVIEW ROUND ${nextRound.roundNumber} VS PAGE</button>
          </div>
        </div>
      `;
    }

    if (this.modalState === 'champion' && this.lastResult) {
      const champ =
        this.pendingMatch?.sourceMode === 'bracket'
          ? this.bracket.champion ?? this.lastResult.mvpTeam
          : this.lastResult.winnerTeam ?? this.lastResult.mvpTeam;
      const rootedWon = champ.id === this.favoriteTeamId;
      const isSuperBrawl = this.pendingMatch?.sourceMode === 'bracket';
      const confettiColors = [champ.primaryColor, champ.secondaryColor, '#FACC15', '#FF7A00', '#FFFFFF', '#38BDF8'];
      const confettiHtml = Array.from({ length: 72 }, (_, i) => {
        const left = ((i * 13.7 + (i % 5) * 4.3) % 100).toFixed(1);
        const delay = ((i * 0.17) % 3.2).toFixed(2);
        const dur = (2.6 + ((i * 0.31) % 2.4)).toFixed(2);
        const drift = (((i % 9) - 4) * 28).toFixed(0);
        const col = confettiColors[i % confettiColors.length];
        const w = 8 + (i % 6);
        const h = 12 + (i % 8);
        return `<span class="champ-confetti" style="left:${left}%;width:${w}px;height:${h}px;background:${col};animation-delay:${delay}s;animation-duration:${dur}s;--drift:${drift}px;"></span>`;
      }).join('');

      return `
        <div class="modal-backdrop champ-backdrop">
          <div class="champ-confetti-layer">${confettiHtml}</div>
          <div class="champ-firework" style="top:8%;left:8%;--fw-color:#FACC15;animation-delay:0s;"></div>
          <div class="champ-firework" style="top:10%;right:8%;--fw-color:#FF7A00;animation-delay:0.55s;"></div>
          <div class="champ-firework" style="bottom:12%;left:10%;--fw-color:${champ.primaryColor};animation-delay:1.1s;"></div>
          <div class="champ-firework" style="bottom:10%;right:10%;--fw-color:${champ.secondaryColor};animation-delay:1.55s;"></div>

          <div class="modal-card champ-card" style="border-color:${champ.secondaryColor || '#FACC15'};">
            <div class="champ-sunburst"></div>
            <div class="champ-content">
              <div class="champ-banner-ribbon">
                🏆🎆 ${isSuperBrawl ? 'D.A.F.T. SUPER BRAWL CHAMPIONS' : 'D.A.F.T. GRAND CHAMPION CROWNED'} 🎆🏆
              </div>

              <div style="margin-top:8px;">
                <div class="payson-popup">Payson's Favorite Football team</div>
              </div>

              <div class="champ-stage">
                <span class="champ-trophy-side">🏆</span>
                <div class="champ-mascot-wrap">
                  <span class="champ-crown">👑</span>
                  <img class="champ-mascot-img" src="${getMascotDataUrl(champ)}" alt="${champ.name}" />
                </div>
                <span class="champ-trophy-side right">🏆</span>
              </div>

              <div class="hero-title" style="font-size:52px;margin-bottom:4px;text-shadow:0 4px 0 #000, 0 0 28px ${champ.primaryColor};">
                ${champ.city.toUpperCase()} ${champ.name.toUpperCase()}
              </div>

              ${
                this.lastResult.scoreSummary
                  ? `<div class="champ-score-pill">🏟️ FINAL SCORE: ${this.lastResult.scoreSummary}</div>`
                  : ''
              }

              <p style="font-size:15px;font-weight:700;color:#fde68a;margin:6px 0 8px;">
                ${
                  rootedWon
                    ? '🎉🎆 ABSOLUTE CINEMA!! YOUR PICK WON IT ALL — HANG THE BANNER & CANCEL WORK TOMORROW!! 🎆🎉'
                    : `🎉 ${champ.mascotName} cooked the entire league & hoisted the D.A.F.T. Trophy! 📣 "${champ.easyChant.toUpperCase()}"`
                }
              </p>

              <div style="font-size:12.5px;background:rgba(0,0,0,0.42);border:1px solid rgba(250,204,21,0.3);padding:10px 14px;border-radius:10px;color:#e2e8f0;margin-bottom:16px;">
                <b>🤯 Champion Lore:</b> ${champ.insaneFacts[Math.floor(Math.random() * champ.insaneFacts.length)] ?? champ.originStory}
              </div>

              <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
                <button class="btn active" id="btn-replay-fanfare">🎺 Replay Fanfare</button>
                <button class="btn primary" id="start-football">🏈 Football Rematch</button>
                <button class="btn primary" id="start-bracket">🏆 New NFL Bracket</button>
                <button class="btn primary" id="start-chaos4">🏟️💥 4-Team Chaos</button>
                <button class="btn" data-action="home">🏠 Main Menu</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (this.modalState === 'codex') {
      return `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:10px;flex-wrap:wrap;">
              <div class="hero-title" style="font-size:32px;">🤯 32-TEAM INSANE FACTS VAULT & CODEX</div>
              <div style="display:flex;gap:8px;">
                <button class="btn active" id="btn-random-codex">🎲 Random Team</button>
                <button class="btn danger" id="btn-close-codex">✕ Close</button>
              </div>
            </div>
            <div class="team-picker-grid" style="max-height:175px;overflow-y:auto;">
              ${ALL_TEAMS.map(
                (team) => `
                <div class="team-chip ${team.id === this.codexTeam.id ? 'selected' : ''}" data-codex-team="${team.id}">
                  <img src="${getMascotDataUrl(team)}" style="width:42px;height:42px;" />
                  <span>${team.id}</span>
                </div>
              `
              ).join('')}
            </div>
            ${this.renderTeamScoutingDetail(this.codexTeam, true)}
          </div>
        </div>
      `;
    }

    return '';
  }

  private bindHudEvents() {
    document.getElementById('btn-fullscreen')?.addEventListener('click', () => {
      sound.unlock();
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      }
    });

    document.getElementById('btn-toggle-other-modes')?.addEventListener('click', () => {
      sound.unlock();
      this.otherModesOpen = !this.otherModesOpen;
      this.renderHud();
    });

    document.querySelectorAll('[data-action="home"]').forEach((el) => {
      el.addEventListener('click', () => {
        this.sim.paused = true;
        this.sim.selectedUid = null;
        this.stadium.clearIntroCamera();
        this.stadium.setHalftimeDisco(false);
        this.modalState = 'title';
        this.renderHud();
      });
    });

    document.getElementById('btn-skip-intro')?.addEventListener('click', () => {
      this.sim.skipIntro();
      this.renderHud();
    });

    document.getElementById('btn-skip-halftime')?.addEventListener('click', () => {
      this.sim.skipHalftime();
      this.renderHud();
    });

    document.getElementById('btn-pause-resume')?.addEventListener('click', () => {
      this.sim.paused = false;
      this.renderHud();
    });

    document.getElementById('btn-pause-restart')?.addEventListener('click', () => {
      if (this.pendingMatch) this.launchPendingMatch(true);
      else this.startQuickFootball();
    });

    document.getElementById('btn-fmt-quarters')?.addEventListener('click', () => {
      this.footballFormat = 'quarters';
      this.renderHud();
    });

    document.getElementById('btn-fmt-21')?.addEventListener('click', () => {
      this.footballFormat = 'first_to_21';
      this.renderHud();
    });

    document.getElementById('btn-pause')?.addEventListener('click', () => {
      this.sim.paused = !this.sim.paused;
      this.renderHud();
    });

    document.querySelectorAll('[data-speed]').forEach((el) => {
      el.addEventListener('click', () => {
        this.sim.speedMultiplier = parseFloat((el as HTMLElement).dataset.speed ?? '1');
        this.renderHud();
      });
    });

    document.getElementById('btn-cam')?.addEventListener('click', () => this.cycleCameraMode());

    document.getElementById('btn-music')?.addEventListener('click', () => {
      sound.unlock();
      sound.musicMuted = !sound.musicMuted;
      this.renderHud();
    });

    document.getElementById('btn-voice')?.addEventListener('click', () => {
      sound.unlock();
      sound.voiceMuted = !sound.voiceMuted;
      this.renderHud();
    });

    document.getElementById('btn-mute')?.addEventListener('click', () => {
      sound.unlock();
      sound.setMuted(!sound.muted);
      this.renderHud();
    });

    document.getElementById('btn-replay-fanfare')?.addEventListener('click', () => {
      sound.unlock();
      sound.setMuted(false);
      const champ =
        this.pendingMatch?.sourceMode === 'bracket'
          ? this.bracket.champion ?? this.lastResult?.mvpTeam
          : this.lastResult?.winnerTeam ?? this.lastResult?.mvpTeam;
      if (champ) sound.championshipFanfare(champ.name);
      this.renderHud();
    });

    document.getElementById('btn-open-bracket')?.addEventListener('click', () => {
      this.sim.paused = true;
      this.modalState = 'bracket';
      this.renderHud();
    });

    document.getElementById('btn-codex')?.addEventListener('click', () => {
      if (this.modalState !== 'codex') this.prevModalState = this.modalState;
      this.sim.paused = true;
      this.modalState = 'codex';
      this.renderHud();
    });

    document.getElementById('open-codex-from-title')?.addEventListener('click', () => {
      this.prevModalState = 'title';
      this.codexTeam = ALL_TEAMS.find((t) => t.id === this.favoriteTeamId) ?? ALL_TEAMS[0];
      this.modalState = 'codex';
      this.renderHud();
    });

    document.getElementById('btn-random-codex')?.addEventListener('click', () => {
      this.codexTeam = ALL_TEAMS[Math.floor(Math.random() * ALL_TEAMS.length)];
      this.renderHud();
    });

    document.getElementById('btn-close-codex')?.addEventListener('click', () => {
      this.modalState = this.prevModalState;
      if (this.modalState === 'none') this.sim.paused = false;
      this.renderHud();
    });

    document.getElementById('start-bracket')?.addEventListener('click', () => this.startDivisionBracket());
    document.getElementById('start-football')?.addEventListener('click', () => this.startQuickFootball());
    document.getElementById('start-chaos4')?.addEventListener('click', () => this.startChaos4Mode());
    document.getElementById('start-gauntlet-inline')?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.startHalvingGauntlet();
    });
    document.getElementById('start-rumble')?.addEventListener('click', () => this.startRoyalRumbleVs());

    document.querySelectorAll('[data-pick-fav]').forEach((el) => {
      el.addEventListener('click', () => {
        this.favoriteTeamId = (el as HTMLElement).dataset.pickFav ?? 'SEA';
        this.sim.favoriteTeamId = this.favoriteTeamId;
        this.renderHud();
      });
    });

    document.querySelectorAll('[data-vs-team]').forEach((el) => {
      el.addEventListener('click', () => {
        const found = ALL_TEAMS.find((t) => t.id === (el as HTMLElement).dataset.vsTeam);
        if (found) {
          this.vsInspectedTeam = found;
          this.renderHud();
        }
      });
    });

    document.getElementById('btn-kickoff')?.addEventListener('click', () => this.launchPendingMatch(false));
    document.getElementById('btn-vs-back')?.addEventListener('click', () => {
      this.modalState = this.pendingMatch?.sourceMode === 'bracket' ? 'bracket' : 'title';
      this.renderHud();
    });
    document.getElementById('btn-toggle-rules-fb')?.addEventListener('click', () => {
      if (this.pendingMatch) {
        this.pendingMatch.rules = 'football';
        this.renderHud();
      }
    });
    document.getElementById('btn-toggle-rules-brawl')?.addEventListener('click', () => {
      if (this.pendingMatch) {
        this.pendingMatch.rules = 'brawl';
        this.renderHud();
      }
    });
    document.getElementById('btn-swap-opponent')?.addEventListener('click', () => {
      const others = ALL_TEAMS.filter((t) => t.id !== this.favoriteTeamId);
      this.footballOpponentId = others[Math.floor(Math.random() * others.length)].id;
      this.startQuickFootball();
    });

    document.querySelectorAll('[data-watch-bracket]').forEach((el) => {
      el.addEventListener('click', () => {
        const m = this.bracket.getMatch((el as HTMLElement).dataset.watchBracket ?? '');
        if (m) this.openBracketMatchVs(m);
      });
    });
    document.querySelectorAll('[data-sim-bracket]').forEach((el) => {
      el.addEventListener('click', () => {
        void this.simBracketMatchReal((el as HTMLElement).dataset.simBracket ?? '');
      });
    });
    document.getElementById('btn-br-next')?.addEventListener('click', () => {
      const next = this.bracket.getNextPlayableMatch();
      if (next) this.openBracketMatchVs(next);
    });
    document.getElementById('btn-br-sim-stage')?.addEventListener('click', () => {
      void this.simBracketStageReal();
    });
    document.getElementById('btn-br-rules-fb')?.addEventListener('click', () => {
      this.preferredPlayoffRules = 'football';
      this.renderHud();
    });
    document.getElementById('btn-br-rules-brawl')?.addEventListener('click', () => {
      this.preferredPlayoffRules = 'brawl';
      this.renderHud();
    });

    document.getElementById('btn-next-round-vs')?.addEventListener('click', () => {
      const cur = this.gauntlet.currentRound;
      if (!cur) return;
      this.openVsPage({
        sourceMode: 'gauntlet',
        title: cur.title,
        subtitle: cur.subtitle,
        sideAName: cur.sideAName,
        sideBName: cur.sideBName,
        sideAColor: cur.sideAColor,
        sideBColor: cur.sideBColor,
        sideATeams: cur.sideATeams,
        sideBTeams: cur.sideBTeams,
        rules: this.pendingMatch?.rules ?? 'football',
        canToggleRules: true,
        roundNumber: cur.roundNumber,
      });
    });

    document.querySelectorAll('[data-codex-team]').forEach((el) => {
      el.addEventListener('click', () => {
        const found = ALL_TEAMS.find((t) => t.id === (el as HTMLElement).dataset.codexTeam);
        if (found) {
          this.codexTeam = found;
          this.renderHud();
        }
      });
    });
    document.getElementById('btn-set-fav-codex')?.addEventListener('click', () => {
      this.favoriteTeamId = this.codexTeam.id;
      this.sim.favoriteTeamId = this.favoriteTeamId;
      this.renderHud();
    });

    document.getElementById('btn-close-inspector')?.addEventListener('click', () => {
      this.sim.selectedUid = null;
      this.renderHud();
    });
    document.getElementById('btn-take-control')?.addEventListener('click', () => {
      if (this.sim.selectedUid === null) return;
      this.sim.controlledUid = this.sim.controlledUid === this.sim.selectedUid ? null : this.sim.selectedUid;
      this.renderHud();
    });
    document.getElementById('btn-release-control')?.addEventListener('click', () => {
      this.sim.controlledUid = null;
      this.renderHud();
    });
    document.querySelectorAll('[data-cast]').forEach((el) => {
      el.addEventListener('click', () => {
        if (this.sim.controlledUid === null) return;
        const u = this.sim.units.find((x) => x.uid === this.sim.controlledUid && x.alive);
        const idx = parseInt((el as HTMLElement).dataset.cast ?? '0', 10);
        if (u) this.sim.tryCastAbility(u, idx);
      });
    });
  }
}

new GridironBrawlApp();
