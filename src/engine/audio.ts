import { AbilityPrimitive } from '../types';

type VoiceTone = 'deep' | 'gloomy' | 'hype' | 'wacky' | 'pa';
export type MusicMode = 'none' | 'gameplay' | 'victory';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  public muted = false;
  public musicMuted = false;
  public voiceMuted = false;
  public silentSim = false;
  public currentSpeed = 1;
  private lastPlayed = new Map<string, number>();
  private lastVoiceTime = 0;
  private cachedVoices: SpeechSynthesisVoice[] = [];

  // Built-in retro stadium arcade music sequencer
  private musicMode: MusicMode = 'none';
  private musicTimer: number | null = null;
  private musicStep = 0;
  private pendingFanfareTeam: string | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      if ('speechSynthesis' in window) {
        const load = () => {
          this.cachedVoices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith('en'));
        };
        load();
        window.speechSynthesis.addEventListener?.('voiceschanged', load);
      }

      // Auto-unlock Web Audio on the very first human click/tap/keypress anywhere in the page!
      const gestureUnlock = () => {
        this.unlock();
      };
      window.addEventListener('pointerdown', gestureUnlock, { passive: true });
      window.addEventListener('click', gestureUnlock, { passive: true });
      window.addEventListener('keydown', gestureUnlock, { passive: true });
    }
  }

  private ensureCtx(): AudioContext | null {
    if (this.muted || this.silentSim) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -10;
      comp.knee.value = 18;
      comp.ratio.value = 6;
      comp.attack.value = 0.005;
      comp.release.value = 0.15;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 2.4;
      this.masterGain.connect(comp);
      comp.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().then(() => {
        this.onCtxRunning();
      }).catch(() => {});
    }
    return this.ctx;
  }

  private getOutput(): AudioNode | null {
    const ctx = this.ensureCtx();
    if (!ctx) return null;
    return this.masterGain ?? ctx.destination;
  }

  private onCtxRunning() {
    if (this.pendingFanfareTeam && !this.muted && !this.silentSim) {
      const team = this.pendingFanfareTeam;
      this.pendingFanfareTeam = null;
      this.championshipFanfare(team);
    }
    if (this.musicMode !== 'none' && this.musicTimer === null) {
      this.startMusicLoop();
    }
  }

  public isAudioRunning(): boolean {
    return Boolean(this.ctx && this.ctx.state === 'running');
  }

  private throttle(key: string, minMs: number): boolean {
    const now = performance.now();
    const prev = this.lastPlayed.get(key) ?? 0;
    if (now - prev < minMs) return false;
    this.lastPlayed.set(key, now);
    return true;
  }

  public unlock() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().then(() => this.onCtxRunning()).catch(() => {});
    } else if (ctx.state === 'running') {
      this.onCtxRunning();
    }
  }

  public setMuted(m: boolean) {
    this.muted = m;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(m ? 0 : 2.4, this.ctx.currentTime);
    }
    if (m && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  public setMusicMode(mode: MusicMode) {
    if (this.musicMode === mode && (mode === 'none' || this.musicTimer !== null)) return;
    this.musicMode = mode;
    this.musicStep = 0;
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    if (mode !== 'none') {
      this.startMusicLoop();
    }
  }

  private startMusicLoop() {
    if (typeof window === 'undefined' || this.musicMode === 'none') return;
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    const stepMs = this.musicMode === 'victory' ? 210 : 230;
    this.musicTimer = window.setInterval(() => {
      if (this.muted || this.musicMuted || this.silentSim || this.musicMode === 'none') return;
      if (this.currentSpeed >= 10 && this.musicMode === 'gameplay') return;
      const ctx = this.ensureCtx();
      if (!ctx || ctx.state !== 'running') return;
      const out = this.getOutput();
      if (!out) return;
      this.playMusicStep(ctx, out, this.musicStep++);
    }, stepMs);
  }

  private playMusicStep(ctx: AudioContext, out: AudioNode, step: number) {
    const now = ctx.currentTime;
    const s = step % 16;

    if (this.musicMode === 'victory') {
      // Triumphant upbeat Championship celebration brass march!
      const bass = [130.81, 0, 196.0, 0, 174.61, 0, 196.0, 0, 220.0, 0, 196.0, 0, 174.61, 196.0, 130.81, 0];
      const lead = [523.25, 0, 659.25, 783.99, 1046.5, 0, 783.99, 0, 880.0, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 0];

      if (bass[s] > 0) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(bass[s], now);
        g.gain.setValueAtTime(0.055, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
        osc.connect(g);
        g.connect(out);
        osc.start(now);
        osc.stop(now + 0.2);
      }
      if (lead[s] > 0) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const filt = ctx.createBiquadFilter();
        filt.type = 'lowpass';
        filt.frequency.value = 2100;
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(lead[s], now);
        g.gain.setValueAtTime(0.032, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(filt);
        filt.connect(g);
        g.connect(out);
        osc.start(now);
        osc.stop(now + 0.19);
      }
      // Marching snare / kick groove
      if (s % 4 === 0) this.playDrumKick(ctx, out, now, 0.08);
      if (s % 4 === 2) this.playDrumHat(ctx, out, now, 0.035);
      return;
    }

    // Energetic Retro NFL Stadium Gameplay Groove (punchy bass + kick/hat + occasional stadium horn riff!)
    const bass = [98.0, 0, 98.0, 116.54, 130.81, 0, 116.54, 98.0, 87.31, 0, 87.31, 98.0, 116.54, 0, 130.81, 146.83];
    const stab = [392.0, 0, 0, 0, 466.16, 0, 523.25, 0, 0, 0, 392.0, 0, 587.33, 0, 523.25, 0];

    if (bass[s] > 0) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(bass[s], now);
      g.gain.setValueAtTime(0.048, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      osc.connect(g);
      g.connect(out);
      osc.start(now);
      osc.stop(now + 0.2);
    }
    if (stab[s] > 0) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const filt = ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.value = 1500;
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(stab[s], now);
      g.gain.setValueAtTime(0.02, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc.connect(filt);
      filt.connect(g);
      g.connect(out);
      osc.start(now);
      osc.stop(now + 0.18);
    }
    if (s % 4 === 0) this.playDrumKick(ctx, out, now, 0.07);
    if (s % 2 === 1) this.playDrumHat(ctx, out, now, 0.022);
  }

  private playDrumKick(ctx: AudioContext, out: AudioNode, now: number, vol: number) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(125, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.11);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(g);
    g.connect(out);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  private playDrumHat(ctx: AudioContext, out: AudioNode, now: number, vol: number) {
    const len = Math.floor(ctx.sampleRate * 0.035);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 6000;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
    src.connect(hp);
    hp.connect(g);
    g.connect(out);
    src.start(now);
  }

  private pickVoice(tone: VoiceTone): SpeechSynthesisVoice | null {
    if (this.cachedVoices.length === 0 && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.cachedVoices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith('en'));
    }
    if (this.cachedVoices.length === 0) return null;
    // Pick distinct available voices by tone when multiple exist
    const idx =
      tone === 'deep'
        ? 0
        : tone === 'hype'
          ? Math.min(1, this.cachedVoices.length - 1)
          : tone === 'gloomy'
            ? 0
            : tone === 'wacky'
              ? this.cachedVoices.length - 1
              : Math.floor(this.cachedVoices.length / 2);
    return this.cachedVoices[idx] ?? this.cachedVoices[0];
  }

  private toneIntroStab(tone: VoiceTone) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (tone === 'deep') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.12);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    } else if (tone === 'gloomy') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(293.66, now);
      osc.frequency.linearRampToValueAtTime(246.94, now + 0.18);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
    } else if (tone === 'hype') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(587.33, now + 0.04);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    } else if (tone === 'wacky') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(920, now + 0.09);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    }

    osc.connect(gain);
    gain.connect(this.masterGain ?? ctx.destination);
    osc.start(now);
    osc.stop(now + 0.21);
  }

  /** Multi-tone expressive arcade announcer! */
  public speakTone(text: string, tone: VoiceTone = 'pa', priority: 'high' | 'normal' = 'normal') {
    if (this.muted || this.voiceMuted || this.silentSim || this.currentSpeed >= 5) return;
    const now = performance.now();
    const minGap = priority === 'high' ? 400 : 1450;
    if (now - this.lastVoiceTime < minGap) return;
    this.lastVoiceTime = now;

    this.toneIntroStab(tone);

    const presets: Record<VoiceTone, { pitch: number; rate: number }> = {
      deep: { pitch: 0.42, rate: 1.02 },
      gloomy: { pitch: 0.56, rate: 0.86 },
      hype: { pitch: 1.26, rate: 1.32 },
      wacky: { pitch: 1.5, rate: 1.38 },
      pa: { pitch: 0.94, rate: 1.18 },
    };
    const { pitch, rate } = presets[tone];

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        if (priority === 'high') {
          window.speechSynthesis.cancel();
        } else if (window.speechSynthesis.speaking) {
          return;
        }
        const utter = new SpeechSynthesisUtterance(text);
        utter.rate = rate;
        utter.pitch = pitch;
        utter.volume = 0.82;
        const v = this.pickVoice(tone);
        if (v) utter.voice = v;
        window.speechSynthesis.speak(utter);
      } catch {
        // Fallback already covered by toneIntroStab
      }
    }
  }

  /** Backwards-compatible helper */
  public speakPixel(text: string, priority: 'high' | 'normal' = 'normal') {
    this.speakTone(text, priority === 'high' ? 'hype' : 'pa', priority);
  }

  /** Announces crazy abilities using a tone matching the move's vibe! */
  public announceAbility(abilityName: string, primitive?: AbilityPrimitive) {
    const clean = abilityName.replace(/\([^)]*\)/g, '').replace(/[^a-zA-Z0-9\s'-]/g, '').trim();
    if (!clean) return;
    let tone: VoiceTone = 'pa';
    if (primitive === 'cartoon_gore' || primitive === 'dash_slam' || primitive === 'illegal_cheap_shot' || primitive === 'rolling_hazard') tone = 'deep';
    else if (primitive === 'aura_debuff' || primitive === 'weather_global' || primitive === 'stat_reverse' || primitive === 'timed_backfire' || primitive === 'turf_crack') tone = 'gloomy';
    else if (primitive === 'annoying_chant' || primitive === 'big_head_mode' || primitive === 'self_buff' || primitive === 'barricade_wall') tone = 'hype';
    else if (primitive === 'flip_upside_down' || primitive === 'mass_teleport' || primitive === 'chaos_gamble' || primitive === 'wind_tunnel') tone = 'wacky';
    this.speakTone(clean, tone, 'normal');
  }

  public announceTeamChant(chant: string) {
    this.crowdCheer();
    this.speakTone(chant, 'hype', 'normal');
  }

  public announceFirstDown(isAwayTeam: boolean, teamName: string) {
    if (isAwayTeam) {
      this.crowdBoo();
      this.speakTone(`BOO! First down ${teamName}!`, 'gloomy', 'high');
    } else {
      this.crowdCheer();
      this.speakTone(`FIRST DOWN ${teamName}!`, 'hype', 'high');
    }
  }

  public announcePenalty(text: string) {
    this.crowdBoo();
    this.speakTone(`FLAG ON THE PLAY! ${text}`, 'pa', 'high');
  }

  public announceBlindRef() {
    this.crowdBoo();
    this.speakTone('No flag! The ref missed it!', 'wacky', 'normal');
  }

  /** Synthesized pink-ish stadium crowd roar! */
  public crowdCheer() {
    if (this.currentSpeed >= 10 || !this.throttle('cheer', 700)) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.65);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.sin((i / len) * Math.PI);
      d[i] = (Math.random() * 2 - 1) * env;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(920, now);
    filter.Q.value = 1.1;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.09, now);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain ?? ctx.destination);
    src.start(now);
  }

  /** Hostile stadium crowd BOO swell! */
  public crowdBoo() {
    if (this.currentSpeed >= 10 || !this.throttle('boo', 700)) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [165, 198, 224].forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.linearRampToValueAtTime(freq * 0.84, now + 0.55);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.025, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
      osc.connect(gain);
      gain.connect(this.masterGain ?? ctx.destination);
      osc.start(now);
      osc.stop(now + 0.6);
    });
  }

  /** Goofy retro disco synth arpeggio beat for the Weird Halftime Show! */
  public playHalftimeBeat(step: number) {
    if (this.currentSpeed >= 10 || !this.throttle('ht_beat', 220)) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bassNotes = [130.81, 164.81, 196.0, 220.0, 196.0, 164.81, 146.83, 196.0];
    const leadNotes = [523.25, 659.25, 587.33, 783.99, 659.25, 880.0, 783.99, 1046.5];
    const osc1 = ctx.createOscillator();
    const g1 = ctx.createGain();
    osc1.type = 'square';
    osc1.frequency.setValueAtTime(bassNotes[step % bassNotes.length], now);
    g1.gain.setValueAtTime(0.045, now);
    g1.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc1.connect(g1);
    g1.connect(this.masterGain ?? ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.19);

    const osc2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(leadNotes[step % leadNotes.length], now);
    g2.gain.setValueAtTime(0.04, now);
    g2.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc2.connect(g2);
    g2.connect(this.masterGain ?? ctx.destination);
    osc2.start(now);
    osc2.stop(now + 0.18);
  }

  public announceStart(word?: string) {
    if (!this.throttle('start', 450)) return;
    const ctx = this.ensureCtx();
    if (ctx && this.currentSpeed < 10) {
      const now = ctx.currentTime;
      [330, 440, 659].forEach((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const t = now + i * 0.04;
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.045, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
        osc.connect(gain);
        gain.connect(this.masterGain ?? ctx.destination);
        osc.start(t);
        osc.stop(t + 0.09);
      });
    }
    this.speakTone(word ?? (Math.random() < 0.5 ? 'HIKE!' : 'GO!'), 'hype', 'high');
  }

  public announcePileup() {
    this.speakTone('MASSIVE PILE UP!', 'deep', 'high');
  }

  public playDeadTone() {
    if (this.currentSpeed >= 10 || !this.throttle('dead', 350)) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(155, now + 0.16);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(this.masterGain ?? ctx.destination);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  public tackle() {
    if (this.currentSpeed >= 10 || !this.throttle('tackle', 120)) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.11);
    gain.gain.setValueAtTime(0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain);
    gain.connect(this.masterGain ?? ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  public ability(kind: 'zap' | 'boing' | 'flag' | 'heal' | 'boom' = 'zap') {
    if (this.currentSpeed >= 10 || !this.throttle(`ab_${kind}`, 140)) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (kind === 'boing') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(540, now + 0.14);
      gain.gain.setValueAtTime(0.075, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    } else if (kind === 'flag') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.setValueAtTime(840, now + 0.05);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    } else if (kind === 'heal') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(554, now + 0.05);
      osc.frequency.setValueAtTime(659, now + 0.1);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    } else if (kind === 'boom') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(115, now);
      osc.frequency.exponentialRampToValueAtTime(34, now + 0.22);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(360, now);
      osc.frequency.exponentialRampToValueAtTime(185, now + 0.11);
      gain.gain.setValueAtTime(0.065, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    }

    osc.connect(gain);
    gain.connect(this.masterGain ?? ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  public ko() {
    if (this.currentSpeed >= 10 || !this.throttle('ko', 150)) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(460, now);
    osc.frequency.exponentialRampToValueAtTime(105, now + 0.22);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(this.masterGain ?? ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  public sadTrombone() {
    if (this.currentSpeed >= 8 || !this.throttle('sad', 700)) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [311.13, 293.66, 277.18, 261.63].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      const t = now + idx * 0.15;
      osc.frequency.setValueAtTime(freq, t);
      if (idx === 3) osc.frequency.linearRampToValueAtTime(freq - 24, t + 0.28);
      const dur = idx === 3 ? 0.32 : 0.14;
      gain.gain.setValueAtTime(0.05, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(gain);
      gain.connect(this.masterGain ?? ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    });
  }

  public touchdown(teamName?: string) {
    if (!this.throttle('td', 900)) return;
    const ctx = this.ensureCtx();
    if (ctx && this.currentSpeed < 15) {
      const now = ctx.currentTime;
      [261.63, 329.63, 392.0, 523.25].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const t = now + i * 0.045;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.065, t + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.72);
        osc.connect(gain);
        gain.connect(this.masterGain ?? ctx.destination);
        osc.start(t);
        osc.stop(t + 0.75);
      });
    }
    this.speakTone(teamName ? `TOUCHDOWN ${teamName}!` : 'TOUCHDOWN!', 'hype', 'high');
  }

  public goreSplat() {
    if (this.currentSpeed >= 10 || !this.throttle('gore', 160)) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.12);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(620, now);
    filter.frequency.exponentialRampToValueAtTime(150, now + 0.12);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain ?? ctx.destination);
    noise.start(now);
  }

  public chantHorn() {
    if (this.currentSpeed >= 8 || !this.throttle('chant', 550)) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.13, 0.26].forEach((off, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(idx === 2 ? 392 : 293.66, now + off);
      gain.gain.setValueAtTime(0.05, now + off);
      gain.gain.exponentialRampToValueAtTime(0.001, now + off + (idx === 2 ? 0.22 : 0.1));
      osc.connect(gain);
      gain.connect(this.masterGain ?? ctx.destination);
      osc.start(now + off);
      osc.stop(now + off + 0.24);
    });
  }

  public teleportWhoosh() {
    if (this.currentSpeed >= 10 || !this.throttle('tp', 220)) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(1100, now + 0.11);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.22);
    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(this.masterGain ?? ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public bigHeadBoing() {
    if (this.currentSpeed >= 10 || !this.throttle('bighead', 260)) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.22);
    gain.gain.setValueAtTime(0.095, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(this.masterGain ?? ctx.destination);
    osc.start(now);
    osc.stop(now + 0.27);
  }

  public flipWhoosh() {
    if (this.currentSpeed >= 10 || !this.throttle('flip', 220)) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.16);
    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(this.masterGain ?? ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  public passThrow() {
    if (this.currentSpeed >= 10 || !this.throttle('pass', 180)) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.exponentialRampToValueAtTime(580, now + 0.1);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(gain);
    gain.connect(this.masterGain ?? ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  /** Grand Championship brass fanfare + fireworks + stadium crowd roar! */
  public championshipFanfare(teamName: string) {
    this.setMusicMode('victory');
    const ctx = this.ensureCtx();
    const out = this.getOutput();
    if (!ctx || !out) return;
    if (ctx.state === 'suspended') {
      // Queue fanfare so it fires the instant the user clicks/interacts!
      this.pendingFanfareTeam = teamName;
      return;
    }
    if (ctx && out) {
      const now = ctx.currentTime;
      // Triumphant brass trumpet melody: C5 -> E5 -> G5 -> C6! (with rich harmonic chord)
      const hits: { t: number; dur: number; notes: number[]; vol: number }[] = [
        { t: 0.0, dur: 0.18, notes: [523.25, 261.63], vol: 0.14 },
        { t: 0.17, dur: 0.18, notes: [659.25, 329.63], vol: 0.15 },
        { t: 0.34, dur: 0.18, notes: [783.99, 392.0], vol: 0.16 },
        { t: 0.52, dur: 0.22, notes: [659.25, 392.0], vol: 0.15 },
        { t: 0.72, dur: 1.25, notes: [523.25, 659.25, 783.99, 1046.5], vol: 0.18 },
      ];
      for (const h of hits) {
        for (const freq of h.notes) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, now + h.t);
          const filt = ctx.createBiquadFilter();
          filt.type = 'lowpass';
          filt.frequency.setValueAtTime(2400, now + h.t);
          gain.gain.setValueAtTime(0.001, now + h.t);
          gain.gain.linearRampToValueAtTime(h.vol / h.notes.length, now + h.t + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.001, now + h.t + h.dur);
          osc.connect(filt);
          filt.connect(gain);
          gain.connect(out);
          osc.start(now + h.t);
          osc.stop(now + h.t + h.dur + 0.03);
        }
      }

      // Celebratory fireworks crackle bursts
      [0.25, 0.65, 1.05, 1.45].forEach((delay) => {
        const len = Math.floor(ctx.sampleRate * 0.22);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2);
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1400 + Math.random() * 900, now + delay);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.14, now + delay);
        src.connect(bp);
        bp.connect(g);
        g.connect(out);
        src.start(now + delay);
      });

      // Sustained stadium crowd roar!
      const rLen = Math.floor(ctx.sampleRate * 2.0);
      const rBuf = ctx.createBuffer(1, rLen, ctx.sampleRate);
      const rd = rBuf.getChannelData(0);
      for (let i = 0; i < rLen; i++) {
        const env = Math.sin((i / rLen) * Math.PI);
        rd[i] = (Math.random() * 2 - 1) * env;
      }
      const rSrc = ctx.createBufferSource();
      rSrc.buffer = rBuf;
      const rFilt = ctx.createBiquadFilter();
      rFilt.type = 'bandpass';
      rFilt.frequency.setValueAtTime(980, now);
      rFilt.Q.value = 0.9;
      const rGain = ctx.createGain();
      rGain.gain.setValueAtTime(0.15, now);
      rSrc.connect(rFilt);
      rFilt.connect(rGain);
      rGain.connect(out);
      rSrc.start(now);
    }

    this.speakTone(`CHAMPIONS! The ${teamName}! Payson's Favorite Football team!`, 'hype', 'high');
  }
}

export const sound = new SoundEngine();
