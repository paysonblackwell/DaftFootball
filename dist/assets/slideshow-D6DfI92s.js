var L=Object.defineProperty;var I=(s,e,t)=>e in s?L(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var f=(s,e,t)=>I(s,typeof e!="symbol"?e+"":e,t);import{cz as N,cA as b,cv as F,ct as P}from"./players-BFf6UbN4.js";const y=N,S=F,D={aura_debuff:"AURA DEBUFF",self_buff:"SELF BUFF",projectile:"PROJECTILE",dash_slam:"DASH SLAM",summon_minions:"SUMMON",hazard_zone:"HAZARD ZONE",crowd_control:"CROWD CONTROL",steal_or_swap:"STEAL / SWAP",heal_or_shield:"HEAL / SHIELD",chaos_gamble:"CHAOS GAMBLE",weather_global:"WEATHER",timed_backfire:"BACKFIRE",flip_upside_down:"FLIP UPSIDE DOWN",stat_reverse:"STAT REVERSE",mass_teleport:"MASS TELEPORT",big_head_mode:"BIG HEAD MODE",cartoon_gore:"CARTOON GORE",annoying_chant:"ANNOYING CHANT",barricade_wall:"🧱 WALL",wind_tunnel:"🌪️ WIND TUNNEL",rolling_hazard:"🎳 ROLLING HAZARD",turf_crack:"⚡ TURF CRACK",illegal_cheap_shot:"🕶️ ILLEGAL HIT"};function x(s){const e=s.stats;return e.STR.value+e.DEX.value+e.CON.value+e.INT.value+e.CHA.value+e.CHAOS.value}function R(s){const e=s.stats;return e.STR.value+e.DEX.value+e.CON.value+e.INT.value+e.CHA.value}function w(s,e){const o=P(s,e,{tired:!1,head:0,arms:0,legs:0,dead:!1}).image;return o&&typeof o.toDataURL=="function"?o.toDataURL():b(s)}function k(s){const e=s.realRecords;return`${e.allTimeWins}-${e.allTimeLosses}${e.allTimeTies?`-${e.allTimeTies}`:""}`}function C(s){const e=s.realRecords;return`
    <div class="real-records-strip">
      <div class="real-record-card">
        <div class="real-record-label">📜 ALL-TIME NFL RECORD (SINCE ${e.firstSeason})</div>
        <div class="real-record-val">${k(s)} <span style="font-size:14px;color:#86efac;">(${e.allTimeWinPct})</span></div>
        <div class="real-record-sub">${e.allTimeWins} Wins • ${e.allTimeLosses} Losses${e.allTimeTies?` • ${e.allTimeTies} Ties`:""}</div>
      </div>
      <div class="real-record-card recent">
        <div class="real-record-label">📈 LAST 5 SEASONS AVG (2021–2025)</div>
        <div class="real-record-val">${e.last5AvgWins} W – ${e.last5AvgLosses} L <span style="font-size:13px;color:#7dd3fc;">/ yr</span></div>
        <div class="real-record-sub">5-Year Total: ${e.last5Wins}-${e.last5Losses}${e.last5Ties?`-${e.last5Ties}`:""}</div>
      </div>
    </div>
  `}function M(){const e=[...y].sort((a,c)=>x(c)-x(a)||R(c)-R(a)||c.stats.CHAOS.value-a.stats.CHAOS.value).slice(0,5),t=y.find(a=>a.id==="SEA"),o=e.some(a=>a.id==="SEA"),d=o?[...e.filter(a=>a.id!=="SEA"),t]:[...e,t],i={NYJ:{badge:"STAT LEADER #1 • 20/20 DELUSION ENGINE",verdict:"🧠 ROT REPORT: Scientifically tied for #1 purely because their Chaos stat broke the scale. 6.2 wins a year lately, literally funded by Band-Aids, plays inside a giant New Jersey HVAC unit, and has not seen a Super Bowl since the Apollo moon landing. Pure radioactive suffering."},CLE:{badge:"STAT LEADER #2 • 19 CON / 8 INT CAVEMAN",verdict:"🧠 ROT REPORT: Built like a goblin who eats drywall for breakfast and somehow survives 38 starting QBs. Logo is literally an empty helmet, an opossum saved their morale in 2018, and their 5-year avg is 6.8–10.2. Unkillable brain-damaged cockroach energy."},LV:{badge:"STAT LEADER #3 • 3 AM VEGAS FELONY SPEEDRUN",verdict:'🧠 ROT REPORT: Almost named the "Oakland Señors," fled 4 cities like an unpaid landlord, billionaire owner drives a 1997 Dodge Caravan 400 miles for a $20 bowl cut, and coaches caught their #1 pick with a blank DVD. Negative impulse control, infinite menace.'},PHI:{badge:"STAT LEADER #4 • CRISCO POLE APEX PREDATORS",verdict:"🧠 ROT REPORT: 11.8 wins a year lately AND 20/20 Chaos?? Actually terrifying. Cops literally lube downtown lampposts with Crisco whenever they win, Saquon jumped backwards over a grown man, and A.J. Brown reads self-help books mid-game. Certified public hazard."},SEA:{badge:o?"STAT LEADER #5 + LOCAL FAVORITE ⭐":"LOCAL FAVORITE #6 ⭐ (ZERO SHAME BIAS)",verdict:"☕🌧️ ROT REPORT: Hometown favorite! Named after a bird that LITERALLY DOES NOT EXIST, 9.8–7.2 average (just good enough to give you hope then shatter your spine), $9 oat-milk espresso, 9 months of seasonal depression, 1-yard-line eternal PTSD, and Sam Darnold seeing shadow demons on 3rd down."}};return d.map((a,c)=>{const m=i[a.id]??{badge:`STAT LEADER #${c+1} • CERTIFIED MENACE`,verdict:`🧠 ROT REPORT: ${a.mascotName} rolled up with ${x(a)}/120 stats and zero regard for human safety.`},h=a.id==="SEA"?o?"TOP 5 STAT LEADER (#5) • LOCAL FAVORITE ⭐":"BONUS #6 • LOCAL FAVORITE ⭐":`TOP 5 STAT LEADER (#${c+1} OF 32)`,l=a.insaneFacts.slice(0,4),n=(S[a.id]??[]).slice(0,3),p=n[0]?`⭐ PLAYER LORE — ${n[0].name} (#${n[0].number}, ${n[0].position}): ${n[0].bio}`:"";return{team:a,badge:m.badge,rankLabel:h,verdict:m.verdict,spotlightFacts:[...l,...p?[p]:[]]}})}const O=M(),g=[{id:"intro",render:()=>{const s=y.find(e=>e.id==="SEA");return`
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
            <img src="${b(s)}" style="width:128px;height:128px;margin:14px auto 4px;display:block;filter:drop-shadow(0 8px 14px rgba(0,0,0,0.65));" />
            <div style="font-size:12px;color:#fde68a;font-weight:700;">
              32 Unhinged Creatures • 320 Real 2026 Players • Real NFL W-L Data • Zero OSHA Compliance
            </div>
          </div>
        </div>
      `}},{id:"mascots",render:()=>`
      <div class="eyebrow">👹 CLICK ANY CREATURE TO ENLARGE + REVEAL ITS CURSED HISTORY & WEIRD FACTS</div>
      <div class="slide-title" style="font-size:clamp(32px,4.2vw,52px);">ALL 32 SLEEP PARALYSIS DEMONS OF D.A.F.T.</div>
      <div class="slide-sub" style="margin-top:4px;font-size:14.5px;">
        My AI slave workers hand-baked all 32 of these deranged SVG abominations. <b>Click any mascot below</b> to inspect their giant face, real NFL record, cursed origin story, and weirdest lore.
      </div>
      <div class="mascot-wall">
        ${y.map(s=>`
          <div class="mascot-tile" data-inspect-team="${s.id}" style="border-color:${s.primaryColor}88;" title="Click to inspect ${s.city} ${s.name} (${s.mascotName})">
            <img src="${b(s)}" alt="${s.mascotName}" />
            <div class="m-id">${s.id}</div>
            <div class="m-name">${s.mascotName}</div>
          </div>
        `).join("")}
      </div>
    `},...O.map(s=>({id:`team_${s.team.id}`,render:()=>{const e=s.team,t=x(e),o=(S[e.id]??[]).slice(0,6),d=["STR","DEX","CON","INT","CHA","CHAOS"];return`
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div class="eyebrow" style="background:${e.primaryColor}44;border-color:${e.secondaryColor||"#facc15"};color:#fde047;">
            📊 ${s.rankLabel} • D.A.F.T. RATING: ${t}/120
          </div>
          <div style="font-family:'Chakra Petch';font-size:13px;font-weight:800;color:#fb923c;">
            ${s.badge}
          </div>
        </div>

        <div class="slide-title" style="color:${e.secondaryColor==="#000000"?"#facc15":"#ffffff"};text-shadow:0 4px 0 #000, 0 0 26px ${e.primaryColor};">
          ${e.city.toUpperCase()} ${e.name.toUpperCase()}
        </div>

        <div class="team-slide-layout">
          <div class="team-avatar-panel" style="border-color:${e.secondaryColor||"#facc15"};background:radial-gradient(circle at 50% 25%, ${e.primaryColor}88, rgba(9,15,29,0.92) 78%);">
            <img class="team-mascot-hero" src="${b(e)}" alt="${e.mascotName}" style="width:155px;height:155px;" />
            <div style="font-family:'Bangers';font-size:25px;letter-spacing:1px;color:#fde047;">${e.mascotName}</div>
            <div style="font-size:11px;color:#cbd5e1;margin-top:2px;">🏟️ ${e.stadiumName} • ${e.conference} ${e.division}</div>
            <div style="font-size:10.5px;color:#93c5fd;margin-top:3px;font-weight:700;">📣 "${e.easyChant}"</div>
            <div style="font-family:'Chakra Petch';font-size:10.5px;font-weight:800;color:#fde047;margin-top:10px;letter-spacing:0.6px;">
              👇 CLICK ANY PLAYER FOR STATS &amp; MOVES:
            </div>
            <div class="player-avatars-row">
              ${o.map((i,a)=>`
                <div class="player-mini-card ${i.uniqueMove?"has-unique":""}" data-inspect-player="${e.id}:${a}" title="Click to inspect ${i.name} (#${i.number} ${i.position})">
                  <img src="${w(e,i)}" alt="${i.name}" />
                  <span>${i.uniqueMove?"⭐":""}#${i.number} ${i.name.split(" ").slice(-1)[0]}</span>
                </div>
              `).join("")}
            </div>
          </div>

          <div>
            ${C(e)}

            <div class="stat-bars-grid">
              ${d.map(i=>{const a=e.stats[i].value,c=Math.round(a/20*100);return`
                  <div class="stat-pill-box" title="${e.stats[i].reason}">
                    <div class="stat-pill-top">
                      <span>${i}</span>
                      <span style="color:${i==="CHAOS"?"#fb923c":"#fde047"}">${a}/20</span>
                    </div>
                    <div class="stat-bar-track">
                      <div class="stat-bar-fill ${i==="CHAOS"?"chaos":""}" style="width:${c}%"></div>
                    </div>
                  </div>
                `}).join("")}
            </div>

            <div style="font-family:'Chakra Petch';font-size:12.5px;font-weight:800;color:#38bdf8;margin-bottom:8px;letter-spacing:0.8px;">
              🤯 UNHINGED FRANCHISE & PLAYER EVIDENCE:
            </div>
            <ul class="unhinged-facts-list">
              ${s.spotlightFacts.map(i=>`<li style="border-left-color:${e.secondaryColor||"#facc15"}">${i}</li>`).join("")}
            </ul>

            <div class="genz-verdict">${s.verdict}</div>
          </div>
        </div>
      `}})),{id:"deepfried_finale",isDeepfried:!0,render:()=>`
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
            ${O.map(e=>e.team).map(e=>`
              <div class="df-mascot-wrap">
                <img src="${b(e)}" alt="${e.name}" />
                <span class="df-lens-flare">👁️🔥👁️</span>
              </div>
            `).join("")}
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
      `}];class H{constructor(){f(this,"root");f(this,"idx",0);f(this,"isFullscreen",!1);f(this,"inspectedTeam",null);f(this,"inspectedFactIdx",0);f(this,"inspectedPlayer",null);this.root=document.getElementById("deck-root"),this.isFullscreen=this.checkIsFullscreen();const e=()=>{const t=this.checkIsFullscreen();t!==this.isFullscreen&&(this.isFullscreen=t,this.render())};document.addEventListener("fullscreenchange",e),window.addEventListener("resize",e),window.addEventListener("keydown",t=>{if(this.inspectedTeam||this.inspectedPlayer){t.code==="Escape"&&(t.preventDefault(),this.inspectedTeam=null,this.inspectedPlayer=null,this.render());return}t.code==="ArrowRight"||t.code==="Space"||t.code==="Enter"?(t.preventDefault(),this.go(this.idx+1)):t.code==="ArrowLeft"||t.code==="Backspace"?(t.preventDefault(),this.go(this.idx-1)):t.code==="KeyF"&&(t.preventDefault(),this.toggleFullscreen())}),this.render()}checkIsFullscreen(){return!!(document.fullscreenElement||window.innerHeight>=window.screen.height-4&&window.innerWidth>=window.screen.width-4)}go(e){const t=Math.max(0,Math.min(g.length-1,e));t!==this.idx&&(this.idx=t,this.inspectedTeam=null,this.inspectedPlayer=null,this.render())}toggleFullscreen(){var e,t,o;document.fullscreenElement?(o=document.exitFullscreen)==null||o.call(document).catch(()=>{}):(t=(e=document.documentElement).requestFullscreen)==null||t.call(e).catch(()=>{})}renderMascotPopup(e){const t=e.insaneFacts.length>0?e.insaneFacts:[e.originStory],o=t.filter(c=>c!==e.originStory&&c!==e.fundingFact),d=o.length>0?o:t,i=d[this.inspectedFactIdx%d.length],a=x(e);return`
      <div class="mascot-modal-backdrop" id="mascot-modal-backdrop">
        <div class="mascot-modal-card" style="border-color:${e.secondaryColor||"#facc15"};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap;">
            <div>
              <div style="font-family:'Chakra Petch';font-size:12px;font-weight:800;color:#fb923c;letter-spacing:1.2px;">
                ${e.conference} ${e.division.toUpperCase()} • 🏟️ ${e.stadiumName.toUpperCase()} • D.A.F.T. STATS: ${a}/120
              </div>
              <div style="font-family:'Bangers';font-size:42px;letter-spacing:1.5px;color:#facc15;text-shadow:0 3px 0 #000;">
                ${e.city.toUpperCase()} ${e.name.toUpperCase()} — "${e.mascotName}"
              </div>
            </div>
            <button class="nav-btn" id="btn-close-mascot-modal" style="border-color:#f87171;color:#fca5a5;">✕ Close (Esc)</button>
          </div>

          <div class="mascot-modal-grid">
            <div style="text-align:center;background:radial-gradient(circle at 50% 40%, ${e.primaryColor}99, rgba(9,15,29,0.92) 78%);border:2px solid ${e.primaryColor};border-radius:18px;padding:14px;">
              <img class="mascot-modal-img" src="${b(e)}" alt="${e.mascotName}" />
              <div style="font-family:'Bangers';font-size:26px;color:#fde047;margin-top:4px;">${e.mascotName}</div>
              <div style="font-size:12px;color:#93c5fd;font-weight:700;margin-top:2px;">📣 "${e.easyChant}"</div>
            </div>

            <div>
              ${C(e)}

              <div class="mascot-modal-box" style="border-left-color:#38bdf8;">
                <h4>📜 FRANCHISE HISTORY & ORIGIN</h4>
                <p>${e.originStory}</p>
                <p style="margin-top:6px;color:#cbd5e1;font-size:12.5px;"><b>💰 Funding / Ownership:</b> ${e.fundingFact}</p>
              </div>

              <div class="mascot-modal-box" style="border-left-color:#ff7a00;background:rgba(255,122,0,0.1);">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
                  <h4 style="color:#fb923c;margin:0;">🤯 WEIRD / UNHINGED FACT (${this.inspectedFactIdx%d.length+1}/${d.length})</h4>
                  ${d.length>1?'<button class="nav-btn" id="btn-next-weird-fact" style="padding:3px 10px;font-size:11px;">🎲 Next Weird Fact</button>':""}
                </div>
                <p style="font-weight:600;color:#fff;">${i}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `}renderPlayerPopup(e,t,o){const d=o===0,i=e.stats.CON.value,a=e.stats.DEX.value,c=e.stats.STR.value,m=Math.round(d?170+i*4.2:64+i*2),E=((d?5.5:5.9)+a*.13).toFixed(1),h=d?Math.round(10+c*.52):7,l=Math.round((.14+a/20*.3)*100),n=e.abilities.slice(0,t.uniqueMove?3:4),p=[...t.uniqueMove?[{ab:t.uniqueMove,isSig:!0}]:[],...n.map(r=>({ab:r,isSig:!1}))],T=["STR","DEX","CON","INT","CHA","CHAOS"],u=e.insaneFacts[(o+2)%e.insaneFacts.length]??e.originStory,v=t.likeness,$=v?`Build: ${v.build.toUpperCase()} • Hair: ${v.hairStyle} • Gear: ${v.accessory!=="none"?v.accessory:"raw dogging it"}`:"";return`
      <div class="mascot-modal-backdrop" id="player-modal-backdrop">
        <div class="mascot-modal-card" style="border-color:${e.secondaryColor||"#facc15"};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap;">
            <div>
              <div style="font-family:'Chakra Petch';font-size:12px;font-weight:800;color:#fb923c;letter-spacing:1.2px;">
                ${e.city.toUpperCase()} ${e.name.toUpperCase()} • ${t.position} • ${d?"⭐ STAR CAPTAIN":"🏈 STARTING SQUAD"}
              </div>
              <div style="font-family:'Bangers';font-size:44px;letter-spacing:1.5px;color:#facc15;text-shadow:0 3px 0 #000;">
                #${t.number} ${t.name.toUpperCase()}
              </div>
            </div>
            <button class="nav-btn" id="btn-close-player-modal" style="border-color:#f87171;color:#fca5a5;">✕ Close (Esc)</button>
          </div>

          <div class="mascot-modal-grid">
            <div style="text-align:center;background:radial-gradient(circle at 50% 35%, ${e.primaryColor}99, rgba(9,15,29,0.92) 78%);border:2px solid ${e.primaryColor};border-radius:18px;padding:14px;">
              <img class="mascot-modal-img" src="${w(e,t)}" alt="${t.name}" style="width:215px;height:215px;" />
              <div style="font-family:'Bangers';font-size:26px;color:#fde047;margin-top:4px;">${t.name} (#${t.number})</div>
              <div style="font-size:11.5px;color:#cbd5e1;font-weight:700;margin-top:3px;">${t.position} • ${e.id}</div>
              ${$?`<div style="font-size:10.5px;color:#93c5fd;margin-top:5px;">${$}</div>`:""}
            </div>

            <div>
              <div class="player-combat-stats">
                <div class="player-stat-chip">
                  <div class="ps-lbl">MAX HP</div>
                  <div class="ps-val" style="color:#4ade80;">${m}</div>
                </div>
                <div class="player-stat-chip">
                  <div class="ps-lbl">SPEED</div>
                  <div class="ps-val" style="color:#38bdf8;">${E}</div>
                </div>
                <div class="player-stat-chip">
                  <div class="ps-lbl">HIT PWR</div>
                  <div class="ps-val" style="color:#fb923c;">${h}</div>
                </div>
                <div class="player-stat-chip">
                  <div class="ps-lbl">EVASION</div>
                  <div class="ps-val">${l}%</div>
                </div>
              </div>

              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
                ${T.map(r=>`<span style="font-family:'Chakra Petch';font-size:11px;font-weight:800;padding:3px 8px;border-radius:6px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.14);color:${r==="CHAOS"?"#fb923c":"#fde047"};">${r} ${e.stats[r].value}/20</span>`).join("")}
              </div>

              <div class="mascot-modal-box" style="border-left-color:#38bdf8;">
                <h4>📋 PLAYER SCOUTING REPORT &amp; TEAM LORE</h4>
                <p style="font-weight:700;color:#ffffff;">${t.bio}</p>
                <p style="margin-top:5px;font-size:12.5px;color:#cbd5e1;"><b>🤯 Bonus Team Fact:</b> ${u}</p>
              </div>

              <div style="font-family:'Chakra Petch';font-size:12px;font-weight:800;color:#fb923c;margin-bottom:6px;letter-spacing:0.6px;">
                💥 IN-GAME MOVES &amp; ABILITIES (${p.length}):
              </div>
              <div class="player-moves-list">
                ${p.map(({ab:r,isSig:A})=>`
                  <div class="player-move-card ${A?"signature":""}" style="${A?"":`border-left-color:${r.tintColor??e.primaryColor}`}">
                    <div class="player-move-head">
                      <span>${A?"⭐ SIGNATURE: ":""}${r.name}</span>
                      <span class="player-move-tag">${D[r.primitive]} • ${r.damage?`${r.damage} DMG • `:""}${r.cooldown}s CD</span>
                    </div>
                    <div style="font-size:11.5px;color:#ffffff;font-style:italic;margin:3px 0 2px;">"${r.callout}"</div>
                    <div style="font-size:11px;color:#cbd5e1;line-height:1.35;">${r.fact}</div>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        </div>
      </div>
    `}render(){var o,d,i,a,c,m,E,h;const e=g[this.idx],t=(this.idx+1)/g.length*100;this.root.innerHTML=`
      <div class="deck-shell ${e.isDeepfried?"deepfried-shell":""}">
        <div class="deck-progress-track">
          <div class="deck-progress-fill" style="width:${t}%"></div>
        </div>

        ${this.isFullscreen?"":'<button class="deck-fs-pill" id="btn-deck-fs" title="Enter Fullscreen (Hotkey: F)">⛶ Fullscreen</button>'}

        <div class="slide-stage">
          <div class="slide-frame ${e.isDeepfried?"deepfried-frame":""}">
            ${e.render()}
          </div>
        </div>

        ${this.inspectedTeam?this.renderMascotPopup(this.inspectedTeam):""}
        ${this.inspectedPlayer?this.renderPlayerPopup(this.inspectedPlayer.team,this.inspectedPlayer.player,this.inspectedPlayer.slotIdx):""}

        <div class="deck-nav">
          <button class="nav-btn" id="btn-prev" ${this.idx===0?"disabled":""}>◀ Prev</button>
          <div class="slide-dots">
            ${g.map((l,n)=>`<button class="slide-dot ${n===this.idx?"active":""}" data-go="${n}" title="Slide ${n+1}: ${l.id}"></button>`).join("")}
          </div>
          <span class="slide-counter">${this.idx+1} / ${g.length}</span>
          <button class="nav-btn primary" id="btn-next" ${this.idx===g.length-1?"disabled":""}>Next ▶</button>
          <a class="nav-btn" href="./index.html?mode=bracket" style="border-color:#fb923c;color:#fdba74;">🏈 Play D.A.F.T.</a>
        </div>
      </div>
    `,(o=document.getElementById("btn-prev"))==null||o.addEventListener("click",()=>this.go(this.idx-1)),(d=document.getElementById("btn-next"))==null||d.addEventListener("click",()=>this.go(this.idx+1)),(i=document.getElementById("btn-deck-fs"))==null||i.addEventListener("click",()=>this.toggleFullscreen()),document.querySelectorAll("[data-go]").forEach(l=>{l.addEventListener("click",()=>{const n=parseInt(l.dataset.go??"0",10);this.go(n)})}),document.querySelectorAll("[data-inspect-team]").forEach(l=>{l.addEventListener("click",()=>{const n=l.dataset.inspectTeam,p=y.find(T=>T.id===n)??null;p&&(this.inspectedTeam=p,this.inspectedFactIdx=0,this.render())})}),document.querySelectorAll("[data-inspect-player]").forEach(l=>{l.addEventListener("click",()=>{const n=l.dataset.inspectPlayer??"",[p,T]=n.split(":"),u=y.find(A=>A.id===p),v=parseInt(T??"0",10),r=(u?S[u.id]??[]:[])[v];u&&r&&(this.inspectedPlayer={team:u,player:r,slotIdx:v},this.render())})}),(a=document.getElementById("btn-close-mascot-modal"))==null||a.addEventListener("click",()=>{this.inspectedTeam=null,this.render()}),(c=document.getElementById("mascot-modal-backdrop"))==null||c.addEventListener("click",l=>{l.target===l.currentTarget&&(this.inspectedTeam=null,this.render())}),(m=document.getElementById("btn-close-player-modal"))==null||m.addEventListener("click",()=>{this.inspectedPlayer=null,this.render()}),(E=document.getElementById("player-modal-backdrop"))==null||E.addEventListener("click",l=>{l.target===l.currentTarget&&(this.inspectedPlayer=null,this.render())}),(h=document.getElementById("btn-next-weird-fact"))==null||h.addEventListener("click",()=>{this.inspectedFactIdx++,this.render()})}}new H;
