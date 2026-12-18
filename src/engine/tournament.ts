import { BracketMatch, Conference, Division, GauntletRound, TeamData } from '../types';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export class GauntletManager {
  public rounds: GauntletRound[] = [];
  public currentRoundIndex = 0;
  public champion: TeamData | null = null;

  public startNew(allTeams: TeamData[]): GauntletRound {
    this.rounds = [];
    this.currentRoundIndex = 0;
    this.champion = null;

    const afc = allTeams.filter((t) => t.conference === 'AFC');
    const nfc = allTeams.filter((t) => t.conference === 'NFC');

    const r1: GauntletRound = {
      roundNumber: 1,
      title: 'ROUND 1: CONFERENCE WAR (16 vs 16)',
      subtitle: 'All 32 mascots collide! Winning conference advances — then splits in half.',
      sideAName: 'AFC',
      sideBName: 'NFC',
      sideAColor: '#00338D',
      sideBColor: '#A71930',
      sideATeams: afc,
      sideBTeams: nfc,
    };

    this.rounds.push(r1);
    return r1;
  }

  public get currentRound(): GauntletRound | null {
    return this.rounds[this.currentRoundIndex] ?? null;
  }

  public recordWinner(
    winnerSide: 'A' | 'B',
    winMethod: 'TOUCHDOWN' | 'KNOCKOUT' | 'OVERTIME' | 'SCORE',
    mvpTeam: TeamData
  ): { nextRound: GauntletRound | null; champion: TeamData | null } {
    const cur = this.currentRound;
    if (!cur) return { nextRound: null, champion: null };

    cur.winner = winnerSide;
    cur.winMethod = winMethod;
    cur.mvpTeamId = mvpTeam.id;

    const survivors = winnerSide === 'A' ? cur.sideATeams : cur.sideBTeams;
    if (survivors.length <= 1) {
      this.champion = survivors[0] ?? mvpTeam;
      return { nextRound: null, champion: this.champion };
    }

    const nextNum = cur.roundNumber + 1;
    let sideA: TeamData[] = [];
    let sideB: TeamData[] = [];
    let title = '';
    let subtitle = '';
    let sideAName = '';
    let sideBName = '';

    if (survivors.length === 16) {
      sideA = survivors.filter((t) => t.division === 'North' || t.division === 'East');
      sideB = survivors.filter((t) => t.division === 'South' || t.division === 'West');
      const conf = survivors[0].conference;
      title = `ROUND 2: ${conf} CIVIL WAR (8 vs 8 + Minis)`;
      subtitle = `${conf} North & East betray ${conf} South & West! Mini-mascots pad squads to 11v11.`;
      sideAName = `${conf} N/E`;
      sideBName = `${conf} S/W`;
    } else if (survivors.length === 8) {
      const divs = Array.from(new Set(survivors.map((t) => t.division)));
      sideA = survivors.filter((t) => t.division === divs[0]);
      sideB = survivors.filter((t) => t.division === divs[1]);
      const conf = survivors[0].conference;
      title = `ROUND 3: DIVISION SHOWDOWN (4 vs 4 + Minis)`;
      subtitle = `${conf} ${divs[0]} vs ${conf} ${divs[1]} — backed by 7 mini-mascots per side!`;
      sideAName = `${conf} ${divs[0]}`;
      sideBName = `${conf} ${divs[1]}`;
    } else if (survivors.length === 4) {
      const shuf = shuffle(survivors);
      sideA = shuf.slice(0, 2);
      sideB = shuf.slice(2, 4);
      title = `ROUND 4: BETRAYAL SEMIFINALS (2 vs 2 + Minis)`;
      subtitle = 'Division rivals turn on each other with 9 mini-mascots each!';
      sideAName = `${sideA[0].id} & ${sideA[1].id}`;
      sideBName = `${sideB[0].id} & ${sideB[1].id}`;
    } else {
      sideA = [survivors[0]];
      sideB = [survivors[1]];
      title = `ROUND 5: THE SUPER BRAWL (1 vs 1 + 10 MINIS EACH!)`;
      subtitle = `${sideA[0].city} ${sideA[0].name} vs ${sideB[0].city} ${sideB[0].name} — armies of tiny clones collide!`;
      sideAName = sideA[0].name;
      sideBName = sideB[0].name;
    }

    const nextRound: GauntletRound = {
      roundNumber: nextNum,
      title,
      subtitle,
      sideAName,
      sideBName,
      sideAColor: sideA[0]?.primaryColor ?? '#00338D',
      sideBColor: sideB[0]?.primaryColor ?? '#A71930',
      sideATeams: sideA,
      sideBTeams: sideB,
    };

    this.rounds.push(nextRound);
    this.currentRoundIndex = this.rounds.length - 1;
    return { nextRound, champion: null };
  }
}

/** REAL NFL DIVISION-TO-SUPER-BRAWL BRACKET MANAGER */
export class DivisionBracketManager {
  public matches: BracketMatch[] = [];
  public champion: TeamData | null = null;
  public activeMatchId: string | null = null;

  public startNew(allTeams: TeamData[]) {
    this.matches = [];
    this.champion = null;
    this.activeMatchId = null;

    const divisions: { conf: Conference; div: Division }[] = [
      { conf: 'AFC', div: 'North' },
      { conf: 'AFC', div: 'East' },
      { conf: 'AFC', div: 'South' },
      { conf: 'AFC', div: 'West' },
      { conf: 'NFC', div: 'North' },
      { conf: 'NFC', div: 'East' },
      { conf: 'NFC', div: 'South' },
      { conf: 'NFC', div: 'West' },
    ];

    // Stage 1: 8 Division Championships (4-Way Division Grudge Matches!)
    for (const { conf, div } of divisions) {
      const divTeams = allTeams.filter((t) => t.conference === conf && t.division === div);
      this.matches.push({
        id: `div_${conf}_${div}`,
        stage: 'division',
        stageLabel: 'DIVISION CROWN',
        title: `${conf} ${div} Championship`,
        conference: conf,
        division: div,
        teams: divTeams,
      });
    }

    // Stage 2: 4 Divisional Playoff Games (populated once Division Champs are crowned)
    this.matches.push(
      { id: 'po_afc_1', stage: 'divisional', stageLabel: 'AFC DIVISIONAL', title: 'AFC North vs AFC East', conference: 'AFC', teams: [] },
      { id: 'po_afc_2', stage: 'divisional', stageLabel: 'AFC DIVISIONAL', title: 'AFC South vs AFC West', conference: 'AFC', teams: [] },
      { id: 'po_nfc_1', stage: 'divisional', stageLabel: 'NFC DIVISIONAL', title: 'NFC North vs NFC East', conference: 'NFC', teams: [] },
      { id: 'po_nfc_2', stage: 'divisional', stageLabel: 'NFC DIVISIONAL', title: 'NFC South vs NFC West', conference: 'NFC', teams: [] }
    );

    // Stage 3: 2 Conference Championships
    this.matches.push(
      { id: 'conf_afc', stage: 'conference', stageLabel: 'AFC CHAMPIONSHIP', title: 'AFC Title Game', conference: 'AFC', teams: [] },
      { id: 'conf_nfc', stage: 'conference', stageLabel: 'NFC CHAMPIONSHIP', title: 'NFC Title Game', conference: 'NFC', teams: [] }
    );

    // Stage 4: THE SUPER BRAWL
    this.matches.push({
      id: 'super_brawl',
      stage: 'superbrawl',
      stageLabel: 'THE SUPER BRAWL',
      title: 'SUPER BRAWL CHAMPIONSHIP',
      teams: [],
    });
  }

  public getMatch(id: string): BracketMatch | null {
    return this.matches.find((m) => m.id === id) ?? null;
  }

  public isMatchPlayable(m: BracketMatch): boolean {
    if (m.winner) return false;
    return m.stage === 'division' ? m.teams.length === 4 : m.teams.length === 2;
  }

  public getNextPlayableMatch(): BracketMatch | null {
    return this.matches.find((m) => this.isMatchPlayable(m)) ?? null;
  }

  public recordWinner(matchId: string, winner: TeamData, scoreSummary?: string) {
    const m = this.getMatch(matchId);
    if (!m) return;
    m.winner = winner;
    m.scoreSummary = scoreSummary;
    this.propagateBracket();
  }

  public quickSimMatch(matchId: string): TeamData | null {
    const m = this.getMatch(matchId);
    if (!m || !this.isMatchPlayable(m)) return null;
    // Balanced weighted random across all 6 stats + competitive match variance!
    const scored = m.teams.map((t) => {
      const sum =
        t.stats.STR.value +
        t.stats.DEX.value +
        t.stats.CON.value +
        t.stats.INT.value +
        t.stats.CHA.value +
        t.stats.CHAOS.value * 0.85;
      const roll = sum * 0.5 + Math.random() * (26 + t.stats.CHAOS.value * 0.9);
      return { team: t, roll };
    });
    scored.sort((a, b) => b.roll - a.roll);
    const winner = scored[0].team;
    const summary = m.stage === 'division' ? '21 pts • 4-Goal Plus Crown (Sim)' : `${14 + Math.floor(Math.random() * 21)} - ${7 + Math.floor(Math.random() * 14)} (Sim)`;
    this.recordWinner(matchId, winner, summary);
    return winner;
  }

  public simCurrentStage() {
    const firstOpen = this.getNextPlayableMatch();
    if (!firstOpen) return;
    const targetStage = firstOpen.stage;
    for (const m of this.matches) {
      if (m.stage === targetStage && this.isMatchPlayable(m)) {
        this.quickSimMatch(m.id);
      }
    }
  }

  private propagateBracket() {
    const getWin = (id: string) => this.getMatch(id)?.winner;

    const pairs: [string, string, string][] = [
      ['po_afc_1', 'div_AFC_North', 'div_AFC_East'],
      ['po_afc_2', 'div_AFC_South', 'div_AFC_West'],
      ['po_nfc_1', 'div_NFC_North', 'div_NFC_East'],
      ['po_nfc_2', 'div_NFC_South', 'div_NFC_West'],
      ['conf_afc', 'po_afc_1', 'po_afc_2'],
      ['conf_nfc', 'po_nfc_1', 'po_nfc_2'],
      ['super_brawl', 'conf_afc', 'conf_nfc'],
    ];

    for (const [targetId, srcA, srcB] of pairs) {
      const target = this.getMatch(targetId);
      if (!target) continue;
      const wA = getWin(srcA);
      const wB = getWin(srcB);
      const nextTeams: TeamData[] = [];
      if (wA) nextTeams.push(wA);
      if (wB) nextTeams.push(wB);
      target.teams = nextTeams;
    }

    const sb = this.getMatch('super_brawl');
    if (sb?.winner) {
      this.champion = sb.winner;
    }
  }
}
