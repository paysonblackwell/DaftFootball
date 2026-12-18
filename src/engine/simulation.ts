import * as THREE from 'three';
import rawPlayers from '../data/players.json';
import {
  AbilitySpec,
  ChyronItem,
  FeedEntry,
  FootballFormat,
  FootballHudState,
  GameMode,
  LimbInjuries,
  PlayerSpec,
  TeamData,
} from '../types';
import { getIconTexture, getMascotTexture } from '../art/mascotSvg';
import {
  getCheerleaderTexture,
  getCoachTexture,
  getPlayerTexture,
  getRefereeTexture,
} from '../art/playerSvg';
import { sound } from './audio';
import {
  clampToPlusField,
  create3DFootballMesh,
  ENDZONE_X,
  FIELD_HALF_H,
  FIELD_HALF_W,
  PLUS_ARM_HALF_W,
  PLUS_ARM_LEN,
  PLUS_ENDZONE,
  Stadium3D,
} from './field3d';

const ROSTERS = rawPlayers as Record<string, PlayerSpec[]>;

export type FootballRole =
  | 'NONE'
  | 'QB'
  | 'WR1'
  | 'WR2'
  | 'WR3'
  | 'RB'
  | 'OL'
  | 'DL'
  | 'LB'
  | 'CB1'
  | 'CB2'
  | 'S';

export interface MascotUnit {
  uid: number;
  team: TeamData;
  side: 'A' | 'B' | 'FFA';
  faction: string;
  isMini: boolean;
  isSummon: boolean;
  useHumanSprite: boolean; // True for all 7 Football Arcade / Chaos4 players!
  playerSpec: PlayerSpec;
  label: string;
  ttl: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  hp: number;
  maxHp: number;
  shield: number;
  baseSpeed: number;
  baseDamage: number;
  radius: number;
  alive: boolean;
  koFade: number;
  kills: number;
  damageDealt: number;

  // Real Player Identity & Individual Move Loadout
  playerName: string;
  jerseyNumber: number;
  playerBio: string;
  abilities: AbilitySpec[];

  // Dynamic Tackling + Limb & Head Trauma!
  stamina: number;
  stability: number;
  injuries: LimbInjuries;
  lastWearKey: string;
  tackleAttemptCd: number;
  tumbleTimer: number;
  tumbleAngle: number;
  pileupStackY: number;

  // Football Mode role
  role: FootballRole;
  routePhase: number;
  koTimer: number;
  breakTackleCd: number;
  chaosGoalDir: number; // +1 right endzone, -1 left endzone (used in 4-Team Chaos Football)
  plusGoalAxis?: 'W' | 'E' | 'N' | 'S'; // Target endzone axis in 4-Goal Plus-Sign Division mode

  // Combat & ability timers
  attackCd: number;
  abilityCds: number[];
  hitFlash: number;
  walkPhase: number;
  facing: number;

  // Status effects
  slowTimer: number;
  slowMult: number;
  tintHex: string | null;
  buffTimer: number;
  buffSpeedMult: number;
  buffDamageMult: number;
  stunTimer: number;
  fearTimer: number;
  confuseTimer: number;
  flagRooted: boolean;
  tauntUid: number | null;
  tauntTimer: number;

  // Unhinged status effects
  flippedTimer: number;
  invertedTimer: number;
  bigHeadTimer: number;
  bigHeadIsDebuff: boolean;
  bleedTimer: number;

  // Active aura
  auraAbility: AbilitySpec | null;
  auraTimer: number;

  // Dash slam
  dashTimer: number;
  dashVx: number;
  dashVz: number;
  dashDamage: number;
  dashKnockback: number;
  dashHitUids: Set<number>;

  // Timed backfire
  backfireTimer: number;
  backfireAbility: AbilitySpec | null;

  // Speech bubble
  calloutText: string;
  calloutTimer: number;
  calloutColor: string;

  // Three.js objects
  sprite: THREE.Sprite;
  shadow: THREE.Mesh;
  ring: THREE.Mesh;
  auraMesh: THREE.Mesh;
}

interface SidelineActor {
  kind: 'mascot' | 'cheerleader' | 'coach' | 'bench' | 'ref';
  side: 'A' | 'B' | 'NEUTRAL';
  team?: TeamData;
  benchIndex?: number;
  homeX: number;
  homeZ: number;
  x: number;
  y: number;
  z: number;
  phase: number;
  sprite: THREE.Sprite;
  calloutText: string;
  calloutTimer: number;
}

interface BarricadeWall {
  x: number;
  z: number;
  halfW: number;
  halfZ: number;
  faction: string;
  ttl: number;
  mesh: THREE.Group;
}

interface WindTunnel {
  x: number;
  z: number;
  halfW: number;
  halfZ: number;
  pushX: number;
  pushZ: number;
  faction: string;
  ttl: number;
  mesh: THREE.Mesh;
}

interface RollingHazard {
  x: number;
  z: number;
  vx: number;
  vz: number;
  radius: number;
  damage: number;
  knockback: number;
  faction: string;
  ownerUid: number;
  ttl: number;
  hitUids: Set<number>;
  sprite: THREE.Sprite;
}

interface TurfCrack {
  x: number;
  z: number;
  halfW: number;
  halfZ: number;
  faction: string;
  ownerUid: number;
  damage: number;
  ttl: number;
  mesh: THREE.Mesh;
}

interface Projectile {
  id: number;
  ownerUid: number;
  ownerTeam: TeamData;
  faction: string;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  damage: number;
  knockback: number;
  splashRadius: number;
  ttl: number;
  sprite: THREE.Sprite;
}

interface GoreParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  ttl: number;
  sprite: THREE.Sprite;
}

interface HazardZone {
  id: number;
  ownerUid: number;
  ownerTeam: TeamData;
  faction: string;
  x: number;
  z: number;
  radius: number;
  dps: number;
  slowMult: number;
  tintHex: string;
  ttl: number;
  maxTtl: number;
  mesh: THREE.Mesh;
}

interface BurstRing {
  mesh: THREE.Mesh;
  age: number;
  maxAge: number;
  maxRadius: number;
}

export interface ActiveChant {
  text: string;
  color: string;
  timer: number;
}

export interface Football {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  carrierUid: number | null;
  pickupLockTimer: number;
  inPassFlight: boolean;
  passTargetX: number;
  passTargetZ: number;
  passFlightTime: number;
  passElapsed: number;
  passStartX: number;
  passStartZ: number;
  passThrowerSide: 'A' | 'B';
  mesh: THREE.Group;
  beacon: THREE.Mesh;
}

export interface MatchResult {
  winnerSide: 'A' | 'B' | 'FFA';
  winnerTeam?: TeamData;
  winMethod: 'TOUCHDOWN' | 'KNOCKOUT' | 'OVERTIME' | 'SCORE';
  mvpTeam: TeamData;
  duration: number;
  scoreSummary?: string;
}

export interface SimulationCallbacks {
  onFeed: (entry: FeedEntry) => void;
  onChyron: (item: ChyronItem) => void;
  onMatchEnd: (result: MatchResult) => void;
}

const SHADOW_GEO = new THREE.CircleGeometry(1.0, 20);
const RING_GEO = new THREE.RingGeometry(0.95, 1.25, 24);
const DISC_GEO = new THREE.CircleGeometry(1.0, 32);

function yardToX(yard: number): number {
  return -ENDZONE_X + (yard / 100) * (ENDZONE_X * 2);
}

function xToYard(x: number): number {
  return Math.max(0, Math.min(100, ((x + ENDZONE_X) / (ENDZONE_X * 2)) * 100));
}

export class BattleSimulation {
  public units: MascotUnit[] = [];
  public sidelineActors: SidelineActor[] = [];
  public football: Football;
  public extraBalls: Football[] = []; // Second slippery 3D ball in 4-Team Chaos Football!
  public mode: GameMode = 'football';
  public isFootballRules = false;
  public isChaos4Mode = false;
  public isPlusDivisionMode = false;
  public isDivisionFourWay = false;
  public fastSimMode = false;
  private fastSimCapturedResult: MatchResult | null = null;
  private plusResetTimer = 0;
  private plusBenchIndices: Record<string, number> = {};
  public roundNumber = 1;
  public matchTime = 0;
  public matchActive = false;
  public speedMultiplier = 1;
  public paused = false;

  public controlledUid: number | null = null;
  public selectedUid: number | null = null;
  public favoriteTeamId: string | null = null;
  public activeChant: ActiveChant | null = null;
  public rumbleRadius = 31;

  // Football Mode & Intro / Halftime state
  public fbState: FootballHudState = {
    active: false,
    format: 'quarters',
    quarter: 1,
    scoreA: 0,
    scoreB: 0,
    possession: 'A',
    down: 1,
    yardsToGo: 10,
    ballOnYard: 25,
    playPhase: 'huddle',
    phaseBanner: '',
    clockRemaining: 32,
    isNeutralSite: false,
    stadiumName: 'Lumen Field',
  };

  public homeTeam: TeamData | null = null;
  public awayTeam: TeamData | null = null;
  public chaosTeams: TeamData[] = [];

  private fbPhaseTimer = 0;
  private fbPlayElapsed = 0;
  private fbPlayType: 'run_rb' | 'run_qb' | 'pass' = 'pass';
  private fbInitialPossession: 'A' | 'B' = 'A';
  private fbSideATeams: TeamData[] = [];
  private fbSideBTeams: TeamData[] = [];
  private fbFirstDownYard = 35;
  private benchPoolA: PlayerSpec[] = [];
  private benchPoolB: PlayerSpec[] = [];
  private halftimeStep = 0;
  private halftimeBeatTimer = 0;
  private chantAutoTimer = 9;

  private stadium: Stadium3D;
  private callbacks: SimulationCallbacks;
  private nextUid = 1;
  private nextFeedId = 1;
  private projectiles: Projectile[] = [];
  private goreParticles: GoreParticle[] = [];
  private hazards: HazardZone[] = [];
  private bursts: BurstRing[] = [];
  private walls: BarricadeWall[] = [];
  private windTunnels: WindTunnel[] = [];
  private rollingHazards: RollingHazard[] = [];
  private turfCracks: TurfCrack[] = [];

  private globalWeatherSlow = 1;
  private globalWeatherTimer = 0;
  private globalWeatherCasterFaction: string | null = null;

  private keys = new Set<string>();
  private raycaster = new THREE.Raycaster();
  private mouseNdc = new THREE.Vector2();

  constructor(stadium: Stadium3D, callbacks: SimulationCallbacks) {
    this.stadium = stadium;
    this.callbacks = callbacks;

    this.football = this.createFootballEntity();
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
  }

  private createFootballEntity(): Football {
    const mesh = create3DFootballMesh();
    mesh.visible = false;
    this.stadium.entityGroup.add(mesh);

    const beacon = new THREE.Mesh(
      new THREE.RingGeometry(0.95, 1.4, 28),
      new THREE.MeshBasicMaterial({ color: '#FACC15', transparent: true, opacity: 0.78, side: THREE.DoubleSide })
    );
    beacon.rotation.x = -Math.PI / 2;
    beacon.position.y = 0.06;
    beacon.visible = false;
    this.stadium.fxGroup.add(beacon);

    return {
      active: false,
      x: 0,
      y: 2,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      carrierUid: null,
      pickupLockTimer: 0,
      inPassFlight: false,
      passTargetX: 0,
      passTargetZ: 0,
      passFlightTime: 1,
      passElapsed: 0,
      passStartX: 0,
      passStartZ: 0,
      passThrowerSide: 'A',
      mesh,
      beacon,
    };
  }

  private onKeyDown = (e: KeyboardEvent) => {
    const code = e.code;
    this.keys.add(code);
    if (this.controlledUid !== null && this.matchActive && !this.paused) {
      const unit = this.units.find((u) => u.uid === this.controlledUid && u.alive);
      if (!unit) return;
      if (code === 'Space') {
        e.preventDefault();
        this.playerSpaceAction(unit);
      } else if (code >= 'Digit1' && code <= 'Digit5') {
        const idx = parseInt(code.replace('Digit', ''), 10) - 1;
        this.tryCastAbility(unit, idx);
      } else if (code === 'Escape') {
        this.controlledUid = null;
      }
    }
  };

  private onKeyUp = (e: KeyboardEvent) => {
    this.keys.delete(e.code);
  };

  public pickUnitAtScreen(clientX: number, clientY: number): MascotUnit | null {
    const rect = this.stadium.renderer.domElement.getBoundingClientRect();
    this.mouseNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.mouseNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.mouseNdc, this.stadium.camera);

    const aliveSprites = this.units.filter((u) => u.alive).map((u) => u.sprite);
    const hits = this.raycaster.intersectObjects(aliveSprites, false);
    if (hits.length > 0) {
      const obj = hits[0].object;
      return this.units.find((u) => u.sprite === obj) ?? null;
    }
    return null;
  }

  private clearFieldObjects() {
    for (const p of this.projectiles) this.stadium.entityGroup.remove(p.sprite);
    for (const h of this.hazards) this.stadium.fxGroup.remove(h.mesh);
    for (const w of this.walls) this.stadium.entityGroup.remove(w.mesh);
    for (const wt of this.windTunnels) this.stadium.fxGroup.remove(wt.mesh);
    for (const rh of this.rollingHazards) this.stadium.entityGroup.remove(rh.sprite);
    for (const tc of this.turfCracks) this.stadium.fxGroup.remove(tc.mesh);
    this.projectiles = [];
    this.hazards = [];
    this.walls = [];
    this.windTunnels = [];
    this.rollingHazards = [];
    this.turfCracks = [];
  }

  public clearArena() {
    for (const u of this.units) {
      this.stadium.entityGroup.remove(u.sprite);
      this.stadium.fxGroup.remove(u.shadow);
      this.stadium.fxGroup.remove(u.ring);
      this.stadium.fxGroup.remove(u.auraMesh);
    }
    for (const eb of this.extraBalls) {
      this.stadium.entityGroup.remove(eb.mesh);
      this.stadium.fxGroup.remove(eb.beacon);
    }
    for (const g of this.goreParticles) this.stadium.entityGroup.remove(g.sprite);
    for (const b of this.bursts) this.stadium.fxGroup.remove(b.mesh);
    this.clearFieldObjects();
    this.stadium.clearBloodSplatters();
    this.stadium.clearSidelines();
    this.stadium.setFootballLines(false);
    this.stadium.setPassTarget(false);
    this.stadium.setRumbleRing(false, 31);
    this.stadium.setHalftimeDisco(false);
    this.stadium.clearIntroCamera();
    this.stadium.setFieldShape('rect');
    this.stadium.triggerWeather('none', 0, '#FFFFFF');

    // Always reset simulation speed to 1x when starting a fresh match!
    this.speedMultiplier = 1;
    sound.currentSpeed = 1;

    this.units = [];
    this.sidelineActors = [];
    this.extraBalls = [];
    this.goreParticles = [];
    this.bursts = [];
    this.controlledUid = null;
    this.selectedUid = null;
    this.activeChant = null;
    this.globalWeatherTimer = 0;
    this.globalWeatherSlow = 1;
    this.football.carrierUid = null;
    this.football.inPassFlight = false;
    this.football.mesh.visible = false;
    this.football.beacon.visible = false;
    this.fbState.active = false;
    this.isChaos4Mode = false;
    this.isPlusDivisionMode = false;
    this.plusResetTimer = 0;
    this.plusBenchIndices = {};
  }

  /** Spawns Sideline Mascots, Cheerleaders, Coaches, Bench Backups & Blind Referee! */
  private spawnSidelineCast(home: TeamData, away: TeamData, extraTeams: TeamData[] = []) {
    this.stadium.clearSidelines();
    this.sidelineActors = [];

    const addActor = (
      kind: SidelineActor['kind'],
      side: SidelineActor['side'],
      tex: THREE.CanvasTexture,
      x: number,
      z: number,
      scale: number,
      team?: TeamData,
      benchIndex?: number
    ) => {
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })
      );
      sprite.scale.set(scale, scale, 1);
      sprite.position.set(x, scale * 0.45, z);
      this.stadium.sidelineGroup.add(sprite);
      this.sidelineActors.push({
        kind,
        side,
        team,
        benchIndex,
        homeX: x,
        homeZ: z,
        x,
        y: 0,
        z,
        phase: Math.random() * Math.PI * 2,
        sprite,
        calloutText: '',
        calloutTimer: 0,
      });
    };

    // Home Sideline (North, z = -FIELD_HALF_H - 1.9)
    addActor('mascot', 'A', getMascotTexture(home, 'normal'), -8, -FIELD_HALF_H - 1.9, 3.3, home);
    addActor('coach', 'A', getCoachTexture(home), -2, -FIELD_HALF_H - 1.9, 2.3, home);
    [-16, -12, 6].forEach((cx) =>
      addActor('cheerleader', 'A', getCheerleaderTexture(home), cx, -FIELD_HALF_H - 1.9, 2.1, home)
    );
    this.benchPoolA.forEach((bp, idx) =>
      addActor('bench', 'A', getPlayerTexture(home, bp, { tired: false, head: 0, arms: 0, legs: 0, dead: false }), 10 + idx * 2.4, -FIELD_HALF_H - 1.9, 2.0, home, idx)
    );

    // Away Sideline (South, z = +FIELD_HALF_H + 1.9)
    addActor('mascot', 'B', getMascotTexture(away, 'normal'), 8, FIELD_HALF_H + 1.9, 3.3, away);
    addActor('coach', 'B', getCoachTexture(away), 2, FIELD_HALF_H + 1.9, 2.3, away);
    [16, 12, -6].forEach((cx) =>
      addActor('cheerleader', 'B', getCheerleaderTexture(away), cx, FIELD_HALF_H + 1.9, 2.1, away)
    );
    this.benchPoolB.forEach((bp, idx) =>
      addActor('bench', 'B', getPlayerTexture(away, bp, { tired: false, head: 0, arms: 0, legs: 0, dead: false }), -10 - idx * 2.4, FIELD_HALF_H + 1.9, 2.0, away, idx)
    );

    // Extra mascots for 4-team chaos football
    extraTeams.forEach((et, i) => {
      addActor('mascot', i === 0 ? 'A' : 'B', getMascotTexture(et, 'normal'), i === 0 ? -18 : 18, i === 0 ? FIELD_HALF_H + 1.9 : -FIELD_HALF_H - 1.9, 3.1, et);
    });

    // Live Blind Striped Referee patrolling near midfield!
    addActor('ref', 'NEUTRAL', getRefereeTexture(), 0, -FIELD_HALF_H + 1.4, 2.4);
  }

  /** MAIN MODE: FOOTBALL ARCADE (Human Likeness Players, Sideline Mascots, Real Stadiums, Intros, Halftime, Penalties, Injuries & Bench Subs!) */
  public startFootballMatch(
    sideATeams: TeamData[],
    sideBTeams: TeamData[],
    sideAName: string,
    sideBName: string,
    sideAColor: string,
    sideBColor: string,
    format: FootballFormat = 'quarters',
    isNeutralSite = false,
    skipIntroNow = false
  ) {
    this.clearArena();
    this.stadium.cameraMode = 'third_person';
    this.mode = 'football';
    this.isFootballRules = true;
    this.isChaos4Mode = false;
    this.isDivisionFourWay = false;
    this.roundNumber = 1;
    this.matchTime = 0;
    this.matchActive = true;
    this.fbSideATeams = sideATeams;
    this.fbSideBTeams = sideBTeams;

    const home = sideATeams[0];
    const away = sideBTeams[0];
    this.homeTeam = home;
    this.awayTeam = away;

    // Load real bench backup pools (players 7..9 in players.json)
    this.benchPoolA = (ROSTERS[home.id] ?? []).slice(7, 10);
    this.benchPoolB = (ROSTERS[away.id] ?? []).slice(7, 10);

    const stadiumName = isNeutralSite ? 'SUPER BRAWL NEUTRAL DOME' : home.stadiumName;
    const fanRatio = isNeutralSite ? 0.5 : home.homeFanRatio;

    this.stadium.paintField(
      sideAName,
      sideBName,
      sideAColor,
      sideBColor,
      false,
      stadiumName,
      isNeutralSite ? '#FACC15' : home.secondaryColor
    );
    this.stadium.populateCrowd(
      home.primaryColor,
      home.secondaryColor,
      away.primaryColor,
      away.secondaryColor,
      fanRatio
    );
    this.spawnSidelineCast(home, away);

    // Apply subtle home-field weather ambiance if not neutral site!
    if (!isNeutralSite && home.homeModifier.weatherBias) {
      const wb = home.homeModifier.weatherBias;
      if (wb === 'rain' || wb === 'snow' || wb === 'fog' || wb === 'heat') {
        this.stadium.triggerWeather(wb, 999, home.secondaryColor);
      }
    }

    // Spawn 7 cartoon human likeness players per side!
    this.spawnFootballRoster(sideATeams, 'A');
    this.spawnFootballRoster(sideBTeams, 'B');

    const startPoss: 'A' | 'B' = Math.random() < 0.5 ? 'A' : 'B';
    this.fbInitialPossession = startPoss;
    this.fbState = {
      active: true,
      format,
      quarter: 1,
      scoreA: 0,
      scoreB: 0,
      possession: startPoss,
      down: 1,
      yardsToGo: 10,
      ballOnYard: startPoss === 'A' ? 25 : 75,
      playPhase: 'huddle',
      phaseBanner: '',
      clockRemaining: format === 'quarters' ? 32 : 90,
      isNeutralSite,
      stadiumName,
      homeTeamId: home.id,
      awayTeamId: away.id,
    };
    this.fbFirstDownYard = startPoss === 'A' ? 35 : 65;

    if (!skipIntroNow && this.speedMultiplier < 5) {
      this.startOnFieldIntro();
    } else {
      this.setupFootballSnap(format === 'quarters' ? 'Q1 • 1ST & 10' : '1ST & 10');
    }

    const envNote = isNeutralSite
      ? 'NEUTRAL SITE CHAMPIONSHIP (No Home-Field Advantage!)'
      : `HOME: ${stadiumName} (${Math.round(fanRatio * 100)}% Home Crowd • ${home.homeModifier.name})`;
    this.pushFeed(`🏟️ ${envNote}`, '#38BDF8', 'system');
  }

  /** Stages both teams on the 3D field for the On-Field Pre-Game Intro pan! */
  private startOnFieldIntro() {
    this.fbState.playPhase = 'intro_home';
    this.fbPhaseTimer = 4.2;
    this.fbState.phaseBanner = `HOME: ${this.homeTeam?.city.toUpperCase()} ${this.homeTeam?.name.toUpperCase()}`;

    // Line up Home team on left (-10), Away team on right (+10)
    const homeUnits = this.units.filter((u) => u.side === 'A');
    const awayUnits = this.units.filter((u) => u.side === 'B');
    homeUnits.forEach((u, i) => {
      u.x = -11;
      u.z = -9 + i * 3;
      u.facing = 1;
      u.sprite.position.set(u.x, 1.2, u.z);
    });
    awayUnits.forEach((u, i) => {
      u.x = 11;
      u.z = -9 + i * 3;
      u.facing = -1;
      u.sprite.position.set(u.x, 1.2, u.z);
    });

    this.stadium.setIntroCamera(new THREE.Vector3(-2, 7.5, 13.5), new THREE.Vector3(-11, 1.4, 0));
    this.stadium.triggerCrowdHype(3.5);
    if (this.homeTeam) sound.announceTeamChant(this.homeTeam.easyChant);
  }

  public skipIntro() {
    if (this.fbState.playPhase === 'intro_home' || this.fbState.playPhase === 'intro_away') {
      this.stadium.clearIntroCamera();
      this.setupFootballSnap(this.fbState.format === 'quarters' ? 'Q1 • 1ST & 10' : '1ST & 10');
    }
  }

  public skipHalftime() {
    if (this.fbState.playPhase === 'halftime') {
      this.endHalftimeShow();
    }
  }

  /** NEW MODE: 4-TEAM CHAOS FOOTBALL (4 Franchises & 2 Slippery 3D Footballs on One Field Simultaneously!) */
  public startChaos4Football(teams4: TeamData[]) {
    this.clearArena();
    this.mode = 'chaos4';
    this.isFootballRules = false;
    this.isChaos4Mode = true;
    this.isDivisionFourWay = false;
    this.roundNumber = 1;
    this.matchTime = 0;
    this.matchActive = true;
    this.chaosTeams = teams4;
    this.homeTeam = teams4[0];
    this.awayTeam = teams4[1];

    this.stadium.paintField(
      `${teams4[0].id} & ${teams4[2].id}`,
      `${teams4[1].id} & ${teams4[3].id}`,
      teams4[0].primaryColor,
      teams4[1].primaryColor,
      false,
      '4-TEAM CHAOS DOME',
      '#FACC15'
    );
    this.stadium.populateCrowd(teams4[0].primaryColor, teams4[2].primaryColor, teams4[1].primaryColor, teams4[3].primaryColor, 0.5);
    this.spawnSidelineCast(teams4[0], teams4[1], [teams4[2], teams4[3]]);

    // Spawn 4 squads x 5 cartoon human players = 20 players!
    const corners: [number, number, number][] = [
      [-14, -7, 1],  // Team 0 attacks Right (+X)
      [14, -7, -1],  // Team 1 attacks Left (-X)
      [-14, 7, 1],   // Team 2 attacks Right (+X)
      [14, 7, -1],   // Team 3 attacks Left (-X)
    ];

    teams4.forEach((team, ti) => {
      const [cx, cz, gDir] = corners[ti];
      const roster = ROSTERS[team.id] ?? [];
      for (let i = 0; i < 5; i++) {
        const p = roster[i % roster.length];
        const u = this.spawnUnit(
          team,
          'FFA',
          team.id,
          cx + (Math.random() - 0.5) * 4,
          cz + (Math.random() - 0.5) * 4,
          i !== 0,
          false,
          `${p?.name ?? team.name}`,
          0,
          p,
          true
        );
        u.chaosGoalDir = gDir;
        u.role = i === 0 ? 'QB' : i === 1 ? 'RB' : 'WR1';
        u.maxHp = i === 0 ? 185 : 85;
        u.hp = u.maxHp;
      }
    });

    this.fbState = {
      active: true,
      format: 'first_to_21',
      quarter: 1,
      scoreA: 0,
      scoreB: 0,
      possession: 'A',
      down: 1,
      yardsToGo: 10,
      ballOnYard: 50,
      playPhase: 'live',
      phaseBanner: '4-TEAM CHAOS FOOTBALL • 2 LIVE BALLS!',
      clockRemaining: 75,
      isNeutralSite: true,
      stadiumName: '4-TEAM CHAOS DOME',
      chaosScores: teams4.map((t) => ({ teamId: t.id, name: t.name, color: t.primaryColor, score: 0 })),
    };

    // Drop TWO live slippery 3D footballs!
    this.resetBall(this.football, 0, -4.5, 6);
    const ball2 = this.createFootballEntity();
    this.extraBalls.push(ball2);
    this.resetBall(ball2, 0, 4.5, 6);

    sound.announceStart('CHAOS FOOTBALL!');
    this.pushFeed(`🏈💥 4-TEAM CHAOS FOOTBALL: ${teams4.map((t) => t.id).join(' vs ')} with TWO live 3D balls! First to 21 pts wins!`, '#FACC15', 'system');
  }

  /** NFL DIVISION CHAMPIONSHIP: 4 FULL HUMAN TEAMS ON A PLUS-SIGN (+) 4-GOAL FIELD!
   *  Each team has their own colored end zone at one tip of the '+' (W / E / N / S).
   *  All 4 teams start close to the center facing the single ball placed dead-center, scrambling to grab it and score! */
  public startDivisionPlusFootball(divTeams: TeamData[], title: string) {
    this.clearArena();
    this.mode = 'bracket';
    this.isFootballRules = false;
    this.isChaos4Mode = true;
    this.isPlusDivisionMode = true;
    this.isDivisionFourWay = false;
    this.roundNumber = 1;
    this.matchTime = 0;
    this.matchActive = true;
    this.chaosTeams = divTeams;
    this.homeTeam = divTeams[0];
    this.awayTeam = divTeams[1];
    this.plusResetTimer = 0;
    this.plusBenchIndices = {};

    this.stadium.setFieldShape('plus');
    this.stadium.paintPlusField(divTeams, title);
    // Start in Broadcast overhead angle so the entire '+' field & all 4 team goals are immediately visible!
    this.stadium.cameraMode = 'broadcast';

    // Spawn 4 cheering mascots at the 4 inner corners outside the '+' plus a roaming Blind Referee!
    this.stadium.clearSidelines();
    this.sidelineActors = [];
    const addPlusActor = (
      kind: SidelineActor['kind'],
      tex: THREE.CanvasTexture,
      x: number,
      z: number,
      scale: number,
      team?: TeamData
    ) => {
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })
      );
      sprite.scale.set(scale, scale, 1);
      sprite.position.set(x, scale * 0.45, z);
      this.stadium.sidelineGroup.add(sprite);
      this.sidelineActors.push({
        kind,
        side: 'NEUTRAL',
        team,
        homeX: x,
        homeZ: z,
        x,
        y: 0,
        z,
        phase: Math.random() * Math.PI * 2,
        sprite,
        calloutText: '',
        calloutTimer: 0,
      });
    };

    const mascotSpots: [number, number][] = [
      [-11.2, -11.2],
      [11.2, -11.2],
      [-11.2, 11.2],
      [11.2, 11.2],
    ];
    divTeams.forEach((team, idx) => {
      const [mx, mz] = mascotSpots[idx % 4];
      addPlusActor('mascot', getMascotTexture(team, 'normal'), mx, mz, 3.3, team);
      addPlusActor('cheerleader', getCheerleaderTexture(team), mx * 1.18, mz * 0.88, 2.0, team);
    });
    addPlusActor('ref', getRefereeTexture(), 0, -7.8, 2.35);

    const axes: ('W' | 'E' | 'N' | 'S')[] = ['W', 'E', 'N', 'S'];
    const roles: FootballRole[] = ['QB', 'RB', 'WR1', 'WR2', 'OL', 'DL', 'CB1'];

    // Spawn all 4 FULL 7-player real 2026 human rosters (28 players!) close to the center scramble!
    divTeams.forEach((team, ti) => {
      const axis = axes[ti % 4];
      const roster = ROSTERS[team.id] ?? [];
      const starters = roster.filter((p) => !p.isBench);
      const activeList = starters.length >= 7 ? starters : roster;
      this.plusBenchIndices[team.id] = 0;

      for (let i = 0; i < 7; i++) {
        const p = activeList[i % activeList.length];
        const pos = this.getPlusCenterSpawnPos(axis, i);
        const isCaptain = i === 0;
        const u = this.spawnUnit(
          team,
          'FFA',
          team.id,
          pos.x,
          pos.z,
          !isCaptain,
          false,
          p ? `${p.name} (#${p.number})` : `${team.name} #${i + 1}`,
          0,
          p,
          true
        );
        u.plusGoalAxis = axis;
        u.role = roles[i % roles.length];
        const con = team.stats.CON.value;
        u.maxHp = isCaptain ? Math.round(165 + con * 4.2) : Math.round(66 + con * 2.0);
        u.hp = u.maxHp;
        u.facing = axis === 'W' ? -1 : axis === 'E' ? 1 : i % 2 === 0 ? 1 : -1;
      }
    });

    this.fbState = {
      active: true,
      format: 'first_to_21',
      quarter: 1,
      scoreA: 0,
      scoreB: 0,
      possession: 'A',
      down: 1,
      yardsToGo: 10,
      ballOnYard: 50,
      playPhase: 'live',
      phaseBanner: 'CENTER SCRAMBLE! • 4-GOAL PLUS ARENA • FIRST TO 21!',
      clockRemaining: 90,
      isNeutralSite: true,
      stadiumName: `${title.toUpperCase()} PLUS ARENA`,
      chaosScores: divTeams.map((t) => ({ teamId: t.id, name: t.name, color: t.primaryColor, score: 0 })),
    };

    // Place ONE live spinning 3D football dead-center at (0, 0)!
    this.resetBall(this.football, 0, 0, 5.2);
    sound.announceStart('SCRAMBLE!');
    this.pushFeed(
      `🏟️➕ ${title.toUpperCase()}: 4 FULL TEAMS (28 players) scrambling for the center ball! Score in your team's end zone (W:${divTeams[0].id} • E:${divTeams[1].id} • N:${divTeams[2].id} • S:${divTeams[3].id}) — First to 21 pts wins!`,
      '#FACC15',
      'system'
    );
  }

  /** Computes tight center-circle scramble starting coords for each of the 4 teams.
   *  Each team spawns right near center facing STRAIGHT through the ball toward their own colored end zone! */
  private getPlusCenterSpawnPos(axis: 'W' | 'E' | 'N' | 'S', slotIdx: number): { x: number; z: number } {
    // 2 compact rows near center (front row ~4.4 units from center ball, back row ~6.8 units)
    const front = slotIdx < 4;
    const dist = front ? 4.4 : 6.9;
    const lateral = front ? (slotIdx - 1.5) * 1.9 : (slotIdx - 5) * 2.3;
    if (axis === 'W') return { x: dist, z: lateral };   // East of center -> runs straight West to W endzone
    if (axis === 'E') return { x: -dist, z: lateral };  // West of center -> runs straight East to E endzone
    if (axis === 'N') return { x: lateral, z: dist };   // South of center -> runs straight North to N endzone
    return { x: lateral, z: -dist };                     // North of center -> runs straight South to S endzone
  }

  /** Resets all 4 full teams back around the center ball after a TD in Plus-Sign Division mode! */
  private resetPlusDivisionCenterScramble(banner: string) {
    this.clearFieldObjects();
    const axes: ('W' | 'E' | 'N' | 'S')[] = ['W', 'E', 'N', 'S'];
    const roles: FootballRole[] = ['QB', 'RB', 'WR1', 'WR2', 'OL', 'DL', 'CB1'];

    this.chaosTeams.forEach((team, ti) => {
      const axis = axes[ti % 4];
      const roster = ROSTERS[team.id] ?? [];
      const bench = roster.filter((p) => p.isBench);
      const teamUnits = this.units.filter((u) => !u.isSummon && u.team.id === team.id);

      teamUnits.forEach((u, idx) => {
        // Sub in a bench backup if a regular squadmate was killed!
        if (!u.alive && u.isMini && bench.length > 0) {
          const bIdx = this.plusBenchIndices[team.id] ?? 0;
          const subSpec = bench[bIdx % bench.length];
          this.plusBenchIndices[team.id] = bIdx + 1;
          u.playerSpec = subSpec;
          u.playerName = subSpec.name;
          u.jerseyNumber = subSpec.number;
          u.playerBio = subSpec.bio;
          u.label = `${subSpec.name} (#${subSpec.number})`;
          u.injuries = { head: 0, arms: 0, legs: 0 };
          u.lastWearKey = '';
          this.pushFeed(`🔄 SUB: ${subSpec.name} (#${subSpec.number}) enters for ${team.name}!`, team.primaryColor, 'system');
        }

        const pos = this.getPlusCenterSpawnPos(axis, idx);
        u.alive = true;
        u.hp = u.maxHp;
        u.shield = 0;
        u.stamina = Math.min(100, Math.max(75, u.stamina + 40));
        u.stability = 100;
        u.koTimer = 0;
        u.stunTimer = 0;
        u.tumbleTimer = 0;
        u.pileupStackY = 0;
        u.vx = 0;
        u.vz = 0;
        u.y = 0;
        u.vy = 0;
        u.x = pos.x;
        u.z = pos.z;
        u.role = roles[idx % roles.length];
        u.plusGoalAxis = axis;
        u.facing = axis === 'W' ? -1 : axis === 'E' ? 1 : idx % 2 === 0 ? 1 : -1;
        u.sprite.visible = true;
        u.shadow.visible = true;
        u.ring.visible = true;
        (u.sprite.material as THREE.SpriteMaterial).opacity = 1;
        u.lastWearKey = '';
      });
    });

    this.fbState.phaseBanner = banner;
    this.resetBall(this.football, 0, 0, 5.2);
    sound.announceStart('SCRAMBLE!');
  }

  /** Standard Brawl Match (Halving Gauntlet or 1v1 Playoff Brawl) */
  public startGauntletMatch(
    sideATeams: TeamData[],
    sideBTeams: TeamData[],
    roundNumber: number,
    sideAName: string,
    sideBName: string,
    sideAColor: string,
    sideBColor: string
  ) {
    this.clearArena();
    this.mode = 'gauntlet';
    this.isFootballRules = false;
    this.isChaos4Mode = false;
    this.isDivisionFourWay = false;
    this.roundNumber = roundNumber;
    this.matchTime = 0;
    this.matchActive = true;
    this.homeTeam = sideATeams[0];
    this.awayTeam = sideBTeams[0];

    this.stadium.paintField(sideAName, sideBName, sideAColor, sideBColor, false, sideATeams[0].stadiumName);
    this.stadium.populateCrowd(sideAColor, '#FFFFFF', sideBColor, '#FACC15', 0.5);

    this.spawnSideFormation(sideATeams, 'A');
    this.spawnSideFormation(sideBTeams, 'B');

    const targetSize = Math.max(11, sideATeams.length, sideBTeams.length);
    const minisA = Math.max(0, targetSize - sideATeams.length);
    const minisB = Math.max(0, targetSize - sideBTeams.length);

    for (let i = 0; i < minisA; i++) {
      const src = sideATeams[i % sideATeams.length];
      this.spawnUnit(src, 'A', 'A', -6 - Math.random() * 13, (Math.random() - 0.5) * (FIELD_HALF_H * 1.7), true, false, `Mini ${src.name}`);
    }
    for (let i = 0; i < minisB; i++) {
      const src = sideBTeams[i % sideBTeams.length];
      this.spawnUnit(src, 'B', 'B', 6 + Math.random() * 13, (Math.random() - 0.5) * (FIELD_HALF_H * 1.7), true, false, `Mini ${src.name}`);
    }

    this.resetBall(this.football, 0, 0, 5.5);
    sound.announceStart('GO!');
    this.pushFeed(`KICKOFF! ${sideAName} vs ${sideBName} — Score a TD or KO everyone!`, '#FACC15', 'system');
  }

  public startDivisionBrawl(divTeams: TeamData[], title: string) {
    this.clearArena();
    this.mode = 'bracket';
    this.isFootballRules = false;
    this.isChaos4Mode = false;
    this.isDivisionFourWay = true;
    this.roundNumber = 1;
    this.matchTime = 0;
    this.matchActive = true;
    this.rumbleRadius = 31;

    this.stadium.paintField(title.slice(0, 14), 'DIVISION WAR', divTeams[0].primaryColor, divTeams[1]?.primaryColor ?? '#1E293B', true, title);
    this.stadium.setRumbleRing(true, this.rumbleRadius);
    this.stadium.populateCrowd(divTeams[0].primaryColor, divTeams[1].primaryColor, divTeams[2]?.primaryColor ?? '#FFF', divTeams[3]?.primaryColor ?? '#FACC15', 0.5);

    const corners: [number, number][] = [[-14, -8], [14, -8], [-14, 8], [14, 8]];
    divTeams.forEach((team, idx) => {
      const [cx, cz] = corners[idx % 4];
      this.spawnUnit(team, 'FFA', team.id, cx, cz, false, false, `${team.city} ${team.name}`);
      for (let m = 0; m < 2; m++) {
        this.spawnUnit(team, 'FFA', team.id, cx + (m === 0 ? -2.2 : 2.2), cz + (m === 0 ? 1.8 : -1.8), true, false, `Mini ${team.name}`);
      }
    });

    this.resetBall(this.football, 0, 0, 6);
    sound.announceStart('FIGHT!');
    this.pushFeed(`${title}: 4-Way Division Grudge Match! Last franchise standing advances!`, '#FACC15', 'system');
  }

  public startRoyalRumble(allTeams: TeamData[]) {
    this.clearArena();
    this.mode = 'rumble';
    this.isFootballRules = false;
    this.isChaos4Mode = false;
    this.isDivisionFourWay = false;
    this.roundNumber = 1;
    this.matchTime = 0;
    this.matchActive = true;
    this.rumbleRadius = 31;

    this.stadium.paintField('ROYAL RUMBLE', '32 MASCOTS', '#1E293B', '#1E293B', true, 'ROYAL RUMBLE ARENA');
    this.stadium.setRumbleRing(true, this.rumbleRadius);

    allTeams.forEach((team, idx) => {
      const angle = (idx / allTeams.length) * Math.PI * 2;
      const rx = 20 + (idx % 2) * 3.5;
      const rz = 10.5 + (idx % 2) * 2;
      this.spawnUnit(team, 'FFA', team.id, Math.cos(angle) * rx, Math.sin(angle) * rz, false, false, `${team.city} ${team.name}`);
    });

    this.resetBall(this.football, 0, 0, 6);
    sound.announceStart('RUMBLE!');
    this.pushFeed('32-MASCOT ROYAL RUMBLE! Hold the 3D Golden Football for +45% power!', '#EF4444', 'system');
  }

  private spawnFootballRoster(teams: TeamData[], side: 'A' | 'B') {
    for (let i = 0; i < 7; i++) {
      const team = teams[i % teams.length];
      const roster = ROSTERS[team.id] ?? [];
      const player = roster[i % roster.length];
      const isStar = i === 0;
      const u = this.spawnUnit(
        team,
        side,
        side,
        0,
        0,
        !isStar,
        false,
        player ? `${player.name} (#${player.number})` : `${team.name} #${i + 1}`,
        0,
        player,
        true // ALL 7 ON-FIELD PLAYERS USE CARTOON HUMAN LIKENESSES!
      );
      const con = team.stats.CON.value;
      u.maxHp = isStar ? Math.round(170 + con * 4.2) : Math.round(64 + con * 2.0);
      u.hp = u.maxHp;
    }
  }

  /** Sub in a benched backup player for any killed starter between plays! */
  private processBenchSubstitutions(side: 'A' | 'B') {
    const bench = side === 'A' ? this.benchPoolA : this.benchPoolB;
    if (bench.length === 0) return;

    const deadStarters = this.units.filter((u) => !u.alive && u.side === side && u.isMini && !u.isSummon);
    for (const dead of deadStarters) {
      const sub = bench.shift();
      if (!sub) break;
      // Hide that backup on the bench sideline!
      const benchIdx = 3 - (bench.length + 1);
      const benchActor = this.sidelineActors.find((a) => a.kind === 'bench' && a.side === side && a.benchIndex === benchIdx);
      if (benchActor) benchActor.sprite.visible = false;

      // Replace dead unit's identity with the fresh bench player!
      dead.playerSpec = sub;
      dead.playerName = sub.name;
      dead.jerseyNumber = sub.number;
      dead.playerBio = sub.bio;
      dead.injuries = { head: 0, arms: 0, legs: 0 };
      dead.lastWearKey = '';
      this.pushFeed(`🔄 BENCH SUB: ${sub.name} (#${sub.number}) sprints off the ${dead.team.id} bench to replace fallen starter!`, '#38BDF8', 'system');
    }
  }

  private setupFootballSnap(banner: string) {
    this.clearFieldObjects();
    this.stadium.setPassTarget(false);
    this.stadium.clearIntroCamera();
    this.stadium.setHalftimeDisco(false);

    // Sub in fresh bench players for anyone killed on the previous play!
    this.processBenchSubstitutions('A');
    this.processBenchSubstitutions('B');

    const poss = this.fbState.possession;
    const dir = poss === 'A' ? 1 : -1;
    const losX = yardToX(this.fbState.ballOnYard);
    const fdX = yardToX(this.fbFirstDownYard);
    this.stadium.setFootballLines(true, losX, fdX);

    const offRoles: FootballRole[] = ['QB', 'RB', 'WR1', 'WR2', 'WR3', 'OL', 'OL'];
    const defRoles: FootballRole[] = ['LB', 'CB1', 'CB2', 'S', 'DL', 'DL', 'LB'];

    const offUnits = this.units.filter((u) => !u.isSummon && u.side === poss);
    const defUnits = this.units.filter((u) => !u.isSummon && u.side !== poss);

    const resetUnit = (u: MascotUnit, x: number, z: number, role: FootballRole) => {
      u.alive = true;
      u.hp = u.maxHp;
      u.shield = 0;
      u.stamina = Math.min(100, Math.max(68, u.stamina + 35)); // Carry slight fatigue between plays, recover nicely!
      u.stability = 100;
      // Mildly heal minor limb bruises between plays, keep severe trauma visible until halftime!
      if (u.injuries.legs === 1 && Math.random() < 0.45) u.injuries.legs = 0;
      if (u.injuries.arms === 1 && Math.random() < 0.45) u.injuries.arms = 0;
      if (u.injuries.head === 1 && Math.random() < 0.5) u.injuries.head = 0;
      u.tackleAttemptCd = 0;
      u.tumbleTimer = 0;
      u.tumbleAngle = 0;
      u.pileupStackY = 0;
      u.x = Math.max(-FIELD_HALF_W + 1.5, Math.min(FIELD_HALF_W - 1.5, x));
      u.z = Math.max(-FIELD_HALF_H + 1.5, Math.min(FIELD_HALF_H - 1.5, z));
      u.y = 0;
      u.vx = 0;
      u.vy = 0;
      u.vz = 0;
      u.stunTimer = 0;
      u.fearTimer = 0;
      u.confuseTimer = 0;
      u.flippedTimer = 0;
      u.dashTimer = 0;
      u.koTimer = 0;
      u.breakTackleCd = 0;
      u.role = role;
      u.routePhase = 0;
      u.facing = u.side === poss ? dir : -dir;
      u.sprite.visible = true;
      u.shadow.visible = true;
      u.ring.visible = true;
      (u.sprite.material as THREE.SpriteMaterial).opacity = 1;
      u.lastWearKey = '';
      this.syncUnitWearTexture(u);
    };

    const offCoords: [number, number][] = [
      [-dir * 3.2, 0],
      [-dir * 4.8, -2.5],
      [-dir * 1.1, -9.5],
      [-dir * 1.1, 9.5],
      [-dir * 1.3, 4.8],
      [-dir * 1.0, -1.8],
      [-dir * 1.0, 1.8],
    ];
    offUnits.forEach((u, i) => {
      const [ox, oz] = offCoords[i % offCoords.length];
      resetUnit(u, losX + ox, oz, offRoles[i % offRoles.length]);
    });

    const defCoords: [number, number][] = [
      [dir * 3.8, 0],
      [dir * 3.2, -9.5],
      [dir * 3.2, 9.5],
      [dir * 8.5, 2.0],
      [dir * 1.3, -2.0],
      [dir * 1.3, 2.0],
      [dir * 4.5, 5.0],
    ];
    defUnits.forEach((u, i) => {
      const [dx, dz] = defCoords[i % defCoords.length];
      resetUnit(u, losX + dx, dz, defRoles[i % defRoles.length]);
    });

    const captainTeam = (poss === 'A' ? this.fbSideATeams[0] : this.fbSideBTeams[0]) ?? offUnits[0]?.team;
    const str = captainTeam?.stats.STR.value ?? 13;
    const intel = captainTeam?.stats.INT.value ?? 13;
    const runBias = Math.min(0.75, Math.max(0.32, 0.48 + (str - intel) * 0.03 + (this.fbState.yardsToGo <= 5 ? 0.14 : 0)));
    const roll = Math.random();
    this.fbPlayType = roll < runBias * 0.68 ? 'run_rb' : roll < runBias ? 'run_qb' : 'pass';

    const rb = offUnits.find((u) => u.role === 'RB');
    const qb = offUnits[0];
    const starter = this.fbPlayType === 'run_rb' && rb ? rb : qb;
    this.football.active = true;
    this.football.inPassFlight = false;
    this.football.carrierUid = starter ? starter.uid : null;
    this.football.x = starter ? starter.x : losX;
    this.football.z = starter ? starter.z : 0;
    this.football.y = 1.6;
    this.football.mesh.visible = true;
    this.football.beacon.visible = true;

    this.fbState.playPhase = 'huddle';
    const playTag = this.fbPlayType === 'pass' ? 'PASS PLAY' : this.fbPlayType === 'run_rb' ? 'POWER RUN' : 'QB SCRAMBLE';
    this.fbState.phaseBanner = `${banner} • ${playTag}`;
    this.fbPhaseTimer = this.fastSimMode ? 0.02 : 0.8;
    this.fbPlayElapsed = 0;
    sound.announceStart(this.fbState.down === 1 ? 'HIKE!' : 'GO!');
  }

  private spawnSideFormation(teams: TeamData[], side: 'A' | 'B') {
    const dir = side === 'A' ? -1 : 1;
    const count = teams.length;
    const cols = count > 8 ? 3 : count > 3 ? 2 : 1;
    const perCol = Math.ceil(count / cols);

    teams.forEach((team, idx) => {
      const col = Math.floor(idx / perCol);
      const row = idx % perCol;
      const x = dir * (5.5 + col * 5.2 + (Math.random() - 0.5) * 1.4);
      const span = Math.min(FIELD_HALF_H * 1.65, perCol * 3.8);
      const z = perCol === 1 ? 0 : -span / 2 + (row / (perCol - 1)) * span;
      this.spawnUnit(team, side, side, x, z, false, false, `${team.city} ${team.name}`);
    });
  }

  private spawnUnit(
    team: TeamData,
    side: 'A' | 'B' | 'FFA',
    faction: string,
    x: number,
    z: number,
    isMini: boolean,
    isSummon: boolean,
    label: string,
    ttl = 0,
    playerSpec?: PlayerSpec,
    useHumanSprite = false
  ): MascotUnit {
    const uid = this.nextUid++;
    const scale = isSummon ? 1.55 : useHumanSprite ? (isMini ? 2.25 : 2.75) : isMini ? 1.95 : 2.95;

    const rosterFallback = (ROSTERS[team.id] ?? [])[0] ?? {
      name: team.mascotName,
      number: 12,
      position: 'QB',
      bio: team.originStory,
    };
    const spec: PlayerSpec = playerSpec ?? rosterFallback;

    const initialTex = useHumanSprite
      ? getPlayerTexture(team, spec, { tired: false, head: 0, arms: 0, legs: 0, dead: false })
      : getMascotTexture(team, 'normal');

    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: initialTex, transparent: true, depthWrite: false })
    );
    sprite.scale.set(scale, scale, 1);
    sprite.position.set(x, scale * 0.45, z);
    this.stadium.entityGroup.add(sprite);

    const shadow = new THREE.Mesh(
      SHADOW_GEO,
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.36, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.scale.set(scale * 0.36, scale * 0.24, 1);
    shadow.position.set(x, 0.03, z);
    this.stadium.fxGroup.add(shadow);

    const ringColor = side === 'A' ? '#38BDF8' : side === 'B' ? '#F87171' : team.primaryColor;
    const ring = new THREE.Mesh(
      RING_GEO,
      new THREE.MeshBasicMaterial({ color: ringColor, transparent: true, opacity: isMini || isSummon ? 0.55 : 0.9, side: THREE.DoubleSide, depthWrite: false })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.scale.set(scale * 0.38, scale * 0.38, 1);
    ring.position.set(x, 0.04, z);
    this.stadium.fxGroup.add(ring);

    const auraMesh = new THREE.Mesh(
      DISC_GEO,
      new THREE.MeshBasicMaterial({ color: team.primaryColor, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false })
    );
    auraMesh.rotation.x = -Math.PI / 2;
    auraMesh.position.set(x, 0.05, z);
    auraMesh.visible = false;
    this.stadium.fxGroup.add(auraMesh);

    const con = team.stats.CON.value;
    const str = team.stats.STR.value;
    const dex = team.stats.DEX.value;

    const maxHp = isSummon ? 34 : isMini ? 58 : Math.round(150 + con * 6.5);
    const baseSpeed = (isSummon ? 6.2 : isMini ? 5.9 : 5.5) + dex * 0.13;
    const baseDamage = isSummon ? 6 : isMini ? 7 : 10 + str * 0.52;

    const pool = team.movePool && team.movePool.length > 0 ? team.movePool : team.abilities;
    let unitAbilities: AbilitySpec[] = [];
    if (isSummon) {
      unitAbilities = [];
    } else if (!isMini) {
      unitAbilities = spec.uniqueMove ? [spec.uniqueMove, ...team.abilities.slice(0, 4)] : [...team.abilities];
    } else {
      const pick1 = pool[Math.floor(Math.random() * pool.length)];
      const pick2 = pool[(Math.floor(Math.random() * pool.length) + 4) % pool.length];
      unitAbilities = spec.uniqueMove ? [spec.uniqueMove, pick1] : pick1.id === pick2.id ? [pick1] : [pick1, pick2];
    }

    const abilityCds = unitAbilities.map((ab) =>
      isSummon ? 999 : isMini ? 2.6 + Math.random() * Math.max(4.5, ab.cooldown) : 1.0 + Math.random() * Math.min(5.5, ab.cooldown)
    );

    const unit: MascotUnit = {
      uid,
      team,
      side,
      faction,
      isMini,
      isSummon,
      useHumanSprite,
      playerSpec: spec,
      label,
      ttl,
      x,
      y: 0,
      z,
      vx: 0,
      vy: 0,
      vz: 0,
      hp: maxHp,
      maxHp,
      shield: 0,
      baseSpeed,
      baseDamage,
      radius: scale * 0.34,
      alive: true,
      koFade: 3.5,
      kills: 0,
      damageDealt: 0,
      playerName: spec.name,
      jerseyNumber: spec.number,
      playerBio: spec.bio,
      abilities: unitAbilities,
      stamina: 100,
      stability: 100,
      injuries: { head: 0, arms: 0, legs: 0 },
      lastWearKey: '',
      tackleAttemptCd: 0,
      tumbleTimer: 0,
      tumbleAngle: 0,
      pileupStackY: 0,
      role: 'NONE',
      routePhase: 0,
      koTimer: 0,
      breakTackleCd: 0,
      chaosGoalDir: 1,
      attackCd: 0.4 + Math.random() * 0.5,
      abilityCds,
      hitFlash: 0,
      walkPhase: Math.random() * Math.PI * 2,
      facing: side === 'B' ? -1 : 1,
      slowTimer: 0,
      slowMult: 1,
      tintHex: null,
      buffTimer: 0,
      buffSpeedMult: 1,
      buffDamageMult: 1,
      stunTimer: 0,
      fearTimer: 0,
      confuseTimer: 0,
      flagRooted: false,
      tauntUid: null,
      tauntTimer: 0,
      flippedTimer: 0,
      invertedTimer: 0,
      bigHeadTimer: 0,
      bigHeadIsDebuff: false,
      bleedTimer: 0,
      auraAbility: null,
      auraTimer: 0,
      dashTimer: 0,
      dashVx: 0,
      dashVz: 0,
      dashDamage: 0,
      dashKnockback: 0,
      dashHitUids: new Set(),
      backfireTimer: 0,
      backfireAbility: null,
      calloutText: '',
      calloutTimer: 0,
      calloutColor: team.primaryColor,
      sprite,
      shadow,
      ring,
      auraMesh,
    };

    this.units.push(unit);
    return unit;
  }

  private syncUnitWearTexture(u: MascotUnit) {
    if (!u.useHumanSprite || this.fastSimMode) return;
    const tired = u.stamina < 38;
    const dead = !u.alive || u.koTimer > 0;
    const key = `${u.playerName}_${tired ? 1 : 0}_${u.injuries.head}_${u.injuries.arms}_${u.injuries.legs}_${dead ? 1 : 0}`;
    if (key === u.lastWearKey) return;
    u.lastWearKey = key;
    const mat = u.sprite.material as THREE.SpriteMaterial;
    mat.map = getPlayerTexture(u.team, u.playerSpec, {
      tired,
      head: u.injuries.head,
      arms: u.injuries.arms,
      legs: u.injuries.legs,
      dead,
    });
    mat.needsUpdate = true;
  }

  private resetBall(fb: Football, x: number, z: number, vy = 4) {
    fb.active = true;
    fb.inPassFlight = false;
    fb.x = x;
    fb.y = 1.4;
    fb.z = z;
    fb.vx = 0;
    fb.vy = vy;
    fb.vz = 0;
    fb.carrierUid = null;
    fb.pickupLockTimer = 0.25;
    fb.mesh.visible = true;
    fb.beacon.visible = true;
  }

  public update(rawDt: number) {
    if (this.fastSimMode) return;
    sound.currentSpeed = this.speedMultiplier;
    if (!this.matchActive || this.paused) return;

    const totalDt = Math.min(rawDt, 0.05) * this.speedMultiplier;
    const STEP = 1 / 50;
    const maxSteps = 24;
    let remaining = totalDt;
    let steps = 0;

    while (remaining > 0.0001 && steps < maxSteps && this.matchActive) {
      const dt = Math.min(STEP, remaining);
      remaining -= dt;
      steps++;
      this.stepSimulation(dt);
    }
  }

  /** Runs a REAL match inside the physics/AI simulation engine as fast as possible (no fake random roll!) */
  public async runFastMatchAsync(setupFn: () => void, onTick?: () => void): Promise<MatchResult> {
    this.fastSimMode = true;
    this.fastSimCapturedResult = null;
    sound.silentSim = true;
    this.paused = false;

    try {
      setupFn();
      const STEP = 1 / 50;
      const MAX_STEPS = 24000; // 480 simulated seconds safety cap
      let totalSteps = 0;

      while (this.matchActive && !this.fastSimCapturedResult && totalSteps < MAX_STEPS) {
        const frameStart = performance.now();
        // Run up to ~22ms of real physics per animation frame so the tab stays buttery responsive!
        while (
          this.matchActive &&
          !this.fastSimCapturedResult &&
          totalSteps < MAX_STEPS &&
          performance.now() - frameStart < 22
        ) {
          this.stepSimulation(STEP);
          totalSteps++;
        }
        onTick?.();
        if (this.matchActive && !this.fastSimCapturedResult) {
          await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        }
      }

      // Deterministic tie-breaker fallback only if an endless OT hits the 480s safety cap
      if (!this.fastSimCapturedResult) {
        if (this.isChaos4Mode && this.fbState.chaosScores) {
          const sorted = [...this.fbState.chaosScores].sort((a, b) => b.score - a.score);
          const winTeam = this.chaosTeams.find((t) => t.id === sorted[0].teamId) ?? this.chaosTeams[0];
          this.finishChaos4(winTeam, this.formatChaosScoreSummary());
        } else if (this.isFootballRules) {
          if (this.fbState.scoreA === this.fbState.scoreB) {
            if (Math.random() < 0.5) this.fbState.scoreA += 3;
            else this.fbState.scoreB += 3;
          }
          this.finishFootballGame();
        } else {
          const aHp = this.units.filter((u) => u.alive && !u.isSummon && u.side === 'A').reduce((s, u) => s + u.hp, 0);
          const bHp = this.units.filter((u) => u.alive && !u.isSummon && u.side === 'B').reduce((s, u) => s + u.hp, 0);
          this.finishGauntlet(aHp >= bHp ? 'A' : 'B', 'OVERTIME');
        }
      }

      return this.fastSimCapturedResult!;
    } finally {
      this.fastSimMode = false;
      this.fastSimCapturedResult = null;
      sound.silentSim = false;
      this.paused = true;
      this.clearArena();
    }
  }

  private emitMatchEnd(res: MatchResult) {
    if (this.fastSimMode) {
      this.fastSimCapturedResult = res;
      return;
    }
    this.callbacks.onMatchEnd(res);
  }

  private formatChaosScoreSummary(): string {
    if (!this.fbState.chaosScores || this.fbState.chaosScores.length === 0) return '';
    return [...this.fbState.chaosScores]
      .sort((a, b) => b.score - a.score)
      .map((s) => `${s.teamId} ${s.score}`)
      .join(' • ');
  }

  private stepSimulation(dt: number) {
    this.matchTime += dt;

    if (this.activeChant) {
      this.activeChant.timer -= dt;
      if (this.activeChant.timer <= 0) this.activeChant = null;
    }

    if (this.globalWeatherTimer > 0) {
      this.globalWeatherTimer -= dt;
      if (this.globalWeatherTimer <= 0) {
        this.globalWeatherSlow = 1;
        this.globalWeatherCasterFaction = null;
      }
    }

    // Periodic ambient custom easy team chants from the crowd!
    if (this.isFootballRules && this.fbState.playPhase === 'live' && this.homeTeam) {
      this.chantAutoTimer -= dt;
      if (this.chantAutoTimer <= 0) {
        this.chantAutoTimer = 14 + Math.random() * 8;
        const chantTeam = Math.random() < this.homeTeam.homeFanRatio ? this.homeTeam : this.awayTeam ?? this.homeTeam;
        sound.announceTeamChant(chantTeam.easyChant);
        this.stadium.triggerCrowdHype(1.8);
        this.pushFeed(`📣 CROWD CHANT: "${chantTeam.easyChant.toUpperCase()}"`, chantTeam.primaryColor, 'chant');
      }
    }

    // Animate Sideline Cast (Mascots, Cheerleaders, Coaches, Blind Ref)
    this.updateSidelineActors(dt);

    if (this.mode === 'rumble' || this.isDivisionFourWay) {
      this.rumbleRadius = Math.max(5.5, 31 - this.matchTime * 0.42);
      this.stadium.setRumbleRing(true, this.rumbleRadius);
    }

    // 4-Team Chaos Football / Plus-Sign Division clock
    if (this.isChaos4Mode) {
      if (this.isPlusDivisionMode && this.plusResetTimer > 0) {
        this.plusResetTimer -= dt;
        this.syncSpriteTransformsOnly(dt);
        if (this.plusResetTimer <= 0) {
          const isOt = this.fbState.clockRemaining <= 0;
          this.resetPlusDivisionCenterScramble(
            isOt ? '⚡ SUDDEN DEATH OT — NEXT TD WINS!' : 'CENTER SCRAMBLE! • 4-GOAL PLUS ARENA'
          );
        }
        return;
      }

      this.fbState.clockRemaining = Math.max(0, this.fbState.clockRemaining - dt);
      if (this.fbState.clockRemaining <= 0 && this.fbState.chaosScores) {
        const sorted = [...this.fbState.chaosScores].sort((a, b) => b.score - a.score);
        if (this.isPlusDivisionMode && sorted.length >= 2 && sorted[0].score === sorted[1].score) {
          // Tied at expiration -> Sudden Death Overtime! Next TD wins!
          this.fbState.phaseBanner = '⚡ SUDDEN DEATH OT — NEXT TD WINS!';
        } else {
          const winTeam = this.chaosTeams.find((t) => t.id === sorted[0].teamId) ?? this.chaosTeams[0];
          this.finishChaos4(winTeam, this.formatChaosScoreSummary());
          return;
        }
      }
    }

    // Football Mode Phases: Intro Home -> Intro Away -> Huddle -> Live -> Dead -> Halftime!
    if (this.isFootballRules) {
      if (this.fbState.playPhase === 'intro_home') {
        this.fbPhaseTimer -= dt;
        this.syncSpriteTransformsOnly(dt);
        if (this.fbPhaseTimer <= 0) {
          this.fbState.playPhase = 'intro_away';
          this.fbPhaseTimer = 4.2;
          this.fbState.phaseBanner = `AWAY: ${this.awayTeam?.city.toUpperCase()} ${this.awayTeam?.name.toUpperCase()}`;
          this.stadium.setIntroCamera(new THREE.Vector3(2, 7.5, 13.5), new THREE.Vector3(11, 1.4, 0));
          if (this.awayTeam) sound.announceTeamChant(this.awayTeam.easyChant);
        }
        return;
      }
      if (this.fbState.playPhase === 'intro_away') {
        this.fbPhaseTimer -= dt;
        this.syncSpriteTransformsOnly(dt);
        if (this.fbPhaseTimer <= 0) {
          this.skipIntro();
        }
        return;
      }
      if (this.fbState.playPhase === 'halftime') {
        this.fbPhaseTimer -= dt;
        this.halftimeBeatTimer -= dt;
        if (this.halftimeBeatTimer <= 0) {
          this.halftimeBeatTimer = 0.28;
          sound.playHalftimeBeat(this.halftimeStep++);
        }
        if (this.fbPhaseTimer <= 0) {
          this.endHalftimeShow();
        }
        return;
      }
      if (this.fbState.playPhase === 'huddle') {
        this.fbPhaseTimer -= dt;
        if (this.fbPhaseTimer <= 0) {
          this.fbState.playPhase = 'live';
          this.fbState.phaseBanner = '';
          sound.ability('boing');
        }
        this.syncSpriteTransformsOnly(dt);
        this.updateSingleFootball(this.football, dt);
        this.updateCameraFocus();
        return;
      }
      if (this.fbState.playPhase === 'dead') {
        this.fbPhaseTimer -= dt;
        for (const u of this.units) {
          if (!u.alive) continue;
          if (u.y > 0 || u.vy !== 0) {
            u.x += u.vx * dt;
            u.z += u.vz * dt;
            u.y += u.vy * dt;
            u.vy -= 26 * dt;
            if (u.y < 0) {
              u.y = 0;
              u.vy = 0;
              u.vx *= 0.35;
              u.vz *= 0.35;
            }
          }
          const baseScale = u.useHumanSprite ? (u.isMini ? 2.25 : 2.75) : 2.95;
          u.sprite.position.set(u.x, u.y + u.pileupStackY + baseScale * 0.42, u.z);
          if (u.tumbleTimer > 0) u.sprite.material.rotation = u.tumbleAngle;
          u.shadow.position.set(u.x, 0.03, u.z);
        }
        this.updateGoreParticles(dt);
        this.updateBursts(dt);
        if (this.fbPhaseTimer <= 0) {
          const outcome = this.checkFootballGameEndOrQuarter();
          if (outcome === 'continue') {
            this.setupFootballSnap(this.formatDownBanner());
          }
        }
        return;
      }

      this.fbPlayElapsed += dt;
      this.fbState.clockRemaining = Math.max(0, this.fbState.clockRemaining - dt);

      const carrierAlive =
        this.football.carrierUid !== null &&
        this.units.some((u) => u.uid === this.football.carrierUid && u.alive && u.koTimer <= 0);
      const looseTooLong = !this.football.inPassFlight && !carrierAlive && this.fbPlayElapsed > 2.2;
      if (this.fbPlayElapsed > 13.0 || (this.fbState.clockRemaining <= 0 && looseTooLong)) {
        sound.playDeadTone();
        this.advanceFootballDown(this.fbState.clockRemaining <= 0 ? 'END OF QUARTER!' : 'PLAY WHISTLED DEAD!');
        return;
      }
    }

    for (const u of this.units) {
      if (!u.alive) {
        this.updateDeadUnit(u, dt);
        continue;
      }
      this.updateAliveUnit(u, dt);
    }

    this.resolveUnitSeparation(dt);
    this.updateProjectiles(dt);
    this.updateGoreParticles(dt);
    this.updateHazards(dt);
    this.updateFieldAlteringEffects(dt);
    this.updateBursts(dt);

    this.updateSingleFootball(this.football, dt);
    for (const eb of this.extraBalls) this.updateSingleFootball(eb, dt);

    this.updateCameraFocus();
    this.checkWinConditions();
  }

  private updateSidelineActors(dt: number) {
    const isHalftime = this.isFootballRules && this.fbState.playPhase === 'halftime';
    const t = this.matchTime;

    for (const a of this.sidelineActors) {
      if (a.calloutTimer > 0) a.calloutTimer -= dt;
      if (!a.sprite.visible) continue;

      if (isHalftime && (a.kind === 'mascot' || a.kind === 'cheerleader')) {
        // WEIRD HALFTIME SHOW: Mascots & Cheerleaders dance horrendously at midfield under disco lights!
        const idx = this.sidelineActors.indexOf(a);
        const ang = t * (a.kind === 'mascot' ? 2.4 : -1.8) + idx * 0.9;
        const rad = a.kind === 'mascot' ? 2.4 : 5.4;
        const tx = Math.cos(ang) * rad;
        const tz = Math.sin(ang) * rad;
        a.x += (tx - a.x) * Math.min(1, dt * 4);
        a.z += (tz - a.z) * Math.min(1, dt * 4);
        const flailHop = Math.abs(Math.sin(t * 11 + a.phase)) * 2.2;
        const s = a.kind === 'mascot' ? 3.5 : 2.3;
        // Randomly flip upside down mid-dance!
        const flipY = Math.sin(t * 4.5 + idx) > 0.65 ? -1 : 1;
        a.sprite.scale.set(s * (Math.cos(t * 7 + idx) >= 0 ? 1 : -1), s * flipY, 1);
        a.sprite.position.set(a.x, s * 0.45 + flailHop, a.z);
        a.sprite.material.rotation = Math.sin(t * 15 + a.phase) * 0.75;
        continue;
      }

      // Return to sideline smoothly after halftime
      a.x += (a.homeX - a.x) * Math.min(1, dt * 5);
      a.z += (a.homeZ - a.z) * Math.min(1, dt * 5);

      if (a.kind === 'ref') {
        if (this.isPlusDivisionMode) {
          // Keep ref patrolling near the center intersection of the '+' arena!
          const clamped = clampToPlusField(this.football.x * 0.45, this.football.z * 0.45, 2.5, 11);
          a.x += (clamped.x - a.x) * Math.min(1, dt * 2.5);
          a.z += (clamped.z - a.z) * Math.min(1, dt * 2.5);
        } else {
          // Blind referee jogs along near the ball X!
          const targetX = Math.max(-20, Math.min(20, this.football.x * 0.75));
          a.x += (targetX - a.x) * Math.min(1, dt * 2.5);
          a.z = -FIELD_HALF_H + 1.2;
        }
        const hop = Math.abs(Math.sin(t * 8)) * 0.25;
        a.sprite.position.set(a.x, 1.15 + hop, a.z);
        a.sprite.material.rotation = Math.sin(t * 6) * 0.08;
      } else if (a.kind === 'mascot' || a.kind === 'cheerleader') {
        const hop = Math.abs(Math.sin(t * 7 + a.phase)) * (a.kind === 'mascot' ? 0.55 : 0.4);
        const s = a.kind === 'mascot' ? 3.3 : 2.1;
        a.sprite.scale.set(s, s, 1);
        a.sprite.position.set(a.x, s * 0.45 + hop, a.z);
        a.sprite.material.rotation = Math.sin(t * 8 + a.phase) * 0.16;
      } else {
        // Coach pacing & bench waiting
        const pace = a.kind === 'coach' ? Math.sin(t * 2.2 + a.phase) * 1.4 : 0;
        const s = a.kind === 'coach' ? 2.3 : 2.0;
        a.sprite.position.set(a.x + pace, s * 0.45, a.z);
        a.sprite.material.rotation = a.kind === 'coach' ? Math.sin(t * 9) * 0.06 : 0;
      }
    }
  }

  private startHalftimeShow() {
    // Heal all injuries partially at halftime locker room!
    for (const u of this.units) {
      u.injuries = { head: 0, arms: 0, legs: 0 };
      u.stamina = 100;
      u.lastWearKey = '';
      this.syncUnitWearTexture(u);
    }
    if (this.fastSimMode) {
      this.endHalftimeShow();
      return;
    }
    this.fbState.playPhase = 'halftime';
    this.fbState.phaseBanner = '🕺 WEIRD HALFTIME SHOW — LIVE AT MIDFIELD! 🪩';
    this.fbPhaseTimer = this.speedMultiplier >= 5 ? 1.8 : 6.2;
    this.halftimeStep = 0;
    this.halftimeBeatTimer = 0;
    this.stadium.setHalftimeDisco(true);
    this.stadium.triggerCrowdHype(6.2);
    sound.speakTone('HALFTIME SHOW! WATCH THESE MASCOTS FLAIL!', 'wacky', 'high');
    this.pushFeed('🪩 WEIRD HALFTIME SHOW! Mascots & cheerleaders storm midfield under disco lights!', '#EC4899', 'chant');
  }

  private endHalftimeShow() {
    this.stadium.setHalftimeDisco(false);
    this.fbState.quarter = 3;
    this.fbState.clockRemaining = 32;
    const halfPoss: 'A' | 'B' = this.fbInitialPossession === 'A' ? 'B' : 'A';
    this.fbState.possession = halfPoss;
    this.fbState.down = 1;
    this.fbState.ballOnYard = halfPoss === 'A' ? 25 : 75;
    this.fbFirstDownYard = halfPoss === 'A' ? 35 : 65;
    this.fbState.yardsToGo = 10;
    this.pushFeed('🏈 SECOND HALF KICKOFF! Q3 begins with possession flip!', '#FACC15', 'system');
    this.setupFootballSnap('Q3 • 1ST & 10');
  }

  private syncSpriteTransformsOnly(dt: number) {
    for (const u of this.units) {
      if (!u.alive) continue;
      const baseScale = u.useHumanSprite ? (u.isMini ? 2.25 : 2.75) : u.isSummon ? 1.55 : u.isMini ? 1.95 : 2.95;
      u.sprite.scale.set(baseScale * (u.facing < 0 ? -1 : 1), baseScale, 1);
      u.sprite.position.set(u.x, baseScale * 0.44, u.z);
      u.shadow.position.set(u.x, 0.03, u.z);
      u.ring.position.set(u.x, 0.04, u.z);
      if (u.calloutTimer > 0) u.calloutTimer -= dt;
    }
  }

  private updateDeadUnit(u: MascotUnit, dt: number) {
    if (u.y > 0 || u.vy !== 0) {
      u.x += u.vx * dt;
      u.z += u.vz * dt;
      u.y += u.vy * dt;
      u.vy -= 26 * dt;
      if (u.y < 0) {
        u.y = 0;
        u.vy = 0;
        u.vx *= 0.4;
        u.vz *= 0.4;
      }
    }
    u.koFade -= dt;
    const mat = u.sprite.material as THREE.SpriteMaterial;
    mat.opacity = Math.max(0, Math.min(0.85, u.koFade * 0.45));
    u.sprite.position.set(u.x, u.y + 0.65, u.z);
    u.shadow.position.set(u.x, 0.03, u.z);
    u.ring.visible = false;
    u.auraMesh.visible = false;
    if (u.koFade <= 0) {
      u.sprite.visible = false;
      u.shadow.visible = false;
    }
    if (u.calloutTimer > 0) u.calloutTimer -= dt;
  }

  private updateAliveUnit(u: MascotUnit, dt: number) {
    if (u.isSummon) {
      u.ttl -= dt;
      if (u.ttl <= 0) {
        this.killUnit(u, null, 'expired');
        return;
      }
    }

    if (this.mode === 'rumble' || this.isDivisionFourWay) {
      const distFromCenter = Math.hypot(u.x, u.z);
      if (distFromCenter > this.rumbleRadius) {
        this.applyDamage(u, 18 * dt, null, false);
        if (!u.alive) return;
      }
    }

    if (u.attackCd > 0) u.attackCd -= dt;
    if (u.hitFlash > 0) u.hitFlash -= dt;
    if (u.calloutTimer > 0) u.calloutTimer -= dt;
    if (u.breakTackleCd > 0) u.breakTackleCd -= dt;
    if (u.tackleAttemptCd > 0) u.tackleAttemptCd -= dt;
    if (u.tumbleTimer > 0) {
      u.tumbleTimer -= dt;
      if (u.tumbleTimer <= 0) {
        u.tumbleAngle = 0;
        u.pileupStackY = 0;
      }
    }
    if (u.stability < 100 && u.tumbleTimer <= 0) {
      u.stability = Math.min(100, u.stability + 7.5 * dt);
    }

    // Star Captain temporary Knockout recovery
    if (u.koTimer > 0) {
      u.koTimer -= dt;
      u.x += u.vx * dt;
      u.z += u.vz * dt;
      u.vx *= Math.pow(0.08, dt);
      u.vz *= Math.pow(0.08, dt);
      if (u.y > 0 || u.vy !== 0) {
        u.y += u.vy * dt;
        u.vy -= 28 * dt;
        if (u.y < 0) {
          u.y = 0;
          u.vy = 0;
        }
      }
      u.sprite.position.set(u.x, u.y + 1.0, u.z);
      u.sprite.material.rotation = Math.sin(this.matchTime * 18) * 0.35;
      u.shadow.position.set(u.x, 0.03, u.z);
      u.ring.position.set(u.x, 0.04, u.z);
      if (u.koTimer <= 0) {
        u.hp = Math.round(u.maxHp * 0.6);
        u.vy = 4.5;
        u.lastWearKey = '';
        this.syncUnitWearTexture(u);
        if (!u.useHumanSprite) {
          const mat = u.sprite.material as THREE.SpriteMaterial;
          mat.map = getMascotTexture(u.team, 'normal');
          mat.needsUpdate = true;
        }
        this.setCallout(u, "I'M BACK!! 💪", '#22C55E');
      }
      return;
    }

    if (u.slowTimer > 0) {
      u.slowTimer -= dt;
      if (u.slowTimer <= 0) {
        u.slowMult = 1;
        u.tintHex = null;
      }
    }
    if (u.buffTimer > 0) {
      u.buffTimer -= dt;
      if (u.buffTimer <= 0) {
        u.buffSpeedMult = 1;
        u.buffDamageMult = 1;
      }
    }
    if (u.stunTimer > 0) {
      u.stunTimer -= dt;
      if (u.stunTimer <= 0) u.flagRooted = false;
    }
    if (u.fearTimer > 0) u.fearTimer -= dt;
    if (u.confuseTimer > 0) u.confuseTimer -= dt;
    if (u.flippedTimer > 0) u.flippedTimer -= dt;
    if (u.invertedTimer > 0) u.invertedTimer -= dt;
    if (u.bigHeadTimer > 0) u.bigHeadTimer -= dt;
    if (u.bleedTimer > 0) u.bleedTimer -= dt;
    if (u.tauntTimer > 0) {
      u.tauntTimer -= dt;
      if (u.tauntTimer <= 0) u.tauntUid = null;
    }

    if (u.backfireTimer > 0) {
      u.backfireTimer -= dt;
      if (u.backfireTimer <= 0 && u.backfireAbility) {
        const ab = u.backfireAbility;
        u.backfireAbility = null;
        u.stunTimer = Math.max(u.stunTimer, 2.2);
        u.flippedTimer = Math.max(u.flippedTimer, 2.0);
        u.buffTimer = 0;
        u.buffSpeedMult = 1;
        u.buffDamageMult = 1;
        this.applyDamage(u, 18, null, false);
        this.setCallout(u, 'CHOKED IT!! 😭', '#EF4444');
        sound.sadTrombone();
        this.pushFeed(`${u.team.name}'s "${ab.name}" hilariously backfired!`, '#F87171', 'fumble');
      }
    }

    // Active Aura
    if (u.auraTimer > 0 && u.auraAbility) {
      u.auraTimer -= dt;
      const rad = u.auraAbility.radius ?? 5.0;
      u.auraMesh.visible = true;
      const pulse = 1 + Math.sin(this.matchTime * 7) * 0.08;
      u.auraMesh.scale.set(rad * pulse, rad * pulse, 1);
      (u.auraMesh.material as THREE.MeshBasicMaterial).color.set(u.auraAbility.tintColor ?? u.team.primaryColor);

      for (const other of this.units) {
        if (!other.alive || !this.isEnemy(u, other)) continue;
        if (Math.hypot(other.x - u.x, other.z - u.z) <= rad) {
          other.slowTimer = Math.max(other.slowTimer, 0.45);
          other.slowMult = Math.min(other.slowMult, u.auraAbility.speedMult ?? 0.52);
          other.tintHex = u.auraAbility.tintColor ?? '#3B82F6';
          other.stamina = Math.max(0, other.stamina - 9 * dt);
          if (!this.isFootballRules) this.applyDamage(other, 5 * dt, u, false);
        }
      }
      if (u.auraTimer <= 0) {
        u.auraAbility = null;
        u.auraMesh.visible = false;
      }
    } else {
      u.auraMesh.visible = false;
    }

    if (!u.isSummon && u.abilityCds.length > 0) {
      const chaosRate = 1 + (u.team.stats.CHAOS.value - 12) * 0.025;
      for (let i = 0; i < u.abilityCds.length; i++) {
        if (u.abilityCds[i] > 0) u.abilityCds[i] = Math.max(0, u.abilityCds[i] - dt * chaosRate);
      }
    }

    let moveX = 0;
    let moveZ = 0;

    if (u.dashTimer > 0) {
      u.dashTimer -= dt;
      u.x += u.dashVx * dt;
      u.z += u.dashVz * dt;
      for (const enemy of this.units) {
        if (!enemy.alive || !this.isEnemy(u, enemy) || u.dashHitUids.has(enemy.uid)) continue;
        const d = Math.hypot(enemy.x - u.x, enemy.z - u.z);
        if (d < u.radius + enemy.radius + 0.85) {
          u.dashHitUids.add(enemy.uid);
          const dirX = (enemy.x - u.x) / (d || 1);
          const dirZ = (enemy.z - u.z) / (d || 1);
          enemy.vx += dirX * u.dashKnockback;
          enemy.vz += dirZ * u.dashKnockback;
          enemy.vy = Math.max(enemy.vy, 6.2);
          enemy.stunTimer = Math.max(enemy.stunTimer, 0.8);
          this.applyLimbTrauma(enemy, 0.4);
          this.applyDamage(enemy, u.dashDamage * u.buffDamageMult, u, true);
          sound.tackle();
          this.stadium.addShake(0.32);
          if (this.football.carrierUid === enemy.uid) {
            if (this.isFootballRules) {
              this.attemptFootballTackle(enemy, u);
              return;
            } else {
              this.fumbleBall(this.football, enemy);
            }
          }
        }
      }
    } else if (u.stunTimer <= 0) {
      if (u.uid === this.controlledUid) {
        const dir = this.getPlayerMoveVector();
        moveX = dir.x;
        moveZ = dir.z;
      } else if (this.isFootballRules) {
        const ai = this.computeFootballAi(u, dt);
        moveX = ai.mx;
        moveZ = ai.mz;
      } else if (this.isChaos4Mode) {
        const ai = this.computeChaos4Ai(u);
        moveX = ai.mx;
        moveZ = ai.mz;
      } else {
        const ai = this.computeBrawlAi(u);
        moveX = ai.mx;
        moveZ = ai.mz;
      }

      if (u.confuseTimer > 0 || (u.injuries.head >= 2 && Math.sin(this.matchTime * 3 + u.uid) > 0.65)) {
        const tmp = moveX;
        moveX = -moveZ;
        moveZ = tmp;
      }
      if (u.flippedTimer > 0) {
        moveX = -moveX;
        moveZ = -moveZ;
      }

      let weatherMult = 1;
      if (this.globalWeatherTimer > 0 && u.faction !== this.globalWeatherCasterFaction) {
        weatherMult = u.team.stats.CON.value >= 17 ? 0.88 : this.globalWeatherSlow;
      }

      // Home-Field Environmental Advantage (disabled on Neutral-Site Championships!)
      let homeFieldSpeed = 1.0;
      let homeStaminaMult = 1.0;
      if (this.isFootballRules && !this.fbState.isNeutralSite && this.homeTeam) {
        const hm = this.homeTeam.homeModifier;
        if (u.side === 'A') homeFieldSpeed = hm.homeSpeedMult;
        else {
          homeFieldSpeed = hm.awaySpeedMult;
          homeStaminaMult = hm.awayStaminaDrainMult;
        }
      }

      const invertedMult = u.invertedTimer > 0 ? 0.48 : 1.0;
      const bigHeadSpeed = u.bigHeadTimer > 0 && u.bigHeadIsDebuff ? 0.56 : 1.0;
      const isDefenseInFb = this.isFootballRules && u.side !== this.fbState.possession && this.football.carrierUid !== u.uid;
      const defenseNerf = isDefenseInFb ? 0.78 : 1.0;
      const chaMorale = 1 + (u.team.stats.CHA.value - 12) * 0.012;
      const legTraumaMult = u.injuries.legs === 2 ? 0.68 : u.injuries.legs === 1 ? 0.84 : 1.0;

      const isMoving = Math.hypot(moveX, moveZ) > 0.2;
      const carryingAnyBall = this.isCarryingAnyBall(u.uid);
      if (isMoving) {
        const drain = (carryingAnyBall ? 7.5 : 4.2) * homeStaminaMult;
        u.stamina = Math.max(0, u.stamina - drain * dt);
      } else {
        u.stamina = Math.min(100, u.stamina + 12 * dt);
      }
      const staminaMult = 0.74 + 0.26 * (u.stamina / 100);
      const tumbleSlow = u.tumbleTimer > 0 ? 0.35 : 1.0;
      const carrierBoost = carryingAnyBall ? (this.mode === 'rumble' ? 1.25 : 1.08) : 1.0;

      const effSpeed =
        u.baseSpeed * u.slowMult * u.buffSpeedMult * weatherMult * homeFieldSpeed * invertedMult * bigHeadSpeed * defenseNerf * chaMorale * legTraumaMult * staminaMult * tumbleSlow * carrierBoost;

      u.x += moveX * effSpeed * dt;
      u.z += moveZ * effSpeed * dt;
      if (Math.abs(moveX) > 0.1) u.facing = moveX > 0 ? 1 : -1;
    }

    u.x += u.vx * dt;
    u.z += u.vz * dt;
    u.vx *= Math.pow(0.06, dt);
    u.vz *= Math.pow(0.06, dt);

    if (u.y > 0 || u.vy !== 0) {
      u.y += u.vy * dt;
      u.vy -= 28 * dt;
      if (u.y < 0) {
        u.y = 0;
        u.vy = 0;
      }
    }

    if (this.isPlusDivisionMode) {
      const clamped = clampToPlusField(u.x, u.z, 0.75, PLUS_ARM_LEN);
      u.x = clamped.x;
      u.z = clamped.z;
    } else {
      u.x = Math.max(-FIELD_HALF_W + 0.8, Math.min(FIELD_HALF_W - 0.8, u.x));
      u.z = Math.max(-FIELD_HALF_H + 0.8, Math.min(FIELD_HALF_H - 0.8, u.z));
    }

    // Sync visual fatigue sweat & limb/head bandages on human player sprite!
    this.syncUnitWearTexture(u);

    const moving = Math.hypot(moveX, moveZ) > 0.15 && u.stunTimer <= 0;
    if (moving) u.walkPhase += dt * (u.injuries.legs > 0 ? 9 : 13) * u.slowMult * u.buffSpeedMult;
    const hop = moving ? Math.abs(Math.sin(u.walkPhase)) * (u.injuries.legs > 0 ? 0.2 : 0.45) : 0;
    const limpTilt = u.injuries.legs > 0 && moving ? Math.sin(u.walkPhase) * 0.24 : 0;

    const baseScale = u.isSummon ? 1.55 : u.useHumanSprite ? (u.isMini ? 2.25 : 2.75) : u.isMini ? 1.95 : 2.95;
    const buffScale = u.buffTimer > 0 ? 1.18 : 1.0;
    const bigHeadScale = u.bigHeadTimer > 0 ? 1.92 : 1.0;
    const sx = baseScale * buffScale * bigHeadScale * (u.facing < 0 ? -1 : 1);
    const sy = baseScale * buffScale * bigHeadScale * (u.flippedTimer > 0 ? -1 : 1);

    u.sprite.scale.set(sx, sy, 1);
    u.sprite.position.set(u.x, u.y + hop + u.pileupStackY + Math.abs(sy) * 0.44, u.z);
    u.sprite.material.rotation =
      u.tumbleTimer > 0
        ? u.tumbleAngle
        : u.flippedTimer > 0
          ? Math.sin(this.matchTime * 16) * 0.28
          : limpTilt !== 0
            ? limpTilt
            : moving
              ? Math.sin(u.walkPhase) * 0.09
              : u.stunTimer > 0 || u.injuries.head >= 2
                ? Math.sin(this.matchTime * 18) * 0.18
                : 0;

    const mat = u.sprite.material as THREE.SpriteMaterial;
    if (u.hitFlash > 0 || u.bleedTimer > 0) mat.color.set('#EF4444').lerp(new THREE.Color('#FFFFFF'), u.hitFlash > 0 ? 0.1 : 0.35);
    else if (u.invertedTimer > 0) mat.color.set('#E879F9');
    else if (u.tintHex && u.slowTimer > 0) mat.color.set(u.tintHex).lerp(new THREE.Color('#FFFFFF'), 0.25);
    else if (u.bigHeadTimer > 0) mat.color.set('#FEF08A');
    else if (u.buffTimer > 0) mat.color.set('#FFF3B0');
    else if (u.stunTimer > 0) mat.color.set('#CBD5E1');
    else mat.color.set('#FFFFFF');

    const absS = Math.abs(sy);
    u.shadow.position.set(u.x, 0.03, u.z);
    const shScale = Math.max(0.4, 1 - (u.y + hop) * 0.12);
    u.shadow.scale.set(absS * 0.36 * shScale, absS * 0.22 * shScale, 1);

    u.ring.position.set(u.x, 0.04, u.z);
    const ringMat = u.ring.material as THREE.MeshBasicMaterial;
    if (u.uid === this.controlledUid) {
      ringMat.color.set('#22C55E');
      u.ring.scale.set(absS * 0.48, absS * 0.48, 1);
    } else if (u.team.id === this.favoriteTeamId && !u.isMini && !u.isSummon) {
      ringMat.color.set('#FACC15');
      u.ring.scale.set(absS * 0.45, absS * 0.45, 1);
    } else if (u.shield > 0) {
      ringMat.color.set('#38BDF8');
      u.ring.scale.set(absS * 0.44, absS * 0.44, 1);
    } else {
      ringMat.color.set(u.side === 'A' ? '#38BDF8' : u.side === 'B' ? '#F87171' : u.team.primaryColor);
      u.ring.scale.set(absS * 0.38, absS * 0.38, 1);
    }

    u.auraMesh.position.set(u.x, 0.05, u.z);
  }

  private applyLimbTrauma(target: MascotUnit, chance = 0.55) {
    if (!target.alive || Math.random() > chance) return;
    const roll = Math.random();
    if (roll < 0.36) {
      target.injuries.legs = Math.min(2, target.injuries.legs + 1);
      if (target.injuries.legs === 2) {
        const legLines = ['MY ACL LEFT THE CHAT!! 🦵🩹', 'BRO STOLE MY KNEECAPS!! 🦵', 'RUNNING ON PURE VIBES!! 🩹', 'COOKED MY HAMMY FR!! 🦵'];
        this.setCallout(target, legLines[Math.floor(Math.random() * legLines.length)], '#EF4444');
        this.pushFeed(`🦵 ${target.playerName} suffered a catastrophic leg fold — visibly limping on 1 HP!`, '#F87171', 'injury');
      }
    } else if (roll < 0.72) {
      target.injuries.arms = Math.min(2, target.injuries.arms + 1);
      if (target.injuries.arms === 2) {
        const armLines = ['BUTTERFINGERS MAXED OUT!! 🧈', 'NO GRIP JUST PRAYERS!! 🩹', 'ARMS MADE OF NOODLES!! 🍜'];
        this.setCallout(target, armLines[Math.floor(Math.random() * armLines.length)], '#F59E0B');
        this.pushFeed(`💪 ${target.playerName}'s arms are cooked — zero ball security, pure butterfingers!`, '#F59E0B', 'injury');
      }
    } else {
      target.injuries.head = Math.min(2, target.injuries.head + 1);
      if (target.injuries.head === 2) {
        const lines = [
          'WHAT YEAR IS IT?! 💫',
          'AM I ON THE JETS?! 💫',
          'WHO IS OUR QB?! 💫',
          'MY BRAIN JUST BUFFED OUT!! 🧠',
          'SEEING SHADOW DEMONS RN 💫',
          'CHAT IS THIS REAL?! 💫',
          'I HEAR COLORS BRO!! 🌈💫',
        ];
        this.setCallout(target, lines[Math.floor(Math.random() * lines.length)], '#FACC15');
        this.pushFeed(`🧠 ${target.playerName} took CRITICAL HEAD TRAUMA — factory reset to 2011!`, '#FACC15', 'injury');
      }
    }
    this.syncUnitWearTexture(target);
  }

  /** Blind/Corrupt Referee Check for illegal hits & dirty abilities! */
  private runBlindRefPenaltyCheck(offender: MascotUnit, penaltyName: string) {
    if (!this.isFootballRules || this.fbState.playPhase !== 'live') return;
    const ref = this.sidelineActors.find((a) => a.kind === 'ref');

    // ~52% chance the ref actually catches it; ~48% chance it slips right past the blind ref!
    if (Math.random() < 0.52) {
      sound.announcePenalty(penaltyName);
      if (ref) {
        ref.calloutText = `🚩 ${penaltyName}!`;
        ref.calloutTimer = 2.8;
      }
      this.spawnBurstRing(offender.x, offender.z, 4.5, '#FFE600');
      this.pushFeed(`🚩 FLAG ON ${offender.playerName} (${offender.team.id})! ${penaltyName}!`, '#FFE600', 'penalty');

      const poss = this.fbState.possession;
      const isDefensePenalty = offender.side !== poss;
      const dir = poss === 'A' ? 1 : -1;
      const deltaYds = isDefensePenalty ? 15 * dir : -15 * dir;
      this.fbState.ballOnYard = Math.max(2, Math.min(98, this.fbState.ballOnYard + deltaYds));
      if (isDefensePenalty) {
        this.fbState.down = 1;
        this.fbFirstDownYard = poss === 'A' ? Math.min(100, this.fbState.ballOnYard + 10) : Math.max(0, this.fbState.ballOnYard - 10);
        this.fbState.yardsToGo = Math.max(1, Math.abs(this.fbFirstDownYard - this.fbState.ballOnYard));
      } else {
        this.fbState.yardsToGo = Math.max(1, Math.abs(this.fbFirstDownYard - this.fbState.ballOnYard));
      }
      this.enterFootballDeadPhase(`🚩 PENALTY ON ${offender.team.id}: ${penaltyName}`);
    } else {
      sound.announceBlindRef();
      if (ref) {
        const blindExcuses = [
          'LOOKED CLEAN TO ME! 🕶️',
          'I WAS CHECKING MY PARLAY! 📱🕶️',
          'NO FLAG, PLAY ON BRO! 🕶️',
          'MY GLASSES ARE FOGGED UP! 🕶️',
          'TOTALLY LEGAL HIT (I AM BLIND)! 🕶️',
        ];
        ref.calloutText = blindExcuses[Math.floor(Math.random() * blindExcuses.length)];
        ref.calloutTimer = 2.6;
      }
      this.pushFeed(`🕶️ BLIND REF MISSED IT! ${offender.playerName} committed literal crimes (${penaltyName}) and walked!`, '#94A3B8', 'penalty');
    }
  }

  private computeChaos4Ai(u: MascotUnit): { mx: number; mz: number } {
    // Fire abilities on cooldown!
    if (!u.isSummon && u.abilities.length > 0) {
      const near = this.findNearestEnemy(u, 11);
      if (near) {
        for (let i = 0; i < u.abilityCds.length; i++) {
          if (u.abilityCds[i] <= 0) {
            this.tryCastAbility(u, i);
            break;
          }
        }
      }
    }

    // 4-Goal Plus-Sign Division mode uses dedicated '+' corner-aware AI!
    if (this.isPlusDivisionMode) {
      return this.computePlusDivisionAi(u);
    }

    // Carrying one of the 2 live slippery 3D balls? Sprint for your team's target end zone!
    if (this.isCarryingAnyBall(u.uid)) {
      const goalX = u.chaosGoalDir > 0 ? ENDZONE_X + 3 : -ENDZONE_X - 3;
      const dx = goalX - u.x;
      let dz = -u.z * 0.2;
      const tackler = this.findNearestEnemy(u, 4.8);
      if (tackler) dz += (u.z >= tackler.z ? 1 : -1) * 7;
      const len = Math.hypot(dx, dz) || 1;
      return { mx: dx / len, mz: dz / len };
    }

    // Find closest loose or enemy-carried ball!
    const allBalls = [this.football, ...this.extraBalls].filter((b) => b.active);
    let bestBall: Football | null = null;
    let bestDist = 999;
    for (const b of allBalls) {
      const d = Math.hypot(b.x - u.x, b.z - u.z);
      if (d < bestDist) {
        bestDist = d;
        bestBall = b;
      }
    }
    if (bestBall) {
      if (bestBall.carrierUid === null) {
        const d = bestDist || 1;
        return { mx: (bestBall.x - u.x) / d, mz: (bestBall.z - u.z) / d };
      }
      const carrier = this.units.find((x) => x.uid === bestBall!.carrierUid && x.alive);
      if (carrier && this.isEnemy(u, carrier)) {
        return this.moveAndAttackTarget(u, carrier);
      }
    }

    const enemy = this.findNearestEnemy(u, 999);
    return enemy ? this.moveAndAttackTarget(u, enemy) : { mx: 0, mz: 0 };
  }

  /** Helper: Steers smoothly inside the '+' map, routing via center (0,0) when switching between arms! */
  private steerPlusToward(u: MascotUnit, tx: number, tz: number): { mx: number; mz: number } {
    const inner = PLUS_ARM_HALF_W - 1.4;
    const uInH = Math.abs(u.x) > inner;
    const uInV = Math.abs(u.z) > inner;
    const tInH = Math.abs(tx) > inner;
    const tInV = Math.abs(tz) > inner;

    let aimX = tx;
    let aimZ = tz;
    // If unit and target lie in perpendicular arms (or opposite sides across an outer corner), route through center!
    if ((uInH && tInV) || (uInV && tInH)) {
      aimX = 0;
      aimZ = 0;
    }
    const dx = aimX - u.x;
    const dz = aimZ - u.z;
    const len = Math.hypot(dx, dz) || 1;
    return { mx: dx / len, mz: dz / len };
  }

  private getPlusGoalPoint(axis?: 'W' | 'E' | 'N' | 'S'): { x: number; z: number } {
    if (axis === 'W') return { x: -PLUS_ENDZONE - 3, z: 0 };
    if (axis === 'E') return { x: PLUS_ENDZONE + 3, z: 0 };
    if (axis === 'N') return { x: 0, z: -PLUS_ENDZONE - 3 };
    return { x: 0, z: PLUS_ENDZONE + 3 };
  }

  private computePlusDivisionAi(u: MascotUnit): { mx: number; mz: number } {
    const fb = this.football;
    const goal = this.getPlusGoalPoint(u.plusGoalAxis);

    // 1. Carrying the ball? Sprint straight into your team's goal on your arm of the '+'!
    if (fb.carrierUid === u.uid) {
      const steer = this.steerPlusToward(u, goal.x, goal.z);
      let mx = steer.mx;
      let mz = steer.mz;
      const tackler = this.findNearestEnemy(u, 4.6);
      if (tackler) {
        // Juke perpendicular to the arm we're heading down!
        const horiz = u.plusGoalAxis === 'W' || u.plusGoalAxis === 'E';
        if (horiz) mz += (u.z >= tackler.z ? 1 : -1) * 0.65;
        else mx += (u.x >= tackler.x ? 1 : -1) * 0.65;
      }
      const len = Math.hypot(mx, mz) || 1;
      return { mx: mx / len, mz: mz / len };
    }

    // 2. Ball is loose (center scramble or fumble)? Sprint straight for the ball!
    if (fb.carrierUid === null) {
      return this.steerPlusToward(u, fb.x, fb.z);
    }

    const carrier = this.units.find((x) => x.uid === fb.carrierUid && x.alive);
    if (!carrier) return this.steerPlusToward(u, 0, 0);

    // 3. Teammate has the ball -> lead-block ahead toward our team's end zone or screen nearby chasers!
    if (!this.isEnemy(u, carrier)) {
      const chaser = this.findNearestEnemy(carrier, 6.5);
      if (chaser && Math.hypot(chaser.x - u.x, chaser.z - u.z) < 9) {
        return this.moveAndAttackTarget(u, chaser);
      }
      // Lead-block slightly ahead of carrier toward our goal!
      const leadX = carrier.x * 0.55 + goal.x * 0.45;
      const leadZ = carrier.z * 0.55 + goal.z * 0.45;
      return this.steerPlusToward(u, leadX, leadZ);
    }

    // 4. Enemy has the ball -> converge to tackle & strip the carrier (routing around '+' corners cleanly)!
    const distCarrier = Math.hypot(carrier.x - u.x, carrier.z - u.z);
    if (distCarrier < 3.2) {
      return this.moveAndAttackTarget(u, carrier);
    }
    const cGoal = this.getPlusGoalPoint(carrier.plusGoalAxis);
    // Lead-intercept slightly ahead of where the carrier is sprinting
    const interceptX = carrier.x + (cGoal.x - carrier.x) * 0.18;
    const interceptZ = carrier.z + (cGoal.z - carrier.z) * 0.18;
    return this.steerPlusToward(u, interceptX, interceptZ);
  }

  private computeFootballAi(u: MascotUnit, dt: number): { mx: number; mz: number } {
    const poss = this.fbState.possession;
    const isOffense = u.side === poss;
    const dir = poss === 'A' ? 1 : -1;

    if (!u.isSummon && u.abilities.length > 0 && this.fbPlayElapsed > (u.isMini ? 1.4 : 0.55)) {
      const intel = u.team.stats.INT.value;
      const carrier = this.football.carrierUid ? this.units.find((x) => x.uid === this.football.carrierUid && x.alive) : null;
      const enemiesNear = this.units.filter((x) => x.alive && this.isEnemy(u, x) && Math.hypot(x.x - u.x, x.z - u.z) < 12);
      const smartTrigger =
        intel >= 14
          ? (carrier && this.isEnemy(u, carrier) && Math.hypot(carrier.x - u.x, carrier.z - u.z) < 11) || enemiesNear.length >= 2
          : enemiesNear.length >= 1;
      if (smartTrigger) {
        for (let i = 0; i < u.abilityCds.length; i++) {
          if (u.abilityCds[i] <= 0) {
            this.tryCastAbility(u, i);
            break;
          }
        }
      }
    }

    if (u.fearTimer > 0) {
      const t = this.findNearestEnemy(u, 14);
      if (t) {
        const d = Math.hypot(u.x - t.x, u.z - t.z) || 1;
        return { mx: (u.x - t.x) / d, mz: (u.z - t.z) / d };
      }
    }

    if (this.football.inPassFlight) {
      const distTarget = Math.hypot(this.football.passTargetX - u.x, this.football.passTargetZ - u.z);
      if (distTarget < 18 && (u.role.startsWith('WR') || u.role.startsWith('CB') || u.role === 'S' || u.role === 'RB')) {
        const d = distTarget || 1;
        return { mx: (this.football.passTargetX - u.x) / d, mz: (this.football.passTargetZ - u.z) / d };
      }
    }

    if (this.football.carrierUid === u.uid) {
      if (isOffense && u.role === 'QB' && this.fbPlayType === 'pass' && this.fbPlayElapsed < 2.2) {
        const threat = this.findNearestEnemy(u, 4.2);
        const openWr = this.findBestFootballReceiver(u);
        if (openWr && (this.fbPlayElapsed > 0.95 || threat)) {
          this.launchFootballPass(u, openWr);
          return { mx: 0, mz: 0 };
        }
        if (threat) {
          const d = Math.hypot(u.x - threat.x, u.z - threat.z) || 1;
          return { mx: ((u.x - threat.x) / d) * 0.7, mz: ((u.z - threat.z) / d) * 0.9 };
        }
        return { mx: -dir * 0.2, mz: Math.sin(this.matchTime * 3) * 0.3 };
      }

      const runDir = u.side === 'A' ? 1 : -1;
      const goalX = runDir > 0 ? ENDZONE_X + 3 : -ENDZONE_X - 3;
      const tx = goalX - u.x;
      let tz = -u.z * 0.14;
      const dexJuke = 0.75 + u.team.stats.DEX.value * 0.04;
      const tackler = this.findNearestEnemy(u, 5.2);
      if (tackler) tz += (u.z >= tackler.z ? 1 : -1) * 7.2 * dexJuke;
      const len = Math.hypot(tx, tz) || 1;
      return { mx: tx / len, mz: tz / len };
    }

    const carrier = this.football.carrierUid ? this.units.find((x) => x.uid === this.football.carrierUid && x.alive) : null;

    if (carrier && carrier.side !== u.side) {
      if (!isOffense && this.fbPlayType === 'pass' && carrier.role === 'QB' && this.fbPlayElapsed < 2.1 && (u.role === 'CB1' || u.role === 'CB2' || u.role === 'S')) {
        const assignedRole = u.role === 'CB1' ? 'WR1' : u.role === 'CB2' ? 'WR2' : 'WR3';
        const wr = this.units.find((x) => x.alive && x.side === poss && x.role === assignedRole);
        if (wr) {
          const tx = wr.x + dir * 3.4 - u.x;
          const tz = wr.z - u.z;
          const d = Math.hypot(tx, tz) || 1;
          return { mx: tx / d, mz: tz / d };
        }
      }

      const dx = carrier.x - u.x;
      const dz = carrier.z - u.z;
      const d = Math.hypot(dx, dz) || 1;
      if (d <= u.radius + carrier.radius + 0.85) {
        this.attemptFootballTackle(carrier, u);
        return { mx: 0, mz: 0 };
      }
      return { mx: dx / d, mz: dz / d };
    }

    if (isOffense) {
      u.routePhase += dt;
      if (this.fbPlayType !== 'pass' || (carrier && carrier.role !== 'QB')) {
        const nearestDef = this.findNearestEnemy(u, 14);
        if (nearestDef) {
          const dx = nearestDef.x - u.x;
          const dz = nearestDef.z - u.z;
          const d = Math.hypot(dx, dz) || 1;
          if (d < u.radius + nearestDef.radius + 0.65) {
            nearestDef.vx += (dx / d) * 6.5;
            nearestDef.vz += (dz / d) * 6.5;
            nearestDef.stunTimer = Math.max(nearestDef.stunTimer, 0.35);
            return { mx: dir * 0.4, mz: 0 };
          }
          return { mx: dx / d, mz: dz / d };
        }
        return { mx: dir, mz: 0 };
      }
      if (u.role === 'WR1') return { mx: dir, mz: u.routePhase > 1.0 ? 0.5 : 0 };
      if (u.role === 'WR2') return { mx: dir, mz: u.routePhase > 0.8 ? -0.6 : 0 };
      if (u.role === 'WR3') return { mx: dir * 0.95, mz: u.routePhase < 0.9 ? 0.5 : -0.25 };
      if (u.role === 'RB') return { mx: dir * 0.85, mz: u.routePhase < 0.75 ? -0.65 : 0.1 };
      const rusher = this.findNearestEnemy(u, 14);
      if (rusher) {
        const dx = rusher.x - u.x;
        const dz = rusher.z - u.z;
        const d = Math.hypot(dx, dz) || 1;
        if (d < u.radius + rusher.radius + 0.6) {
          rusher.vx -= (dx / d) * 6;
          return { mx: 0, mz: 0 };
        }
        return { mx: dx / d, mz: dz / d };
      }
    }

    return { mx: 0, mz: 0 };
  }

  public getEvasionChance(u: MascotUnit): number {
    const base = 0.14 + (u.team.stats.DEX.value / 20) * 0.30;
    const stamFactor = 0.32 + 0.68 * (u.stamina / 100);
    const hpFactor = 0.42 + 0.58 * Math.max(0, u.hp / Math.max(1, u.maxHp));
    const legPenalty = u.injuries.legs === 2 ? 0.55 : u.injuries.legs === 1 ? 0.78 : 1.0;
    return Math.max(0.04, Math.min(0.54, base * stamFactor * hpFactor * legPenalty));
  }

  private attemptFootballTackle(carrier: MascotUnit, tackler: MascotUnit) {
    if (this.fbState.playPhase !== 'live') return;
    if (tackler.stunTimer > 0 || tackler.koTimer > 0 || tackler.tumbleTimer > 0) return;
    if (tackler.tackleAttemptCd > 0) return;

    tackler.tackleAttemptCd = 0.48;
    tackler.stamina = Math.max(0, tackler.stamina - 14);

    const swarmers = this.units.filter(
      (x) => x.alive && x.koTimer <= 0 && x.side !== carrier.side && Math.hypot(x.x - carrier.x, x.z - carrier.z) < 3.8
    );

    const evasion = this.getEvasionChance(carrier) * (swarmers.length >= 2 ? 0.35 : 1.0);
    if (carrier.breakTackleCd <= 0 && Math.random() < evasion) {
      carrier.breakTackleCd = 0.85;
      carrier.stamina = Math.max(0, carrier.stamina - 12);
      const dx = tackler.x - carrier.x;
      const dz = tackler.z - carrier.z;
      const d = Math.hypot(dx, dz) || 1;
      tackler.vx += (dx / d) * 9.5;
      tackler.vz += (dz / d) * 9.5;
      tackler.vy = 4.5;
      tackler.tumbleTimer = 0.55;
      tackler.tumbleAngle = (Math.random() < 0.5 ? 1 : -1) * 1.1;
      this.setCallout(carrier, Math.random() < 0.5 ? 'JUKE!! 💨' : 'STIFF ARM!! 💪', '#22C55E');
      sound.tackle();
      sound.speakTone('BROKEN TACKLE!', 'hype', 'normal');
      this.pushFeed(`💨 ${carrier.playerName} evaded ${tackler.playerName}'s tackle!`, '#22C55E', 'ability');
      return;
    }

    // Check slippery butterfingers fumble (amplified by Arm Trauma & Home-Field weather!)
    const armFumble = carrier.injuries.arms * 0.14;
    const homeFumble = !this.fbState.isNeutralSite && this.homeTeam && carrier.side === 'B' ? this.homeTeam.homeModifier.awayFumbleBonus : 0;
    if (Math.random() < 0.09 + armFumble + homeFumble) {
      this.fumbleBall(this.football, carrier);
      this.pushFeed(`🧈 SLIPPERY FUMBLE by ${carrier.playerName}! Ball is skidding across the turf!`, '#F59E0B', 'fumble');
      sound.sadTrombone();
      return;
    }

    const defStr = tackler.team.stats.STR.value;
    const offStr = carrier.team.stats.STR.value;
    const stabDmg = Math.max(26, 36 + defStr * 1.35 - offStr * 0.65 + (100 - carrier.stamina) * 0.22 + (swarmers.length - 1) * 14);
    carrier.stability = Math.max(0, carrier.stability - stabDmg);
    carrier.stamina = Math.max(0, carrier.stamina - 16);
    carrier.hitFlash = 0.14;
    carrier.vy = Math.max(carrier.vy, 2.4);
    this.applyLimbTrauma(carrier, 0.25);
    sound.tackle();
    this.stadium.addShake(0.22);

    if (carrier.stability > 0) {
      carrier.vx *= 0.45;
      carrier.vz *= 0.45;
      tackler.vx *= 0.4;
      tackler.vz *= 0.4;
      this.setCallout(carrier, `DRAGGING ${tackler.team.id}!! (${Math.round(carrier.stability)}% BAL)`, '#FACC15');
      return;
    }

    this.triggerPileupAndTackle(carrier, tackler);
  }

  private triggerPileupAndTackle(carrier: MascotUnit, tackler: MascotUnit) {
    const nearby = this.units
      .filter((x) => x.alive && x.uid !== carrier.uid && Math.hypot(x.x - carrier.x, x.z - carrier.z) < 4.5)
      .sort((a, b) => Math.hypot(a.x - carrier.x, a.z - carrier.z) - Math.hypot(b.x - carrier.x, b.z - carrier.z))
      .slice(0, 4);

    carrier.tumbleTimer = 1.65;
    carrier.tumbleAngle = 1.45;
    carrier.pileupStackY = 0;

    nearby.forEach((u, idx) => {
      const ang = (idx / Math.max(1, nearby.length)) * Math.PI * 2;
      u.x = carrier.x + Math.cos(ang) * 0.65;
      u.z = carrier.z + Math.sin(ang) * 0.55;
      u.vy = 4.2 + idx * 1.1;
      u.tumbleTimer = 1.65;
      u.tumbleAngle = (idx % 2 === 0 ? -1 : 1) * (0.95 + idx * 0.25);
      u.pileupStackY = 0.28 + idx * 0.34;
    });

    const pileCount = 1 + nearby.length;
    this.spawnBurstRing(carrier.x, carrier.z, 3.8, '#FACC15');
    if (pileCount >= 3) {
      this.setCallout(carrier, `💥 ${pileCount}-MAN PILE-UP!!`, '#EF4444');
      sound.announcePileup();
      this.pushFeed(`💥 MASSIVE ${pileCount}-PLAYER PILE-UP on ${carrier.playerName}!`, '#F59E0B', 'ko');
    } else {
      this.setCallout(tackler, 'KNOCKED DOWN!! 💥', '#EF4444');
    }
    this.onFootballCarrierTackled(carrier, tackler);
  }

  private findBestFootballReceiver(qb: MascotUnit): MascotUnit | null {
    const dir = qb.side === 'A' ? 1 : -1;
    let best: MascotUnit | null = null;
    let bestScore = -999;
    for (const u of this.units) {
      if (!u.alive || u.uid === qb.uid || u.side !== qb.side || u.isSummon) continue;
      if (!u.role.startsWith('WR') && u.role !== 'RB') continue;
      const forward = (u.x - qb.x) * dir;
      if (forward < 2) continue;
      const nearestDef = this.findNearestEnemy(u, 20);
      const separation = nearestDef ? Math.hypot(nearestDef.x - u.x, nearestDef.z - u.z) : 10;
      const score = separation * 2.2 + Math.min(forward, 18) * 0.6;
      if (score > bestScore) {
        bestScore = score;
        best = u;
      }
    }
    return best;
  }

  private launchFootballPass(qb: MascotUnit, receiver: MascotUnit) {
    const dir = qb.side === 'A' ? 1 : -1;
    // Injured arm makes passes slightly wobblier!
    const wobble = qb.injuries.arms > 0 ? (Math.random() - 0.5) * 3.5 : 0;
    const leadX = Math.max(-ENDZONE_X - 1.5, Math.min(ENDZONE_X + 1.5, receiver.x + dir * 2.8 + wobble));
    const leadZ = Math.max(-FIELD_HALF_H + 1.5, Math.min(FIELD_HALF_H - 1.5, receiver.z + wobble));
    const dist = Math.hypot(leadX - qb.x, leadZ - qb.z);
    const flightTime = Math.max(0.45, Math.min(1.1, dist / 23));

    this.football.carrierUid = null;
    this.football.inPassFlight = true;
    this.football.passStartX = qb.x;
    this.football.passStartZ = qb.z;
    this.football.passTargetX = leadX;
    this.football.passTargetZ = leadZ;
    this.football.passFlightTime = flightTime;
    this.football.passElapsed = 0;
    this.football.passThrowerSide = qb.side === 'B' ? 'B' : 'A';

    this.stadium.setPassTarget(true, leadX, leadZ);
    this.setCallout(qb, 'GOING DEEP!! 🏈', '#FACC15');
    sound.passThrow();
    this.pushFeed(`${qb.playerName} airs out a ${Math.round(dist * 2.2)}-yard spiral!`, '#38BDF8', 'ability');
  }

  private onFootballCarrierTackled(carrier: MascotUnit, tackler: MascotUnit) {
    if (this.fbState.playPhase !== 'live') return;
    sound.tackle();
    sound.playDeadTone();
    this.stadium.addShake(0.35);
    carrier.vy = 5;
    carrier.stunTimer = 1.4;

    const tackledYard = Math.round(xToYard(carrier.x));
    const poss = this.fbState.possession;
    const wasPickReturn = carrier.side !== poss;

    if (wasPickReturn) {
      this.fbState.possession = carrier.side === 'B' ? 'B' : 'A';
      this.fbState.down = 1;
      this.fbState.ballOnYard = Math.max(5, Math.min(95, tackledYard));
      this.fbFirstDownYard = this.fbState.possession === 'A' ? Math.min(100, this.fbState.ballOnYard + 10) : Math.max(0, this.fbState.ballOnYard - 10);
      this.fbState.yardsToGo = Math.abs(this.fbFirstDownYard - this.fbState.ballOnYard);
      this.enterFootballDeadPhase(`INTERCEPTION RETURNED TO THE ${tackledYard}!`);
      return;
    }

    const gotFirstDown = poss === 'A' ? tackledYard >= this.fbFirstDownYard : tackledYard <= this.fbFirstDownYard;
    this.fbState.ballOnYard = Math.max(2, Math.min(98, tackledYard));

    if (gotFirstDown) {
      this.fbState.down = 1;
      this.fbFirstDownYard = poss === 'A' ? Math.min(100, this.fbState.ballOnYard + 10) : Math.max(0, this.fbState.ballOnYard - 10);
      this.fbState.yardsToGo = Math.max(1, Math.abs(this.fbFirstDownYard - this.fbState.ballOnYard));
      const isAway = poss === 'B' && !this.fbState.isNeutralSite;
      const teamName = poss === 'A' ? this.fbSideATeams[0].name : this.fbSideBTeams[0].name;
      sound.announceFirstDown(isAway, teamName);
      this.stadium.triggerCrowdHype(1.8);
      this.pushFeed(`${isAway ? '😠 BOO! ' : '📣 '}FIRST DOWN ${teamName.toUpperCase()}!`, '#FACC15', 'system');
      this.enterFootballDeadPhase(isAway ? `BOO!! AWAY FIRST DOWN ${teamName.toUpperCase()}!` : `FIRST DOWN ${teamName.toUpperCase()}!`);
    } else {
      this.advanceFootballDown(`TACKLED BY ${tackler.playerName.split(' ').slice(-1)[0].toUpperCase()}!`);
    }
  }

  private advanceFootballDown(reason: string) {
    this.fbState.down++;
    const poss = this.fbState.possession;
    this.fbState.yardsToGo = Math.max(1, Math.abs(this.fbFirstDownYard - this.fbState.ballOnYard));

    if (this.fbState.down > 4) {
      this.fbState.possession = poss === 'A' ? 'B' : 'A';
      this.fbState.down = 1;
      const newPoss = this.fbState.possession;
      this.fbFirstDownYard = newPoss === 'A' ? Math.min(100, this.fbState.ballOnYard + 10) : Math.max(0, this.fbState.ballOnYard - 10);
      this.fbState.yardsToGo = Math.max(1, Math.abs(this.fbFirstDownYard - this.fbState.ballOnYard));
      this.pushFeed('TURNOVER ON DOWNS! Possession flips!', '#EF4444', 'fumble');
      sound.sadTrombone();
      this.enterFootballDeadPhase('TURNOVER ON DOWNS!');
    } else {
      this.enterFootballDeadPhase(`${reason} — ${this.formatDownBanner()}`);
    }
  }

  private onFootballTouchdown(scorer: MascotUnit) {
    if (this.fbState.playPhase !== 'live') return;
    sound.touchdown(scorer.team.name);
    this.stadium.triggerCrowdHype(3.2);
    this.stadium.addShake(0.75);
    const scoringSide = scorer.side === 'B' ? 'B' : 'A';
    if (scoringSide === 'A') this.fbState.scoreA += 7;
    else this.fbState.scoreB += 7;

    this.pushFeed(`🏈 TOUCHDOWN ${scorer.playerName} (${scorer.team.id})!! (+7 PTS)`, '#22C55E', 'td');
    this.setCallout(scorer, 'TOUCHDOWN!! 🏈🎉', '#22C55E');

    const nextPoss = scoringSide === 'A' ? 'B' : 'A';
    this.fbState.possession = nextPoss;
    this.fbState.down = 1;
    this.fbState.ballOnYard = nextPoss === 'A' ? 25 : 75;
    this.fbFirstDownYard = nextPoss === 'A' ? 35 : 65;
    this.fbState.yardsToGo = 10;
    this.enterFootballDeadPhase(`TOUCHDOWN ${scorer.team.name.toUpperCase()}!! (${this.fbState.scoreA} - ${this.fbState.scoreB})`);
  }

  private enterFootballDeadPhase(banner: string) {
    this.fbState.playPhase = 'dead';
    this.fbState.phaseBanner = banner;
    this.fbPhaseTimer = this.fastSimMode ? 0.02 : 1.55;
    this.stadium.setPassTarget(false);
    this.football.inPassFlight = false;
  }

  private formatDownBanner(): string {
    const ord = ['1ST', '2ND', '3RD', '4TH'][Math.min(3, this.fbState.down - 1)];
    const goal =
      (this.fbState.possession === 'A' && this.fbFirstDownYard >= 100) ||
      (this.fbState.possession === 'B' && this.fbFirstDownYard <= 0);
    const qPrefix = this.fbState.format === 'quarters' ? `${this.fbState.quarter <= 4 ? `Q${this.fbState.quarter}` : 'OT'} • ` : '';
    return `${qPrefix}${ord} & ${goal ? 'GOAL' : this.fbState.yardsToGo}`;
  }

  private checkFootballGameEndOrQuarter(): 'ended' | 'halftime' | 'continue' {
    if (this.fbState.format === 'quarters') {
      if (this.fbState.quarter >= 5 && this.fbState.scoreA !== this.fbState.scoreB) {
        this.finishFootballGame();
        return 'ended';
      }
      if (this.fbState.clockRemaining <= 0) {
        if (this.fbState.quarter === 2) {
          // TRIGGER WEIRD HALFTIME SHOW BETWEEN Q2 & Q3!!
          this.startHalftimeShow();
          return 'halftime';
        }
        if (this.fbState.quarter < 4) {
          this.fbState.quarter++;
          this.fbState.clockRemaining = 32;
          this.pushFeed(`⏱️ START OF QUARTER ${this.fbState.quarter}!`, '#FACC15', 'system');
          sound.speakTone(`QUARTER ${this.fbState.quarter}!`, 'pa', 'high');
          return 'continue';
        }
        if (this.fbState.scoreA === this.fbState.scoreB) {
          this.fbState.quarter = 5;
          this.fbState.clockRemaining = 30;
          this.pushFeed('🔥 TIED AFTER Q4 — SUDDEN DEATH OVERTIME!!', '#EF4444', 'system');
          sound.speakTone('OVERTIME!', 'hype', 'high');
          return 'continue';
        }
        this.finishFootballGame();
        return 'ended';
      }
      return 'continue';
    }

    const winTarget = 21;
    const endedByScore = this.fbState.scoreA >= winTarget || this.fbState.scoreB >= winTarget;
    const endedByClock = this.fbState.clockRemaining <= 0 && this.fbState.scoreA !== this.fbState.scoreB;
    if (endedByScore || endedByClock) {
      this.finishFootballGame();
      return 'ended';
    }
    return 'continue';
  }

  private finishFootballGame() {
    this.matchActive = false;
    const winnerSide: 'A' | 'B' = this.fbState.scoreA >= this.fbState.scoreB ? 'A' : 'B';
    const teamA = this.fbSideATeams[0];
    const teamB = this.fbSideBTeams[0];
    const mvpTeam = winnerSide === 'A' ? teamA : teamB;
    sound.touchdown(mvpTeam.name);
    const scoreStr =
      teamA && teamB
        ? `${teamA.id} ${this.fbState.scoreA} - ${this.fbState.scoreB} ${teamB.id}`
        : `${this.fbState.scoreA} - ${this.fbState.scoreB}`;
    this.emitMatchEnd({
      winnerSide,
      winnerTeam: mvpTeam,
      winMethod: 'SCORE',
      mvpTeam,
      duration: this.matchTime,
      scoreSummary: scoreStr,
    });
  }

  private finishChaos4(winnerTeam: TeamData, summary: string) {
    this.matchActive = false;
    sound.touchdown(winnerTeam.name);
    this.emitMatchEnd({
      winnerSide: 'FFA',
      winnerTeam,
      winMethod: 'SCORE',
      mvpTeam: winnerTeam,
      duration: this.matchTime,
      scoreSummary: summary || this.formatChaosScoreSummary(),
    });
  }

  private getPlayerMoveVector(): { x: number; z: number } {
    let rawX = 0;
    let rawZ = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) rawZ -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) rawZ += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) rawX -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) rawX += 1;
    const len = Math.hypot(rawX, rawZ);
    if (len === 0) return { x: 0, z: 0 };
    rawX /= len;
    rawZ /= len;
    if (this.stadium.cameraMode === 'third_person') {
      const dir = this.getCameraAttackDir();
      return { x: -rawZ * dir, z: rawX * dir };
    }
    return { x: rawX, z: rawZ };
  }

  private playerSpaceAction(u: MascotUnit) {
    if (u.stunTimer > 0 || u.koTimer > 0) return;
    if (this.football.carrierUid === u.uid) {
      if (this.isFootballRules) {
        const wr = this.findBestFootballReceiver(u);
        if (wr) {
          this.launchFootballPass(u, wr);
          return;
        }
      } else if (this.mode === 'gauntlet') {
        const target = this.findPassTarget(u);
        if (target) {
          this.throwBrawlPass(u, target);
          return;
        }
      }
    }
    if (u.attackCd <= 0) {
      const dir = this.getPlayerMoveVector();
      const dx = dir.x !== 0 || dir.z !== 0 ? dir.x : u.facing;
      const dz = dir.z;
      u.vx += dx * 13;
      u.vz += dz * 13;
      u.vy = 3.8;
      u.attackCd = 0.6;
      const enemy = this.findNearestEnemy(u, 3.8);
      if (enemy) {
        if (this.isFootballRules && this.football.carrierUid === enemy.uid) {
          this.attemptFootballTackle(enemy, u);
        } else {
          this.performMeleeHit(u, enemy);
        }
      } else {
        sound.ability('boing');
      }
    }
  }

  private computeBrawlAi(u: MascotUnit): { mx: number; mz: number } {
    if (u.fearTimer > 0) {
      const threat = this.findNearestEnemy(u, 15);
      if (threat) {
        const d = Math.hypot(u.x - threat.x, u.z - threat.z) || 1;
        return { mx: (u.x - threat.x) / d, mz: (u.z - threat.z) / d };
      }
    }
    if (this.mode === 'rumble' || this.isDivisionFourWay) {
      const distCenter = Math.hypot(u.x, u.z);
      if (distCenter > this.rumbleRadius - 2.2) return { mx: -u.x / distCenter, mz: -u.z / distCenter };
    }
    if (!u.isMini && !u.isSummon) {
      const nearEnemy = this.findNearestEnemy(u, 10.5);
      if (nearEnemy) {
        for (let i = 0; i < u.abilityCds.length; i++) {
          if (u.abilityCds[i] <= 0) {
            this.tryCastAbility(u, i);
            break;
          }
        }
      }
    }
    if (this.mode === 'gauntlet' && this.football.carrierUid === u.uid) {
      const goalX = u.side === 'A' ? ENDZONE_X + 2 : -ENDZONE_X - 2;
      const tx = goalX - u.x;
      let tz = Math.sin(this.matchTime * 2.2 + u.uid) * 4 - u.z * 0.25;
      const tackler = this.findNearestEnemy(u, 4.2);
      if (tackler) tz += (u.z >= tackler.z ? 1 : -1) * 5.5;
      const len = Math.hypot(tx, tz) || 1;
      return { mx: tx / len, mz: tz / len };
    }
    if (u.tauntUid !== null) {
      const t = this.units.find((x) => x.uid === u.tauntUid && x.alive);
      if (t) return this.moveAndAttackTarget(u, t);
    }
    if (this.football.active && this.football.carrierUid === null) {
      const distBall = Math.hypot(this.football.x - u.x, this.football.z - u.z);
      if (distBall < (this.mode === 'gauntlet' ? 16 : 9)) {
        const d = distBall || 1;
        return { mx: (this.football.x - u.x) / d, mz: (this.football.z - u.z) / d };
      }
    }
    if (this.mode === 'gauntlet' && this.football.carrierUid !== null) {
      const carrier = this.units.find((x) => x.uid === this.football.carrierUid && x.alive);
      if (carrier && this.isEnemy(u, carrier)) return this.moveAndAttackTarget(u, carrier);
    }
    const target = this.findNearestEnemy(u, 999);
    return target ? this.moveAndAttackTarget(u, target) : { mx: 0, mz: 0 };
  }

  private moveAndAttackTarget(u: MascotUnit, target: MascotUnit): { mx: number; mz: number } {
    const dx = target.x - u.x;
    const dz = target.z - u.z;
    const d = Math.hypot(dx, dz) || 1;
    if (d <= u.radius + target.radius + 0.65) {
      if (u.attackCd <= 0) this.performMeleeHit(u, target);
      return { mx: 0, mz: 0 };
    }
    return { mx: dx / d, mz: dz / d };
  }

  private performMeleeHit(attacker: MascotUnit, target: MascotUnit) {
    const overtimeMult = this.matchTime > 45 ? 1.55 : 1.0;
    const rumbleBallMult = (this.mode === 'rumble' || this.isDivisionFourWay) && this.football.carrierUid === attacker.uid ? 1.45 : 1.0;
    const invertedMult = attacker.invertedTimer > 0 ? 0.5 : 1.0;
    const bigHeadMult = attacker.bigHeadTimer > 0 && !attacker.bigHeadIsDebuff ? 1.6 : 1.0;
    const dmg = attacker.baseDamage * attacker.buffDamageMult * overtimeMult * rumbleBallMult * invertedMult * bigHeadMult;

    attacker.attackCd = 0.78;
    attacker.vy = Math.max(attacker.vy, 2.2);

    const dx = target.x - attacker.x;
    const dz = target.z - attacker.z;
    const d = Math.hypot(dx, dz) || 1;
    const kb = attacker.bigHeadTimer > 0 && !attacker.bigHeadIsDebuff ? 10.5 : 4.8;
    target.vx += (dx / d) * kb;
    target.vz += (dz / d) * kb;

    this.applyDamage(target, dmg, attacker, true);
    sound.tackle();

    for (const b of [this.football, ...this.extraBalls]) {
      if (b.carrierUid === target.uid && Math.random() < 0.34) {
        this.fumbleBall(b, target);
        this.pushFeed(`${attacker.playerName} stripped a SLIPPERY FUMBLE from ${target.playerName}!`, '#F59E0B', 'fumble');
      }
    }
  }

  public tryCastAbility(u: MascotUnit, index: number): boolean {
    if (!u.alive || u.stunTimer > 0 || u.koTimer > 0) return false;
    const ab = u.abilities[index];
    if (!ab || u.abilityCds[index] > 0) return false;
    u.abilityCds[index] = ab.cooldown;
    this.executeAbility(u, ab);
    return true;
  }

  private executeAbility(u: MascotUnit, ab: AbilitySpec) {
    this.setCallout(u, ab.callout, ab.tintColor ?? u.team.primaryColor);
    sound.announceAbility(ab.name, ab.primitive);
    this.callbacks.onChyron({
      tag: `${u.playerName.toUpperCase()} (${u.team.id}) • ${ab.name.toUpperCase()}`,
      text: ab.fact,
      color: u.team.primaryColor,
    });

    const enemy = this.findNearestEnemy(u, 22);

    switch (ab.primitive) {
      // ===== 5 NEW FIELD-ALTERING & ILLEGAL PRIMITIVES (LESS CIRCLE AOE!) =====
      case 'barricade_wall': {
        const wallX = enemy ? (u.x + enemy.x) * 0.5 : u.x + u.facing * 5;
        const wallZ = enemy ? enemy.z : u.z;
        const g = new THREE.Group();
        const blockMat = new THREE.MeshLambertMaterial({ color: ab.tintColor ?? u.team.primaryColor });
        const trimMat = new THREE.MeshBasicMaterial({ color: '#FACC15' });
        for (let i = -1.5; i <= 1.5; i += 1) {
          const box = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.9, 2.2), blockMat);
          box.position.set(0, 0.95, i * 2.4);
          g.add(box);
          const cap = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.25, 2.25), trimMat);
          cap.position.set(0, 1.95, i * 2.4);
          g.add(cap);
        }
        g.position.set(wallX, 0, wallZ);
        this.stadium.entityGroup.add(g);
        this.walls.push({ x: wallX, z: wallZ, halfW: 0.9, halfZ: 4.9, faction: u.faction, ttl: ab.duration ?? 6.5, mesh: g });
        sound.ability('boom');
        this.stadium.addShake(0.32);
        this.pushFeed(`🧱 ${u.playerName} built ${ab.name} straight across the field!`, ab.tintColor ?? '#FACC15', 'ability');
        break;
      }

      case 'wind_tunnel': {
        const pushDir = u.side === 'B' ? -1 : 1;
        const wx = u.x + pushDir * 5;
        const wz = enemy ? enemy.z : u.z;
        const mesh = new THREE.Mesh(
          new THREE.PlaneGeometry(15, 5.6),
          new THREE.MeshBasicMaterial({ color: ab.tintColor ?? '#38BDF8', transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false })
        );
        mesh.rotation.x = -Math.PI / 2;
        mesh.position.set(wx, 0.058, wz);
        this.stadium.fxGroup.add(mesh);
        this.windTunnels.push({ x: wx, z: wz, halfW: 7.5, halfZ: 2.8, pushX: pushDir * 19, pushZ: 0, faction: u.faction, ttl: ab.duration ?? 5.5, mesh });
        sound.teleportWhoosh();
        this.pushFeed(`🌪️ ${u.playerName} opened ${ab.name}, shoving players downfield!`, '#38BDF8', 'ability');
        break;
      }

      case 'rolling_hazard': {
        const ang = enemy ? Math.atan2(enemy.z - u.z, enemy.x - u.x) : u.facing > 0 ? 0 : Math.PI;
        const sprite = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: getIconTexture(ab.projectileIcon ?? '🪨'), transparent: true, depthWrite: false })
        );
        sprite.scale.set(2.9, 2.9, 1);
        sprite.position.set(u.x, 1.4, u.z);
        this.stadium.entityGroup.add(sprite);
        this.rollingHazards.push({
          x: u.x,
          z: u.z,
          vx: Math.cos(ang) * 14,
          vz: Math.sin(ang) * 14,
          radius: 1.8,
          damage: ab.damage ?? 30,
          knockback: ab.knockback ?? 16,
          faction: u.faction,
          ownerUid: u.uid,
          ttl: 2.8,
          hitUids: new Set(),
          sprite,
        });
        sound.ability('boom');
        this.stadium.addShake(0.35);
        this.pushFeed(`🎳 ${u.playerName} bowled ${ab.name} across the turf!`, ab.tintColor ?? '#F59E0B', 'ability');
        break;
      }

      case 'turf_crack': {
        const tx = enemy ? enemy.x : u.x + u.facing * 5;
        const tz = enemy ? enemy.z : u.z;
        const mesh = new THREE.Mesh(
          new THREE.PlaneGeometry(12.5, 2.5),
          new THREE.MeshBasicMaterial({ color: ab.tintColor ?? '#F59E0B', transparent: true, opacity: 0.62, side: THREE.DoubleSide, depthWrite: false })
        );
        mesh.rotation.x = -Math.PI / 2;
        mesh.position.set(tx, 0.056, tz);
        this.stadium.fxGroup.add(mesh);
        this.turfCracks.push({ x: tx, z: tz, halfW: 6.25, halfZ: 1.25, faction: u.faction, ownerUid: u.uid, damage: ab.damage ?? 18, ttl: ab.duration ?? 6.0, mesh });
        sound.goreSplat();
        this.stadium.addShake(0.4);
        this.pushFeed(`⚡ ${u.playerName} ripped open ${ab.name} across the grass!`, '#F59E0B', 'ability');
        break;
      }

      case 'illegal_cheap_shot': {
        const target = this.findNearestEnemy(u, 8.5);
        if (target) {
          const d = Math.hypot(target.x - u.x, target.z - u.z) || 1;
          target.vx += ((target.x - u.x) / d) * (ab.knockback ?? 15);
          target.vz += ((target.z - u.z) / d) * (ab.knockback ?? 15);
          target.vy = 7.5;
          target.tumbleTimer = 1.3;
          target.tumbleAngle = 1.4;
          target.stability = Math.max(0, target.stability - 65);
          this.applyLimbTrauma(target, 0.92); // Guaranteed brutal limb/head trauma!
          this.spawnGoreBurst(target.x, target.z, 7);
          this.stadium.addBloodSplatter(target.x, target.z, 1.6);
          this.applyDamage(target, ab.damage ?? 38, u, true);
          sound.goreSplat();
          this.stadium.addShake(0.55);
          this.pushFeed(`💥 DIRTY HIT! ${u.playerName} nailed ${target.playerName} with ${ab.name}!`, '#EF4444', 'gore');
          this.runBlindRefPenaltyCheck(u, ab.illegalPenalty ?? 'UNNECESSARY ROUGHNESS (15 YDS)');
        }
        break;
      }

      // ===== EXISTING CHAOTIC PRIMITIVES =====
      case 'aura_debuff': {
        u.auraAbility = ab;
        u.auraTimer = ab.duration ?? 5.0;
        this.spawnBurstRing(u.x, u.z, ab.radius ?? 5.0, ab.tintColor ?? '#3B82F6');
        sound.ability('zap');
        this.pushFeed(`${u.playerName} cast ${ab.name}!`, u.team.primaryColor, 'ability');
        break;
      }
      case 'self_buff': {
        u.buffTimer = Math.max(u.buffTimer, ab.duration ?? 4.8);
        u.buffSpeedMult = ab.speedMult ?? 1.5;
        u.buffDamageMult = ab.damageMult ?? 1.4;
        u.vy = 4.6;
        this.spawnBurstRing(u.x, u.z, 3.6, ab.tintColor ?? '#FACC15');
        sound.ability('heal');
        this.pushFeed(`${u.playerName} triggered ${ab.name}!`, u.team.primaryColor, 'ability');
        break;
      }
      case 'timed_backfire': {
        const dur = this.roundNumber >= 4 ? Math.max(1.8, (ab.duration ?? 4.5) * 0.5) : ab.duration ?? 4.5;
        u.buffTimer = dur;
        u.buffSpeedMult = ab.speedMult ?? 1.65;
        u.buffDamageMult = ab.damageMult ?? 1.45;
        u.backfireTimer = dur;
        u.backfireAbility = ab;
        this.spawnBurstRing(u.x, u.z, 3.8, ab.tintColor ?? '#F59E0B');
        sound.ability('boing');
        break;
      }
      case 'projectile': {
        const count = ab.count ?? 1;
        const baseAngle = enemy ? Math.atan2(enemy.z - u.z, enemy.x - u.x) : u.facing > 0 ? 0 : Math.PI;
        for (let i = 0; i < count; i++) {
          const spread = count === 1 ? 0 : (i - (count - 1) / 2) * 0.25;
          this.spawnProjectile(u, ab, baseAngle + spread);
        }
        sound.ability(count > 2 ? 'zap' : 'boom');
        this.pushFeed(`${u.playerName} fired ${ab.name}!`, u.team.primaryColor, 'ability');
        break;
      }
      case 'dash_slam': {
        const ang = enemy ? Math.atan2(enemy.z - u.z, enemy.x - u.x) : u.facing > 0 ? 0 : Math.PI;
        const dashSpeed = u.baseSpeed * (ab.speedMult ?? 2.35);
        u.dashTimer = ab.duration ?? 0.62;
        u.dashVx = Math.cos(ang) * dashSpeed;
        u.dashVz = Math.sin(ang) * dashSpeed;
        u.dashDamage = ab.damage ?? 26;
        u.dashKnockback = ab.knockback ?? 11;
        u.dashHitUids.clear();
        u.vy = 4.4;
        this.spawnBurstRing(u.x, u.z, 3.2, ab.tintColor ?? u.team.primaryColor);
        sound.ability('boom');
        this.pushFeed(`${u.playerName} charged with ${ab.name}!`, u.team.primaryColor, 'ability');
        break;
      }
      case 'summon_minions': {
        if (this.isFootballRules || this.isChaos4Mode) {
          u.buffTimer = 4.0;
          u.buffSpeedMult = 1.4;
          u.shield += 25;
          this.spawnBurstRing(u.x, u.z, 3.6, ab.tintColor ?? '#FACC15');
          sound.ability('boing');
          break;
        }
        const count = Math.min(4, ab.count ?? 3);
        const existingSummons = this.units.filter((x) => x.isSummon && x.alive).length;
        const allowed = Math.max(1, Math.min(count, 26 - existingSummons));
        for (let i = 0; i < allowed; i++) {
          const ang = (i / allowed) * Math.PI * 2 + Math.random();
          this.spawnUnit(u.team, u.side, u.faction, u.x + Math.cos(ang) * 2.2, u.z + Math.sin(ang) * 2.2, false, true, ab.minionLabel ?? `${u.team.name} Fan`, ab.duration ?? 7);
        }
        sound.ability('boing');
        break;
      }
      case 'hazard_zone': {
        const tx = enemy ? enemy.x : u.x + u.facing * 4;
        const tz = enemy ? enemy.z : u.z;
        this.spawnHazardZone(u, ab, tx, tz);
        sound.ability('zap');
        break;
      }
      case 'crowd_control': {
        const rad = ab.radius ?? 5.0;
        const dur = ab.duration ?? 2.4;
        this.spawnBurstRing(u.x, u.z, rad, ab.tintColor ?? '#FFE600');
        for (const other of this.units) {
          if (!other.alive || !this.isEnemy(u, other)) continue;
          if (Math.hypot(other.x - u.x, other.z - u.z) <= rad) {
            if (ab.ccType === 'fear') other.fearTimer = Math.max(other.fearTimer, dur);
            else if (ab.ccType === 'confuse') other.confuseTimer = Math.max(other.confuseTimer, dur);
            else if (ab.ccType === 'taunt') {
              other.tauntUid = u.uid;
              other.tauntTimer = dur;
            } else {
              other.stunTimer = Math.max(other.stunTimer, dur);
              if (ab.ccType === 'flag') other.flagRooted = true;
            }
          }
        }
        sound.ability(ab.ccType === 'flag' ? 'flag' : 'zap');
        break;
      }
      case 'steal_or_swap': {
        const rad = ab.radius ?? 6.8;
        const target = this.findNearestEnemy(u, rad);
        if (target) {
          const ox = u.x;
          const oz = u.z;
          u.x = target.x;
          u.z = target.z;
          target.x = ox;
          target.z = oz;
          this.applyDamage(target, 18, u, true);
          u.hp = Math.min(u.maxHp, u.hp + 16);
          this.spawnBurstRing(u.x, u.z, 3.2, ab.tintColor ?? '#FACC15');
        }
        sound.teleportWhoosh();
        break;
      }
      case 'heal_or_shield': {
        const healAmt = ab.heal ?? 28;
        u.hp = Math.min(u.maxHp, u.hp + healAmt);
        u.shield = Math.min(50, u.shield + Math.round(healAmt * 0.7));
        u.stamina = Math.min(100, u.stamina + 35);
        this.spawnBurstRing(u.x, u.z, 3.2, ab.tintColor ?? '#22C55E');
        sound.ability('heal');
        break;
      }
      case 'chaos_gamble': {
        const rad = ab.radius ?? 4.8;
        if (Math.random() < 0.56) {
          this.spawnBurstRing(u.x, u.z, rad, ab.tintColor ?? '#FACC15');
          this.stadium.addShake(0.55);
          sound.ability('boom');
          for (const other of this.units) {
            if (!other.alive || !this.isEnemy(u, other)) continue;
            const d = Math.hypot(other.x - u.x, other.z - u.z);
            if (d <= rad) {
              this.applyDamage(other, ab.damage ?? 36, u, true);
              other.vx += ((other.x - u.x) / (d || 1)) * 11;
              other.vz += ((other.z - u.z) / (d || 1)) * 11;
              other.vy = 6.5;
            }
          }
          this.pushFeed(`${u.playerName} HIT JACKPOT on ${ab.name}!`, '#FACC15', 'ability');
        } else {
          this.applyDamage(u, 24, null, false);
          u.stunTimer = Math.max(u.stunTimer, 1.8);
          u.flippedTimer = Math.max(u.flippedTimer, 2.2);
          u.vy = 6;
          this.setCallout(u, 'DISASTER!! 💀', '#EF4444');
          sound.sadTrombone();
          this.pushFeed(`${u.playerName} BLEW UP on ${ab.name}!`, '#EF4444', 'fumble');
        }
        break;
      }
      case 'weather_global': {
        const dur = ab.duration ?? 5.5;
        this.globalWeatherTimer = dur;
        this.globalWeatherSlow = ab.speedMult ?? 0.62;
        this.globalWeatherCasterFaction = u.faction;
        this.stadium.triggerWeather(ab.weatherType ?? 'rain', dur, ab.tintColor ?? '#93C5FD');
        sound.ability('zap');
        break;
      }
      case 'flip_upside_down': {
        const rad = ab.radius ?? 5.8;
        const dur = ab.duration ?? 4.5;
        this.spawnBurstRing(u.x, u.z, rad, ab.tintColor ?? '#F59E0B');
        this.stadium.addShake(0.35);
        sound.flipWhoosh();
        for (const other of this.units) {
          if (!other.alive || !this.isEnemy(u, other)) continue;
          if (Math.hypot(other.x - u.x, other.z - u.z) <= rad) {
            other.flippedTimer = Math.max(other.flippedTimer, dur);
            other.vy = 7.2;
            this.applyLimbTrauma(other, 0.3);
            this.applyDamage(other, ab.damage ?? 22, u, true);
            this.setCallout(other, 'UPSIDE DOWN!! 🙃', '#F59E0B');
          }
        }
        this.pushFeed(`🙃 ${u.playerName} FLIPPED enemies with ${ab.name}!`, '#F59E0B', 'ability');
        break;
      }
      case 'stat_reverse': {
        const rad = ab.radius ?? 6.0;
        const dur = ab.duration ?? 5.2;
        this.spawnBurstRing(u.x, u.z, rad, '#E879F9');
        sound.teleportWhoosh();
        for (const other of this.units) {
          if (!other.alive || !this.isEnemy(u, other)) continue;
          if (Math.hypot(other.x - u.x, other.z - u.z) <= rad) {
            other.invertedTimer = Math.max(other.invertedTimer, dur);
          }
        }
        this.pushFeed(`🔄 ${u.playerName} INVERTED stats with ${ab.name}!`, '#E879F9', 'ability');
        break;
      }
      case 'mass_teleport': {
        const rad = ab.radius ?? 6.8;
        this.spawnBurstRing(u.x, u.z, rad, '#22D3EE');
        sound.teleportWhoosh();
        for (const other of this.units) {
          if (!other.alive || !this.isEnemy(u, other)) continue;
          if (Math.hypot(other.x - u.x, other.z - u.z) <= rad) {
            this.spawnBurstRing(other.x, other.z, 2.4, '#A855F7');
            other.x = (Math.random() - 0.5) * (ENDZONE_X * 1.7);
            other.z = (Math.random() - 0.5) * (FIELD_HALF_H * 1.65);
            other.y = 4.5;
            other.vy = 2;
            this.applyDamage(other, ab.damage ?? 21, u, true);
            this.spawnBurstRing(other.x, other.z, 2.8, '#22D3EE');
            this.setCallout(other, 'WHERE AM I?! 🌀', '#22D3EE');
          }
        }
        this.pushFeed(`🌀 ${u.playerName} WARPED enemies with ${ab.name}!`, '#22D3EE', 'ability');
        break;
      }
      case 'big_head_mode': {
        const dur = ab.duration ?? 5.5;
        sound.bigHeadBoing();
        this.stadium.addShake(0.4);
        if (ab.targetEnemies) {
          const rad = ab.radius ?? 6.0;
          this.spawnBurstRing(u.x, u.z, rad, '#FACC15');
          for (const other of this.units) {
            if (!other.alive || !this.isEnemy(u, other)) continue;
            if (Math.hypot(other.x - u.x, other.z - u.z) <= rad) {
              other.bigHeadTimer = Math.max(other.bigHeadTimer, dur);
              other.bigHeadIsDebuff = true;
              other.vy = 4;
            }
          }
        } else {
          u.bigHeadTimer = Math.max(u.bigHeadTimer, dur);
          u.bigHeadIsDebuff = false;
          u.buffTimer = Math.max(u.buffTimer, dur);
          u.buffDamageMult = ab.damageMult ?? 1.7;
          u.buffSpeedMult = ab.speedMult ?? 1.2;
          u.vy = 5.5;
        }
        this.pushFeed(`🗿 ${u.playerName} triggered ${ab.name}!`, '#FACC15', 'ability');
        break;
      }
      case 'cartoon_gore': {
        const rad = ab.radius ?? 5.2;
        const cx = enemy && Math.hypot(enemy.x - u.x, enemy.z - u.z) < 9 ? enemy.x : u.x;
        const cz = enemy && Math.hypot(enemy.x - u.x, enemy.z - u.z) < 9 ? enemy.z : u.z;
        this.spawnBurstRing(cx, cz, rad, '#DC2626');
        this.stadium.addBloodSplatter(cx, cz, 2.3);
        this.spawnGoreBurst(cx, cz, 11);
        this.stadium.addShake(0.65);
        sound.goreSplat();
        for (const other of this.units) {
          if (!other.alive || !this.isEnemy(u, other)) continue;
          const d = Math.hypot(other.x - cx, other.z - cz);
          if (d <= rad) {
            other.bleedTimer = 3.2;
            other.vx += ((other.x - cx) / (d || 1)) * (ab.knockback ?? 12);
            other.vz += ((other.z - cz) / (d || 1)) * (ab.knockback ?? 12);
            other.vy = 7.5;
            this.applyLimbTrauma(other, 0.6);
            this.stadium.addBloodSplatter(other.x, other.z, 1.4);
            this.applyDamage(other, ab.damage ?? 35, u, true);
          }
        }
        this.pushFeed(`🩸 CARNAGE! ${u.playerName} triggered ${ab.name}!`, '#DC2626', 'gore');
        // 22% chance gore triggers a blind ref check too!
        if (Math.random() < 0.22) this.runBlindRefPenaltyCheck(u, 'EXCESSIVE GORE (15 YDS)');
        break;
      }
      case 'annoying_chant': {
        const rad = ab.radius ?? 7.0;
        const dur = ab.duration ?? 4.6;
        this.activeChant = { text: ab.chantText ?? ab.callout, color: ab.tintColor ?? u.team.primaryColor, timer: 3.0 };
        this.spawnBurstRing(u.x, u.z, rad, ab.tintColor ?? '#FACC15');
        this.stadium.triggerCrowdHype(2.8);
        sound.chantHorn();
        for (const other of this.units) {
          if (!other.alive || !this.isEnemy(u, other)) continue;
          if (Math.hypot(other.x - u.x, other.z - u.z) <= rad) {
            other.fearTimer = Math.max(other.fearTimer, Math.min(2.6, dur * 0.55));
            this.applyDamage(other, ab.damage ?? 15, u, true);
            this.setCallout(other, 'MAKE IT STOP!! 🙉', '#F87171');
          }
        }
        this.pushFeed(`📢 ${u.playerName} blasted "${ab.chantText ?? ab.name}"!`, ab.tintColor ?? '#FACC15', 'chant');
        break;
      }
    }
  }

  /** Updates the 4 physical field-altering systems (Barricade Walls, Wind Tunnels, Rolling Hazards, Turf Cracks) */
  private updateFieldAlteringEffects(dt: number) {
    // 1. Physical Barricade Walls deflecting enemies!
    for (let i = this.walls.length - 1; i >= 0; i--) {
      const w = this.walls[i];
      w.ttl -= dt;
      for (const u of this.units) {
        if (!u.alive || u.faction === w.faction) continue;
        if (Math.abs(u.x - w.x) < w.halfW + u.radius && Math.abs(u.z - w.z) < w.halfZ + u.radius) {
          const pushDir = u.x >= w.x ? 1 : -1;
          u.x = w.x + pushDir * (w.halfW + u.radius + 0.25);
          u.vx = pushDir * 10;
          u.vy = 3.5;
          u.stability = Math.max(0, u.stability - 22);
          sound.tackle();
        }
      }
      if (w.ttl <= 0) {
        this.stadium.entityGroup.remove(w.mesh);
        this.walls.splice(i, 1);
      }
    }

    // 2. Wind Tunnels shoving players along a conveyor lane!
    for (let i = this.windTunnels.length - 1; i >= 0; i--) {
      const wt = this.windTunnels[i];
      wt.ttl -= dt;
      for (const u of this.units) {
        if (!u.alive || u.faction === wt.faction) continue;
        if (Math.abs(u.x - wt.x) < wt.halfW && Math.abs(u.z - wt.z) < wt.halfZ) {
          u.x += wt.pushX * dt;
          u.z += wt.pushZ * dt;
          u.stamina = Math.max(0, u.stamina - 12 * dt);
        }
      }
      if (wt.ttl <= 0) {
        this.stadium.fxGroup.remove(wt.mesh);
        this.windTunnels.splice(i, 1);
      }
    }

    // 3. Giant Rolling Hazards bowling downfield!
    for (let i = this.rollingHazards.length - 1; i >= 0; i--) {
      const rh = this.rollingHazards[i];
      rh.ttl -= dt;
      rh.x += rh.vx * dt;
      rh.z += rh.vz * dt;
      rh.sprite.position.set(rh.x, 1.45, rh.z);
      rh.sprite.material.rotation -= dt * 11;

      const owner = this.units.find((x) => x.uid === rh.ownerUid) ?? null;
      for (const u of this.units) {
        if (!u.alive || u.faction === rh.faction || rh.hitUids.has(u.uid)) continue;
        if (Math.hypot(u.x - rh.x, u.z - rh.z) < rh.radius + u.radius) {
          rh.hitUids.add(u.uid);
          u.vx += (rh.vx / 14) * rh.knockback;
          u.vz += (rh.vz / 14) * rh.knockback;
          u.vy = 7;
          u.tumbleTimer = 1.1;
          u.tumbleAngle = 1.3;
          this.applyLimbTrauma(u, 0.55);
          this.applyDamage(u, rh.damage, owner, true);
          sound.tackle();
          this.stadium.addShake(0.35);
        }
      }

      if (rh.ttl <= 0 || Math.abs(rh.x) > FIELD_HALF_W + 2 || Math.abs(rh.z) > FIELD_HALF_H + 2) {
        this.stadium.entityGroup.remove(rh.sprite);
        this.rollingHazards.splice(i, 1);
      }
    }

    // 4. Jagged Turf Cracks wrecking legs & causing slippery fumbles!
    for (let i = this.turfCracks.length - 1; i >= 0; i--) {
      const tc = this.turfCracks[i];
      tc.ttl -= dt;
      for (const u of this.units) {
        if (!u.alive || u.faction === tc.faction) continue;
        if (Math.abs(u.x - tc.x) < tc.halfW && Math.abs(u.z - tc.z) < tc.halfZ) {
          u.slowTimer = Math.max(u.slowTimer, 0.4);
          u.slowMult = Math.min(u.slowMult, 0.55);
          u.stability = Math.max(0, u.stability - 28 * dt);
          if (Math.random() < 1.2 * dt) {
            this.applyLimbTrauma(u, 0.4);
            if (this.football.carrierUid === u.uid && Math.random() < 0.35) {
              this.fumbleBall(this.football, u);
            }
          }
        }
      }
      if (tc.ttl <= 0) {
        this.stadium.fxGroup.remove(tc.mesh);
        this.turfCracks.splice(i, 1);
      }
    }
  }

  private spawnGoreBurst(x: number, z: number, count: number) {
    if (this.fastSimMode) return;
    const icons = ['🩸', '🩸', '🩸', '🥩', '🦴', '💀'];
    for (let i = 0; i < count; i++) {
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: getIconTexture(icons[Math.floor(Math.random() * icons.length)]), transparent: true, depthWrite: false })
      );
      const s = 0.85 + Math.random() * 0.65;
      sprite.scale.set(s, s, 1);
      sprite.position.set(x, 1.4, z);
      this.stadium.entityGroup.add(sprite);

      const ang = Math.random() * Math.PI * 2;
      const spd = 4 + Math.random() * 10;
      this.goreParticles.push({ x, y: 1.4, z, vx: Math.cos(ang) * spd, vy: 6 + Math.random() * 8, vz: Math.sin(ang) * spd, ttl: 1.2 + Math.random() * 0.7, sprite });
    }
  }

  private updateGoreParticles(dt: number) {
    for (let i = this.goreParticles.length - 1; i >= 0; i--) {
      const g = this.goreParticles[i];
      g.ttl -= dt;
      g.x += g.vx * dt;
      g.z += g.vz * dt;
      g.y += g.vy * dt;
      g.vy -= 26 * dt;
      if (g.y < 0.35) {
        g.y = 0.35;
        g.vy = -g.vy * 0.35;
        g.vx *= 0.65;
        g.vz *= 0.65;
      }
      g.sprite.position.set(g.x, g.y, g.z);
      g.sprite.material.rotation += dt * 8;
      (g.sprite.material as THREE.SpriteMaterial).opacity = Math.max(0, Math.min(1, g.ttl * 1.4));
      if (g.ttl <= 0) {
        this.stadium.entityGroup.remove(g.sprite);
        this.goreParticles.splice(i, 1);
      }
    }
  }

  private spawnProjectile(owner: MascotUnit, ab: AbilitySpec, angle: number) {
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: getIconTexture(ab.projectileIcon ?? '🏈'), transparent: true, depthWrite: false })
    );
    sprite.scale.set(1.65, 1.65, 1);
    sprite.position.set(owner.x, 1.6, owner.z);
    this.stadium.entityGroup.add(sprite);
    this.projectiles.push({
      id: this.nextUid++,
      ownerUid: owner.uid,
      ownerTeam: owner.team,
      faction: owner.faction,
      x: owner.x,
      y: 1.5,
      z: owner.z,
      vx: Math.cos(angle) * 16,
      vy: 4.8,
      vz: Math.sin(angle) * 16,
      damage: ab.damage ?? 22,
      knockback: ab.knockback ?? 7,
      splashRadius: ab.radius ?? 2.5,
      ttl: 1.6,
      sprite,
    });
  }

  private spawnHazardZone(owner: MascotUnit, ab: AbilitySpec, x: number, z: number) {
    const rad = ab.radius ?? 3.8;
    const mesh = new THREE.Mesh(
      DISC_GEO,
      new THREE.MeshBasicMaterial({ color: ab.tintColor ?? '#FF6600', transparent: true, opacity: 0.44, side: THREE.DoubleSide, depthWrite: false })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.scale.set(rad, rad, 1);
    mesh.position.set(x, 0.055, z);
    this.stadium.fxGroup.add(mesh);
    const dur = ab.duration ?? 5;
    this.hazards.push({ id: this.nextUid++, ownerUid: owner.uid, ownerTeam: owner.team, faction: owner.faction, x, z, radius: rad, dps: ab.damage ?? 12, slowMult: ab.speedMult ?? 0.6, tintHex: ab.tintColor ?? '#FF6600', ttl: dur, maxTtl: dur, mesh });
  }

  private spawnBurstRing(x: number, z: number, maxRadius: number, color: string) {
    if (this.fastSimMode) return;
    const mesh = new THREE.Mesh(
      RING_GEO,
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.88, side: THREE.DoubleSide, depthWrite: false })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.07, z);
    mesh.scale.set(0.5, 0.5, 1);
    this.stadium.fxGroup.add(mesh);
    this.bursts.push({ mesh, age: 0, maxAge: 0.48, maxRadius });
  }

  private updateProjectiles(dt: number) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.ttl -= dt;
      p.x += p.vx * dt;
      p.z += p.vz * dt;
      p.y += p.vy * dt;
      p.vy -= 14 * dt;
      if (p.y < 0.6) p.y = 0.6;
      p.sprite.position.set(p.x, p.y, p.z);
      p.sprite.material.rotation += dt * 9;

      let hit = false;
      for (const u of this.units) {
        if (!u.alive || u.faction === p.faction) continue;
        if (Math.hypot(u.x - p.x, u.z - p.z) < u.radius + 0.95) {
          hit = true;
          break;
        }
      }
      if (hit || p.ttl <= 0) {
        if (hit) {
          this.spawnBurstRing(p.x, p.z, p.splashRadius, p.ownerTeam.primaryColor);
          const owner = this.units.find((x) => x.uid === p.ownerUid) ?? null;
          for (const u of this.units) {
            if (!u.alive || u.faction === p.faction) continue;
            const d = Math.hypot(u.x - p.x, u.z - p.z);
            if (d <= p.splashRadius) {
              this.applyDamage(u, p.damage, owner, true);
              u.vx += ((u.x - p.x) / (d || 1)) * p.knockback;
              u.vz += ((u.z - p.z) / (d || 1)) * p.knockback;
              u.vy = Math.max(u.vy, 4.2);
            }
          }
          sound.tackle();
        }
        this.stadium.entityGroup.remove(p.sprite);
        this.projectiles.splice(i, 1);
      }
    }
  }

  private updateHazards(dt: number) {
    for (let i = this.hazards.length - 1; i >= 0; i--) {
      const h = this.hazards[i];
      h.ttl -= dt;
      (h.mesh.material as THREE.MeshBasicMaterial).opacity = Math.min(0.45, (h.ttl / h.maxTtl) * 0.55);
      const owner = this.units.find((x) => x.uid === h.ownerUid) ?? null;
      for (const u of this.units) {
        if (!u.alive || u.faction === h.faction) continue;
        if (Math.hypot(u.x - h.x, u.z - h.z) <= h.radius) {
          u.slowTimer = Math.max(u.slowTimer, 0.35);
          u.slowMult = Math.min(u.slowMult, h.slowMult);
          u.tintHex = h.tintHex;
          if (!this.isFootballRules) this.applyDamage(u, h.dps * dt, owner, false);
        }
      }
      if (h.ttl <= 0) {
        this.stadium.fxGroup.remove(h.mesh);
        this.hazards.splice(i, 1);
      }
    }
  }

  private updateBursts(dt: number) {
    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const b = this.bursts[i];
      b.age += dt;
      const t = b.age / b.maxAge;
      const r = 0.5 + (b.maxRadius - 0.5) * (1 - Math.pow(1 - t, 3));
      b.mesh.scale.set(r, r, 1);
      (b.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.88 * (1 - t));
      if (b.age >= b.maxAge) {
        this.stadium.fxGroup.remove(b.mesh);
        this.bursts.splice(i, 1);
      }
    }
  }

  private resolveUnitSeparation(dt: number) {
    const alive = this.units.filter((u) => u.alive);
    for (let i = 0; i < alive.length; i++) {
      const a = alive[i];
      for (let j = i + 1; j < alive.length; j++) {
        const b = alive[j];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const minDist = a.radius + b.radius;
        const dSq = dx * dx + dz * dz;
        if (dSq > 0.0001 && dSq < minDist * minDist) {
          const d = Math.sqrt(dSq);
          const push = (minDist - d) * 6.5 * dt;
          const nx = dx / d;
          const nz = dz / d;
          a.x -= nx * push;
          a.z -= nz * push;
          b.x += nx * push;
          b.z += nz * push;
        }
      }
    }
  }

  private isCarryingAnyBall(uid: number): boolean {
    if (this.football.carrierUid === uid) return true;
    return this.extraBalls.some((b) => b.carrierUid === uid);
  }

  /** Updates a real spinning, slippery 3D football! */
  private updateSingleFootball(fb: Football, dt: number) {
    if (!fb.active) return;
    if (fb.pickupLockTimer > 0) fb.pickupLockTimer -= dt;

    if (fb.inPassFlight) {
      fb.passElapsed += dt;
      const t = Math.min(1, fb.passElapsed / fb.passFlightTime);
      fb.x = fb.passStartX + (fb.passTargetX - fb.passStartX) * t;
      fb.z = fb.passStartZ + (fb.passTargetZ - fb.passStartZ) * t;
      fb.y = 1.6 + Math.sin(t * Math.PI) * 9.5;
      fb.mesh.position.set(fb.x, fb.y, fb.z);
      // Realistic tight spiral spin!
      fb.mesh.rotation.y = Math.atan2(-(fb.passTargetZ - fb.passStartZ), fb.passTargetX - fb.passStartX);
      fb.mesh.rotation.x += dt * 22;
      fb.beacon.position.set(fb.x, 0.06, fb.z);
      this.stadium.setPassTarget(true, fb.passTargetX, fb.passTargetZ);

      if (t >= 1) {
        fb.inPassFlight = false;
        this.stadium.setPassTarget(false);
        this.resolveFootballPassLanding();
      }
      return;
    }

    if (fb.carrierUid !== null) {
      const carrier = this.units.find((u) => u.uid === fb.carrierUid && u.alive && u.koTimer <= 0);
      if (!carrier) {
        fb.carrierUid = null;
        fb.vy = 5.5;
        fb.pickupLockTimer = 0.35;
      } else {
        fb.x = carrier.x + carrier.facing * 0.9;
        fb.z = carrier.z + 0.15;
        fb.y = carrier.y + 1.55 + Math.sin(this.matchTime * 10) * 0.12;
        fb.mesh.position.set(fb.x, fb.y, fb.z);
        fb.mesh.rotation.set(0.2, carrier.facing > 0 ? 0 : Math.PI, Math.sin(this.matchTime * 10) * 0.25);
        fb.beacon.position.set(carrier.x, 0.06, carrier.z);
        const pulse = 1.2 + Math.sin(this.matchTime * 9) * 0.18;
        fb.beacon.scale.set(pulse, pulse, 1);

        if (this.isChaos4Mode && this.fbState.chaosScores) {
          const scored = this.isPlusDivisionMode
            ? (carrier.plusGoalAxis === 'W' && carrier.x <= -PLUS_ENDZONE) ||
              (carrier.plusGoalAxis === 'E' && carrier.x >= PLUS_ENDZONE) ||
              (carrier.plusGoalAxis === 'N' && carrier.z <= -PLUS_ENDZONE) ||
              (carrier.plusGoalAxis === 'S' && carrier.z >= PLUS_ENDZONE)
            : (carrier.chaosGoalDir > 0 && carrier.x >= ENDZONE_X) || (carrier.chaosGoalDir < 0 && carrier.x <= -ENDZONE_X);
          if (scored) {
            const entry = this.fbState.chaosScores.find((s) => s.teamId === carrier.team.id);
            if (entry) entry.score += 7;
            sound.touchdown(carrier.team.name);
            this.stadium.triggerCrowdHype(2.8);
            this.stadium.addShake(0.7);
            const tag = this.isPlusDivisionMode ? 'DIVISION TD' : 'CHAOS TD';
            this.pushFeed(`🏈 ${tag}! ${carrier.playerName} (${carrier.team.id}) reaches the ${carrier.team.name} end zone (+7)!`, carrier.team.primaryColor, 'td');
            const won = Boolean(entry && (entry.score >= 21 || (this.isPlusDivisionMode && this.fbState.clockRemaining <= 0)));
            if (won && entry) {
              this.finishChaos4(carrier.team, this.formatChaosScoreSummary());
              return;
            }
            if (this.isPlusDivisionMode) {
              fb.carrierUid = null;
              fb.mesh.visible = false;
              fb.beacon.visible = false;
              this.fbState.phaseBanner = `🏈 TOUCHDOWN ${carrier.team.name.toUpperCase()}! (${entry?.score ?? 7} PTS) — RESETTING CENTER SCRAMBLE...`;
              this.plusResetTimer = this.fastSimMode ? 0.02 : 1.4;
              return;
            } else {
              this.resetBall(fb, 0, (Math.random() - 0.5) * 10, 7);
            }
          }
        } else if (this.isFootballRules && this.fbState.playPhase === 'live') {
          if (carrier.side === 'A' && carrier.x >= ENDZONE_X) {
            this.onFootballTouchdown(carrier);
            return;
          }
          if (carrier.side === 'B' && carrier.x <= -ENDZONE_X) {
            this.onFootballTouchdown(carrier);
            return;
          }
        } else if (this.mode === 'gauntlet') {
          if (carrier.side === 'A' && carrier.x >= ENDZONE_X) {
            this.finishGauntlet('A', 'TOUCHDOWN', carrier.team);
            return;
          }
          if (carrier.side === 'B' && carrier.x <= -ENDZONE_X) {
            this.finishGauntlet('B', 'TOUCHDOWN', carrier.team);
            return;
          }
        }
      }
    } else {
      // SLIPPERY 3D LOOSE BALL PHYSICS (erratic bounces & icy skids!)
      fb.x += fb.vx * dt;
      fb.z += fb.vz * dt;
      fb.y += fb.vy * dt;
      fb.vy -= 20 * dt;
      if (fb.y <= 0.65) {
        fb.y = 0.65;
        if (Math.abs(fb.vy) > 1.8) {
          fb.vy = -fb.vy * 0.66; // Bouncy prolate spheroid bounce!
          // Football bounces unpredictably sideways!
          fb.vx += (Math.random() - 0.5) * 4.5;
          fb.vz += (Math.random() - 0.5) * 4.5;
        } else {
          fb.vy = 0;
        }
        fb.vx *= 0.91; // Slippery turf skid!
        fb.vz *= 0.91;
      }
      if (this.isPlusDivisionMode) {
        const clamped = clampToPlusField(fb.x, fb.z, 1.0, PLUS_ENDZONE - 0.5);
        fb.x = clamped.x;
        fb.z = clamped.z;
      } else {
        fb.x = Math.max(-ENDZONE_X + 1, Math.min(ENDZONE_X - 1, fb.x));
        fb.z = Math.max(-FIELD_HALF_H + 1, Math.min(FIELD_HALF_H - 1, fb.z));
      }
      fb.mesh.position.set(fb.x, fb.y, fb.z);
      fb.mesh.rotation.x += dt * 11;
      fb.mesh.rotation.z += dt * 8;
      fb.beacon.position.set(fb.x, 0.06, fb.z);

      if (fb.pickupLockTimer <= 0 && fb.y < 2.2) {
        for (const u of this.units) {
          if (!u.alive || u.stunTimer > 0 || u.koTimer > 0 || u.isSummon) continue;
          if (Math.hypot(u.x - fb.x, u.z - fb.z) < u.radius + 1.2) {
            // Slippery pickup bobble check if injured arms!
            if (u.injuries.arms > 0 && Math.random() < 0.25) {
              fb.vx = (Math.random() - 0.5) * 9;
              fb.vz = (Math.random() - 0.5) * 9;
              fb.vy = 4.5;
              fb.pickupLockTimer = 0.35;
              this.setCallout(u, 'SLIPPED OUT!! 🧈', '#F59E0B');
              break;
            }
            fb.carrierUid = u.uid;
            this.setCallout(u, 'GOT THE ROCK! 🏈', '#FACC15');
            sound.ability('boing');
            break;
          }
        }
      }
    }
  }

  private resolveFootballPassLanding() {
    const tx = this.football.passTargetX;
    const tz = this.football.passTargetZ;
    const offSide = this.football.passThrowerSide;

    let closestOff: MascotUnit | null = null;
    let offDist = 4.4;
    let closestDef: MascotUnit | null = null;
    let defDist = 2.0;

    for (const u of this.units) {
      if (!u.alive || u.stunTimer > 0 || u.koTimer > 0 || u.isSummon) continue;
      const d = Math.hypot(u.x - tx, u.z - tz);
      if (u.side === offSide && d < offDist) {
        offDist = d;
        closestOff = u;
      } else if (u.side !== offSide && d < defDist) {
        defDist = d;
        closestDef = u;
      }
    }

    if (closestDef && (!closestOff || defDist < offDist * 0.58) && Math.random() < 0.55) {
      this.football.carrierUid = closestDef.uid;
      this.setCallout(closestDef, 'INTERCEPTED!! PICK-6!! 🔥', '#EF4444');
      sound.ability('boom');
      sound.speakTone('INTERCEPTED!', 'hype', 'high');
      this.stadium.triggerCrowdHype(2.2);
      this.stadium.addShake(0.45);
      this.pushFeed(`😱 INTERCEPTION BY ${closestDef.playerName} (${closestDef.team.id})!`, '#EF4444', 'fumble');
    } else if (closestOff && (!closestDef || offDist <= defDist * 1.45 || Math.random() < 0.65)) {
      this.football.carrierUid = closestOff.uid;
      this.setCallout(closestOff, 'CAUGHT IT!! 🏈', '#22C55E');
      sound.ability('heal');
      this.pushFeed(`🙌 ${closestOff.playerName} hauls in the catch!`, '#22C55E', 'ability');
    } else {
      sound.playDeadTone();
      this.pushFeed(closestDef ? `✋ ${closestDef.playerName} swatted the pass!` : 'Incomplete pass — ball bounces off the turf!', '#94A3B8', 'system');
      this.advanceFootballDown(closestDef ? 'PASS BROKEN UP!' : 'INCOMPLETE PASS');
    }
  }

  private fumbleBall(fb: Football, carrier: MascotUnit) {
    fb.carrierUid = null;
    fb.pickupLockTimer = 0.55;
    const ang = Math.random() * Math.PI * 2;
    fb.vx = Math.cos(ang) * 9.5;
    fb.vz = Math.sin(ang) * 9.5;
    fb.vy = 7.2;
    this.setCallout(carrier, 'SLIPPERY FUMBLE!! 🏈', '#EF4444');
  }

  private findPassTarget(thrower: MascotUnit): MascotUnit | null {
    let best: MascotUnit | null = null;
    let bestScore = -999;
    const dir = thrower.side === 'A' ? 1 : -1;
    for (const u of this.units) {
      if (!u.alive || u.uid === thrower.uid || u.side !== thrower.side || u.isSummon) continue;
      const forward = (u.x - thrower.x) * dir;
      if (forward > 2 && forward < 18 && forward > bestScore) {
        bestScore = forward;
        best = u;
      }
    }
    return best;
  }

  private throwBrawlPass(thrower: MascotUnit, receiver: MascotUnit) {
    const dx = receiver.x - thrower.x;
    const dz = receiver.z - thrower.z;
    const dist = Math.hypot(dx, dz) || 1;
    this.football.carrierUid = null;
    this.football.pickupLockTimer = 0.25;
    this.football.vx = (dx / dist) * 16;
    this.football.vz = (dz / dist) * 16;
    this.football.vy = 7.5;
    this.setCallout(thrower, `HAIL MARY TO ${receiver.team.id}!`, '#FACC15');
    sound.passThrow();
  }

  private applyDamage(target: MascotUnit, rawDmg: number, attacker: MascotUnit | null, flash: boolean) {
    if (!target.alive || target.koTimer > 0) return;
    let dmg = this.isPlusDivisionMode ? rawDmg * 0.72 : this.isFootballRules ? rawDmg * 0.9 : rawDmg;
    if (target.shield > 0) {
      const absorbed = Math.min(target.shield, dmg);
      target.shield -= absorbed;
      dmg -= absorbed;
    }
    target.hp -= dmg;
    if (flash) target.hitFlash = 0.14;
    if (attacker) attacker.damageDealt += rawDmg;

    if (target.hp <= 0) {
      if ((this.isFootballRules || this.isChaos4Mode) && !target.isMini && !target.isSummon) {
        const conBonus = (target.team.stats.CON.value - 12) * 0.04;
        target.koTimer = Math.max(1.0, 1.65 - conBonus);
        target.hp = 1;
        target.vy = 6.5;
        target.lastWearKey = '';
        this.syncUnitWearTexture(target);
        if (!target.useHumanSprite) {
          const mat = target.sprite.material as THREE.SpriteMaterial;
          mat.map = getMascotTexture(target.team, 'ko');
          mat.needsUpdate = true;
        }
        this.setCallout(target, 'KNOCKED OUT!! 💫', '#EF4444');
        sound.ko();
        if (this.isFootballRules && this.football.carrierUid === target.uid) {
          this.onFootballCarrierTackled(target, attacker ?? target);
        }
      } else {
        this.killUnit(target, attacker, 'ko');
      }
    }
  }

  private killUnit(target: MascotUnit, killer: MascotUnit | null, reason: 'ko' | 'expired') {
    if (!target.alive) return;
    target.alive = false;
    target.hp = 0;
    target.auraMesh.visible = false;

    for (const b of [this.football, ...this.extraBalls]) {
      if (b.carrierUid === target.uid) this.fumbleBall(b, target);
    }

    if (reason === 'ko') {
      target.lastWearKey = '';
      this.syncUnitWearTexture(target);
      if (!target.useHumanSprite) {
        const mat = target.sprite.material as THREE.SpriteMaterial;
        mat.map = getMascotTexture(target.team, 'ko');
        mat.needsUpdate = true;
      }
      target.vy = 7.0;
      sound.ko();
      if (killer) killer.kills++;

      if (!target.isMini && !target.isSummon) {
        this.stadium.addBloodSplatter(target.x, target.z, 1.3);
        this.spawnGoreBurst(target.x, target.z, 4);
        this.pushFeed(`${killer ? killer.playerName : 'Chaos'} DESTROYED ${target.playerName}!`, '#EF4444', 'ko');
        this.stadium.addShake(0.25);
      } else if ((this.isFootballRules || this.isChaos4Mode) && target.isMini && !target.isSummon) {
        this.stadium.addBloodSplatter(target.x, target.z, 0.9);
        this.spawnGoreBurst(target.x, target.z, 3);
        this.pushFeed(`💀 ${killer ? killer.playerName : 'Chaos'} KILLED ${target.playerName} (${target.team.id}) — bench backup warming up!`, '#F87171', 'gore');
      }
    } else {
      target.koFade = 0.2;
    }
  }

  private checkWinConditions() {
    if (!this.matchActive || this.isFootballRules || this.isChaos4Mode) return;

    if (this.mode === 'gauntlet') {
      const aliveA = this.units.filter((u) => u.alive && !u.isSummon && u.side === 'A');
      const aliveB = this.units.filter((u) => u.alive && !u.isSummon && u.side === 'B');
      if (aliveA.length === 0 && aliveB.length > 0) this.finishGauntlet('B', 'KNOCKOUT');
      else if (aliveB.length === 0 && aliveA.length > 0) this.finishGauntlet('A', 'KNOCKOUT');
      else if (aliveA.length === 0 && aliveB.length === 0) this.finishGauntlet('A', 'OVERTIME');
    } else {
      const aliveNonSummon = this.units.filter((u) => u.alive && !u.isSummon);
      const factions = new Set(aliveNonSummon.map((u) => u.faction));
      if (factions.size <= 1) {
        const winnerUnit = aliveNonSummon[0] ?? this.units[0];
        this.matchActive = false;
        sound.touchdown(winnerUnit.team.name);
        this.stadium.addShake(0.75);
        this.pushFeed(`🏆 ${winnerUnit.team.city.toUpperCase()} ${winnerUnit.team.name.toUpperCase()} WIN THE BRAWL!`, '#FACC15', 'td');
        this.emitMatchEnd({
          winnerSide: 'FFA',
          winnerTeam: winnerUnit.team,
          winMethod: 'KNOCKOUT',
          mvpTeam: winnerUnit.team,
          duration: this.matchTime,
        });
      }
    }
  }

  private finishGauntlet(winner: 'A' | 'B', method: 'TOUCHDOWN' | 'KNOCKOUT' | 'OVERTIME', scorer?: TeamData) {
    if (!this.matchActive) return;
    this.matchActive = false;
    sound.touchdown(scorer?.name);
    this.stadium.addShake(0.8);
    const winners = this.units.filter((u) => u.side === winner && !u.isMini && !u.isSummon);
    const mvpUnit = winners.sort((a, b) => b.kills * 100 + b.damageDealt - (a.kills * 100 + a.damageDealt))[0];
    const mvpTeam = scorer ?? mvpUnit?.team ?? this.units[0].team;
    for (const u of this.units) if (u.side !== winner && u.alive) u.vy = 11;
    const aliveWinners = this.units.filter((u) => u.side === winner && u.alive && !u.isSummon).length;
    const summary = method === 'TOUCHDOWN' ? `${mvpTeam.id} TD Win` : `${mvpTeam.id} KO (${aliveWinners} left)`;
    this.emitMatchEnd({ winnerSide: winner, winnerTeam: mvpTeam, winMethod: method, mvpTeam, duration: this.matchTime, scoreSummary: summary });
  }

  private getCameraAttackDir(): number {
    if (this.controlledUid !== null) {
      const u = this.units.find((x) => x.uid === this.controlledUid && x.alive);
      if (u) return u.side === 'B' ? -1 : 1;
    }
    if (this.isFootballRules) {
      const carrier = this.football.carrierUid ? this.units.find((x) => x.uid === this.football.carrierUid && x.alive) : null;
      if (carrier) return carrier.side === 'B' ? -1 : 1;
      return this.fbState.possession === 'B' ? -1 : 1;
    }
    return 1;
  }

  private updateCameraFocus() {
    const attackDir = this.getCameraAttackDir();
    if (this.controlledUid !== null) {
      const u = this.units.find((x) => x.uid === this.controlledUid && x.alive);
      if (u) {
        this.stadium.focusCamera(u.x, u.z, attackDir);
        return;
      }
    }
    if (this.isPlusDivisionMode && this.football.active) {
      let dirX = 1;
      let dirZ = 0;
      const carrier = this.football.carrierUid !== null ? this.units.find((x) => x.uid === this.football.carrierUid && x.alive) : null;
      if (carrier?.plusGoalAxis === 'W') { dirX = -1; dirZ = 0; }
      else if (carrier?.plusGoalAxis === 'E') { dirX = 1; dirZ = 0; }
      else if (carrier?.plusGoalAxis === 'N') { dirX = 0; dirZ = -1; }
      else if (carrier?.plusGoalAxis === 'S') { dirX = 0; dirZ = 1; }
      this.stadium.focusCamera(this.football.x, this.football.z, attackDir, dirX, dirZ);
    } else if ((this.mode === 'gauntlet' || this.isFootballRules) && this.football.active) {
      this.stadium.focusCamera(this.football.x, this.football.z, attackDir);
    } else {
      this.stadium.focusCamera(0, 0, attackDir);
    }
  }

  private isEnemy(a: MascotUnit, b: MascotUnit): boolean {
    return a.faction !== b.faction;
  }

  private findNearestEnemy(u: MascotUnit, maxDist: number): MascotUnit | null {
    let best: MascotUnit | null = null;
    let bestD = maxDist;
    for (const other of this.units) {
      if (!other.alive || !this.isEnemy(u, other)) continue;
      const d = Math.hypot(other.x - u.x, other.z - u.z);
      if (d < bestD) {
        bestD = d;
        best = other;
      }
    }
    return best;
  }

  private setCallout(u: MascotUnit, text: string, color: string) {
    u.calloutText = text;
    u.calloutTimer = 2.4;
    u.calloutColor = color;
  }

  private pushFeed(text: string, color: string, type: FeedEntry['type']) {
    this.callbacks.onFeed({ id: this.nextFeedId++, time: this.matchTime, text, color, type });
  }
}
