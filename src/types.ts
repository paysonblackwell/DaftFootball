export type Conference = 'AFC' | 'NFC';
export type Division = 'North' | 'South' | 'East' | 'West';

export type AbilityPrimitive =
  | 'aura_debuff'
  | 'self_buff'
  | 'projectile'
  | 'dash_slam'
  | 'summon_minions'
  | 'hazard_zone'
  | 'crowd_control'
  | 'steal_or_swap'
  | 'heal_or_shield'
  | 'chaos_gamble'
  | 'weather_global'
  | 'timed_backfire'
  | 'flip_upside_down'
  | 'stat_reverse'
  | 'mass_teleport'
  | 'big_head_mode'
  | 'cartoon_gore'
  | 'annoying_chant'
  // 5 NEW FIELD-ALTERING & ILLEGAL PRIMITIVES (less circle AoE!)
  | 'barricade_wall'
  | 'wind_tunnel'
  | 'rolling_hazard'
  | 'turf_crack'
  | 'illegal_cheap_shot';

export interface StatValue {
  value: number; // 1-20 D&D scale
  reason: string;
}

export interface TeamStats {
  STR: StatValue;
  DEX: StatValue;
  CON: StatValue;
  INT: StatValue;
  CHA: StatValue;
  CHAOS: StatValue;
}

export interface AbilitySpec {
  id: string;
  name: string;
  primitive: AbilityPrimitive;
  cooldown: number;
  duration?: number;
  radius?: number;
  damage?: number;
  heal?: number;
  speedMult?: number;
  damageMult?: number;
  knockback?: number;
  count?: number;
  ccType?: 'stun' | 'fear' | 'taunt' | 'confuse' | 'flag';
  weatherType?: 'rain' | 'snow' | 'heat' | 'fog' | 'dome_fail' | 'wind';
  projectileIcon?: string;
  tintColor?: string;
  minionLabel?: string;
  chantText?: string;
  targetEnemies?: boolean;
  illegalPenalty?: string; // e.g. 'UNNECESSARY ROUGHNESS (15 YDS)'
  callout: string;
  fact: string;
  category: 'city' | 'origin' | 'player' | 'owner' | 'curse' | 'crime' | 'fans';
}

export interface PlayerLikeness {
  skin: string;
  hairStyle: 'short' | 'dreads' | 'afro' | 'flow' | 'mohawk' | 'bald' | 'spiky' | 'curly';
  hairColor: string;
  facialHair: 'none' | 'beard' | 'mustache' | 'goatee';
  accessory: 'none' | 'visor' | 'headband' | 'shades' | 'chain' | 'eyeblack';
  build: 'slim' | 'normal' | 'tank';
}

export interface PlayerSpec {
  name: string;
  number: number;
  position: string;
  bio: string;
  isBench?: boolean;
  likeness?: PlayerLikeness;
  uniqueMove?: AbilitySpec;
}

export interface HomeFieldModifier {
  name: string;
  description: string;
  homeSpeedMult: number;
  awaySpeedMult: number;
  awayStaminaDrainMult: number;
  awayFumbleBonus: number;
  weatherBias?: 'rain' | 'snow' | 'heat' | 'fog' | 'wind';
}

export interface TeamRealRecords {
  allTimeWins: number;
  allTimeLosses: number;
  allTimeTies: number;
  allTimeWinPct: string;
  firstSeason: number;
  last5Wins: number;
  last5Losses: number;
  last5Ties: number;
  last5AvgWins: number;
  last5AvgLosses: number;
}

export interface TeamData {
  id: string;
  city: string;
  name: string;
  mascotName: string;
  conference: Conference;
  division: Division;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  stadiumName: string;
  homeFanRatio: number; // 0.35..0.95 real-ish fraction of home fans vs away fan takeovers
  easyChant: string; // easy TTS-friendly chant
  homeModifier: HomeFieldModifier;
  realRecords: TeamRealRecords;
  originStory: string;
  fundingFact: string;
  sillyPlayers: string[];
  insaneFacts: string[];
  stats: TeamStats;
  abilities: AbilitySpec[];
  movePool?: AbilitySpec[];
}

export type GameMode = 'gauntlet' | 'rumble' | 'bracket' | 'football' | 'chaos4';
export type MatchRules = 'brawl' | 'football';
export type FootballFormat = 'first_to_21' | 'quarters';

export interface LimbInjuries {
  head: number; // 0=ok, 1=rattled, 2=concussed
  arms: number; // 0=ok, 1=sprained, 2=butterfingers
  legs: number; // 0=ok, 1=limping, 2=mangled
}

export interface GauntletRound {
  roundNumber: number;
  title: string;
  subtitle: string;
  sideAName: string;
  sideBName: string;
  sideAColor: string;
  sideBColor: string;
  sideATeams: TeamData[];
  sideBTeams: TeamData[];
  winner?: 'A' | 'B';
  winMethod?: 'TOUCHDOWN' | 'KNOCKOUT' | 'OVERTIME' | 'SCORE';
  mvpTeamId?: string;
}

export interface BracketMatch {
  id: string;
  stage: 'division' | 'divisional' | 'conference' | 'superbrawl';
  stageLabel: string;
  title: string;
  conference?: Conference;
  division?: Division;
  teams: TeamData[];
  winner?: TeamData;
  scoreSummary?: string;
}

export interface FootballHudState {
  active: boolean;
  format: FootballFormat;
  quarter: number; // 1..4 (5 = OT)
  scoreA: number;
  scoreB: number;
  possession: 'A' | 'B';
  down: number;
  yardsToGo: number;
  ballOnYard: number;
  playPhase: 'intro_home' | 'intro_away' | 'huddle' | 'live' | 'dead' | 'halftime';
  phaseBanner: string;
  clockRemaining: number;
  isNeutralSite: boolean;
  stadiumName: string;
  homeTeamId?: string;
  awayTeamId?: string;
  // 4-Team Chaos Football scoreboard
  chaosScores?: { teamId: string; name: string; color: string; score: number }[];
}

export interface FeedEntry {
  id: number;
  time: number;
  text: string;
  color: string;
  type: 'ability' | 'ko' | 'td' | 'fumble' | 'system' | 'gore' | 'chant' | 'penalty' | 'injury';
}

export interface ChyronItem {
  tag: string;
  text: string;
  color: string;
}
