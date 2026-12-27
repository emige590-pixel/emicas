// ==================== NAIPE PLAYABLE CASINO TABLE ENGINE ====================
// Supports real playable matches for:
// 1) Truco Paulista (Manilha Variável pelo Vira + Pedir Truco/6/9/12 + Melhor de 3 rodadas até 12 tentos)
// 2) Truco Mineiro (Manilhas Fixas: 4♣ Zap, 7♥, A♠, 7♦ + Pedir Truco/6/9/12 até 12 tentos)
// 3) Cacheta (9 cartas + Vira/Curinga + Comprar Monte/Lixo + Descartar + Detector real de Trincas/Sequências + Bater!)
// 4) Dominó (28 peças reais + Encaixe nas duas pontas + Comprar do Dorme + Passar + Bater!)

(function () {
  const SUITS = [
    { id: 'diamonds', sym: '♦', color: 'red', trucoOrder: 1 },
    { id: 'spades', sym: '♠', color: 'black', trucoOrder: 2 },
    { id: 'hearts', sym: '♥', color: 'red', trucoOrder: 3 },
    { id: 'clubs', sym: '♣', color: 'black', trucoOrder: 4 }
  ];

  const TRUCO_RANKS = ['4', '5', '6', '7', 'Q', 'J', 'K', 'A', '2', '3'];
  const CACHETA_RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  const OPPONENT_POOL = ['bruno1514', 'ibinhoo', 'luiszarbim', 'breguinha', 'ReiDoZap_SP', 'Mineiro7Copas'];

  let audioCtx = null;
  function playSfx(type) {
    if (window.__naipeState && !window.__naipeState.tableSounds) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      const now = audioCtx.currentTime;

      if (type === 'card') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(120, now + 0.06);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.start(now);
        osc.stop(now + 0.07);
      } else if (type === 'truco') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(330, now);
        osc.frequency.setValueAtTime(440, now + 0.08);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.22);
      } else if (type === 'win') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.09);
        osc.frequency.setValueAtTime(783.99, now + 0.18);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        osc.start(now);
        osc.stop(now + 0.36);
      }
    } catch (_) {}
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildCheckeredBackHtml(extraCls = '') {
    return `
      <div class="tc-card-back ${extraCls}" aria-label="Carta virada">
        <svg class="tc-card-back-svg" viewBox="0 0 88 124" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <pattern id="tcCheckPat" width="12" height="12" patternUnits="userSpaceOnUse">
              <rect width="12" height="12" fill="#0B3089" />
              <polygon points="6,0 12,6 6,12 0,6" fill="#ECE3CD" />
              <circle cx="6" cy="6" r="1.3" fill="#0B3089" />
            </pattern>
          </defs>
          <rect x="0.8" y="0.8" width="86.4" height="122.4" rx="8" fill="#EFE6D0" stroke="#0B2568" stroke-width="1.2" />
          <rect x="5" y="5" width="78" height="114" rx="5" fill="url(#tcCheckPat)" stroke="#0A2772" stroke-width="1.4" />
          <rect x="8.5" y="8.5" width="71" height="107" rx="3.5" fill="none" stroke="#EFE6D0" stroke-width="1.1" />
          <circle cx="44" cy="62" r="18.5" fill="#092164" stroke="#EFE6D0" stroke-width="1.5" />
          <circle cx="44" cy="62" r="15.2" fill="none" stroke="#EFE6D0" stroke-width="1.1" stroke-dasharray="2.1 2.1" />
          <text x="43.5" y="68.5" text-anchor="middle" fill="#F5ECD8" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="20">N</text>
        </svg>
      </div>
    `;
  }

  function buildCardHtml(card, opts = {}) {
    if (!card) return '';
    if (card.isFaceDown) {
      return buildCheckeredBackHtml(opts.small ? 'small-back' : '');
    }
    const {
      interactive = false,
      small = false,
      selected = false,
      dataIdx = '',
      labelTag = '',
      trucoLarge = false,
      showManilhaBadge = false,
      extraCls = ''
    } = opts;

    const isCourt = card.rank === 'K' || card.rank === 'Q' || card.rank === 'J';
    const classes = [
      'playing-card',
      trucoLarge ? 'tc-authentic-card' : '',
      card.color,
      interactive ? 'interactive' : '',
      small ? 'small-card' : '',
      selected ? 'selected' : '',
      card.isManilha ? 'manilha' : '',
      extraCls
    ].filter(Boolean).join(' ');

    if (trucoLarge) {
      const suitSvgPath = (() => {
        if (card.suitId === 'diamonds' || card.sym === '♦') {
          return '<polygon points="12,1.4 21.6,12 12,22.6 2.4,12" fill="currentColor" />';
        }
        if (card.suitId === 'hearts' || card.sym === '♥') {
          return '<path d="M12 21.6C10.5 20.1 2.2 13.7 2.2 8.1C2.2 4.7 4.8 2.4 7.7 2.4C9.7 2.4 11.2 3.5 12 5.1C12.8 3.5 14.3 2.4 16.3 2.4C19.2 2.4 21.8 4.7 21.8 8.1C21.8 13.7 13.5 20.1 12 21.6Z" fill="currentColor" />';
        }
        if (card.suitId === 'spades' || card.sym === '♠') {
          return '<path d="M12 1.8C8.6 6.4 2.6 10.1 2.6 14.5C2.6 17.5 4.9 19.3 7.4 19.3C9.1 19.3 10.4 18.4 11.1 17.3L9.3 22.2H14.7L12.9 17.3C13.6 18.4 14.9 19.3 16.6 19.3C19.1 19.3 21.4 17.5 21.4 14.5C21.4 10.1 15.4 6.4 12 1.8Z" fill="currentColor" />';
        }
        return '<path d="M12 2.2C9.5 2.2 7.6 4.1 7.6 6.5C7.6 7.8 8.2 9 9.1 9.8C8.5 9.6 7.8 9.4 7 9.4C4.5 9.4 2.5 11.4 2.5 13.9C2.5 16.4 4.5 18.4 7 18.4C8.8 18.4 10.3 17.4 11 15.9L9.3 22.2H14.7L13 15.9C13.7 17.4 15.2 18.4 17 18.4C19.5 18.4 21.5 16.4 21.5 13.9C21.5 11.4 19.5 9.4 17 9.4C16.2 9.4 15.5 9.6 14.9 9.8C15.8 9 16.4 7.8 16.4 6.5C16.4 4.1 14.5 2.2 12 2.2Z" fill="currentColor" />';
      })();

      const mPill = (showManilhaBadge && card.isManilha)
        ? `<span class="tc-manilha-crown-pill">Manilha</span>`
        : '';
      const lowerArt = isCourt
        ? `<img src="/court-${card.rank.toLowerCase()}.png" alt="" class="tc-court-portrait" />`
        : `
          <svg class="tc-watermark-suit-svg" viewBox="0 0 24 24" aria-hidden="true">${suitSvgPath}</svg>
          <span class="tc-big-bot-rank">${card.rank}</span>
        `;
      return `
        <div class="${classes}" ${dataIdx !== '' ? `data-card-idx="${dataIdx}"` : ''}>
          ${mPill}
          <div class="tc-top-index">
            <span class="tc-idx-rank">${card.rank}</span>
            <svg class="tc-idx-suit-svg" viewBox="0 0 24 24" aria-hidden="true">${suitSvgPath}</svg>
          </div>
          ${lowerArt}
        </div>
      `;
    }

    const tagHtml = labelTag
      ? `<span class="pc-manilha-tag">${labelTag}</span>`
      : (card.isManilha ? `<span class="pc-manilha-tag">${card.manilhaName || 'MANILHA'}</span>` : '');

    return `
      <div class="${classes}" ${dataIdx !== '' ? `data-card-idx="${dataIdx}"` : ''}>
        ${tagHtml}
        <div class="pc-corner">
          <span class="pc-rank">${card.rank}</span>
          <span class="pc-suit-sm">${card.sym}</span>
        </div>
        <span class="pc-center-suit">${card.sym}</span>
        <div class="pc-corner bot">
          <span class="pc-rank">${card.rank}</span>
          <span class="pc-suit-sm">${card.sym}</span>
        </div>
      </div>
    `;
  }

  // ==================== MAIN ENGINE CONTROLLER ====================
  let overlayEl = null;
  let session = null;

  function ensureOverlay() {
    if (overlayEl) return overlayEl;
    overlayEl = document.createElement('div');
    overlayEl.id = 'liveGameTableOverlay';
    overlayEl.className = 'game-table-overlay hidden';
    document.body.appendChild(overlayEl);
    return overlayEl;
  }

  function closeTable() {
    clearDominoTimers();
    if (!overlayEl) return;
    overlayEl.classList.add('hidden');
    overlayEl.innerHTML = '';
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    session = null;
  }

  function normalizeBotWinRate(val) {
    const num = Number(val);
    if (!Number.isFinite(num)) return 100;
    return Math.max(0, Math.min(100, num));
  }

  function pickTrucoSlicesForBotWin(shuffled) {
    const sortedDesc = shuffled.slice().sort((a, b) => b.power - a.power);
    const topStrongPool = shuffle(sortedDesc.slice(0, 6));
    const oppSlice = topStrongPool.slice(0, 3);
    const minOppPower = Math.min(...oppSlice.map((c) => c.power));
    const weakerPool = sortedDesc.filter((c) => !oppSlice.includes(c) && c.power < minOppPower);
    const naturalPlayerPool = shuffle(weakerPool.slice(0, Math.min(14, weakerPool.length)));
    const youSlice = naturalPlayerPool.length >= 3 ? naturalPlayerPool.slice(0, 3) : shuffled.slice(0, 3);
    return { youSlice, oppSlice };
  }

  function setSessionBotWinRate(ratePct) {
    if (!session || session.finished) return;
    const rate = normalizeBotWinRate(ratePct);
    const wasMustWin = Boolean(session.botMustWin);
    session.botWinRatePct = rate;
    session.botMustWin = rate >= 100 ? true : (rate <= 0 ? false : Math.random() * 100 < rate);
    if (!wasMustWin && session.botMustWin && session.truco && session.truco.dealingPhase !== 'done' && session.truco.deckShuffled) {
      const { youSlice, oppSlice } = pickTrucoSlicesForBotWin(session.truco.deckShuffled);
      session.truco.youHand = youSlice;
      session.truco.oppHand = oppSlice;
      session.truco.dealtYouCards = youSlice.slice();
      session.truco.dealtOppCards = oppSlice.slice();
    }
  }

  function startTable(game, ticket, callbacks, customOpponent, options = {}) {
    ensureOverlay();
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    overlayEl.classList.remove('hidden');

    const isArena = game.hasModes && game.activeMode === 'arena';
    const multiplier = isArena ? 4 : 2;
    const netPrize = Number(((ticket.amount - ticket.feeNum) * multiplier).toFixed(2));
    const opponent = customOpponent || OPPONENT_POOL[Math.floor(Math.random() * OPPONENT_POOL.length)];
    const botWinRatePct = normalizeBotWinRate(options?.botWinRatePct ?? 100);
    const botMustWin = botWinRatePct >= 100 ? true : (botWinRatePct <= 0 ? false : Math.random() * 100 < botWinRatePct);

    // Notify host app that match began (deducts balance & creates live record in Partidas)
    const matchRecord = callbacks.onMatchStart({
      game,
      ticket,
      opponent,
      netPrize,
      isArena
    });

    session = {
      game,
      ticket,
      opponent,
      netPrize,
      isArena,
      matchRecord,
      callbacks,
      botWinRatePct,
      botMustWin,
      calloutText: '',
      calloutTimer: null,
      finished: false
    };

    if (game.id === 'truco-paulista' || game.id === 'truco-mineiro') {
      initTrucoMatch();
    } else if (game.id === 'cacheta') {
      initCachetaMatch();
    } else {
      initDominoMatch();
    }
  }

  function showCallout(text) {
    if (!session) return;
    session.calloutText = text;
    if (session.calloutTimer) clearTimeout(session.calloutTimer);
    renderCurrentTable();
    session.calloutTimer = setTimeout(() => {
      if (!session) return;
      session.calloutText = '';
      renderCurrentTable();
    }, 1700);
  }

  function finishSession(didWin, finalScoreStr) {
    if (!session || session.finished) return;
    clearDominoTimers();
    session.finished = true;
    session.didWin = didWin;
    session.finalScoreStr = finalScoreStr;
    session.lastHandExpanded = false;
    if (didWin) playSfx('win');
    const finishStats = session.callbacks.onMatchFinish({
      matchRecord: session.matchRecord,
      didWin,
      finalScoreStr,
      netPrize: session.netPrize,
      game: session.game,
      ticket: session.ticket
    }) || {};

    const fallbackXp = Math.max(25, Math.round(session.ticket.amount * 100));
    const fallbackPts = didWin ? Math.max(25, Math.round(session.netPrize * 100)) : 0;
    session.finishMeta = {
      xpEarned: finishStats.xpEarned ?? fallbackXp,
      xpRemaining: finishStats.xpRemaining ?? Math.max(0, 4500 - fallbackXp),
      xpPct: finishStats.xpPct ?? 14,
      ptsEarned: finishStats.ptsEarned ?? fallbackPts,
      ptsToZone: finishStats.ptsToZone ?? 42635748
    };
    renderCurrentTable();
    runPostMatchCountUpAnimation();
  }

  function runPostMatchCountUpAnimation() {
    if (!overlayEl || !session || !session.finished) return;
    const profitEl = overlayEl.querySelector('[data-pm-count-brl]');
    const xpEl = overlayEl.querySelector('[data-pm-count-xp]');
    const ptsEl = overlayEl.querySelector('[data-pm-count-pts]');
    const xpBarEl = overlayEl.querySelector('[data-pm-xp-bar]');
    if (!profitEl && !xpEl && !ptsEl) return;

    const targetBrl = profitEl ? Number(profitEl.dataset.pmCountBrl || 0) : 0;
    const targetXp = xpEl ? Number(xpEl.dataset.pmCountXp || 0) : 0;
    const targetPts = ptsEl ? Number(ptsEl.dataset.pmCountPts || 0) : 0;
    const targetBarPct = xpBarEl ? Number(xpBarEl.dataset.pmXpBar || 14) : 14;
    const prefixBrl = profitEl ? (profitEl.dataset.pmPrefix || '+R$ ') : '+R$ ';

    const fmtBrl = (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const startTs = performance.now();
    const durMs = 680;

    if (xpBarEl) xpBarEl.style.width = '0%';

    function stepFrame(now) {
      const t = Math.min(1, (now - startTs) / durMs);
      const ease = 1 - Math.pow(1 - t, 3);
      if (profitEl) profitEl.textContent = `${prefixBrl}${fmtBrl(targetBrl * ease)}`;
      if (xpEl) xpEl.textContent = `+${Math.round(targetXp * ease).toLocaleString('pt-BR')} XP`;
      if (ptsEl) ptsEl.textContent = `+${Math.round(targetPts * ease).toLocaleString('pt-BR')} pts`;
      if (xpBarEl) xpBarEl.style.width = `${(targetBarPct * ease).toFixed(1)}%`;
      if (t < 1) requestAnimationFrame(stepFrame);
    }
    requestAnimationFrame(stepFrame);
  }

  function buildMiniPlayingCardHtml(card) {
    if (!card) return '';
    const isRed = card.color === 'red';
    return `
      <span class="pm-mini-card ${isRed ? 'red' : 'black'} ${card.isManilha ? 'wild' : ''}" title="${card.rank}${card.sym}">
        <span class="pm-mc-rank">${card.rank}</span>
        <span class="pm-mc-suit">${card.sym}</span>
      </span>
    `;
  }

  function buildLastHandPiecesHtml() {
    if (!session) return '';

    if (session.modeType === 'domino' && session.domino?.handSummary) {
      const hs = session.domino.handSummary;
      return `
        <div class="pm-last-hand-panel">
          <div class="dom-hs-eyebrow">MÃO ${hs.handNum} · ${hs.typeLabel}</div>
          <div class="dom-hs-player-block">
            <div class="dom-hs-player-line">
              <strong class="dom-hs-player-name">
                <span>Você</span>
                ${hs.winner === 'you' ? `<span class="dom-hs-check">✓</span>` : ''}
              </strong>
              <span class="dom-hs-player-pts">${hs.youPipSum} ${hs.youPipSum === 1 ? 'PONTO' : 'PONTOS'}</span>
            </div>
            ${hs.youRemaining.length === 0
              ? `<div class="dom-hs-no-tiles">sem peças</div>`
              : `<div class="dom-hs-mini-row">${hs.youRemaining.map(buildMiniHorizontalTileHtml).join('')}</div>`}
          </div>
          <hr class="dom-hs-divider" />
          <div class="dom-hs-player-block">
            <div class="dom-hs-player-line">
              <strong class="dom-hs-player-name">
                <span>${session.opponent}</span>
                ${hs.winner === 'opp' ? `<span class="dom-hs-check">✓</span>` : ''}
              </strong>
              <span class="dom-hs-player-pts">${hs.oppPipSum} ${hs.oppPipSum === 1 ? 'PONTO' : 'PONTOS'}</span>
            </div>
            ${hs.oppRemaining.length === 0
              ? `<div class="dom-hs-no-tiles">sem peças</div>`
              : `<div class="dom-hs-mini-row">${hs.oppRemaining.map(buildMiniHorizontalTileHtml).join('')}</div>`}
          </div>
          <hr class="dom-hs-divider" />
          <div class="dom-hs-slept-block">
            <div class="dom-hs-slept-lbl">DORMIRAM</div>
            <div class="dom-hs-mini-row">${hs.sleptTiles.map(buildMiniHorizontalTileHtml).join('')}</div>
          </div>
        </div>
      `;
    }

    if (session.modeType === 'truco' && session.truco) {
      const t = session.truco;
      const youCards = t.dealtYouCards || t.youHand || [];
      const oppCards = t.dealtOppCards || t.oppHand || [];
      return `
        <div class="pm-last-hand-panel">
          <div class="dom-hs-eyebrow">ÚLTIMA MÃO · VALENDO ${t.handValue} ${t.handValue === 1 ? 'TENTO' : 'TENTOS'}</div>
          <div class="dom-hs-player-block">
            <div class="dom-hs-player-line">
              <strong class="dom-hs-player-name">
                <span>Você</span>
                ${session.didWin ? `<span class="dom-hs-check">✓</span>` : ''}
              </strong>
              <span class="dom-hs-player-pts">${session.youScore} TENTOS</span>
            </div>
            <div class="dom-hs-mini-row">${youCards.map(buildMiniPlayingCardHtml).join('')}</div>
          </div>
          <hr class="dom-hs-divider" />
          <div class="dom-hs-player-block">
            <div class="dom-hs-player-line">
              <strong class="dom-hs-player-name">
                <span>${session.opponent}</span>
                ${!session.didWin ? `<span class="dom-hs-check">✓</span>` : ''}
              </strong>
              <span class="dom-hs-player-pts">${session.oppScore} TENTOS</span>
            </div>
            <div class="dom-hs-mini-row">${oppCards.map(buildMiniPlayingCardHtml).join('')}</div>
          </div>
          <hr class="dom-hs-divider" />
          <div class="dom-hs-slept-block">
            <div class="dom-hs-slept-lbl">${session.isMineiro ? 'MANILHAS FIXAS' : 'VIRA DA MESA'}</div>
            <div class="dom-hs-mini-row">
              ${session.isMineiro
                ? [
                    { rank: '4', sym: '♣', color: 'black', isManilha: true },
                    { rank: '7', sym: '♥', color: 'red', isManilha: true },
                    { rank: 'A', sym: '♠', color: 'black', isManilha: true },
                    { rank: '7', sym: '♦', color: 'red', isManilha: true }
                  ].map(buildMiniPlayingCardHtml).join('')
                : buildMiniPlayingCardHtml(t.vira)}
            </div>
          </div>
        </div>
      `;
    }

    if (session.modeType === 'cacheta' && session.cacheta) {
      const c = session.cacheta;
      const flatCards = c.youGroups ? c.youGroups.flat() : (c.youHand || []);
      const finalNine = flatCards.slice(0, 9);
      return `
        <div class="pm-last-hand-panel">
          <div class="dom-hs-eyebrow">MÃO FINAL · CACHETA (${finalNine.length} CARTAS)</div>
          <div class="dom-hs-player-block">
            <div class="dom-hs-player-line">
              <strong class="dom-hs-player-name">
                <span>Você</span>
                ${session.didWin ? `<span class="dom-hs-check">✓</span>` : ''}
              </strong>
              <span class="dom-hs-player-pts">${session.didWin ? (c.bateuShowcase?.subTitle || 'BATEU COM NOVE') : 'EM MÃO'}</span>
            </div>
            <div class="dom-hs-mini-row">${finalNine.map(buildMiniPlayingCardHtml).join('')}</div>
          </div>
          <hr class="dom-hs-divider" />
          <div class="dom-hs-slept-block">
            <div class="dom-hs-slept-lbl">VIRA (CURINGA ${c.wildRank || ''} ${c.wildColor === 'red' ? '♥♦' : '♣♠'})</div>
            <div class="dom-hs-mini-row">${buildMiniPlayingCardHtml(c.vira)}</div>
          </div>
        </div>
      `;
    }

    return '';
  }

  function buildPostMatchScreenHtml(brl) {
    if (!session || !session.finished) return '';
    const didWin = Boolean(session.didWin);
    const meta = session.finishMeta || {
      xpEarned: Math.max(25, Math.round(session.ticket.amount * 100)),
      xpRemaining: 4000,
      xpPct: 14,
      ptsEarned: didWin ? Math.max(25, Math.round(session.netPrize * 100)) : 0,
      ptsToZone: 42635748
    };

    const netProfit = Number((session.netPrize - session.ticket.amount).toFixed(2));
    const modeSubtitle = session.modeType === 'truco'
      ? `${session.game.title} · ${session.isArena ? '2x2' : '1x1'} · até 12`
      : `${session.game.title} · ${session.isArena ? '2 contra 2' : '1 contra 1'}`;

    const bannerBlockHtml = didWin
      ? `
        <img src="/post-win-banner.png" alt="Ganhamos! Rio de Janeiro" class="pm-banner-img" />
        <div class="pm-banner-accent win"></div>
      `
      : `
        <img src="/post-loss-banner.png" alt="Não foi dessa vez" class="pm-banner-img" />
        <div class="pm-loss-cream-gap"></div>
        <div class="pm-banner-accent loss"></div>
      `;

    const resultSectionHtml = didWin
      ? `
        <div class="pm-result-section pm-cascade-1">
          <div class="pm-result-main-row">
            <span class="pm-result-lbl">Resultado</span>
            <strong class="pm-result-val win" data-pm-count-brl="${netProfit.toFixed(2)}" data-pm-prefix="+R$ ">+R$ ${brl(netProfit)}</strong>
          </div>
          <div class="pm-result-sub-row">
            <svg class="pm-chips-svg" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <ellipse cx="11.5" cy="13" rx="6" ry="4.5" fill="#0B2358" />
              <circle cx="8.5" cy="9.5" r="6" fill="#138E4F" stroke="#0B2358" stroke-width="1.2" />
              <circle cx="8.5" cy="9.5" r="4" stroke="#F4E7CC" stroke-width="1.1" stroke-dasharray="2 1.6" />
            </svg>
            <span>Prêmio R$ ${brl(session.netPrize)} · já no saldo</span>
          </div>
        </div>
      `
      : `
        <div class="pm-result-section loss-only pm-cascade-1">
          <div class="pm-result-main-row">
            <span class="pm-result-lbl">Entrada perdida</span>
            <strong class="pm-result-val loss" data-pm-count-brl="${session.ticket.amount.toFixed(2)}" data-pm-prefix="-R$ ">-R$ ${brl(session.ticket.amount)}</strong>
          </div>
        </div>
      `;

    let scoreCapsuleHtml = '';
    if (session.modeType === 'cacheta') {
      scoreCapsuleHtml = didWin
        ? `
          <div class="pm-podium-capsule">
            <div class="pm-podium-slot winner-you">
              <strong class="pm-podium-ord">1°</strong>
              <span>Você</span>
            </div>
            <div class="pm-podium-slot second">
              <strong class="pm-podium-ord">2°</strong>
              <span>${session.opponent}</span>
            </div>
          </div>
        `
        : `
          <div class="pm-podium-capsule">
            <div class="pm-podium-slot winner-opp">
              <strong class="pm-podium-ord">1°</strong>
              <span>${session.opponent}</span>
            </div>
            <div class="pm-podium-slot second">
              <strong class="pm-podium-ord">2°</strong>
              <span>Você</span>
            </div>
          </div>
        `;
    } else {
      const ySc = typeof session.youScore === 'number' ? session.youScore : (didWin ? 1 : 0);
      const oSc = typeof session.oppScore === 'number' ? session.oppScore : (didWin ? 0 : 1);
      scoreCapsuleHtml = `
        <div class="pm-duel-capsule">
          <span class="pm-duel-name you">Você</span>
          <strong class="pm-duel-score ${didWin ? 'you-hi' : 'muted'}">${ySc}</strong>
          <span class="pm-duel-x">×</span>
          <strong class="pm-duel-score ${!didWin ? 'opp-hi' : 'muted'}">${oSc}</strong>
          <span class="pm-duel-name opp">${session.opponent}</span>
        </div>
      `;
    }

    return `
      <div class="pm-fullscreen-backdrop" id="pmResultBackdrop">
        <div class="pm-postcard">
          ${bannerBlockHtml}

          <div class="pm-body">
            <h2 class="pm-heading">${didWin ? 'Vitória!' : 'Não foi dessa vez'}</h2>
            <p class="pm-subtitle">${modeSubtitle}</p>

            ${resultSectionHtml}

            <div class="pm-cascade-2">${scoreCapsuleHtml}</div>

            <!-- Fidelidade XP Card -->
            <div class="pm-stat-card pm-cascade-3">
              <div class="pm-stat-top">
                <div class="pm-stat-head-row">
                  <div class="pm-stat-title-left">
                    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M6.8 11.8L5 18L8.8 16.2L10 18L10.2 12" fill="#C9452F" />
                      <path d="M13.2 11.8L15 18L11.2 16.2L10 18L9.8 12" fill="#183F9C" />
                      <circle cx="10" cy="7.8" r="5.6" fill="#EBB03E" stroke="#10255A" stroke-width="1.4" />
                      <circle cx="10" cy="7.8" r="2" fill="#10255A" />
                    </svg>
                    <span class="pm-stat-title">Fidelidade</span>
                  </div>
                  <span class="pm-pill-badge green" data-pm-count-xp="${meta.xpEarned}">+${meta.xpEarned.toLocaleString('pt-BR')} XP</span>
                </div>

                <div class="pm-stat-mid-row">
                  <strong class="pm-stat-big">Novato</strong>
                  <span class="pm-stat-meta">faltam ${meta.xpRemaining.toLocaleString('pt-BR')} XP</span>
                </div>

                <div class="pm-progress-track">
                  <div class="pm-progress-fill" data-pm-xp-bar="${meta.xpPct.toFixed(1)}" style="width:${meta.xpPct.toFixed(1)}%;"></div>
                </div>
              </div>

              <div class="pm-stat-footer green-tint">
                <div class="pm-footer-left">
                  <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <rect x="2.5" y="7" width="13" height="8.5" rx="1.6" fill="#DFF2E6" stroke="#126B3B" stroke-width="1.3" />
                    <rect x="1.8" y="4.8" width="14.4" height="2.8" rx="1" fill="#16884B" stroke="#126B3B" stroke-width="1.1" />
                    <line x1="9" y1="4.8" x2="9" y2="15.5" stroke="#126B3B" stroke-width="1.4" />
                    <path d="M9 4.8C7.2 2.4 5 2.8 5.4 4.3C5.7 5 7.4 4.8 9 4.8ZM9 4.8C10.8 2.4 13 2.8 12.6 4.3C12.3 5 10.6 4.8 9 4.8Z" stroke="#126B3B" stroke-width="1.2" />
                  </svg>
                  <span>Prêmio no Bronze I</span>
                </div>
                <strong>R$ 1,40</strong>
              </div>
            </div>

            <!-- Ranking da Semana Card -->
            <div class="pm-stat-card pm-cascade-4">
              <div class="pm-stat-top">
                <div class="pm-stat-head-row">
                  <button type="button" class="pm-ranking-link" id="btnPmOpenRanking">
                    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M5.5 3.5H14.5V8.2C14.5 10.7 12.5 12.7 10 12.7C7.5 12.7 5.5 10.7 5.5 8.2V3.5Z" fill="#EBB03E" stroke="#10255A" stroke-width="1.3" />
                      <path d="M5.5 5H3.6C3 5 2.6 5.5 2.6 6.1C2.6 7.7 3.8 9 5.5 9M14.5 5H16.4C17 5 17.4 5.5 17.4 6.1C17.4 7.7 16.2 9 14.5 9" stroke="#10255A" stroke-width="1.3" stroke-linecap="round" />
                      <line x1="10" y1="12.7" x2="10" y2="16" stroke="#10255A" stroke-width="1.5" />
                      <line x1="6.8" y1="16.2" x2="13.2" y2="16.2" stroke="#10255A" stroke-width="1.6" stroke-linecap="round" />
                    </svg>
                    <span class="pm-ranking-underline">Ranking da semana</span>
                    <span class="pm-ranking-chev">›</span>
                  </button>
                  <span class="pm-pill-badge ${didWin ? 'green' : 'muted-outline'}" data-pm-count-pts="${meta.ptsEarned}">+${meta.ptsEarned.toLocaleString('pt-BR')} pts</span>
                </div>

                <div class="pm-stat-mid-row">
                  <strong class="pm-stat-big">1.000+</strong>
                  ${didWin ? `<span class="pm-stat-meta">sem mudança</span>` : ''}
                </div>

                <div class="pm-progress-track"></div>

                ${!didWin ? `<p class="pm-ranking-onlywin">Só vitória e empate somam pontos.</p>` : ''}
              </div>

              <div class="pm-stat-footer neutral-tint">
                <div class="pm-footer-left">
                  <svg width="17" height="16" viewBox="0 0 18 17" fill="none" aria-hidden="true">
                    <rect x="1.5" y="9.5" width="4.5" height="6" rx="0.8" fill="#52C98A" stroke="#10255A" stroke-width="1.1" />
                    <rect x="6.5" y="6.5" width="5" height="9" rx="0.8" fill="#20A460" stroke="#10255A" stroke-width="1.1" />
                    <rect x="12" y="11" width="4.5" height="4.5" rx="0.8" fill="#7BDAA6" stroke="#10255A" stroke-width="1.1" />
                    <circle cx="9" cy="3.1" r="1.9" fill="#EBB03E" stroke="#10255A" stroke-width="0.9" />
                  </svg>
                  <span>Zona de prêmio</span>
                </div>
                <strong>faltam ${meta.ptsToZone.toLocaleString('pt-BR')} pts</strong>
              </div>
            </div>

            ${!(session.modeType === 'cacheta' && didWin) ? `
              <!-- Collapsible "▶ Última mão" showing actual game pieces/cards -->
              <div class="pm-last-hand-wrap pm-cascade-4">
                <button type="button" class="pm-last-hand-toggle ${session.lastHandExpanded ? 'open' : ''}" id="btnToggleLastHand">
                  <span class="pm-lh-tri">▶</span>
                  <span>Última mão</span>
                </button>
                ${session.lastHandExpanded ? buildLastHandPiecesHtml() : ''}
              </div>
            ` : ''}

            <!-- Bottom Dual Action Buttons -->
            <div class="pm-actions-grid pm-cascade-5">
              <button type="button" class="pm-btn-leave" id="btnReturnToLobby">Sair da mesa</button>
              <button type="button" class="pm-btn-replay" id="btnPlayAgainSameTable">
                <strong>Jogar de novo</strong>
                <span>R$ ${brl(session.ticket.amount)}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== 1 & 2: TRUCO PAULISTA & TRUCO MINEIRO (1:1 VIDEO REPLICA & ANIMATIONS) ====================
  const TRUCO_TURN_MS = 18000;
  let trucoClockInterval = null;
  let trucoActionTimers = [];

  function clearTrucoTimers() {
    if (trucoClockInterval) {
      clearInterval(trucoClockInterval);
      trucoClockInterval = null;
    }
    while (trucoActionTimers.length) {
      clearTimeout(trucoActionTimers.pop());
    }
  }

  function scheduleTrucoTimer(fn, ms) {
    const id = setTimeout(fn, ms);
    trucoActionTimers.push(id);
    return id;
  }

  function buildTrucoDeck(isMineiro) {
    const deck = [];
    for (const s of SUITS) {
      TRUCO_RANKS.forEach((r, rIdx) => {
        deck.push({
          uid: `${r}${s.sym}`,
          rank: r,
          rankIdx: rIdx,
          suitId: s.id,
          sym: s.sym,
          color: s.color,
          trucoOrder: s.trucoOrder,
          power: rIdx * 10,
          isManilha: false,
          manilhaName: ''
        });
      });
    }

    const shuffled = shuffle(deck);
    let vira = null;
    let manilhaPreviewCards = [];

    if (isMineiro) {
      shuffled.forEach((c) => {
        if (c.rank === '4' && c.suitId === 'clubs') {
          c.power = 1000; c.isManilha = true; c.manilhaName = 'ZAP';
        } else if (c.rank === '7' && c.suitId === 'hearts') {
          c.power = 900; c.isManilha = true; c.manilhaName = '7♥';
        } else if (c.rank === 'A' && c.suitId === 'spades') {
          c.power = 800; c.isManilha = true; c.manilhaName = 'ESPADILHA';
        } else if (c.rank === '7' && c.suitId === 'diamonds') {
          c.power = 700; c.isManilha = true; c.manilhaName = '7♦';
        }
      });
      manilhaPreviewCards = [
        { rank: '4', sym: '♣', color: 'black' },
        { rank: '7', sym: '♥', color: 'red' },
        { rank: 'A', sym: '♠', color: 'black' },
        { rank: '7', sym: '♦', color: 'red' }
      ];
    } else {
      vira = shuffled.pop();
      const manilhaRankIdx = (vira.rankIdx + 1) % TRUCO_RANKS.length;
      const mRank = TRUCO_RANKS[manilhaRankIdx];
      const suitNames = { clubs: 'ZAP', hearts: 'COPAS', spades: 'ESPADILHA', diamonds: 'PICA-FUMO' };
      shuffled.forEach((c) => {
        if (c.rankIdx === manilhaRankIdx) {
          c.isManilha = true;
          c.power = 700 + c.trucoOrder * 60;
          c.manilhaName = suitNames[c.suitId];
        }
      });
      manilhaPreviewCards = [
        { rank: mRank, sym: '♣', color: 'black' },
        { rank: mRank, sym: '♥', color: 'red' },
        { rank: mRank, sym: '♠', color: 'black' },
        { rank: mRank, sym: '♦', color: 'red' }
      ];
    }

    return { shuffled, vira, manilhaPreviewCards };
  }

  function nextTrucoStake(cur, isMineiro) {
    if (isMineiro) {
      if (cur === 2) return 4;
      if (cur === 4) return 8;
      if (cur === 8) return 10;
      if (cur === 10) return 12;
      return null;
    }
    if (cur === 1) return 3;
    if (cur === 3) return 6;
    if (cur === 6) return 9;
    if (cur === 9) return 12;
    return null;
  }

  function trucoStakeDisplayWord(val) {
    if (val === 3 || val === 4) return 'Truco!';
    if (val === 6) return 'Seis!';
    if (val === 8) return 'Oito!';
    if (val === 9) return 'Nove!';
    if (val === 10) return 'Dez!';
    return 'Doze!';
  }

  function initTrucoMatch() {
    session.modeType = 'truco';
    session.isMineiro = session.game.id === 'truco-mineiro';
    session.youScore = 0;
    session.oppScore = 0;
    session.trucoHandCount = 0;
    session.trucoRulesOpen = false;
    session.trucoEmojiOpen = false;
    session.trucoFloatingEmoji = '';
    session.trucoBlurringEnd = false;
    dealTrucoHand('you');
  }

  function startTrucoTurnClock(durationMs = TRUCO_TURN_MS, onExpire = null) {
    if (trucoClockInterval) {
      clearInterval(trucoClockInterval);
      trucoClockInterval = null;
    }
    const t = session?.truco;
    if (!t || session.finished) return;
    t.clockTotalMs = durationMs;
    t.clockRemMs = durationMs;

    const syncDomClock = () => {
      const sec = Math.max(0, Math.ceil(t.clockRemMs / 1000));
      const pct = Math.max(0, Math.min(100, (t.clockRemMs / t.clockTotalMs) * 100));
      overlayEl?.querySelectorAll('.tc-live-sec').forEach((el) => {
        el.textContent = `${sec}s`;
      });
      overlayEl?.querySelectorAll('.tc-live-bar-fill').forEach((el) => {
        el.style.width = `${pct.toFixed(1)}%`;
      });
    };
    syncDomClock();

    trucoClockInterval = setInterval(() => {
      if (!session || session.finished || session.modeType !== 'truco' || !session.truco) {
        clearInterval(trucoClockInterval);
        trucoClockInterval = null;
        return;
      }
      t.clockRemMs = Math.max(0, t.clockRemMs - 150);
      syncDomClock();
      if (t.clockRemMs <= 0) {
        clearInterval(trucoClockInterval);
        trucoClockInterval = null;
        if (onExpire) onExpire();
      }
    }, 150);
  }

  function triggerTrucoFeltShout(word, subText) {
    const t = session?.truco;
    if (!t) return;
    t.feltShout = { word, subText };
    renderCurrentTable();
    scheduleTrucoTimer(() => {
      if (!session?.truco) return;
      session.truco.feltShout = null;
      renderCurrentTable();
    }, 1250);
  }

  function triggerTrucoWaitToast() {
    const t = session?.truco;
    if (!t) return;
    t.waitToastVisible = true;
    renderCurrentTable();
    scheduleTrucoTimer(() => {
      if (!session?.truco) return;
      session.truco.waitToastVisible = false;
      renderCurrentTable();
    }, 1450);
  }

  function dealTrucoHand(starter) {
    clearTrucoTimers();
    session.trucoHandCount = (session.trucoHandCount || 0) + 1;
    const isMin = session.isMineiro;
    const basePts = isMin ? 2 : 1;
    const critPts = isMin ? 10 : 11;
    const raisedCritPts = isMin ? 4 : 3;

    const youAtCrit = session.youScore === critPts && session.oppScore < critPts;
    const oppAtCrit = session.oppScore === critPts && session.youScore < critPts;
    const bothAtCrit = session.youScore === critPts && session.oppScore === critPts;

    const { shuffled, vira, manilhaPreviewCards } = buildTrucoDeck(isMin);
    let youSlice = shuffled.slice(0, 3);
    let oppSlice = shuffled.slice(3, 6);

    if (session.botMustWin) {
      const picked = pickTrucoSlicesForBotWin(shuffled);
      youSlice = picked.youSlice;
      oppSlice = picked.oppSlice;
    }

    session.truco = {
      handNum: session.trucoHandCount,
      deckShuffled: shuffled,
      vira,
      manilhaPreviewCards,
      youHand: youSlice,
      oppHand: oppSlice,
      dealtYouCards: youSlice.slice(),
      dealtOppCards: oppSlice.slice(),
      playedCardsOrder: [], // [{ who: 'you'|'opp', card }]
      youCard: null,
      oppCard: null,
      tricks: [], // 'you' | 'opp' | 'tie'
      handValue: oppAtCrit ? raisedCritPts : basePts,
      basePts,
      critPts,
      youAtCrit,
      oppAtCrit,
      bothAtCrit,
      awaitingMaoCritDecision: false,
      lastRaiser: null, // 'you' | 'opp'
      awaitingYouTrucoDecision: false,
      awaitingOppTrucoResponse: false,
      proposedValue: null,
      dealingPhase: 'deck', // 'deck' -> 'fly' -> 'done'
      cobertaArmed: false,
      feltShout: null,
      trickResultPill: null, // { text, cls }
      handResultPill: null,  // { leftText, badgeText, cls }
      scorePop: null,        // { side: 'you'|'opp', pts }
      canShowMyCards: false,
      showcasedCards: null,  // { cards, label }
      waitToastVisible: false,
      clockTotalMs: TRUCO_TURN_MS,
      clockRemMs: TRUCO_TURN_MS,
      turn: starter,
      locked: true,
      dotColor: starter === 'you' ? 'red' : 'blue',
      statusMsg: starter === 'you'
        ? 'Sua vez · as cartas estão chegando'
        : `${session.trucoHandCount}ª mão · ${session.opponent} começa`
    };

    playSfx('card');
    renderCurrentTable();
    startTrucoTurnClock(TRUCO_TURN_MS);

    // Phase 1 -> Phase 2 (3 full-size checkered backs land in player fan slots — 00:08 in video)
    scheduleTrucoTimer(() => {
      if (!session?.truco || session.finished) return;
      session.truco.dealingPhase = 'fly';
      playSfx('card');
      renderCurrentTable();
    }, 520);

    // Phase 2 -> Phase 3 (cards flip face-up — 00:09 in video!)
    scheduleTrucoTimer(() => {
      if (!session?.truco || session.finished) return;
      const t = session.truco;
      t.dealingPhase = 'done';

      if (t.youAtCrit) {
        t.awaitingMaoCritDecision = true;
        t.locked = false;
        t.dotColor = 'red';
        t.statusMsg = `Você está com ${critPts}`;
        renderCurrentTable();
        startTrucoTurnClock(TRUCO_TURN_MS, () => {
          // Auto-accept Mão de dez/onze if timer expires
          acceptMaoCrit();
        });
        return;
      }

      if (t.oppAtCrit) {
        // Rival evaluates Mão de dez/onze briefly
        const aiBest = Math.max(...t.oppHand.map((c) => c.power));
        if (!session.botMustWin && aiBest < 50 && Math.random() < 0.25) {
          awardTrucoHand('you', { ranBy: 'opp', ptsOverride: basePts });
          return;
        }
        t.handValue = raisedCritPts;
      }

      t.locked = false;
      if (starter === 'you') {
        t.dotColor = 'red';
        t.statusMsg = 'Sua vez · jogue uma carta';
        renderCurrentTable();
        startTrucoTurnClock(TRUCO_TURN_MS, () => {
          if (session?.truco?.turn === 'you' && !session.truco.locked) {
            playerPlayTrucoCard(0);
          }
        });
      } else {
        t.dotColor = 'blue';
        t.statusMsg = `${t.handNum}ª mão · ${session.opponent} começa`;
        renderCurrentTable();
        startTrucoTurnClock(TRUCO_TURN_MS);
        scheduleTrucoTimer(aiTrucoTurn, 1100);
      }
    }, 1140);
  }

  function acceptMaoCrit() {
    const t = session?.truco;
    if (!t || !t.awaitingMaoCritDecision) return;
    t.awaitingMaoCritDecision = false;
    t.handValue = session.isMineiro ? 4 : 3;
    t.locked = false;
    if (t.turn === 'you') {
      t.dotColor = 'red';
      t.statusMsg = 'Sua vez · jogue uma carta';
      renderCurrentTable();
      startTrucoTurnClock(TRUCO_TURN_MS, () => playerPlayTrucoCard(0));
    } else {
      t.dotColor = 'blue';
      t.statusMsg = `${t.handNum}ª mão · ${session.opponent} começa`;
      renderCurrentTable();
      startTrucoTurnClock(TRUCO_TURN_MS);
      scheduleTrucoTimer(aiTrucoTurn, 950);
    }
  }

  function checkTrucoHandWinner(tricks) {
    const yWins = tricks.filter((x) => x === 'you').length;
    const oWins = tricks.filter((x) => x === 'opp').length;
    if (yWins >= 2) return 'you';
    if (oWins >= 2) return 'opp';

    if (tricks.length === 2) {
      if (tricks[0] === 'tie' && tricks[1] !== 'tie') return tricks[1];
      if (tricks[0] !== 'tie' && tricks[1] === 'tie') return tricks[0];
    }
    if (tricks.length === 3) {
      if (tricks[2] !== 'tie') return tricks[2];
      if (tricks[0] !== 'tie') return tricks[0];
      return 'you';
    }
    return null;
  }

  function awardTrucoHand(winner, opts = {}) {
    if (!session?.truco || session.finished) return;
    clearTrucoTimers();
    const t = session.truco;
    const { ranBy = null, ptsOverride = null } = opts;
    const pts = ptsOverride !== null ? ptsOverride : t.handValue;

    t.locked = true;
    t.awaitingYouTrucoDecision = false;
    t.awaitingOppTrucoResponse = false;
    t.awaitingMaoCritDecision = false;
    t.trickResultPill = null;

    if (winner === 'you') {
      session.youScore = Math.min(12, session.youScore + pts);
      t.scorePop = { side: 'you', pts };
    } else {
      session.oppScore = Math.min(12, session.oppScore + pts);
      t.scorePop = { side: 'opp', pts };
    }
    session.matchRecord.score = `${session.youScore} x ${session.oppScore}`;

    const reached12 = session.youScore >= 12 || session.oppScore >= 12;

    if (ranBy === 'opp') {
      t.handResultPill = {
        leftText: `${session.opponent} correu`,
        badgeText: `+${pts} para você`,
        cls: 'you'
      };
      t.dotColor = 'blue';
      t.statusMsg = `${session.opponent} correu · você marca ${pts}`;
      t.canShowMyCards = !reached12 && t.youHand.length > 0;
    } else if (ranBy === 'you') {
      t.handResultPill = {
        leftText: 'Você correu',
        badgeText: `+${pts} para ${session.opponent}`,
        cls: 'opp'
      };
      t.dotColor = 'red';
      t.statusMsg = `Você correu · ${session.opponent} marca ${pts}`;
      t.canShowMyCards = false;
    } else if (winner === 'you') {
      t.handResultPill = {
        leftText: 'Você fez a mão',
        badgeText: `+${pts}`,
        cls: 'you'
      };
      t.dotColor = 'blue';
      t.statusMsg = reached12 ? 'Não feche o jogo' : `Você fez a mão · +${pts}`;
    } else {
      t.handResultPill = {
        leftText: `${session.opponent} fez a mão`,
        badgeText: `+${pts}`,
        cls: 'opp'
      };
      t.dotColor = 'red';
      t.statusMsg = reached12 ? 'Não feche o jogo' : `${session.opponent} fez a mão · +${pts}`;
    }

    renderCurrentTable();

    // If someone ran, optionally transition banner to "fez a mão" / opponent card reveal like 00:37 / 01:23
    if (!reached12 && ranBy === 'you' && t.oppHand.length >= 2 && Math.random() < 0.45) {
      scheduleTrucoTimer(() => {
        if (!session?.truco || session.finished) return;
        session.truco.playedCardsOrder = [];
        session.truco.handResultPill = null;
        session.truco.showcasedCards = {
          cards: session.truco.oppHand.slice(0, 2),
          label: `${session.opponent} mostrou`
        };
        session.truco.statusMsg = `${session.opponent} fez a mão · +${pts}`;
        renderCurrentTable();
      }, 1150);
    } else if (!reached12 && ranBy === 'opp') {
      scheduleTrucoTimer(() => {
        if (!session?.truco || session.finished || session.truco.showcasedCards) return;
        session.truco.handResultPill = {
          leftText: 'Você fez a mão',
          badgeText: `+${pts}`,
          cls: 'you'
        };
        session.truco.statusMsg = `Você fez a mão · +${pts}`;
        renderCurrentTable();
      }, 1150);
    }

    if (reached12) {
      // Smooth blur-out transition at 1.4s -> Post-Match Postcard at 1.85s (matching 02:41 -> 02:44 -> 02:45!)
      scheduleTrucoTimer(() => {
        if (!session || session.finished) return;
        session.trucoBlurringEnd = true;
        renderCurrentTable();
      }, 1450);

      scheduleTrucoTimer(() => {
        if (!session || session.finished) return;
        session.trucoBlurringEnd = false;
        finishSession(session.youScore >= 12, `${session.youScore} x ${session.oppScore}`);
      }, 1900);
    } else {
      const nextStarter = session.trucoHandCount % 2 === 1 ? 'opp' : 'you';
      scheduleTrucoTimer(() => {
        if (!session || session.finished) return;
        dealTrucoHand(nextStarter);
      }, 2400);
    }
  }

  function resolveTrucoTrick() {
    const t = session?.truco;
    if (!t) return;
    clearTrucoTimers();
    t.locked = true;

    const yPow = t.youCard.isFaceDown ? -1 : t.youCard.power;
    const oPow = t.oppCard.isFaceDown ? -1 : t.oppCard.power;
    let res = 'tie';
    if (yPow > oPow) res = 'you';
    else if (oPow > yPow) res = 'opp';

    t.tricks.push(res);
    const trickOrd = `${t.tricks.length}ª`;

    if (res === 'you') {
      t.trickResultPill = { text: 'Essa é sua!', cls: 'you' };
      t.dotColor = 'blue';
      t.statusMsg = `Você fez a ${trickOrd}`;
    } else if (res === 'opp') {
      t.trickResultPill = { text: 'Do rival', cls: 'opp' };
      t.dotColor = 'blue';
      t.statusMsg = `${session.opponent} fez a ${trickOrd}`;
    } else {
      t.trickResultPill = { text: 'Empachou!', cls: 'tie' };
      t.dotColor = 'blue';
      t.statusMsg = `${trickOrd} empatada!`;
    }
    renderCurrentTable();

    scheduleTrucoTimer(() => {
      if (!session?.truco || session.finished) return;
      const handWinner = checkTrucoHandWinner(t.tricks);
      if (handWinner) {
        awardTrucoHand(handWinner);
        return;
      }
      t.youCard = null;
      t.oppCard = null;
      t.playedCardsOrder = [];
      t.trickResultPill = null;
      t.cobertaArmed = false;
      t.locked = false;

      const nextStarter = res === 'opp' ? 'opp' : (res === 'you' ? 'you' : t.turn);
      t.turn = nextStarter;
      if (nextStarter === 'you') {
        t.dotColor = 'red';
        t.statusMsg = 'Sua vez · jogue uma carta';
        renderCurrentTable();
        startTrucoTurnClock(TRUCO_TURN_MS, () => playerPlayTrucoCard(0));
      } else {
        t.dotColor = 'blue';
        t.statusMsg = `Vez de ${session.opponent}`;
        renderCurrentTable();
        startTrucoTurnClock(TRUCO_TURN_MS);
        scheduleTrucoTimer(aiTrucoTurn, 950);
      }
    }, 1250);
  }

  function aiTrucoTurn() {
    if (!session || session.finished || session.modeType !== 'truco') return;
    const t = session.truco;
    if (!t || t.turn !== 'opp' || t.locked || t.oppHand.length === 0) return;

    const inCritHand = session.youScore >= t.critPts || session.oppScore >= t.critPts;
    const nextVal = nextTrucoStake(t.handValue, session.isMineiro);
    const maxPower = Math.max(...t.oppHand.map((c) => c.power));

    // AI occasionally calls Truco! / Oito! when holding strong cards
    if (
      nextVal &&
      !inCritHand &&
      t.lastRaiser !== 'opp' &&
      maxPower >= 80 &&
      Math.random() < 0.32
    ) {
      playSfx('truco');
      const word = trucoStakeDisplayWord(nextVal);
      const isReRaise = t.lastRaiser === 'you';
      t.lastRaiser = 'opp';
      t.awaitingYouTrucoDecision = true;
      t.proposedValue = nextVal;
      triggerTrucoFeltShout(word, `${session.opponent} ${isReRaise ? 'devolveu' : 'pediu'}`);
      startTrucoTurnClock(TRUCO_TURN_MS, () => {
        // Default to running if decision timer expires
        if (session?.truco?.awaitingYouTrucoDecision) {
          session.truco.awaitingYouTrucoDecision = false;
          awardTrucoHand('opp', { ranBy: 'you' });
        }
      });
      return;
    }

    t.oppHand.sort((a, b) => a.power - b.power);
    let chosenIdx = 0;
    if (t.youCard) {
      const targetPow = t.youCard.isFaceDown ? -1 : t.youCard.power;
      const winIdx = t.oppHand.findIndex((c) => c.power > targetPow);
      if (winIdx !== -1) chosenIdx = winIdx;
    } else {
      chosenIdx = Math.floor(Math.random() * t.oppHand.length);
    }

    const played = t.oppHand.splice(chosenIdx, 1)[0];
    t.oppCard = played;
    t.playedCardsOrder.push({ who: 'opp', card: played });
    playSfx('card');

    if (t.youCard) {
      resolveTrucoTrick();
    } else {
      t.turn = 'you';
      t.dotColor = 'red';
      t.statusMsg = 'Sua vez · jogue uma carta';
      renderCurrentTable();
      startTrucoTurnClock(TRUCO_TURN_MS, () => playerPlayTrucoCard(0));
    }
  }

  function playerPlayTrucoCard(idx) {
    const t = session?.truco;
    if (!t || session.finished) return;
    if (t.turn !== 'you' || t.locked || t.awaitingYouTrucoDecision || t.awaitingOppTrucoResponse || t.awaitingMaoCritDecision || t.dealingPhase !== 'done') {
      triggerTrucoWaitToast();
      return;
    }
    const rawCard = t.youHand.splice(idx, 1)[0];
    if (!rawCard) return;

    const useCoberta = Boolean(t.cobertaArmed && t.tricks.length >= 1);
    const card = useCoberta ? { ...rawCard, isFaceDown: true } : rawCard;
    t.cobertaArmed = false;
    t.youCard = card;
    t.playedCardsOrder.push({ who: 'you', card });
    playSfx('card');

    if (t.oppCard) {
      resolveTrucoTrick();
    } else {
      t.turn = 'opp';
      t.dotColor = 'blue';
      t.statusMsg = useCoberta ? 'Você jogou coberta' : `Você jogou ${rawCard.rank}${rawCard.sym}`;
      renderCurrentTable();
      startTrucoTurnClock(TRUCO_TURN_MS);
      scheduleTrucoTimer(aiTrucoTurn, 950);
    }
  }

  function playerAskTruco(isReRaiseFromSheet = false) {
    const t = session?.truco;
    if (!t || session.finished) return;
    const inCritHand = session.youScore >= t.critPts || session.oppScore >= t.critPts;
    if (inCritHand) return;

    const currentBase = isReRaiseFromSheet ? t.proposedValue : t.handValue;
    const nextVal = nextTrucoStake(currentBase, session.isMineiro);
    if (!nextVal || (!isReRaiseFromSheet && (t.locked || t.lastRaiser === 'you'))) return;

    if (isReRaiseFromSheet) {
      t.handValue = t.proposedValue;
      t.awaitingYouTrucoDecision = false;
    }

    playSfx('truco');
    const word = trucoStakeDisplayWord(nextVal);
    t.lastRaiser = 'you';
    t.proposedValue = nextVal;
    t.locked = true;
    t.awaitingOppTrucoResponse = true;
    t.dotColor = 'blue';
    t.statusMsg = isReRaiseFromSheet
      ? `Você devolveu ${word}`
      : `Você pediu ${word} · vale ${nextVal}`;

    triggerTrucoFeltShout(word, isReRaiseFromSheet ? 'Você devolveu' : 'Você pediu');
    startTrucoTurnClock(TRUCO_TURN_MS);

    scheduleTrucoTimer(() => {
      if (!session?.truco || session.finished) return;
      const aiBest = t.oppHand.length ? Math.max(...t.oppHand.map((c) => c.power)) : (t.oppCard?.power || 40);
      const furtherVal = nextTrucoStake(nextVal, session.isMineiro);

      // Occasionally AI re-raises ("GustavoCGE devolveu Oito!") if holding a monster Manilha!
      if (furtherVal && (session.botMustWin ? Math.random() < 0.35 : (aiBest >= 700 && Math.random() < 0.25))) {
        t.handValue = nextVal;
        t.awaitingOppTrucoResponse = false;
        t.locked = false;
        t.lastRaiser = 'opp';
        t.proposedValue = furtherVal;
        t.awaitingYouTrucoDecision = true;
        playSfx('truco');
        triggerTrucoFeltShout(trucoStakeDisplayWord(furtherVal), `${session.opponent} devolveu`);
        startTrucoTurnClock(TRUCO_TURN_MS, () => {
          if (session?.truco?.awaitingYouTrucoDecision) {
            session.truco.awaitingYouTrucoDecision = false;
            awardTrucoHand('opp', { ranBy: 'you' });
          }
        });
        return;
      }

      const acceptChance = session.botMustWin ? 1.0 : (aiBest >= 80 ? 0.68 : 0.34);
      if (Math.random() < acceptChance) {
        t.handValue = nextVal;
        t.awaitingOppTrucoResponse = false;
        t.locked = false;
        t.handResultPill = {
          leftText: `${session.opponent} aceitou`,
          badgeText: `vale ${nextVal}`,
          cls: 'you'
        };
        renderCurrentTable();

        scheduleTrucoTimer(() => {
          if (!session?.truco || session.finished) return;
          session.truco.handResultPill = null;
          renderCurrentTable();
        }, 1400);

        if (t.turn === 'you') {
          t.dotColor = 'red';
          t.statusMsg = 'Sua vez · jogue uma carta';
          renderCurrentTable();
          startTrucoTurnClock(TRUCO_TURN_MS, () => playerPlayTrucoCard(0));
        } else {
          t.dotColor = 'blue';
          t.statusMsg = `Vez de ${session.opponent}`;
          renderCurrentTable();
          startTrucoTurnClock(TRUCO_TURN_MS);
          scheduleTrucoTimer(aiTrucoTurn, 850);
        }
      } else {
        t.awaitingOppTrucoResponse = false;
        t.locked = false;
        awardTrucoHand('you', { ranBy: 'opp' });
      }
    }, 1500);
  }

  // ==================== 3: CACHETA (1:1 VIDEO REPLICA: 104-CARD SHOE, GROUPED MELDS, DRAG & BATEU SHOWCASE) ====================
  const CACHETA_TURN_SECONDS = 30;
  let cachetaTurnInterval = null;
  let cachetaActionTimers = [];

  function clearCachetaTimers() {
    if (cachetaTurnInterval) {
      clearInterval(cachetaTurnInterval);
      cachetaTurnInterval = null;
    }
    while (cachetaActionTimers.length) {
      clearTimeout(cachetaActionTimers.pop());
    }
  }

  function scheduleCachetaTimer(fn, ms) {
    const id = setTimeout(fn, ms);
    cachetaActionTimers.push(id);
    return id;
  }

  function buildCachetaDeck() {
    const deck = [];
    let idCounter = 1;
    // Authentic 2-deck 104-card Cacheta shoe (76 Monte + 1 Vira + 9 Lixo + 9 Você + 9 Rival = 104!)
    for (let copy = 0; copy < 2; copy++) {
      for (const s of SUITS) {
        CACHETA_RANKS.forEach((r, rIdx) => {
          deck.push({
            uid: `c${idCounter++}`,
            rank: r,
            rankNum: rIdx + 1, // 1 (A) .. 13 (K)
            suitId: s.id,
            sym: s.sym,
            color: s.color,
            isWild: false,
            isManilha: false,
            manilhaName: ''
          });
        });
      }
    }
    const shuffled = shuffle(deck);
    const vira = shuffled.pop();
    const wildRankNum = (vira.rankNum % 13) + 1;
    const wildRank = CACHETA_RANKS[wildRankNum - 1];
    // Brazilian Cacheta rule (shown in scoreboard "A ♣♠" when Vira is K♠): next rank of SAME COLOR as Vira!
    const wildColor = vira.color;
    shuffled.forEach((c) => {
      if (c.rankNum === wildRankNum && c.color === wildColor) {
        c.isWild = true;
        // Keep c.isManilha = false so individual cards in Cacheta do NOT draw a separate yellow border inside melds!
        c.isManilha = false;
      }
    });
    return { shuffled, vira, wildRankNum, wildRank, wildColor };
  }

  // Validates a single visual card group (length 3 or 4) as SEQUÊNCIA or TRINCA
  function evaluateCachetaGroup(group) {
    const len = group ? group.length : 0;
    if (len !== 3 && len !== 4) return { valid: false, type: '' };

    const wilds = group.filter((c) => c.isWild);
    const normals = group.filter((c) => !c.isWild);
    if (normals.length === 0) {
      return { valid: true, type: 'TRINCA' };
    }

    // 1) TRINCA (3 or 4 cards of same rank, ALL DISTINCT SUITS among non-wild cards)
    const firstRank = normals[0].rankNum;
    const allSameRank = normals.every((c) => c.rankNum === firstRank);
    if (allSameRank) {
      const suitSet = new Set(normals.map((c) => c.suitId));
      if (suitSet.size === normals.length && len <= 4) {
        return { valid: true, type: 'TRINCA' };
      }
    }

    // 2) SEQUÊNCIA (3 or 4 consecutive ranks of the SAME SUIT, ascending or descending, Ace low or Ace high)
    const firstSuit = normals[0].suitId;
    const allSameSuit = normals.every((c) => c.suitId === firstSuit);
    if (allSameSuit) {
      const rankSet = new Set(normals.map((c) => c.rankNum));
      if (rankSet.size === normals.length) {
        const lowRanks = normals.map((c) => c.rankNum);
        if (Math.max(...lowRanks) - Math.min(...lowRanks) <= len - 1) {
          return { valid: true, type: 'SEQUÊNCIA' };
        }
        const hiRanks = normals.map((c) => (c.rankNum === 1 ? 14 : c.rankNum));
        if (Math.max(...hiRanks) - Math.min(...hiRanks) <= len - 1) {
          return { valid: true, type: 'SEQUÊNCIA' };
        }
      }
    }

    return { valid: false, type: '' };
  }

  // Orders cards inside a valid SEQUÊNCIA cleanly so ranks read consecutively (with wildcards placed in gaps)
  function orderValidSequenceGroup(cards) {
    const wilds = cards.filter((c) => c.isWild);
    const normals = cards.filter((c) => !c.isWild);
    if (normals.length <= 1) return [...normals, ...wilds];

    const lowRanks = normals.map((c) => c.rankNum);
    const useHiAce = (Math.max(...lowRanks) - Math.min(...lowRanks) > cards.length - 1);
    const valOf = (c) => (useHiAce && c.rankNum === 1 ? 14 : c.rankNum);

    // Preserve descending order if user/deal already had descending order (like 8♦ 7♦ 6♦ in video!)
    const firstNormalIdx = cards.findIndex((c) => !c.isWild);
    const lastNormalIdx = (() => {
      for (let i = cards.length - 1; i >= 0; i--) if (!cards[i].isWild) return i;
      return firstNormalIdx;
    })();
    const isDescending = firstNormalIdx !== lastNormalIdx && valOf(cards[firstNormalIdx]) > valOf(cards[lastNormalIdx]);

    const sortedNormals = normals.slice().sort((a, b) => valOf(a) - valOf(b));
    const minV = valOf(sortedNormals[0]);
    const maxV = valOf(sortedNormals[sortedNormals.length - 1]);
    let startV = minV;
    if (maxV - minV < cards.length - 1) {
      startV = Math.max(1, Math.min(minV, (useHiAce ? 14 : 13) - (cards.length - 1)));
    }

    const wQueue = wilds.slice();
    const ascResult = [];
    for (let v = startV; v < startV + cards.length; v++) {
      const exact = sortedNormals.find((c) => valOf(c) === v);
      if (exact) ascResult.push(exact);
      else if (wQueue.length) ascResult.push(wQueue.shift());
    }
    while (wQueue.length) ascResult.push(wQueue.shift());
    return isDescending ? ascResult.reverse() : ascResult;
  }

  // Finds optimal meld grouping for [⇄] button & initial deal (supports 3-card melds + 4-card meld for COM 10)
  function autoGroupCachetaHand(flatCards) {
    const cards = flatCards.slice();
    let bestMelds = [];
    let bestMeldedCards = -1;

    function search(rem, currentMelds, meldedCount) {
      if (meldedCount > bestMeldedCards || (meldedCount === bestMeldedCards && currentMelds.length > bestMelds.length)) {
        bestMeldedCards = meldedCount;
        bestMelds = currentMelds.map((g) => g.slice());
      }
      if (rem.length < 3 || currentMelds.length >= 3) return;
      if (meldedCount + rem.length <= bestMeldedCards) return;

      // Only form a 4-card meld automatically when it can complete a full 10-card knock (3 + 3 + 4 = 10); otherwise prefer 3-card melds!
      const trySizes = (flatCards.length === 10 && rem.length <= 7 && currentMelds.length >= 1) ? [3, 4] : [3];
      const first = rem[0];
      const rest = rem.slice(1);

      for (const sz of trySizes) {
        if (rem.length < sz) continue;
        if (sz === 3) {
          for (let i = 0; i < rest.length; i++) {
            for (let j = i + 1; j < rest.length; j++) {
              const cand = [first, rest[i], rest[j]];
              const ev = evaluateCachetaGroup(cand);
              if (ev.valid) {
                const ordered = ev.type === 'SEQUÊNCIA' ? orderValidSequenceGroup(cand) : cand;
                const nextRem = rest.filter((_, idx) => idx !== i && idx !== j);
                search(nextRem, [...currentMelds, ordered], meldedCount + 3);
              }
            }
          }
        } else if (sz === 4 && currentMelds.length <= 2) {
          for (let i = 0; i < rest.length; i++) {
            for (let j = i + 1; j < rest.length; j++) {
              for (let k = j + 1; k < rest.length; k++) {
                const cand = [first, rest[i], rest[j], rest[k]];
                const ev = evaluateCachetaGroup(cand);
                if (ev.valid) {
                  const ordered = ev.type === 'SEQUÊNCIA' ? orderValidSequenceGroup(cand) : cand;
                  const nextRem = rest.filter((_, idx) => idx !== i && idx !== j && idx !== k);
                  search(nextRem, [...currentMelds, ordered], meldedCount + 4);
                }
              }
            }
          }
        }
      }

      // Option: leave `first` unmelded
      search(rest, currentMelds, meldedCount);
    }

    // Sort input by suit then rank to explore clean runs first
    const preSorted = cards.slice().sort((a, b) => a.suitId.localeCompare(b.suitId) || a.rankNum - b.rankNum);
    search(preSorted, [], 0);

    const usedUids = new Set(bestMelds.flat().map((c) => c.uid));
    const leftovers = preSorted.filter((c) => !usedUids.has(c.uid));
    leftovers.sort((a, b) => a.rankNum - b.rankNum || a.suitId.localeCompare(b.suitId));

    const groups = [...bestMelds];
    for (let i = 0; i < leftovers.length; i += 3) {
      groups.push(leftovers.slice(i, i + 3));
    }
    return groups;
  }

  // Evaluates live visual groups in `c.youGroups` for gold borders, SEQUÊNCIA/TRINCA pills, and Bater! button
  function computeCachetaGroupsMeta(groups) {
    const cleanGroups = groups.filter((g) => g && g.length > 0);
    const totalCards = cleanGroups.reduce((acc, g) => acc + g.length, 0);
    const groupEvaluations = cleanGroups.map((g) => evaluateCachetaGroup(g));

    let validThreeGroups = [];
    let validFourGroups = [];
    groupEvaluations.forEach((ev, idx) => {
      if (!ev.valid) return;
      if (cleanGroups[idx].length === 3) validThreeGroups.push({ idx, group: cleanGroups[idx], type: ev.type });
      else if (cleanGroups[idx].length === 4) validFourGroups.push({ idx, group: cleanGroups[idx], type: ev.type });
    });

    let meldedCount = Math.min(9, validThreeGroups.length * 3 + validFourGroups.length * 4);
    let canBater = false;
    let baterBadge = `${Math.min(9, meldedCount)}/9`;
    let knockMode = 0;
    let winningMelds = [];
    let saiuCard = null;

    if (totalCards === 10) {
      if (validThreeGroups.length === 2 && validFourGroups.length === 1) {
        canBater = true;
        knockMode = 10;
        meldedCount = 10;
        baterBadge = 'COM 10';
        winningMelds = cleanGroups.map((g) => g.slice());
        saiuCard = null;
      } else if (validThreeGroups.length === 3) {
        const usedIdxs = new Set(validThreeGroups.map((v) => v.idx));
        const remCards = cleanGroups.filter((_, idx) => !usedIdxs.has(idx)).flat();
        if (remCards.length === 1) {
          canBater = true;
          knockMode = 9;
          meldedCount = 9;
          baterBadge = 'COM 9';
          winningMelds = validThreeGroups.map((v) => v.group.slice());
          saiuCard = remCards[0];
        }
      }
    }

    return {
      cleanGroups,
      totalCards,
      groupEvaluations,
      meldedCount,
      canBater,
      baterBadge,
      knockMode,
      winningMelds,
      saiuCard
    };
  }

  function startCachetaTurnClock(onExpire = null) {
    if (cachetaTurnInterval) {
      clearInterval(cachetaTurnInterval);
      cachetaTurnInterval = null;
    }
    const c = session?.cacheta;
    if (!c || session.finished || c.bateuShowcase) return;
    c.turnSecondsLeft = CACHETA_TURN_SECONDS;

    const syncRingDom = () => {
      const sec = Math.max(0, c.turnSecondsLeft);
      const isUrgent = sec <= 5;
      const circ = 194.78;
      const dashOffset = (circ * (1 - sec / CACHETA_TURN_SECONDS)).toFixed(2);
      const ring = overlayEl?.querySelector('.dom-turn-ring-progress');
      const pill = overlayEl?.querySelector('.dom-timer-pill');
      if (ring) {
        ring.setAttribute('stroke-dashoffset', dashOffset);
        ring.classList.toggle('urgent', isUrgent);
      }
      if (pill) {
        pill.textContent = `${sec}s`;
        pill.classList.toggle('urgent', isUrgent);
      }
    };
    syncRingDom();

    cachetaTurnInterval = setInterval(() => {
      if (!session || session.finished || session.modeType !== 'cacheta' || !session.cacheta || session.cacheta.bateuShowcase) {
        clearInterval(cachetaTurnInterval);
        cachetaTurnInterval = null;
        return;
      }
      c.turnSecondsLeft = Math.max(0, c.turnSecondsLeft - 1);
      syncRingDom();
      if (c.turnSecondsLeft <= 0) {
        clearInterval(cachetaTurnInterval);
        cachetaTurnInterval = null;
        if (onExpire) onExpire();
      }
    }, 1000);
  }

  function triggerCachetaWaitToast() {
    const c = session?.cacheta;
    if (!c) return;
    c.waitToastVisible = true;
    renderCurrentTable();
    scheduleCachetaTimer(() => {
      if (!session?.cacheta) return;
      session.cacheta.waitToastVisible = false;
      renderCurrentTable();
    }, 1500);
  }

  function animateCachetaCardFlight(fromEl, toEl, card, onComplete, opts = {}) {
    if (!overlayEl || !fromEl || !toEl) {
      if (onComplete) onComplete();
      return;
    }
    const rFrom = fromEl.getBoundingClientRect();
    const rTo = toEl.getBoundingClientRect();
    if (!rFrom.width || !rTo.width) {
      if (onComplete) onComplete();
      return;
    }
    const {
      endTiltDeg = 0,
      endScale = 0.98,
      targetAlignRight = false,
      miniBack = false,
      durationMs = 250
    } = opts;

    const ghost = document.createElement('div');
    ghost.className = 'cach-flying-ghost';
    ghost.innerHTML = card
      ? buildCardHtml(card, { trucoLarge: true, extraCls: 'cach-card-size' })
      : buildCheckeredBackHtml(miniBack ? 'cach-mini-opp-back' : 'cach-back-size');
    ghost.style.left = `${rFrom.left}px`;
    ghost.style.top = `${rFrom.top}px`;
    ghost.style.transitionDuration = `${durationMs}ms`;
    document.body.appendChild(ghost);

    requestAnimationFrame(() => {
      const targetX = targetAlignRight
        ? (rTo.right - 56)
        : (rTo.left + (rTo.width - rFrom.width) * 0.5);
      const dx = targetX - rFrom.left;
      const dy = rTo.top + (rTo.height - rFrom.height) * 0.5 - rFrom.top;
      ghost.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) rotate(${endTiltDeg}deg) scale(${endScale})`;
    });

    setTimeout(() => {
      ghost.remove();
      if (onComplete) onComplete();
    }, durationMs + 10);
  }

  function pulseCachetaMonteCounter() {
    const c = session?.cacheta;
    if (!c) return;
    c.monteJustTicked = true;
    scheduleCachetaTimer(() => {
      if (!session?.cacheta) return;
      session.cacheta.monteJustTicked = false;
      overlayEl?.querySelector('.cach-monte-right .dom-sb-num')?.classList.remove('cach-monte-tick');
    }, 340);
  }

  function wouldCardAllowPlayerCachetaKnock(currentGroups, candidateCard) {
    if (!candidateCard) return false;
    const flat = currentGroups.flat().concat([candidateCard]);
    const grouped = autoGroupCachetaHand(flat);
    return Boolean(computeCachetaGroupsMeta(grouped).canBater);
  }

  function buildBotWinningCachetaMelds(unseenCards) {
    const pool = unseenCards.slice();
    const melds = [];

    // 1) Try to extract up to 2 valid same-suit 3-card sequences first so banner looks varied
    const suits = ['♠', '♥', '♦', '♣'];
    for (const sym of suits) {
      if (melds.length >= 2) break;
      const suitCards = pool.filter((c) => !c.isWild && c.sym === sym).sort((a, b) => a.rankNum - b.rankNum);
      const byRank = new Map();
      for (const c of suitCards) {
        if (!byRank.has(c.rankNum)) byRank.set(c.rankNum, c);
      }
      for (let r = 1; r <= 11; r++) {
        if (byRank.has(r) && byRank.has(r + 1) && byRank.has(r + 2)) {
          const seq = [byRank.get(r), byRank.get(r + 1), byRank.get(r + 2)];
          if (evaluateCachetaGroup(seq).valid) {
            melds.push(seq);
            for (const used of seq) {
              const idx = pool.indexOf(used);
              if (idx !== -1) pool.splice(idx, 1);
            }
            break;
          }
        }
      }
    }

    // 2) Fill remaining melds with valid 3-card distinct-suit trincas
    for (let r = 13; r >= 1 && melds.length < 3; r--) {
      const sameRank = pool.filter((c) => !c.isWild && c.rankNum === r);
      const bySuit = new Map();
      for (const c of sameRank) {
        if (!bySuit.has(c.sym)) bySuit.set(c.sym, c);
      }
      if (bySuit.size >= 3) {
        const tri = Array.from(bySuit.values()).slice(0, 3);
        if (evaluateCachetaGroup(tri).valid) {
          melds.push(tri);
          for (const used of tri) {
            const idx = pool.indexOf(used);
            if (idx !== -1) pool.splice(idx, 1);
          }
        }
      }
    }

    // 3) Fallback using wildcards if needed
    while (melds.length < 3 && pool.length >= 3) {
      const grouped = autoGroupCachetaHand(pool.slice(0, Math.min(14, pool.length)));
      const validGrp = grouped.find((g) => g.length === 3 && evaluateCachetaGroup(g).valid);
      if (!validGrp) break;
      melds.push(validGrp);
      for (const used of validGrp) {
        const idx = pool.indexOf(used);
        if (idx !== -1) pool.splice(idx, 1);
      }
    }

    const saiuCard = pool[0] || unseenCards[unseenCards.length - 1] || null;
    return { melds, saiuCard };
  }

  function initCachetaMatch() {
    clearCachetaTimers();
    session.modeType = 'cacheta';

    // Sample candidate deals from the authentic 104-card double shoe so initial 9 cards have realistic playable melds (6/9)
    let chosenDeal = null;
    for (let attempt = 0; attempt < 28; attempt++) {
      const candidate = buildCachetaDeck();
      const candHand = candidate.shuffled.slice(0, 9);
      const grouped = autoGroupCachetaHand(candHand);
      const meta = computeCachetaGroupsMeta(grouped);
      if (session.botMustWin && meta.canBater) continue;
      if (meta.meldedCount === 6) {
        chosenDeal = { ...candidate, grouped };
        break;
      }
      if (!chosenDeal || meta.meldedCount > chosenDeal.meldedCount) {
        chosenDeal = { ...candidate, grouped, meldedCount: meta.meldedCount };
      }
    }
    if (!chosenDeal) {
      const fallback = buildCachetaDeck();
      chosenDeal = { ...fallback, grouped: autoGroupCachetaHand(fallback.shuffled.slice(0, 9)) };
    }

    const { shuffled, vira, wildRankNum, wildRank, wildColor, grouped } = chosenDeal;
    const oppHand = shuffled.slice(9, 18);
    const discard = shuffled.slice(18, 27); // 9 cards in LIXO ("LIXO 9")
    const stock = shuffled.slice(27);       // 76 cards in MONTE ("76 Monte" / "MONTE 76")

    // Ensure initial top LIXO card doesn't give instant knock on turn 1 when botMustWin is active
    if (session.botMustWin && discard.length > 0 && wouldCardAllowPlayerCachetaKnock(grouped, discard[discard.length - 1])) {
      const safeIdx = stock.findIndex((sc) => !wouldCardAllowPlayerCachetaKnock(grouped, sc));
      if (safeIdx !== -1) {
        const tmp = discard[discard.length - 1];
        discard[discard.length - 1] = stock[safeIdx];
        stock[safeIdx] = tmp;
      }
    }

    session.cacheta = {
      handNum: 1,
      vira,
      wildRankNum,
      wildRank,
      wildColor,
      youGroups: grouped,
      oppHand,
      discard,
      stock,
      phase: 'draw', // 'draw' | 'discard' | 'opp' | 'showcase'
      newlyDrawnUid: null,
      selectedCardUid: null,
      monteJustTicked: false,
      turnsPlayed: 0,
      botTargetKnockTurn: 3 + Math.floor(Math.random() * 3), // 3..5 turns when botMustWin
      turnSecondsLeft: CACHETA_TURN_SECONDS,
      waitToastVisible: false,
      bateuShowcase: null
    };

    playSfx('card');
    renderCurrentTable();
    armCachetaPlayerTurnClock();
  }

  function armCachetaPlayerTurnClock() {
    const c = session?.cacheta;
    if (!c || session.finished || c.bateuShowcase) return;
    if (c.phase === 'draw') {
      startCachetaTurnClock(() => {
        playerDrawCacheta('stock');
      });
    } else if (c.phase === 'discard') {
      startCachetaTurnClock(() => {
        const meta = computeCachetaGroupsMeta(c.youGroups);
        if (meta.canBater) {
          playerKnockCacheta();
          return;
        }
        // Auto-discard rightmost unmelded card on timeout
        const lastGIdx = c.youGroups.length - 1;
        const lastCIdx = c.youGroups[lastGIdx].length - 1;
        playerDiscardCachetaCard(lastGIdx, lastCIdx, false);
      });
    }
  }

  function playerDrawCacheta(source) {
    const c = session?.cacheta;
    if (!c || session.finished || c.bateuShowcase) return;
    if (c.phase === 'opp') {
      triggerCachetaWaitToast();
      return;
    }
    if (c.phase !== 'draw' || c.animating) return;

    let drawn = null;
    if (source === 'discard') {
      if (c.discard.length === 0) return;
      drawn = c.discard.pop();
    } else {
      if (c.stock.length === 0) {
        if (c.discard.length <= 1) return;
        c.stock = shuffle(c.discard.splice(0, c.discard.length - 1));
      }
      if (session.botMustWin && c.stock.length > 1 && wouldCardAllowPlayerCachetaKnock(c.youGroups, c.stock[c.stock.length - 1])) {
        for (let si = c.stock.length - 2; si >= 0; si--) {
          if (!wouldCardAllowPlayerCachetaKnock(c.youGroups, c.stock[si])) {
            const topTmp = c.stock[c.stock.length - 1];
            c.stock[c.stock.length - 1] = c.stock[si];
            c.stock[si] = topTmp;
            break;
          }
        }
      }
      drawn = c.stock.pop();
    }
    if (!drawn) return;

    c.animating = true;
    c.selectedCardUid = null;
    if (source !== 'discard') pulseCachetaMonteCounter();
    playSfx('card');
    const fromEl = overlayEl?.querySelector(source === 'discard' ? '#btnCachetaLixo' : '#btnCachetaMonte');
    const handEl = overlayEl?.querySelector('#cachetaPlayerHand');

    // Drawing from MONTE flies as a checkered N card back (07.40s in video!) and reveals face-up on landing; LIXO flies face-up!
    animateCachetaCardFlight(fromEl, handEl, source === 'discard' ? drawn : null, () => {
      if (!session?.cacheta) return;
      c.animating = false;
      c.newlyDrawnUid = drawn.uid;
      c.youGroups.push([drawn]);
      c.youGroups = c.youGroups.filter((g) => g.length > 0);
      c.phase = 'discard';
      renderCurrentTable();
      armCachetaPlayerTurnClock();
    }, { targetAlignRight: true, durationMs: 255 });
  }

  function playerDiscardCachetaCard(groupIdx, cardIdx, skipFlight = false) {
    const c = session?.cacheta;
    if (!c || c.phase !== 'discard' || c.animating || c.bateuShowcase) return;
    const grp = c.youGroups[groupIdx];
    if (!grp || !grp[cardIdx]) return;

    const cardEl = overlayEl?.querySelector(`[data-cach-g="${groupIdx}"][data-cach-c="${cardIdx}"]`);
    const lixoEl = overlayEl?.querySelector('#btnCachetaLixo');
    const [discarded] = grp.splice(cardIdx, 1);
    c.youGroups = c.youGroups.filter((g) => g.length > 0);
    c.newlyDrawnUid = null;
    c.selectedCardUid = null;

    const finishDiscard = () => {
      if (!session?.cacheta) return;
      c.animating = false;
      c.discard.push(discarded);
      c.phase = 'opp';
      c.turnsPlayed += 1;
      renderCurrentTable();
      runCachetaOpponentTurn();
    };

    playSfx('card');
    if (!skipFlight && cardEl && lixoEl) {
      c.animating = true;
      animateCachetaCardFlight(cardEl, lixoEl, discarded, finishDiscard);
    } else {
      finishDiscard();
    }
  }

  function runCachetaOpponentTurn() {
    const c = session?.cacheta;
    if (!c || session.finished || c.bateuShowcase) return;
    startCachetaTurnClock();

    // Step 1 (~1.05s): Opponent draws from Monte with visible tilted checkered N card flight (21.50s in video!) -> badge ticks 9 -> 10!
    scheduleCachetaTimer(() => {
      if (!session || session.finished || session.modeType !== 'cacheta' || !session.cacheta) return;
      if (c.stock.length === 0 && c.discard.length > 1) {
        c.stock = shuffle(c.discard.splice(0, c.discard.length - 1));
      }
      const monteEl = overlayEl?.querySelector('#btnCachetaMonte');
      const oppAv = overlayEl?.querySelector('.dom-seat-avatar-wrap.opp');
      playSfx('card');

      animateCachetaCardFlight(monteEl, oppAv, null, () => {
        if (!session || session.finished || session.modeType !== 'cacheta' || !session.cacheta) return;
        if (c.stock.length > 0) {
          c.oppHand.push(c.stock.pop());
          pulseCachetaMonteCounter();
        }
        renderCurrentTable();

        // Step 2 (~1.2s later): Opponent discards onto Lixo (10 -> 9) or occasionally knocks after many turns
        scheduleCachetaTimer(() => {
          if (!session || session.finished || session.modeType !== 'cacheta' || !session.cacheta) return;

          const oppGrouped = autoGroupCachetaHand(c.oppHand);
          const oppMeta = computeCachetaGroupsMeta(oppGrouped);
          const forceBotKnock = Boolean(session.botMustWin && (c.turnsPlayed >= (c.botTargetKnockTurn || 4) || c.stock.length <= 4));

          if (forceBotKnock || (c.turnsPlayed >= 9 && (oppMeta.canBater || Math.random() < 0.16))) {
            clearCachetaTimers();
            let winGroups = oppMeta.canBater ? oppMeta.winningMelds : null;
            let oppSaiu = oppMeta.saiuCard || null;
            if (!winGroups || winGroups.length < 3) {
              const built = buildBotWinningCachetaMelds([...c.oppHand, ...c.stock]);
              winGroups = built.melds.length === 3 ? built.melds : oppGrouped.slice(0, 3);
              oppSaiu = built.saiuCard || c.oppHand[c.oppHand.length - 1];
            }
            c.oppHand = winGroups.flat();
            c.bateuShowcase = {
              winner: 'opp',
              whoLabel: session.opponent,
              subTitle: 'BATEU COM NOVE',
              melds: winGroups,
              saiuCard: oppSaiu
            };
            c.phase = 'showcase';
            playSfx('lose');
            renderCurrentTable();
            scheduleCachetaTimer(() => {
              if (!session || session.finished) return;
              finishSession(false, '2º lugar');
            }, 3400);
            return;
          }

          // Normal discard by opponent with card flight from rival avatar to LIXO
          let dropIdx = Math.floor(Math.random() * c.oppHand.length);
          if (session.botMustWin) {
            const safeOppIdx = c.oppHand.findIndex((card) => !wouldCardAllowPlayerCachetaKnock(c.youGroups, card));
            if (safeOppIdx !== -1) {
              dropIdx = safeOppIdx;
            } else if (c.stock.length > 0) {
              const safeStockIdx = c.stock.findIndex((card) => !wouldCardAllowPlayerCachetaKnock(c.youGroups, card));
              if (safeStockIdx !== -1) {
                const swapped = c.stock[safeStockIdx];
                c.stock[safeStockIdx] = c.oppHand[0];
                c.oppHand[0] = swapped;
                dropIdx = 0;
              }
            }
          }
          const [oppDiscarded] = c.oppHand.splice(dropIdx, 1);
          const oppAvNow = overlayEl?.querySelector('.dom-seat-avatar-wrap.opp');
          const lixoEl = overlayEl?.querySelector('#btnCachetaLixo');
          playSfx('card');

          animateCachetaCardFlight(oppAvNow, lixoEl, oppDiscarded, () => {
            if (!session?.cacheta || session.finished) return;
            c.discard.push(oppDiscarded);
            c.phase = 'draw';
            renderCurrentTable();
            armCachetaPlayerTurnClock();
          });
        }, 1200);
      }, { endTiltDeg: -14, endScale: 0.72, miniBack: true, durationMs: 260 });
    }, 1050);
  }

  function playerKnockCacheta() {
    const c = session?.cacheta;
    if (!c || c.phase !== 'discard' || c.bateuShowcase) return;
    const meta = computeCachetaGroupsMeta(c.youGroups);
    if (!meta.canBater) return;

    clearCachetaTimers();
    // Sort sequences ascending inside the showcase banner just like `6♦ 7♦ 8♦` in `ref_cach_09_bateu_card.png`
    const showcaseMelds = meta.winningMelds.map((grp) => {
      const ev = evaluateCachetaGroup(grp);
      if (ev.valid && ev.type === 'SEQUÊNCIA') {
        const asc = orderValidSequenceGroup(grp);
        // Ensure ascending left-to-right inside showcase card
        const normals = asc.filter((x) => !x.isWild);
        if (normals.length >= 2 && normals[0].rankNum > normals[normals.length - 1].rankNum && !(normals[0].rankNum === 13 && normals[normals.length - 1].rankNum === 1)) {
          return asc.slice().reverse();
        }
        return asc;
      }
      return grp.slice();
    });

    // Capture SAIU card source element before re-rendering so we can fly it up into the showcase card (57.80s in video!)
    const saiuEl = meta.saiuCard
      ? overlayEl?.querySelector(`[data-card-uid="${meta.saiuCard.uid}"]`)
      : null;
    const saiuStartRect = saiuEl ? saiuEl.getBoundingClientRect() : null;

    // Keep player's 3 winning melds gleaming at the bottom without the `SAIU` card (`ref_cach_09_bateu_card.png`)
    c.youGroups = meta.winningMelds.map((g) => g.slice());
    c.newlyDrawnUid = null;
    c.selectedCardUid = null;
    c.phase = 'showcase';
    c.bateuShowcase = {
      winner: 'you',
      whoLabel: 'Você',
      subTitle: meta.knockMode === 10 ? 'BATEU COM DEZ' : 'BATEU COM NOVE',
      melds: showcaseMelds,
      saiuCard: meta.saiuCard
    };

    playSfx('win');
    renderCurrentTable();

    if (meta.saiuCard && saiuStartRect && saiuStartRect.width > 0) {
      const targetSaiuSlot = overlayEl?.querySelector('.cach-bs-saiu-card');
      const targetRect = targetSaiuSlot?.getBoundingClientRect();
      if (targetSaiuSlot && targetRect && targetRect.width > 0) {
        targetSaiuSlot.style.opacity = '0';
        const ghost = document.createElement('div');
        ghost.className = 'cach-flying-ghost';
        ghost.innerHTML = buildCardHtml(meta.saiuCard, { trucoLarge: true, extraCls: 'cach-card-size' });
        ghost.style.left = `${saiuStartRect.left}px`;
        ghost.style.top = `${saiuStartRect.top}px`;
        ghost.style.transitionDuration = '280ms';
        document.body.appendChild(ghost);

        requestAnimationFrame(() => {
          const dx = targetRect.left + (targetRect.width - saiuStartRect.width) * 0.5 - saiuStartRect.left;
          const dy = targetRect.top + (targetRect.height - saiuStartRect.height) * 0.5 - saiuStartRect.top;
          ghost.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(0.62)`;
        });

        setTimeout(() => {
          ghost.remove();
          targetSaiuSlot.style.opacity = '1';
        }, 290);
      }
    }

    scheduleCachetaTimer(() => {
      if (!session || session.finished) return;
      finishSession(true, '1º lugar');
    }, 3600);
  }

  // ==================== 4: DOMINÓ (1:1 NAIPE 3D FELT TABLE, CHRONOMETER & HAND SUMMARY) ====================
  const DOMINO_TURN_SECONDS = 20;
  let dominoTickInterval = null;
  let dominoAiTimeout = null;
  let dominoAutoPassTimeout = null;
  let dominoNextHandTimeout = null;
  let cardTurnTickInterval = null;

  function clearDominoTimers() {
    clearTrucoTimers();
    clearCachetaTimers();
    if (dominoTickInterval) { clearInterval(dominoTickInterval); dominoTickInterval = null; }
    if (dominoAiTimeout) { clearTimeout(dominoAiTimeout); dominoAiTimeout = null; }
    if (dominoAutoPassTimeout) { clearTimeout(dominoAutoPassTimeout); dominoAutoPassTimeout = null; }
    if (dominoNextHandTimeout) { clearTimeout(dominoNextHandTimeout); dominoNextHandTimeout = null; }
    if (cardTurnTickInterval) { clearInterval(cardTurnTickInterval); cardTurnTickInterval = null; }
  }

  function ensureCardTurnClock() {
    if (!session || session.finished || (session.modeType !== 'truco' && session.modeType !== 'cacheta')) return;
    const activeTurnKey = session.modeType === 'truco'
      ? `${session.youScore}-${session.oppScore}-${session.truco?.tricks?.length}-${session.truco?.turn}`
      : `${session.cacheta?.turnsPlayed}-${session.cacheta?.phase}`;
    if (session._lastCardTurnKey !== activeTurnKey) {
      session._lastCardTurnKey = activeTurnKey;
      session.cardTurnSec = DOMINO_TURN_SECONDS;
    }
    if (!cardTurnTickInterval) {
      cardTurnTickInterval = setInterval(() => {
        if (!session || session.finished || (session.modeType !== 'truco' && session.modeType !== 'cacheta')) {
          clearInterval(cardTurnTickInterval);
          cardTurnTickInterval = null;
          return;
        }
        session.cardTurnSec = Math.max(1, (session.cardTurnSec ?? DOMINO_TURN_SECONDS) - 1);
        const sec = session.cardTurnSec;
        const isUrgent = sec <= 5;
        const circ = 194.78;
        const dashOffset = (circ * (1 - sec / DOMINO_TURN_SECONDS)).toFixed(2);
        const ring = overlayEl?.querySelector('.dom-turn-ring-progress');
        const pill = overlayEl?.querySelector('.dom-timer-pill');
        if (ring) {
          ring.setAttribute('stroke-dashoffset', dashOffset);
          ring.classList.toggle('urgent', isUrgent);
        }
        if (pill) {
          pill.textContent = `${sec}s`;
          pill.classList.toggle('urgent', isUrgent);
        }
      }, 1000);
    }
  }

  // Renders standard domino pips (0..6) inside a 36x36 square SVG.
  // When horizontal=true, 2x3 sixes/twos/threes rotate 90deg to match horizontal domino orientation.
  function buildDominoHalfSvg(val, horizontal = false, pipColor = '#0A1F56') {
    const coordsMap = {
      0: [],
      1: [[18, 18]],
      2: [[26, 10], [10, 26]],
      3: [[26, 10], [18, 18], [10, 26]],
      4: [[10, 10], [26, 10], [10, 26], [26, 26]],
      5: [[10, 10], [26, 10], [18, 18], [10, 26], [26, 26]],
      6: [[11, 8.5], [25, 8.5], [11, 18], [25, 18], [11, 27.5], [25, 27.5]]
    };
    const pts = coordsMap[val] || [];
    const circles = pts.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="3.35" fill="${pipColor}" />`).join('');
    return `
      <svg class="dom-half-svg" viewBox="0 0 36 36" aria-hidden="true">
        <g ${horizontal ? 'transform="rotate(90 18 18)"' : ''}>${circles}</g>
      </svg>
    `;
  }

  function buildMiniHorizontalTileHtml(tile) {
    return `
      <span class="dom-mini-tile" aria-label="${tile.a}-${tile.b}">
        <span class="dom-mini-half">${buildDominoHalfSvg(tile.a, true)}</span>
        <span class="dom-mini-div"><span class="dom-mini-pin"></span></span>
        <span class="dom-mini-half">${buildDominoHalfSvg(tile.b, true)}</span>
      </span>
    `;
  }

  // Computes exact flush 2D spatial snake layout (tight 1px seams & 1-stone U-turn folding matching Naipe 1:1)
  function computeDominoSnakeLayout(d) {
    const HALF = 17; // 34px short side, 68px long side
    const FULL = 34;
    const SEAM = 0.8; // Tight flush stone-to-stone fitting
    const MAX_ROW_SPAN = 212; // ~6U horizontal row span before clean 1-stone vertical U-turn

    const placed = [];
    if (!d.centerTile) return { placed, leftGhost: null, rightGhost: null, scale: 1, offsetX: 0, offsetY: 0 };

    const cIsDouble = d.centerTile.a === d.centerTile.b;
    let row0MinX;
    let row0MaxX;
    let leftAnchor;
    let rightAnchor;

    if (cIsDouble) {
      placed.push({
        x: 0, y: 0, w: 34, h: 68, orient: 'v',
        firstVal: d.centerTile.a, secondVal: d.centerTile.b
      });
      row0MinX = -HALF;
      row0MaxX = HALF;
      leftAnchor = {
        rowY: 0, rowIdx: 0, dir: 'left', justBridged: false,
        edgeX: -HALF - SEAM, turnSquareX: 0, prevWasVert: true
      };
      rightAnchor = {
        rowY: 0, rowIdx: 0, dir: 'right', justBridged: false,
        edgeX: HALF + SEAM, turnSquareX: 0, prevWasVert: true
      };
    } else {
      placed.push({
        x: 0, y: 0, w: 68, h: 34, orient: 'h',
        firstVal: d.centerTile.a, secondVal: d.centerTile.b
      });
      row0MinX = -FULL;
      row0MaxX = FULL;
      leftAnchor = {
        rowY: 0, rowIdx: 0, dir: 'left', justBridged: false,
        edgeX: -FULL - SEAM, turnSquareX: -HALF, prevWasVert: false
      };
      rightAnchor = {
        rowY: 0, rowIdx: 0, dir: 'right', justBridged: false,
        edgeX: FULL + SEAM, turnSquareX: HALF, prevWasVert: false
      };
    }

    // Track horizontal bounds of Row 0 dynamically so folded rows align neatly over Row 0
    function wouldExceedRowSpan(anchor, stoneWidth) {
      if (anchor.rowIdx === 0) {
        if (anchor.dir === 'left') {
          const nextMin = anchor.edgeX - stoneWidth;
          return (row0MaxX - nextMin) > MAX_ROW_SPAN;
        }
        const nextMax = anchor.edgeX + stoneWidth;
        return (nextMax - row0MinX) > MAX_ROW_SPAN;
      }
      // On folded rows (rowIdx >= 1), stay within the established Row 0 corridor (or symmetric +-106)
      const minBound = Math.min(row0MinX, -106);
      const maxBound = Math.max(row0MaxX, 106);
      if (anchor.dir === 'left') {
        return (anchor.edgeX - stoneWidth) < (minBound - 6);
      }
      return (anchor.edgeX + stoneWidth) > (maxBound + 6);
    }

    function stepBranch(anchor, item, branchSide, commitBounds) {
      const { innerVal, outerVal } = item;
      const isDouble = innerVal === outerVal;

      // Case A: Previous stone was the 1-stone vertical U-turn bridge -> immediately fold horizontally!
      if (anchor.justBridged) {
        const foldDir = anchor.dir; // Already flipped to opposite horizontal direction
        if (isDouble) {
          const orient = 'v';
          const x = foldDir === 'right' ? (anchor.edgeX + HALF) : (anchor.edgeX - HALF);
          const y = anchor.rowY;
          const nextAnchor = {
            rowY: y,
            rowIdx: anchor.rowIdx,
            dir: foldDir,
            justBridged: false,
            edgeX: foldDir === 'right' ? (x + HALF + SEAM) : (x - HALF - SEAM),
            turnSquareX: x,
            prevWasVert: true
          };
          return {
            box: { x, y, w: 34, h: 68, orient, firstVal: innerVal, secondVal: outerVal },
            nextAnchor
          };
        }
        const orient = 'h';
        const x = foldDir === 'right' ? (anchor.edgeX + FULL) : (anchor.edgeX - FULL);
        const y = anchor.rowY;
        const firstVal = foldDir === 'right' ? innerVal : outerVal;
        const secondVal = foldDir === 'right' ? outerVal : innerVal;
        const nextAnchor = {
          rowY: y,
          rowIdx: anchor.rowIdx,
          dir: foldDir,
          justBridged: false,
          edgeX: foldDir === 'right' ? (x + FULL + SEAM) : (x - FULL - SEAM),
          turnSquareX: foldDir === 'right' ? (x + HALF) : (x - HALF),
          prevWasVert: false
        };
        return {
          box: { x, y, w: 68, h: 34, orient, firstVal, secondVal },
          nextAnchor
        };
      }

      // Case B: Continuing along current horizontal row — check if this stone fits or triggers a 1-stone vertical U-turn
      // Never U-turn directly off the short end of a crosswise vertical double (`!anchor.prevWasVert`)!
      const inlineWidth = isDouble ? 34 : 68;
      const needUTurn = !anchor.prevWasVert && wouldExceedRowSpan(anchor, inlineWidth);

      if (!needUTurn) {
        // Place inline along current horizontal row (doubles stand crosswise 'v', non-doubles lie 'h')
        if (isDouble) {
          const orient = 'v';
          const x = anchor.dir === 'left' ? (anchor.edgeX - HALF) : (anchor.edgeX + HALF);
          const y = anchor.rowY;
          if (commitBounds && anchor.rowIdx === 0) {
            row0MinX = Math.min(row0MinX, x - HALF);
            row0MaxX = Math.max(row0MaxX, x + HALF);
          }
          const nextAnchor = {
            rowY: y,
            rowIdx: anchor.rowIdx,
            dir: anchor.dir,
            justBridged: false,
            edgeX: anchor.dir === 'left' ? (x - HALF - SEAM) : (x + HALF + SEAM),
            turnSquareX: x,
            prevWasVert: true
          };
          return {
            box: { x, y, w: 34, h: 68, orient, firstVal: innerVal, secondVal: outerVal },
            nextAnchor
          };
        }

        const orient = 'h';
        const x = anchor.dir === 'left' ? (anchor.edgeX - FULL) : (anchor.edgeX + FULL);
        const y = anchor.rowY;
        const firstVal = anchor.dir === 'left' ? outerVal : innerVal;
        const secondVal = anchor.dir === 'left' ? innerVal : outerVal;
        if (commitBounds && anchor.rowIdx === 0) {
          row0MinX = Math.min(row0MinX, x - FULL);
          row0MaxX = Math.max(row0MaxX, x + FULL);
        }
        const nextAnchor = {
          rowY: y,
          rowIdx: anchor.rowIdx,
          dir: anchor.dir,
          justBridged: false,
          edgeX: anchor.dir === 'left' ? (x - FULL - SEAM) : (x + FULL + SEAM),
          turnSquareX: anchor.dir === 'left' ? (x - HALF) : (x + HALF),
          prevWasVert: false
        };
        return {
          box: { x, y, w: 68, h: 34, orient, firstVal, secondVal },
          nextAnchor
        };
      }

      // Case C: Place 1 vertical U-turn bridge stone ('up' for left branch, 'down' for right branch)
      // directly on the outer square of the previous stone, and arm `justBridged = true` for the next stone!
      const goUp = branchSide === 'left';
      const orient = 'v';
      const x = anchor.turnSquareX;
      let y;
      let firstVal;
      let secondVal;
      let nextRowY;

      if (goUp) {
        const prevTopEdge = anchor.prevWasVert ? (anchor.rowY - FULL) : (anchor.rowY - HALF);
        y = prevTopEdge - SEAM - FULL;
        firstVal = outerVal;  // Top square is open for the next folded row
        secondVal = innerVal; // Bottom square touches previous stone's outer square below
        nextRowY = y - HALF;  // Next horizontal stone aligns flush with top square!
      } else {
        const prevBotEdge = anchor.prevWasVert ? (anchor.rowY + FULL) : (anchor.rowY + HALF);
        y = prevBotEdge + SEAM + FULL;
        firstVal = innerVal;  // Top square touches previous stone's outer square above
        secondVal = outerVal; // Bottom square is open for the next folded row
        nextRowY = y + HALF;  // Next horizontal stone aligns flush with bottom square!
      }

      const nextFoldDir = anchor.dir === 'left' ? 'right' : 'left';
      const nextEdgeX = nextFoldDir === 'right' ? (x + HALF + SEAM) : (x - HALF - SEAM);

      const nextAnchor = {
        rowY: nextRowY,
        rowIdx: anchor.rowIdx + 1,
        dir: nextFoldDir,
        justBridged: true,
        edgeX: nextEdgeX,
        turnSquareX: x,
        prevWasVert: true
      };

      return {
        box: { x, y, w: 34, h: 68, orient, firstVal, secondVal },
        nextAnchor
      };
    }

    for (const item of d.leftChain) {
      const res = stepBranch(leftAnchor, item, 'left', true);
      placed.push(res.box);
      leftAnchor = res.nextAnchor;
    }

    for (const item of d.rightChain) {
      const res = stepBranch(rightAnchor, item, 'right', true);
      placed.push(res.box);
      rightAnchor = res.nextAnchor;
    }

    let leftGhost = null;
    let rightGhost = null;
    if (d.pendingChoiceTileIdx !== null && d.youHand[d.pendingChoiceTileIdx]) {
      const sel = d.youHand[d.pendingChoiceTileIdx];
      const lInner = sel.a === d.leftEnd ? sel.a : sel.b;
      const lOuter = sel.a === d.leftEnd ? sel.b : sel.a;
      leftGhost = stepBranch(leftAnchor, { innerVal: lInner, outerVal: lOuter }, 'left', false).box;

      const rInner = sel.a === d.rightEnd ? sel.a : sel.b;
      const rOuter = sel.a === d.rightEnd ? sel.b : sel.a;
      rightGhost = stepBranch(rightAnchor, { innerVal: rInner, outerVal: rOuter }, 'right', false).box;
    }

    const allBoxes = placed.slice();
    if (leftGhost) allBoxes.push(leftGhost);
    if (rightGhost) allBoxes.push(rightGhost);

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const b of allBoxes) {
      minX = Math.min(minX, b.x - b.w / 2);
      maxX = Math.max(maxX, b.x + b.w / 2);
      minY = Math.min(minY, b.y - b.h / 2);
      maxY = Math.max(maxY, b.y + b.h / 2);
    }

    const spanW = Math.max(68, maxX - minX + 24);
    const spanH = Math.max(68, maxY - minY + 24);
    const maxFeltW = 316;
    const maxFeltH = 290;
    const scale = Math.min(1, maxFeltW / spanW, maxFeltH / spanH);
    const offsetX = -((minX + maxX) / 2);
    const offsetY = -((minY + maxY) / 2);

    return { placed, leftGhost, rightGhost, scale, offsetX, offsetY };
  }

  function initDominoMatch() {
    session.modeType = 'domino';
    session.youScore = 0;
    session.oppScore = 0;
    session.dominoGoal = 4; // META 4 / VENCE EM 4
    session.dominoHandNum = 1;
    session.dominoSettingsOpen = false;
    dealDominoHand('opp'); // Opponent opens MÃO 1 placing center tile so user starts with 7 tiles vs 6, DORMEM 14!
  }

  function pickDominoDealForBotControl(tiles) {
    let best = null;
    for (let i = 0; i < 24; i++) {
      const shuf = shuffle(tiles);
      const youHand = shuf.slice(0, 7);
      const oppHand = shuf.slice(7, 14);
      const boneyard = shuf.slice(14);
      // Count max suit concentration in youHand so unseen pool always retains >=4 tiles of every number 0..6
      const suitCounts = [0, 0, 0, 0, 0, 0, 0];
      let youPips = 0;
      for (const t of youHand) {
        suitCounts[t.a] += 1;
        if (t.b !== t.a) suitCounts[t.b] += 1;
        youPips += t.a + t.b;
      }
      const maxSuit = Math.max(...suitCounts);
      const score = (maxSuit <= 3 ? 100 : 0) + youPips;
      if (!best || score > best.score) {
        best = { shuf, youHand, oppHand, boneyard, score };
      }
    }
    return best;
  }

  function dealDominoHand(starter) {
    clearDominoTimers();
    const tiles = [];
    for (let a = 0; a <= 6; a++) {
      for (let b = a; b <= 6; b++) {
        tiles.push({ a, b, id: `${a}-${b}` });
      }
    }

    const initialDeal = session.botMustWin ? pickDominoDealForBotControl(tiles) : null;
    let shuf = initialDeal ? initialDeal.shuf : shuffle(tiles);
    let youHand = initialDeal ? initialDeal.youHand : shuf.slice(0, 7);
    let oppHand = initialDeal ? initialDeal.oppHand : shuf.slice(7, 14);
    let boneyard = initialDeal ? initialDeal.boneyard : shuf.slice(14); // 14 tiles sleep ("DORMEM 14")

    // On MÃO 1 (or when opponent opens), opponent plays their highest double (preferring 6-6) to center,
    // ensuring player has at least 1 playable tile so turn 1 matches Image 1 immediately!
    let centerTile = null;
    let firstTurn = starter;

    if (starter === 'opp') {
      // Ensure oppHand has a double (ideally 6-6 on MÃO 1) and youHand has at least 1 matching tile
      for (let attempt = 0; attempt < 15; attempt++) {
        const doublesInOpp = oppHand.filter((t) => t.a === t.b).sort((x, y) => y.a - x.a);
        const cand = session.dominoHandNum === 1
          ? (oppHand.find((t) => t.a === 6 && t.b === 6) || doublesInOpp[0])
          : (doublesInOpp[0] || oppHand[0]);
        if (cand && youHand.some((t) => t.a === cand.a || t.b === cand.b)) {
          centerTile = cand;
          oppHand = oppHand.filter((t) => t !== cand);
          break;
        }
        const nextDeal = session.botMustWin ? pickDominoDealForBotControl(tiles) : null;
        shuf = nextDeal ? nextDeal.shuf : shuffle(tiles);
        youHand = nextDeal ? nextDeal.youHand : shuf.slice(0, 7);
        oppHand = nextDeal ? nextDeal.oppHand : shuf.slice(7, 14);
        boneyard = nextDeal ? nextDeal.boneyard : shuf.slice(14);
      }
      if (!centerTile) {
        centerTile = oppHand.shift();
      }
      firstTurn = 'you';
    } else {
      // Player won previous hand -> player places first tile or highest double opens
      const youDoubles = youHand.filter((t) => t.a === t.b).sort((x, y) => y.a - x.a);
      centerTile = youDoubles[0] || youHand[0];
      youHand = youHand.filter((t) => t !== centerTile);
      firstTurn = 'opp';
    }

    // Sort player's hand cleanly so doubles & pips look tidy
    youHand.sort((x, y) => (x.a + x.b) - (y.a + y.b) || x.a - y.a);

    session.domino = {
      centerTile: { a: centerTile.a, b: centerTile.b },
      leftChain: [],
      rightChain: [],
      leftEnd: centerTile.a,
      rightEnd: centerTile.b,
      youHand,
      oppHand,
      boneyard, // Always 14 sleeping tiles in 2-seat classic!
      turn: firstTurn,
      turnSecondsLeft: DOMINO_TURN_SECONDS,
      consecutivePasses: 0,
      pendingChoiceTileIdx: null,
      lastPassWho: null,
      handSummary: null // Populated at end of hand (Image 5 card!)
    };

    playSfx('card');
    renderCurrentTable();
    startDominoTurnClock();
  }

  function canPlayDominoTile(tile, d) {
    return tile.a === d.leftEnd || tile.b === d.leftEnd || tile.a === d.rightEnd || tile.b === d.rightEnd;
  }

  function placeDominoOnSide(tile, side, d) {
    if (side === 'left') {
      const innerVal = tile.a === d.leftEnd ? tile.a : tile.b;
      const outerVal = tile.a === d.leftEnd ? tile.b : tile.a;
      d.leftChain.push({ innerVal, outerVal });
      d.leftEnd = outerVal;
    } else {
      const innerVal = tile.a === d.rightEnd ? tile.a : tile.b;
      const outerVal = tile.a === d.rightEnd ? tile.b : tile.a;
      d.rightChain.push({ innerVal, outerVal });
      d.rightEnd = outerVal;
    }
  }

  function computeDominoBatidaMeta(lastTile, matchedBothEnds, isBlocked) {
    if (isBlocked) {
      return { typeLabel: 'JOGO FECHADO', points: 1 };
    }
    const isDouble = lastTile && lastTile.a === lastTile.b;
    if (isDouble && matchedBothEnds) {
      return { typeLabel: 'CRUZADA', points: 4 };
    }
    if (!isDouble && matchedBothEnds) {
      return { typeLabel: 'LÁ E LÔ', points: 3 };
    }
    if (isDouble) {
      return { typeLabel: 'CARROÇA', points: 2 };
    }
    return { typeLabel: 'BATIDA SIMPLES', points: 1 };
  }

  function concludeDominoHand(winner, batidaMeta) {
    if (!session || session.finished || !session.domino) return;
    clearDominoTimers();
    const d = session.domino;
    d.pendingChoiceTileIdx = null;

    const pts = batidaMeta.points;
    if (winner === 'you') {
      session.youScore += pts;
      playSfx('win');
    } else {
      session.oppScore += pts;
    }
    session.matchRecord.score = `${session.youScore} x ${session.oppScore}`;

    const youPipSum = d.youHand.reduce((s, t) => s + t.a + t.b, 0);
    const oppPipSum = d.oppHand.reduce((s, t) => s + t.a + t.b, 0);

    d.handSummary = {
      handNum: session.dominoHandNum,
      typeLabel: batidaMeta.typeLabel,
      pointsAwarded: pts,
      winner, // 'you' | 'opp'
      headline: batidaMeta.typeLabel === 'JOGO FECHADO'
        ? (winner === 'you' ? 'Você venceu no fechado' : `${session.opponent} venceu`)
        : (winner === 'you' ? 'Você bateu' : `${session.opponent} bateu`),
      youPipSum,
      oppPipSum,
      youRemaining: d.youHand.slice(),
      oppRemaining: d.oppHand.slice(),
      sleptTiles: d.boneyard.slice()
    };

    renderCurrentTable();

    const reachedGoal = session.youScore >= session.dominoGoal || session.oppScore >= session.dominoGoal;
    dominoNextHandTimeout = setTimeout(() => {
      if (!session || session.finished) return;
      if (reachedGoal) {
        finishSession(session.youScore >= session.dominoGoal, `${session.youScore} x ${session.oppScore}`);
      } else {
        session.dominoHandNum += 1;
        dealDominoHand(winner);
      }
    }, reachedGoal ? 2200 : 4100);
  }

  function updateDominoTimerDomOnly() {
    const d = session?.domino;
    if (!d || d.handSummary || session.finished) return;
    const sec = Math.max(0, d.turnSecondsLeft);
    const isUrgent = sec <= 5;
    const pct = sec / DOMINO_TURN_SECONDS;
    // Circle r=31 -> circumference = 2 * pi * 31 = 194.7787
    const circ = 194.78;
    const dashOffset = (circ * (1 - pct)).toFixed(2);

    const activeRing = overlayEl?.querySelector('.dom-turn-ring-progress');
    const activePill = overlayEl?.querySelector('.dom-timer-pill');
    if (activeRing) {
      activeRing.setAttribute('stroke-dashoffset', dashOffset);
      activeRing.classList.toggle('urgent', isUrgent);
    }
    if (activePill) {
      activePill.textContent = `${sec}s`;
      activePill.classList.toggle('urgent', isUrgent);
    }
  }

  function startDominoTurnClock() {
    clearDominoTimers();
    if (!session || session.finished || session.modeType !== 'domino') return;
    const d = session.domino;
    if (!d || d.handSummary) return;

    d.turnSecondsLeft = DOMINO_TURN_SECONDS;
    updateDominoTimerDomOnly();

    dominoTickInterval = setInterval(() => {
      if (!session || session.finished || !session.domino || session.domino.handSummary) {
        clearDominoTimers();
        return;
      }
      d.turnSecondsLeft = Math.max(0, d.turnSecondsLeft - 1);
      updateDominoTimerDomOnly();

      if (d.turn === 'you') {
        const hasAnyNow = d.youHand.some((t) => canPlayDominoTile(t, d));
        // Se o jogador está sem peça nenhuma para encaixar e não clicou em "Passar a vez" em 3s, passa automaticamente sem nunca travar
        if (!hasAnyNow && d.turnSecondsLeft <= DOMINO_TURN_SECONDS - 3) {
          clearInterval(dominoTickInterval);
          dominoTickInterval = null;
          handleDominoPass('you');
          return;
        }
      }

      if (d.turnSecondsLeft <= 0) {
        clearInterval(dominoTickInterval);
        dominoTickInterval = null;
        if (d.turn === 'you') {
          // Timeout auto-action: play first valid tile or pass
          const playableIdx = d.youHand.findIndex((t) => canPlayDominoTile(t, d));
          if (playableIdx !== -1) {
            const autoTile = d.youHand[playableIdx];
            const autoSide = (autoTile.a === d.leftEnd || autoTile.b === d.leftEnd) ? 'left' : 'right';
            executePlayerDominoMove(playableIdx, autoSide);
          } else {
            handleDominoPass('you');
          }
        } else {
          aiDominoTurn();
        }
      }
    }, 1000);

    if (d.turn === 'opp') {
      // Opponent "PENSANDO..." for 1.6s - 2.4s so user sees the live timer ring & PENSANDO...
      const thinkMs = 1600 + Math.floor(Math.random() * 800);
      dominoAiTimeout = setTimeout(aiDominoTurn, thinkMs);
    }
  }

  function handleDominoPass(who) {
    if (!session || session.finished || !session.domino) return;
    const d = session.domino;
    if (d.handSummary) return;
    clearDominoTimers();
    d.pendingChoiceTileIdx = null;
    d.lastPassWho = who;
    d.consecutivePasses += 1;
    if (d.consecutivePasses >= 2) {
      if (session.botMustWin && d.boneyard.length > 0 && d.oppHand.length > 0) {
        const k = d.oppHand.length;
        const unseenSorted = [...d.oppHand, ...d.boneyard].sort((x, y) => (x.a + x.b) - (y.a + y.b));
        d.oppHand = unseenSorted.slice(0, k);
        d.boneyard = unseenSorted.slice(k);
      }
      const youSum = d.youHand.reduce((s, t) => s + t.a + t.b, 0);
      const oppSum = d.oppHand.reduce((s, t) => s + t.a + t.b, 0);
      const winner = session.botMustWin
        ? (oppSum <= youSum ? 'opp' : 'you')
        : (youSum <= oppSum ? 'you' : 'opp');
      concludeDominoHand(winner, computeDominoBatidaMeta(null, false, true));
      return;
    }
    d.turn = who === 'you' ? 'opp' : 'you';
    renderCurrentTable();
    startDominoTurnClock();
  }

  function executePlayerDominoMove(idx, forcedSide = null) {
    const d = session?.domino;
    if (!d || d.turn !== 'you' || d.handSummary) return;
    const tile = d.youHand[idx];
    if (!tile || !canPlayDominoTile(tile, d)) return;

    const fitsL = tile.a === d.leftEnd || tile.b === d.leftEnd;
    const fitsR = tile.a === d.rightEnd || tile.b === d.rightEnd;
    const openEndsEqual = d.leftEnd === d.rightEnd;

    if (!forcedSide && fitsL && fitsR && !openEndsEqual) {
      d.pendingChoiceTileIdx = idx;
      renderCurrentTable();
      updateDominoTimerDomOnly();
      return;
    }

    const matchedBothEnds = (tile.a === d.leftEnd && tile.b === d.rightEnd) ||
      (tile.b === d.leftEnd && tile.a === d.rightEnd);
    const chosenSide = forcedSide || (fitsL ? 'left' : 'right');

    d.youHand.splice(idx, 1);
    d.pendingChoiceTileIdx = null;
    d.consecutivePasses = 0;
    d.lastPassWho = null;
    placeDominoOnSide(tile, chosenSide, d);
    playSfx('card');

    if (d.youHand.length === 0) {
      concludeDominoHand('you', computeDominoBatidaMeta(tile, matchedBothEnds, false));
      return;
    }

    d.turn = 'opp';
    renderCurrentTable();
    startDominoTurnClock();
  }

  function aiDominoTurn() {
    if (!session || session.finished || session.modeType !== 'domino') return;
    const d = session.domino;
    if (!d || d.turn !== 'opp' || d.handSummary) return;

    if (session.botMustWin) {
      // Evaluate all valid unseen moves (oppHand + unseen sleeping boneyard) while keeping 28-tile set 100% intact
      const candidates = [];
      const pushMovesForTile = (tile, source, idx) => {
        if (tile.a === d.leftEnd || tile.b === d.leftEnd) {
          const nextLeft = tile.a === d.leftEnd ? tile.b : tile.a;
          candidates.push({ tile, source, idx, side: 'left', nextLeft, nextRight: d.rightEnd });
        }
        if (tile.a === d.rightEnd || tile.b === d.rightEnd) {
          const nextRight = tile.a === d.rightEnd ? tile.b : tile.a;
          candidates.push({ tile, source, idx, side: 'right', nextLeft: d.leftEnd, nextRight });
        }
      };
      d.oppHand.forEach((t, idx) => pushMovesForTile(t, 'opp', idx));
      d.boneyard.forEach((t, idx) => pushMovesForTile(t, 'bone', idx));

      if (candidates.length === 0) {
        handleDominoPass('opp');
        return;
      }

      const isWinningLastStone = d.oppHand.length === 1;
      candidates.forEach((c) => {
        let score = 0;
        if (isWinningLastStone) {
          const both = (c.tile.a === d.leftEnd && c.tile.b === d.rightEnd) || (c.tile.b === d.leftEnd && c.tile.a === d.rightEnd);
          score += 5000 + (both ? 400 : 0) + (c.tile.a === c.tile.b ? 200 : 0);
        } else {
          const youOptions = d.youHand.filter(
            (yt) => yt.a === c.nextLeft || yt.b === c.nextLeft || yt.a === c.nextRight || yt.b === c.nextRight
          ).length;

          // Never let player play their final tile on next turn!
          if (d.youHand.length === 1 && youOptions > 0) {
            score -= 10000;
          } else if (d.youHand.length <= 4) {
            // Once player gets to <= 4 tiles, aggressively lock board ends so player passes while bot empties hand
            score += youOptions === 0 ? 900 : -youOptions * 90;
          } else {
            // Early turns (5..7 tiles): allow 1-2 natural exchanges, slight preference for tight ends
            score += youOptions === 0 ? 45 : (20 - youOptions * 8);
          }

          // Check if unseen pool still has follow-up tiles for [nextLeft, nextRight]
          const unseenPool = [...d.oppHand, ...d.boneyard];
          const botFollowUps = unseenPool.filter(
            (ut) => ut !== c.tile && (ut.a === c.nextLeft || ut.b === c.nextLeft || ut.a === c.nextRight || ut.b === c.nextRight)
          ).length;
          score += Math.min(6, botFollowUps) * 18;
        }
        if (c.source === 'opp') score += 14;
        score += (c.tile.a === c.tile.b ? 12 : 0) + (c.tile.a + c.tile.b);
        c.score = score;
      });

      candidates.sort((a, b) => b.score - a.score);
      const best = candidates[0];
      let playedTile = null;
      if (best.source === 'opp') {
        playedTile = d.oppHand.splice(best.idx, 1)[0];
      } else {
        // Swap unseen sleeping tile with an unplayable / highest-pip tile in d.oppHand
        const boneTile = d.boneyard[best.idx];
        let swapOppIdx = d.oppHand.findIndex((ot) => !canPlayDominoTile(ot, d));
        if (swapOppIdx === -1) swapOppIdx = 0;
        d.boneyard[best.idx] = d.oppHand[swapOppIdx];
        d.oppHand.splice(swapOppIdx, 1);
        playedTile = boneTile;
      }

      const matchedBothEnds = (playedTile.a === d.leftEnd && playedTile.b === d.rightEnd) ||
        (playedTile.b === d.leftEnd && playedTile.a === d.rightEnd);

      d.consecutivePasses = 0;
      d.lastPassWho = null;
      placeDominoOnSide(playedTile, best.side, d);
      playSfx('card');

      if (d.oppHand.length === 0) {
        concludeDominoHand('opp', computeDominoBatidaMeta(playedTile, matchedBothEnds, false));
        return;
      }

      d.turn = 'you';
      renderCurrentTable();
      startDominoTurnClock();
      return;
    }

    const playableIndices = [];
    d.oppHand.forEach((t, idx) => {
      if (canPlayDominoTile(t, d)) playableIndices.push(idx);
    });

    if (playableIndices.length === 0) {
      handleDominoPass('opp');
      return;
    }

    // Prefer high-pip tiles / doubles like a real player
    playableIndices.sort((i1, i2) => {
      const t1 = d.oppHand[i1];
      const t2 = d.oppHand[i2];
      const s1 = (t1.a === t1.b ? 10 : 0) + t1.a + t1.b;
      const s2 = (t2.a === t2.b ? 10 : 0) + t2.a + t2.b;
      return s2 - s1;
    });

    const chosenIdx = playableIndices[0];
    const tile = d.oppHand.splice(chosenIdx, 1)[0];
    const matchedBothEnds = (tile.a === d.leftEnd && tile.b === d.rightEnd) ||
      (tile.b === d.leftEnd && tile.a === d.rightEnd);
    const fitsLeft = tile.a === d.leftEnd || tile.b === d.leftEnd;

    d.consecutivePasses = 0;
    d.lastPassWho = null;
    placeDominoOnSide(tile, fitsLeft ? 'left' : 'right', d);
    playSfx('card');

    if (d.oppHand.length === 0) {
      concludeDominoHand('opp', computeDominoBatidaMeta(tile, matchedBothEnds, false));
      return;
    }

    d.turn = 'you';
    renderCurrentTable();
    startDominoTurnClock();
  }

  // ==================== UNIFIED TABLE RENDERER ====================
  function renderCurrentTable() {
    if (!overlayEl || !session) return;
    const brl = (n) => n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    let scoreLeftLbl = 'VOCÊ';
    let scoreRightLbl = 'OPON.';
    let scoreLeftVal = '0';
    let scoreRightVal = '0';
    let oppMiniCount = 3;
    let centerHtml = '';
    let playerZoneHtml = '';

    // ---- TRUCO VIEW (1:1 AUTHENTIC VIDEO REPLICA WITH ANIMATIONS) ----
    if (session.modeType === 'truco') {
      const t = session.truco;
      const sec = Math.max(0, Math.ceil((t.clockRemMs ?? TRUCO_TURN_MS) / 1000));
      const pct = Math.max(0, Math.min(100, ((t.clockRemMs ?? TRUCO_TURN_MS) / (t.clockTotalMs || TRUCO_TURN_MS)) * 100));
      const inCritHand = session.youScore >= t.critPts || session.oppScore >= t.critPts;
      const critLabelUpper = session.isMineiro ? 'MÃO DE DEZ' : 'MÃO DE ONZE';
      const critLabelLower = session.isMineiro ? 'mão de dez' : 'mão de onze';
      const nextVal = nextTrucoStake(t.handValue, session.isMineiro);
      const reRaiseVal = t.proposedValue ? nextTrucoStake(t.proposedValue, session.isMineiro) : null;

      const isYouActiveTurn = !session.finished &&
        t.dealingPhase === 'done' &&
        t.turn === 'you' &&
        !t.locked &&
        !t.awaitingYouTrucoDecision &&
        !t.awaitingOppTrucoResponse &&
        !t.awaitingMaoCritDecision &&
        !t.handResultPill;

      const isOppThinking = !session.finished &&
        t.dealingPhase === 'done' &&
        t.turn === 'opp' &&
        !t.handResultPill &&
        !t.awaitingYouTrucoDecision;

      const trucoStampSvg = `
        <svg class="dom-stamp-bg-svg" viewBox="0 0 332 58" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <mask id="trucoStampTeethMask">
              <rect x="3" y="3" width="326" height="52" rx="2" fill="#FFFFFF" />
              ${Array.from({ length: 28 }).map((_, i) => {
                const cx = 9 + i * 11.6;
                return `<circle cx="${cx.toFixed(1)}" cy="3" r="3.1" fill="#000000" /><circle cx="${cx.toFixed(1)}" cy="55" r="3.1" fill="#000000" />`;
              }).join('')}
              ${Array.from({ length: 5 }).map((_, i) => {
                const cy = 9 + i * 10;
                return `<circle cx="3" cy="${cy}" r="3.1" fill="#000000" /><circle cx="329" cy="${cy}" r="3.1" fill="#000000" />`;
              }).join('')}
            </mask>
          </defs>
          <rect x="3" y="3" width="326" height="52" fill="#E8DFCA" mask="url(#trucoStampTeethMask)" />
        </svg>
      `;

      const trickDotsHtml = [0, 1, 2].map((i) => {
        const r = t.tricks[i];
        const isCurrent = i === t.tricks.length && !t.handResultPill;
        const cls = r ? `won-${r}` : (isCurrent ? 'current' : '');
        return `<span class="tc-sb-trick-dot ${cls}"></span>`;
      }).join('');

      const leftDeckOrViraHtml = session.isMineiro
        ? `<div class="tc-hud-deck-mini">${buildCheckeredBackHtml('hud-mini')}</div>`
        : `<div class="tc-hud-vira-mini" title="Vira: ${t.vira.rank}${t.vira.sym}">
            <span class="${t.vira.color}">${t.vira.rank}<small>${t.vira.sym}</small></span>
          </div>`;

      const manilhasStripHtml = `
        <div class="tc-manilhas-hud">
          ${leftDeckOrViraHtml}
          <div class="tc-manilhas-strip-wrap">
            <div class="tc-manilhas-strip">
              ${t.manilhaPreviewCards.map((mc, idx) => `
                <span class="tc-mini-mcard ${mc.color}" style="z-index:${idx + 1};">
                  <span class="tc-mm-top"><b>${mc.rank}</b><i>${mc.sym}</i></span>
                  <strong class="tc-mm-bot">${mc.rank}</strong>
                </span>
              `).join('')}
            </div>
            <span class="tc-manilhas-caption">manilhas</span>
          </div>
        </div>
      `;

      const oppMiniCountNow = t.dealingPhase === 'deck' ? 0 : t.oppHand.length;
      const oppMiniFanHtml = oppMiniCountNow > 0
        ? `
          <div class="tc-opp-mini-fan count-${oppMiniCountNow}">
            ${Array.from({ length: oppMiniCountNow }).map((_, idx) => `
              <div class="tc-opp-mini-slot s-${idx}">${buildCheckeredBackHtml('opp-fan')}</div>
            `).join('')}
          </div>
        `
        : '';

      let centerFeltBodyHtml = '';
      if (t.dealingPhase === 'deck') {
        centerFeltBodyHtml = `
          <div class="tc-center-deal-stack">
            <div class="tc-deal-3d-deck">${buildCheckeredBackHtml('deal-deck-card')}</div>
          </div>
        `;
      } else if (t.showcasedCards) {
        centerFeltBodyHtml = `
          <div class="tc-showcase-tray">
            <div class="tc-showcase-cards">
              ${t.showcasedCards.cards.map((c, idx) => `
                <div class="tc-showcase-slot s-${idx}">${buildCardHtml(c, { trucoLarge: true })}</div>
              `).join('')}
            </div>
            <span class="tc-showcase-badge">${t.showcasedCards.label}</span>
          </div>
        `;
      } else if (t.playedCardsOrder.length > 0) {
        centerFeltBodyHtml = `
          <div class="tc-played-stack">
            ${t.playedCardsOrder.map((entry, i) => `
              <div class="tc-played-card-slot pos-${i} from-${entry.who}">
                ${buildCardHtml(entry.card, { trucoLarge: true })}
              </div>
            `).join('')}
            ${t.trickResultPill ? `<div class="tc-trick-outcome-pill ${t.trickResultPill.cls}">${t.trickResultPill.text}</div>` : ''}
          </div>
        `;
      }

      const feltShoutHtml = t.feltShout
        ? `
          <div class="tc-felt-shout-overlay">
            <strong class="tc-felt-shout-word">${t.feltShout.word}</strong>
            <span class="tc-felt-shout-sub">${t.feltShout.subText}</span>
          </div>
        `
        : '';

      const handResultFeltHtml = t.handResultPill
        ? `
          <div class="tc-hand-result-banner">
            <strong class="tc-hr-text">${t.handResultPill.leftText}</strong>
            <span class="tc-hr-pill ${t.handResultPill.cls}">${t.handResultPill.badgeText}</span>
          </div>
        `
        : '';

      const abreYouBadgeHtml = (t.youAtCrit && !t.handResultPill)
        ? `<div class="tc-abre-you-pill"><span class="tc-abre-tag">ABRE</span><strong>Você</strong></div>`
        : '';

      let playerHandFanHtml = '';
      if (t.dealingPhase === 'fly') {
        playerHandFanHtml = `
          <div class="tc-player-fan count-3">
            <div class="tc-fan-card-wrap slot-0 fly-deal">${buildCheckeredBackHtml('player-fan-back')}</div>
            <div class="tc-fan-card-wrap slot-1 fly-deal">${buildCheckeredBackHtml('player-fan-back')}</div>
            <div class="tc-fan-card-wrap slot-2 fly-deal">${buildCheckeredBackHtml('player-fan-back')}</div>
          </div>
        `;
      } else if (t.dealingPhase === 'done' && t.youHand.length > 0) {
        const cnt = t.youHand.length;
        const dimCls = !isYouActiveTurn ? 'waiting-dim' : '';
        playerHandFanHtml = `
          <div class="tc-player-fan count-${cnt} ${dimCls}" id="trucoPlayerHand">
            ${t.youHand.map((card, idx) => `
              <div class="tc-fan-card-wrap slot-${idx} ${isYouActiveTurn ? 'can-play' : ''}">
                ${buildCardHtml(card, {
                  trucoLarge: true,
                  interactive: isYouActiveTurn,
                  showManilhaBadge: true,
                  dataIdx: idx
                })}
              </div>
            `).join('')}
          </div>
        `;
      }

      const cobertaBtnHtml = (isYouActiveTurn && t.tricks.length >= 1 && t.youHand.length > 0)
        ? `
          <button type="button" class="tc-coberta-btn ${t.cobertaArmed ? 'armed' : ''}" id="btnToggleCoberta">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 19c-4.5 0-8.2-2.7-9.9-7a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4.2c4.5 0 8.2 2.7 9.9 7a18.5 18.5 0 0 1-2.16 3.19" />
              <line x1="2" y1="2" x2="22" y2="22" />
            </svg>
            <span>Coberta</span>
          </button>
        `
        : '';

      const reagirBtnHtml = `
        <button type="button" class="tc-reagir-btn" id="btnTrucoReagir">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M8.5 14.5C9.3 15.8 10.5 16.5 12 16.5C13.5 16.5 14.7 15.8 15.5 14.5" />
            <circle cx="9" cy="10" r="1" fill="currentColor" />
            <circle cx="15" cy="10" r="1" fill="currentColor" />
          </svg>
          <span>Reagir</span>
        </button>
      `;

      let bottomHudHtml = '';
      if (t.awaitingYouTrucoDecision) {
        const callWord = trucoStakeDisplayWord(t.proposedValue);
        const oppVerb = t.handValue > t.basePts ? 'devolveu' : 'pediu';
        bottomHudHtml = `
          <div class="tc-cream-sheet">
            <div class="tc-sheet-top-meta">
              <span>${session.opponent} ${oppVerb}</span>
              <strong class="tc-live-sec navy">${sec}s</strong>
            </div>
            <div class="tc-sheet-bar-track">
              <div class="tc-live-bar-fill" style="width:${pct.toFixed(1)}%;"></div>
            </div>
            <div class="tc-sheet-headline-row">
              <strong class="tc-sheet-red-call">${callWord}</strong>
              <span class="tc-sheet-vale-sub">vale ${t.proposedValue} se aceitar</span>
            </div>
            <div class="tc-sheet-btns-row ${reRaiseVal ? 'three' : 'two'}">
              <button type="button" class="tc-sheet-btn corro" id="btnRunTruco">Corro</button>
              <button type="button" class="tc-sheet-btn aceito" id="btnAcceptTruco">Aceito</button>
              ${reRaiseVal ? `<button type="button" class="tc-sheet-btn reraise" id="btnReRaiseTruco">${trucoStakeDisplayWord(reRaiseVal)}</button>` : ''}
            </div>
          </div>
        `;
      } else if (t.awaitingMaoCritDecision) {
        const playWorth = session.isMineiro ? 4 : 3;
        bottomHudHtml = `
          <div class="tc-cream-sheet">
            <div class="tc-sheet-top-meta">
              <span>Você está com ${t.critPts}</span>
              <strong class="tc-live-sec navy">${sec}s</strong>
            </div>
            <div class="tc-sheet-bar-track">
              <div class="tc-live-bar-fill" style="width:${pct.toFixed(1)}%;"></div>
            </div>
            <div class="tc-sheet-headline-row">
              <strong class="tc-sheet-navy-call">${session.isMineiro ? 'Mão de dez' : 'Mão de onze'}</strong>
              <span class="tc-sheet-vale-sub">correr dá ${t.basePts} a ${session.opponent}</span>
            </div>
            <div class="tc-sheet-btns-row two">
              <button type="button" class="tc-sheet-btn correr-navy" id="btnRunMaoCrit">Correr</button>
              <button type="button" class="tc-sheet-btn aceito" id="btnPlayMaoCrit">Jogar · vale ${playWorth}</button>
            </div>
          </div>
        `;
      } else {
        let dockInnerHtml = '';
        if (t.canShowMyCards) {
          dockInnerHtml = `
            <button type="button" class="tc-show-cards-btn" id="btnShowMyCards">Mostrar minhas cartas</button>
            ${reagirBtnHtml}
          `;
        } else if (t.handResultPill || t.showcasedCards) {
          dockInnerHtml = `
            <div class="tc-dock-info-capsule">
              <span class="tc-clock-mini">🕒</span>
              <span>A próxima mão já vem</span>
            </div>
            ${reagirBtnHtml}
          `;
        } else if (t.awaitingOppTrucoResponse) {
          dockInnerHtml = `
            <div class="tc-dock-opp-capsule">
              <img src="/domino-av-opp.png?v=20261226z" alt="" class="tc-dock-opp-av" />
              <div class="tc-dock-opp-texts">
                <strong>${session.opponent} responde</strong>
                ${t.handValue > t.basePts ? `<span>a mão já vale ${t.handValue}</span>` : ''}
              </div>
              <strong class="tc-live-sec amber">${sec}s</strong>
              <div class="tc-capsule-bottom-bar"><div class="tc-live-bar-fill" style="width:${pct.toFixed(1)}%;"></div></div>
            </div>
            ${reagirBtnHtml}
          `;
        } else if (t.turn === 'opp' && t.dealingPhase !== 'deck') {
          dockInnerHtml = `
            <div class="tc-dock-opp-capsule">
              <img src="/domino-av-opp.png?v=20261226z" alt="" class="tc-dock-opp-av" />
              <div class="tc-dock-opp-texts">
                <strong>Vez de ${session.opponent}</strong>
                <span>pensando...</span>
              </div>
              <strong class="tc-live-sec amber">${sec}s</strong>
              <div class="tc-capsule-bottom-bar"><div class="tc-live-bar-fill" style="width:${pct.toFixed(1)}%;"></div></div>
            </div>
            ${reagirBtnHtml}
          `;
        } else {
          // Your turn dock ("Correr" | "Truco! vale 4" | "Reagir")
          let centerTrucoBtnHtml = '';
          if (inCritHand) {
            centerTrucoBtnHtml = `
              <button type="button" class="tc-truco-main-btn muted" disabled>
                <strong>Truco!</strong>
                <small>não vale na ${critLabelLower}</small>
              </button>
            `;
          } else if (t.lastRaiser === 'you' && nextVal) {
            centerTrucoBtnHtml = `
              <button type="button" class="tc-truco-main-btn muted" disabled>
                <strong>${trucoStakeDisplayWord(nextVal)}</strong>
                <small>só ${session.opponent} pede agora</small>
              </button>
            `;
          } else if (nextVal) {
            const trucoDisabled = !isYouActiveTurn;
            centerTrucoBtnHtml = `
              <button type="button" class="tc-truco-main-btn active" id="btnShoutTruco" ${trucoDisabled ? 'disabled' : ''}>
                <strong>${trucoStakeDisplayWord(nextVal)}</strong>
                <span class="tc-vale-pill">vale ${nextVal}</span>
              </button>
            `;
          } else {
            centerTrucoBtnHtml = `
              <button type="button" class="tc-truco-main-btn muted" disabled>
                <strong>Doze!</strong>
                <small>valor máximo</small>
              </button>
            `;
          }

          dockInnerHtml = `
            <button type="button" class="tc-correr-btn" id="btnTrucoGiveUpHand" ${!isYouActiveTurn ? 'disabled' : ''}>Correr</button>
            ${centerTrucoBtnHtml}
            ${reagirBtnHtml}
          `;
        }

        const showTopTimerBar = (t.turn === 'you' || t.dealingPhase !== 'done') && !t.handResultPill && !t.awaitingOppTrucoResponse;

        bottomHudHtml = `
          <div class="tc-bottom-hud">
            <div class="tc-status-line">
              <div class="tc-status-left">
                <span class="tc-status-dot ${t.dotColor}"></span>
                <span>${t.statusMsg}</span>
              </div>
              ${showTopTimerBar ? `<strong class="tc-live-sec coral">${sec}s</strong>` : ''}
            </div>
            ${showTopTimerBar
              ? `<div class="tc-top-bar-track"><div class="tc-live-bar-fill" style="width:${pct.toFixed(1)}%;"></div></div>`
              : `<div class="tc-top-bar-spacer"></div>`}
            <div class="tc-dock-row">
              ${dockInnerHtml}
            </div>
          </div>
        `;
      }

      const settingsPopoverHtml = session.dominoSettingsOpen ? `
        <div class="dom-settings-popover" id="domSettingsPopover">
          <button type="button" class="dom-settings-item" id="btnDomToggleSound">
            <span>Sons da mesa</span>
            <strong>${(!window.__naipeState || window.__naipeState.tableSounds !== false) ? 'Ligado' : 'Mudo'}</strong>
          </button>
          <button type="button" class="dom-settings-item leave" id="btnLeaveGameTable">
            <span>Sair da mesa</span>
            <span>✕</span>
          </button>
        </div>
      ` : '';

      const rulesPopoverHtml = session.trucoRulesOpen ? `
        <div class="dom-settings-popover right-side" id="trucoRulesPopover">
          <div style="padding:8px 10px;font-size:12px;line-height:1.45;color:#DCE7FA;">
            <strong style="display:block;color:#EFE2C4;margin-bottom:4px;">${session.game.title}</strong>
            ${session.isMineiro
              ? 'Manilhas fixas: 4♣ (Zap) > 7♥ > A♠ > 7♦. Mão vale 2 (Truco 4, Oito 8, Dez 10, Doze 12).'
              : 'Manilhas definidas pela carta seguinte ao Vira (♣ > ♥ > ♠ > ♦). Mão vale 1 (Truco 3, Seis 6, Nove 9, Doze 12).'}
          </div>
        </div>
      ` : '';

      const emojiPickerHtml = session.trucoEmojiOpen ? `
        <div class="tc-emoji-picker" id="trucoEmojiPicker">
          <button type="button" data-tc-emoji="🔥">🔥</button>
          <button type="button" data-tc-emoji="😂">😂</button>
          <button type="button" data-tc-emoji="👏">👏</button>
          <button type="button" data-tc-emoji="😤">😤</button>
        </div>
      ` : '';

      const floatingEmojiHtml = session.trucoFloatingEmoji
        ? `<div class="tc-floating-emoji">${session.trucoFloatingEmoji}</div>`
        : '';

      const waitToastHtml = t.waitToastVisible
        ? `
          <div class="tc-wait-toast">
            <span class="tc-wait-i">i</span>
            <strong>Aguarde sua vez.</strong>
          </div>
        `
        : '';

      const finishModalTrucoHtml = session.finished ? buildPostMatchScreenHtml(brl) : '';

      overlayEl.innerHTML = `
        <div class="game-table-shell domino-authentic-shell truco-video-shell">
          <div class="tc-blurrable-stage ${session.trucoBlurringEnd ? 'tc-blurring-out' : ''}">
            <div class="dom-bg-halftone" aria-hidden="true"></div>

            <!-- Top Header: Gear + Perforated Stamp Scoreboard (with Trick Dots & VALE) + Menu -->
            <header class="dom-header-area">
              <div class="dom-top-row tc-top-row">
                <button type="button" class="dom-gear-btn" id="btnDomGear" aria-label="Opções da mesa">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="3.2" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                </button>

                <div class="dom-stamp-scoreboard tc-stamp-scoreboard">
                  ${inCritHand ? `<span class="tc-crit-top-pill">${critLabelUpper}</span>` : ''}
                  ${t.scorePop ? `<span class="tc-score-pop-pill ${t.scorePop.side}">+${t.scorePop.pts}</span>` : ''}
                  ${trucoStampSvg}
                  <div class="dom-stamp-content tc-stamp-grid">
                    <div class="dom-sb-col left">
                      <span class="dom-sb-team">Você</span>
                      <strong class="dom-sb-num">${session.youScore}</strong>
                    </div>
                    <div class="dom-sb-col mid tc-mid-col">
                      <div class="tc-sb-dots-row">${trickDotsHtml}</div>
                      <div class="tc-sb-vale-row">
                        <span class="dom-sb-meta-lbl">VALE</span>
                        <span class="tc-vale-circle">${t.handValue}</span>
                      </div>
                    </div>
                    <div class="dom-sb-col right">
                      <strong class="dom-sb-num rival">${session.oppScore}</strong>
                      <span class="dom-sb-team rival">Rival</span>
                    </div>
                  </div>
                </div>

                <button type="button" class="dom-gear-btn" id="btnTrucoRulesMenu" aria-label="Regras da mesa">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                    <line x1="6" y1="8" x2="18" y2="8" />
                    <line x1="6" y1="12" x2="15" y2="12" />
                    <line x1="6" y1="16" x2="18" y2="16" />
                  </svg>
                </button>
              </div>

              ${settingsPopoverHtml}
              ${rulesPopoverHtml}

              <div class="dom-prize-subpill tc-prize-centered">
                <svg class="dom-prize-chip-svg" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <circle cx="10" cy="10" r="8.5" stroke="#DCE7FA" stroke-width="1.5" />
                  <circle cx="10" cy="10" r="6" stroke="#DCE7FA" stroke-width="1.2" stroke-dasharray="2.4 1.8" />
                  <text x="10" y="13" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="8.5">N</text>
                </svg>
                <span class="dom-prize-lbl">PRÊMIO</span>
                <strong class="dom-prize-val">R$ ${brl(session.netPrize)}</strong>
                <span class="dom-prize-sep">|</span>
                <span class="dom-prize-goal">VENCE EM 12</span>
              </div>
            </header>

            <!-- Green Felt Table + Top Rival Seat + Player Fanned Cards Overlapping Bottom Rim -->
            <div class="tc-table-stage">
              <div class="tc-felt-frame">
                <!-- Opponent Seat Straddling Top Center Rim -->
                <div class="tc-opp-top-seat">
                  ${t.oppAtCrit && !t.handResultPill ? `<span class="tc-opp-abre-badge">ABRE</span>` : ''}
                  <div class="tc-opp-av-ring ${(isOppThinking || t.awaitingOppTrucoResponse) ? 'glow' : ''}">
                    <img src="/domino-av-opp.png?v=20261226z" alt="${session.opponent}" class="dom-seat-avatar-img" />
                  </div>
                  <div class="tc-opp-name-tag">
                    <strong>${session.opponent}</strong>
                    ${t.awaitingOppTrucoResponse
                      ? `<span class="tc-opp-subtxt">respondendo...</span>`
                      : (isOppThinking ? `<span class="tc-opp-subtxt">pensando...</span>` : '')}
                  </div>
                </div>

                <div class="tc-felt-cloth">
                  ${manilhasStripHtml}
                  ${oppMiniFanHtml}

                  <svg class="dom-felt-watermark tc-watermark" viewBox="0 0 132 54" aria-hidden="true">
                    <use href="#logo-naipe"></use>
                  </svg>

                  ${centerFeltBodyHtml}
                  ${feltShoutHtml}
                  ${handResultFeltHtml}
                  ${abreYouBadgeHtml}
                </div>
              </div>

              <div class="tc-hand-dock-area">
                ${playerHandFanHtml}
                ${cobertaBtnHtml}
              </div>
            </div>

            ${emojiPickerHtml}
            ${floatingEmojiHtml}
            ${waitToastHtml}
            ${bottomHudHtml}
          </div>

          ${finishModalTrucoHtml}
        </div>
      `;

      wireTableEvents();
      return;
    }

    // ---- CACHETA VIEW (1:1 LIVE VIDEO REPLICA: RECLINED 3D TABLE, GROUPED MELDS, DRAG & BATEU SHOWCASE) ----
    if (session.modeType === 'cacheta') {
      const c = session.cacheta;
      const meta = computeCachetaGroupsMeta(c.youGroups);
      const isShowcase = Boolean(c.bateuShowcase);
      const isDrawPhase = !session.finished && !isShowcase && c.phase === 'draw';
      const isDiscardPhase = !session.finished && !isShowcase && c.phase === 'discard';
      const isYouTurn = isDrawPhase || isDiscardPhase;
      const isOppTurn = !session.finished && !isShowcase && c.phase === 'opp';

      const sec = Math.max(0, c.turnSecondsLeft ?? CACHETA_TURN_SECONDS);
      const isUrgent = sec <= 5;
      const circ = 194.78;
      const dashOffset = (circ * (1 - sec / CACHETA_TURN_SECONDS)).toFixed(2);
      const topDiscard = c.discard[c.discard.length - 1] || null;

      const stampPerforatedSvg = `
        <svg class="dom-stamp-bg-svg" viewBox="0 0 332 56" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <mask id="cachStampTeethMask">
              <rect x="2.5" y="2.5" width="327" height="51" rx="1.5" fill="#FFFFFF" />
              ${Array.from({ length: 39 }).map((_, i) => {
                const cx = 6.2 + i * 8.4;
                return `<circle cx="${cx.toFixed(1)}" cy="2.5" r="2.05" fill="#000000" /><circle cx="${cx.toFixed(1)}" cy="53.5" r="2.05" fill="#000000" />`;
              }).join('')}
              ${Array.from({ length: 6 }).map((_, i) => {
                const cy = 7.2 + i * 8.3;
                return `<circle cx="2.5" cy="${cy.toFixed(1)}" r="2.05" fill="#000000" /><circle cx="329.5" cy="${cy.toFixed(1)}" r="2.05" fill="#000000" />`;
              }).join('')}
            </mask>
          </defs>
          <rect x="2.5" y="2.5" width="327" height="51" fill="#E8DFCA" mask="url(#cachStampTeethMask)" />
        </svg>
      `;

      const wildSuitsSvg = c.wildColor === 'red'
        ? `
          <svg class="cach-wild-suit-ico" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,1.6 21.4,12 12,22.4 2.6,12" fill="currentColor" /></svg>
          <svg class="cach-wild-suit-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.6C10.5 20.1 2.2 13.7 2.2 8.1C2.2 4.7 4.8 2.4 7.7 2.4C9.7 2.4 11.2 3.5 12 5.1C12.8 3.5 14.3 2.4 16.3 2.4C19.2 2.4 21.8 4.7 21.8 8.1C21.8 13.7 13.5 20.1 12 21.6Z" fill="currentColor" /></svg>
        `
        : `
          <svg class="cach-wild-suit-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2C9.5 2.2 7.6 4.1 7.6 6.5C7.6 7.8 8.2 9 9.1 9.8C8.5 9.6 7.8 9.4 7 9.4C4.5 9.4 2.5 11.4 2.5 13.9C2.5 16.4 4.5 18.4 7 18.4C8.8 18.4 10.3 17.4 11 15.9L9.3 22.2H14.7L13 15.9C13.7 17.4 15.2 18.4 17 18.4C19.5 18.4 21.5 16.4 21.5 13.9C21.5 11.4 19.5 9.4 17 9.4C16.2 9.4 15.5 9.6 14.9 9.8C15.8 9 16.4 7.8 16.4 6.5C16.4 4.1 14.5 2.2 12 2.2Z" fill="currentColor" /></svg>
          <svg class="cach-wild-suit-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8C8.6 6.4 2.6 10.1 2.6 14.5C2.6 17.5 4.9 19.3 7.4 19.3C9.1 19.3 10.4 18.4 11.1 17.3L9.3 22.2H14.7L12.9 17.3C13.6 18.4 14.9 19.3 16.6 19.3C19.1 19.3 21.4 17.5 21.4 14.5C21.4 10.1 15.4 6.4 12 1.8Z" fill="currentColor" /></svg>
        `;

      const renderTurnRing = (active) => active ? `
        <svg class="dom-turn-ring-svg" viewBox="0 0 68 68" aria-hidden="true">
          <circle class="dom-turn-ring-track" cx="34" cy="34" r="31" />
          <circle class="dom-turn-ring-progress ${isUrgent ? 'urgent' : ''}" cx="34" cy="34" r="31" stroke-dasharray="${circ}" stroke-dashoffset="${dashOffset}" />
        </svg>
        <span class="dom-timer-pill ${isUrgent ? 'urgent' : ''}">${sec}s</span>
      ` : '';

      const settingsPopoverHtml = session.dominoSettingsOpen ? `
        <div class="dom-settings-popover" id="domSettingsPopover">
          <button type="button" class="dom-settings-item" id="btnDomToggleSound">
            <span>Sons da mesa</span>
            <strong>${(!window.__naipeState || window.__naipeState.tableSounds !== false) ? 'Ligado' : 'Mudo'}</strong>
          </button>
          <button type="button" class="dom-settings-item leave" id="btnLeaveGameTable">
            <span>Sair da mesa</span>
            <span>✕</span>
          </button>
        </div>
      ` : '';

      // Top "ⓘ Aguarde sua vez." cream pill toast centered over scoreboard (ref_cach_05_opp_turn_toast.png)
      const topWaitToastHtml = c.waitToastVisible ? `
        <div class="cach-top-wait-toast">
          <span class="tc-wait-i">i</span>
          <strong>Aguarde sua vez.</strong>
        </div>
      ` : '';

      let centerFeltContentHtml = '';
      if (isShowcase) {
        const sc = c.bateuShowcase;
        centerFeltContentHtml = `
          <div class="cach-bateu-showcase" id="cachBateuShowcaseCard" title="Toque para continuar">
            <div class="cach-bs-header">
              <strong>${sc.whoLabel}</strong>
              <span>${sc.subTitle}</span>
            </div>
            <div class="cach-bs-body">
              <div class="cach-bs-melds">
                ${sc.melds.map((grp) => `
                  <div class="cach-bs-group">
                    ${grp.map((card) => `
                      <div class="cach-bs-card-wrap">
                        ${buildCardHtml(card, { trucoLarge: true, extraCls: 'cach-bs-mini-card' })}
                      </div>
                    `).join('')}
                  </div>
                `).join('')}
              </div>
              ${sc.saiuCard ? `
                <div class="cach-bs-saiu-col">
                  <div class="cach-bs-saiu-card">
                    ${buildCardHtml(sc.saiuCard, { trucoLarge: true, extraCls: 'cach-bs-mini-card' })}
                  </div>
                  <span class="cach-bs-saiu-lbl">SAIU</span>
                </div>
              ` : ''}
            </div>
          </div>
        `;
      } else {
        const downArrowSvg = `<svg class="cach-hint-arrow-svg" viewBox="0 0 12 20" fill="none" aria-hidden="true"><path d="M6 1.2V18.2M2.2 14.3L6 18.4L9.8 14.3" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        centerFeltContentHtml = `
          <div class="cach-felt-piles-stage">
            <!-- Left Pile: MONTE stack + tilted VIRA card -->
            <div class="cach-pile-col">
              <span class="cach-float-hint ${isDrawPhase ? 'gold show' : ''}">${downArrowSvg}<span>compre</span></span>
              <button type="button" class="cach-monte-vira-btn ${isDrawPhase ? 'can-draw' : ''}" id="btnCachetaMonte" aria-label="Comprar do Monte">
                <div class="cach-vira-peek" title="Vira: ${c.vira.rank}${c.vira.sym}">
                  ${buildCardHtml(c.vira, { trucoLarge: true, extraCls: 'cach-table-card vira-card' })}
                </div>
                <div class="cach-monte-3d-stack ${isDrawPhase ? 'glow-gold' : ''}">
                  ${buildCheckeredBackHtml('cach-table-back')}
                </div>
              </button>
              <div class="cach-pile-labels">
                <span class="cach-dark-count-pill">MONTE ${c.stock.length}</span>
                <span class="cach-vira-txt">VIRA</span>
              </div>
            </div>

            <!-- Right Pile: LIXO card + dashed trash dropzone -->
            <div class="cach-pile-col">
              <span class="cach-float-hint ${isDrawPhase ? 'gold show' : (isDiscardPhase ? 'emerald show' : '')}">
                ${downArrowSvg}<span>${isDiscardPhase ? 'descarte' : 'compre'}</span>
              </span>
              <button type="button" class="cach-lixo-btn ${isDrawPhase ? 'can-draw' : ''} ${isDiscardPhase ? 'can-discard' : ''}" id="btnCachetaLixo" aria-label="Lixo">
                <div class="cach-lixo-top-card ${isDrawPhase && topDiscard ? 'glow-gold' : ''}">
                  ${topDiscard
                    ? buildCardHtml(topDiscard, { trucoLarge: true, extraCls: 'cach-table-card' })
                    : `<div class="cach-empty-lixo"></div>`}
                </div>
                <div class="cach-lixo-trash-peek ${isDiscardPhase ? 'active-drop' : ''}">
                  <svg width="11" height="12" viewBox="0 0 14 16" fill="none" aria-hidden="true">
                    <path d="M2.2 4.2H11.8M5.2 4.2V2.6C5.2 2.1 5.6 1.8 6.1 1.8H7.9C8.4 1.8 8.8 2.1 8.8 2.6V4.2M3.4 4.2L4 13.4C4 14 4.5 14.4 5.1 14.4H8.9C9.5 14.4 10 14 10 13.4L10.6 4.2" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </div>
              </button>
              <div class="cach-pile-labels center">
                <span class="cach-dark-count-pill">LIXO ${c.discard.length}</span>
              </div>
            </div>
          </div>
        `;
      }

      let feltPromptHtml = '';
      if (isShowcase) {
        feltPromptHtml = `
          <div class="dom-turn-pill waiting cach-felt-pill">
            <span class="dom-pill-dot muted"></span>
            <span>Fim de jogo</span>
          </div>
        `;
      } else if (isDrawPhase) {
        feltPromptHtml = `
          <div class="dom-turn-pill active cach-felt-pill">
            <span class="dom-pill-dot"></span>
            <span>Compre do monte ou do lixo</span>
          </div>
        `;
      } else if (isDiscardPhase) {
        feltPromptHtml = `
          <div class="dom-turn-pill active cach-felt-pill">
            <span class="dom-pill-dot"></span>
            <span>Toque ou arraste uma carta até o lixo</span>
          </div>
        `;
      } else {
        feltPromptHtml = `
          <div class="dom-turn-pill waiting cach-felt-pill">
            <span class="dom-pill-dot muted"></span>
            <span>Vez de ${session.opponent}</span>
          </div>
        `;
      }

      const isCompactHand = meta.totalCards >= 10 || meta.cleanGroups.length >= 4;

      const handGroupsHtml = meta.cleanGroups.map((grp, gIdx) => {
        const ev = meta.groupEvaluations[gIdx];
        const groupCls = ev.valid ? 'cach-hand-group valid-meld' : 'cach-hand-group';
        return `
          <div class="${groupCls}" data-cach-group="${gIdx}">
            <div class="cach-group-cards">
              ${grp.map((card, cIdx) => {
                const isNew = card.uid === c.newlyDrawnUid;
                return `
                  <div class="cach-card-slot ${isNew ? 'newly-drawn' : ''}"
                       data-cach-g="${gIdx}" data-cach-c="${cIdx}" data-card-uid="${card.uid}">
                    ${isNew ? `<span class="cach-new-green-dot" title="Recém-comprada"></span>` : ''}
                    ${buildCardHtml(card, { trucoLarge: true, extraCls: 'cach-hand-card-el' })}
                  </div>
                `;
              }).join('')}
            </div>
            ${ev.valid ? `<span class="cach-meld-type-pill">${ev.type}</span>` : ''}
          </div>
        `;
      }).join('');

      const oppPlaceSub = isShowcase
        ? `<span class="dom-seat-sub ${c.bateuShowcase.winner === 'opp' ? 'thinking' : 'your-turn'}">${c.bateuShowcase.winner === 'opp' ? '1° LUGAR' : '2° LUGAR'}</span>`
        : (isOppTurn ? `<span class="dom-seat-sub thinking">PENSANDO...</span>` : '');

      const youPlaceSub = isShowcase
        ? `<span class="dom-seat-sub ${c.bateuShowcase.winner === 'you' ? 'thinking' : 'your-turn'}">${c.bateuShowcase.winner === 'you' ? '1° LUGAR' : '2° LUGAR'}</span>`
        : (isYouTurn ? `<span class="dom-seat-sub thinking">SUA VEZ</span>` : '');

      const finishModalCachHtml = session.finished ? buildPostMatchScreenHtml(brl) : '';

      overlayEl.innerHTML = `
        <div class="game-table-shell domino-authentic-shell cacheta-video-shell">
          <div class="dom-bg-halftone" aria-hidden="true"></div>

          <!-- Top Header: Gear + Perforated Stamp Scoreboard (Mão 1 | A ♣♠ | 76 Monte) + Prize Pill -->
          <header class="dom-header-area cach-header-area">
            ${topWaitToastHtml}
            <div class="dom-top-row">
              <button type="button" class="dom-gear-btn" id="btnDomGear" aria-label="Opções da mesa">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="3.2" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
              </button>

              <div class="dom-stamp-scoreboard">
                ${stampPerforatedSvg}
                <div class="dom-stamp-content cach-stamp-grid">
                  <div class="dom-sb-col left">
                    <span class="dom-sb-team">Mão</span>
                    <strong class="dom-sb-num">${c.handNum}</strong>
                  </div>
                  <div class="dom-sb-col mid cach-wild-mid ${c.wildColor}">
                    <strong class="cach-wild-rank">${c.wildRank}</strong>
                    <span class="cach-wild-suits">${wildSuitsSvg}</span>
                  </div>
                  <div class="dom-sb-col right cach-monte-right">
                    <strong class="dom-sb-num ${c.monteJustTicked ? 'cach-monte-tick' : ''}">${c.stock.length}</strong>
                    <span class="dom-sb-team">Monte</span>
                  </div>
                </div>
              </div>
            </div>

            ${settingsPopoverHtml}

            <div class="dom-prize-subpill">
              <svg class="dom-prize-chip-svg" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="10" cy="10" r="8.5" stroke="#DCE7FA" stroke-width="1.5" />
                <circle cx="10" cy="10" r="6" stroke="#DCE7FA" stroke-width="1.2" stroke-dasharray="2.4 1.8" />
                <text x="10" y="13" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="8.5">N</text>
              </svg>
              <span class="dom-prize-lbl">PRÊMIO</span>
              <strong class="dom-prize-val">R$ ${brl(session.netPrize)}</strong>
              <span class="dom-prize-sep">|</span>
              <span class="dom-prize-goal">QUEM BATER VENCE</span>
            </div>
          </header>

          <!-- Reclined 3D Green Felt Table -->
          <div class="dom-stage-wrap cach-stage-wrap">
            <div class="dom-table-3d-outer">
              <!-- Opponent Seat Straddling Top Rim (Avatar centered, Name pill below, Fanned 9/10 count pill on right!) -->
              <div class="dom-seat-cluster top cach-top-seat ${isShowcase && c.bateuShowcase.winner === 'you' ? 'dimmed-loser' : ''}">
                <div class="dom-seat-avatar-wrap opp ${isOppTurn ? 'active-turn' : ''}">
                  ${renderTurnRing(isOppTurn)}
                  <img src="/domino-av-opp.png?v=20261226z" alt="${session.opponent}" class="dom-seat-avatar-img" />
                </div>

                ${!isShowcase ? `
                  <div class="cach-opp-cards-badge" title="Cartas na mão de ${session.opponent}">
                    <svg class="cach-mini-fan-svg" viewBox="0 0 24 18" fill="none" aria-hidden="true">
                      <g transform="rotate(-11 5 10)">
                        <rect x="1.5" y="2" width="9.5" height="14" rx="1.8" fill="#CFD5E2" stroke="#102254" stroke-width="1.15" />
                        <line x1="4" y1="5" x2="4" y2="12" stroke="#536285" stroke-width="1" />
                      </g>
                      <g>
                        <rect x="7" y="1.4" width="9.5" height="14" rx="1.8" fill="#DFE4EE" stroke="#102254" stroke-width="1.15" />
                        <line x1="9.6" y1="4.5" x2="9.6" y2="11.5" stroke="#536285" stroke-width="1" />
                      </g>
                      <g transform="rotate(11 18 10)">
                        <rect x="12.5" y="2" width="9.5" height="14" rx="1.8" fill="#EEF1F7" stroke="#102254" stroke-width="1.15" />
                        <circle cx="17.2" cy="9" r="1.4" fill="#3B4B75" />
                      </g>
                    </svg>
                    <span class="cach-opp-num-pill ${c.oppHand.length >= 10 ? 'holding-ten' : ''}">${c.oppHand.length}</span>
                  </div>
                ` : ''}

                <div class="cach-opp-below-pill">
                  <strong class="dom-seat-nick">${session.opponent}</strong>
                  ${oppPlaceSub}
                </div>
              </div>

              <!-- 3D Wood-Rimmed Green Felt Board -->
              <div class="dom-table-3d-rim">
                <div class="dom-table-felt cach-table-felt" id="cachetaFeltBoard">
                  <svg class="dom-felt-watermark" viewBox="0 0 132 54" aria-hidden="true">
                    <use href="#logo-naipe"></use>
                  </svg>

                  ${centerFeltContentHtml}
                  ${feltPromptHtml}
                </div>
              </div>

              <!-- Player Seat Straddling Bottom Rim -->
              <div class="dom-seat-cluster bottom cach-bot-seat ${isShowcase && c.bateuShowcase.winner === 'opp' ? 'dimmed-loser' : ''}">
                <div class="dom-seat-avatar-wrap you ${isYouTurn ? 'active-turn' : ''}">
                  ${renderTurnRing(isYouTurn)}
                  <img src="/domino-av-you.png?v=20261226z" alt="Você" class="dom-seat-avatar-img" />
                </div>

                <div class="dom-seat-name-pill ${(isYouTurn || isShowcase) ? 'has-sub' : ''}">
                  <strong class="dom-seat-nick">Você</strong>
                  ${youPlaceSub}
                </div>
              </div>
            </div>
          </div>

          <!-- Action Row ([⇄ Auto-Sort] + [Bater! 6/9 | COM 9]) & Grouped Overlapping Hand -->
          <div class="cach-bottom-zone">
            ${!isShowcase ? `
              <div class="cach-mid-controls">
                <button type="button" class="cach-sort-circle-btn" id="btnSortCacheta" title="Organizar jogos automaticamente" aria-label="Organizar jogos">
                  <svg width="18" height="18" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <rect x="4" y="4" width="6" height="8" rx="1.3" stroke="currentColor" stroke-width="1.6" />
                    <rect x="12" y="4" width="6" height="8" rx="1.3" stroke="currentColor" stroke-width="1.6" />
                    <path d="M4.5 16.2H17.2M14.2 13.5L17.4 16.2L14.2 18.9" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </button>

                <div class="cach-bater-hit-wrap" id="cachBaterHitWrap">
                  <button type="button" class="cach-bater-pill-btn ${meta.canBater && isDiscardPhase ? 'ready-green' : 'muted'}"
                          id="btnBaterCacheta" ${!(meta.canBater && isDiscardPhase) ? 'disabled' : ''}>
                    <strong class="cach-bater-word">Bater!</strong>
                    <span class="cach-bater-count">${meta.baterBadge}</span>
                  </button>
                </div>
              </div>
            ` : '<div class="cach-mid-controls-spacer"></div>'}

            <div class="cach-hand-groups-dock ${isCompactHand ? 'compact-10' : ''}" id="cachetaPlayerHand">
              ${handGroupsHtml}
            </div>
          </div>

          ${finishModalCachHtml}
        </div>
      `;

      wireTableEvents();
      wireCachetaHandInteractions();
      return;
    }

    // ---- DOMINÓ VIEW (1:1 NAIPE 3D TABLE, CHRONOMETER, PIPS & HAND SUMMARY) ----
    if (session.modeType === 'domino') {
      const d = session.domino;
      const isYouTurn = d.turn === 'you' && !d.handSummary && !session.finished;
      const isOppTurn = d.turn === 'opp' && !d.handSummary && !session.finished;
      const sec = Math.max(0, d.turnSecondsLeft);
      const isUrgent = sec <= 5;
      const circ = 194.78;
      const dashOffset = (circ * (1 - sec / DOMINO_TURN_SECONDS)).toFixed(2);

      const layout = computeDominoSnakeLayout(d);

      // Build perforated stamp SVG background (scalloped teeth on all 4 sides)
      const stampPerforatedSvg = `
        <svg class="dom-stamp-bg-svg" viewBox="0 0 332 58" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <mask id="domStampTeethMask">
              <rect x="3" y="3" width="326" height="52" rx="2" fill="#FFFFFF" />
              ${Array.from({ length: 28 }).map((_, i) => {
                const cx = 9 + i * 11.6;
                return `<circle cx="${cx.toFixed(1)}" cy="3" r="3.1" fill="#000000" /><circle cx="${cx.toFixed(1)}" cy="55" r="3.1" fill="#000000" />`;
              }).join('')}
              ${Array.from({ length: 5 }).map((_, i) => {
                const cy = 9 + i * 10;
                return `<circle cx="3" cy="${cy}" r="3.1" fill="#000000" /><circle cx="329" cy="${cy}" r="3.1" fill="#000000" />`;
              }).join('')}
            </mask>
          </defs>
          <rect x="3" y="3" width="326" height="52" fill="#E8DFCA" mask="url(#domStampTeethMask)" />
        </svg>
      `;

      const renderTurnRing = (active) => active ? `
        <svg class="dom-turn-ring-svg" viewBox="0 0 68 68" aria-hidden="true">
          <circle class="dom-turn-ring-track" cx="34" cy="34" r="31" />
          <circle class="dom-turn-ring-progress ${isUrgent ? 'urgent' : ''}" cx="34" cy="34" r="31" stroke-dasharray="${circ}" stroke-dashoffset="${dashOffset}" />
        </svg>
        <span class="dom-timer-pill ${isUrgent ? 'urgent' : ''}">${sec}s</span>
      ` : '';

      const boardStonesHtml = layout.placed.map((b) => {
        const isHoriz = b.orient === 'h';
        const leftPx = (b.x + layout.offsetX).toFixed(1);
        const topPx = (b.y + layout.offsetY).toFixed(1);
        return `
          <div class="dom-board-stone orient-${b.orient}" style="left:calc(50% + ${leftPx}px);top:calc(50% + ${topPx}px);">
            <div class="dom-stone-half">${buildDominoHalfSvg(b.firstVal, isHoriz)}</div>
            <div class="dom-stone-divider"><span class="dom-stone-pin"></span></div>
            <div class="dom-stone-half">${buildDominoHalfSvg(b.secondVal, isHoriz)}</div>
          </div>
        `;
      }).join('');

      const renderGhostHtml = (g, side) => {
        if (!g) return '';
        const isHoriz = g.orient === 'h';
        const leftPx = (g.x + layout.offsetX).toFixed(1);
        const topPx = (g.y + layout.offsetY).toFixed(1);
        return `
          <button type="button" class="dom-ghost-target orient-${g.orient}" data-ghost-side="${side}" style="left:calc(50% + ${leftPx}px);top:calc(50% + ${topPx}px);" aria-label="Encaixar na ponta ${side === 'left' ? d.leftEnd : d.rightEnd}">
            <span class="dom-ghost-halo"></span>
            <span class="dom-stone-half">${buildDominoHalfSvg(g.firstVal, isHoriz, 'rgba(10,31,86,0.55)')}</span>
            <span class="dom-stone-divider"><span class="dom-stone-pin"></span></span>
            <span class="dom-stone-half">${buildDominoHalfSvg(g.secondVal, isHoriz, 'rgba(10,31,86,0.55)')}</span>
          </button>
        `;
      };

      const hasPlayableYouTile = d.youHand.some((t) => canPlayDominoTile(t, d));
      let promptZoneHtml = '';
      if (isYouTurn && d.pendingChoiceTileIdx !== null) {
        promptZoneHtml = `
          <div class="dom-ponta-choice-row">
            <button type="button" class="dom-ponta-btn" id="btnDomLeft">
              <span>Ponta</span>
              <span class="dom-ponta-pip-box">${buildDominoHalfSvg(d.leftEnd, true)}</span>
            </button>
            <button type="button" class="dom-ponta-btn" id="btnDomRight">
              <span>Ponta</span>
              <span class="dom-ponta-pip-box">${buildDominoHalfSvg(d.rightEnd, true)}</span>
            </button>
          </div>
        `;
      } else if (isYouTurn && !hasPlayableYouTile) {
        promptZoneHtml = `
          <button type="button" class="dom-pass-turn-btn" id="btnDomPassTurn">
            <span class="dom-pass-dot"></span>
            <span>Sem peça · <strong>Passar a vez</strong></span>
            <span class="dom-pass-arrow">→</span>
          </button>
        `;
      } else if (isYouTurn) {
        promptZoneHtml = `
          <div class="dom-turn-pill active">
            <span class="dom-pill-dot"></span>
            <span>${d.lastPassWho === 'opp' ? `${session.opponent} passou · Sua vez` : 'Sua vez: encaixe uma peça'}</span>
          </div>
        `;
      } else {
        promptZoneHtml = `
          <div class="dom-turn-pill waiting">
            <span class="dom-pill-dot muted"></span>
            <span>${d.lastPassWho === 'you' ? `Você passou · Vez de ${session.opponent}` : `Vez de ${session.opponent}`}</span>
          </div>
        `;
      }

      const handTilesHtml = d.youHand.map((t, idx) => {
        let stateCls = 'neutral-ivory';
        if (isYouTurn) {
          if (d.pendingChoiceTileIdx === idx) {
            stateCls = 'selected-gold';
          } else if (canPlayDominoTile(t, d)) {
            stateCls = 'playable-green';
          } else {
            stateCls = 'dimmed-slate';
          }
        }
        return `
          <button type="button" class="dom-hand-stone ${stateCls}" data-dom-idx="${idx}" aria-label="Peça ${t.a} e ${t.b}">
            <span class="dom-stone-half">${buildDominoHalfSvg(t.a, false)}</span>
            <span class="dom-stone-divider"><span class="dom-stone-pin"></span></span>
            <span class="dom-stone-half">${buildDominoHalfSvg(t.b, false)}</span>
          </button>
        `;
      }).join('');

      const hs = d.handSummary;
      const handSummaryHtml = (hs && !session.finished) ? `
        <div class="dom-hand-summary-backdrop" id="domHandSummaryCard" title="Toque para continuar">
          <div class="dom-hand-summary-card">
            <div class="dom-hs-eyebrow">MÃO ${hs.handNum} · ${hs.typeLabel}</div>
            <div class="dom-hs-title-row">
              <h2 class="dom-hs-title">${hs.headline}</h2>
              <span class="dom-hs-pts-pill ${hs.winner === 'you' ? 'win' : 'loss'}">+${hs.pointsAwarded}</span>
            </div>

            <hr class="dom-hs-divider" />

            <div class="dom-hs-player-block">
              <div class="dom-hs-player-line">
                <strong class="dom-hs-player-name">
                  <span>Você</span>
                  ${hs.winner === 'you' ? `<span class="dom-hs-check">✓</span>` : ''}
                </strong>
                <span class="dom-hs-player-pts">${hs.youPipSum} ${hs.youPipSum === 1 ? 'PONTO' : 'PONTOS'}</span>
              </div>
              ${hs.youRemaining.length === 0
                ? `<div class="dom-hs-no-tiles">sem peças</div>`
                : `<div class="dom-hs-mini-row">${hs.youRemaining.map(buildMiniHorizontalTileHtml).join('')}</div>`}
            </div>

            <hr class="dom-hs-divider" />

            <div class="dom-hs-player-block">
              <div class="dom-hs-player-line">
                <strong class="dom-hs-player-name">
                  <span>${session.opponent}</span>
                  ${hs.winner === 'opp' ? `<span class="dom-hs-check">✓</span>` : ''}
                </strong>
                <span class="dom-hs-player-pts">${hs.oppPipSum} ${hs.oppPipSum === 1 ? 'PONTO' : 'PONTOS'}</span>
              </div>
              ${hs.oppRemaining.length === 0
                ? `<div class="dom-hs-no-tiles">sem peças</div>`
                : `<div class="dom-hs-mini-row">${hs.oppRemaining.map(buildMiniHorizontalTileHtml).join('')}</div>`}
            </div>

            <hr class="dom-hs-divider" />

            <div class="dom-hs-slept-block">
              <div class="dom-hs-slept-lbl">DORMIRAM</div>
              <div class="dom-hs-mini-row">${hs.sleptTiles.map(buildMiniHorizontalTileHtml).join('')}</div>
            </div>
          </div>
        </div>
      ` : '';

      const settingsPopoverHtml = session.dominoSettingsOpen ? `
        <div class="dom-settings-popover" id="domSettingsPopover">
          <button type="button" class="dom-settings-item" id="btnDomToggleSound">
            <span>Sons da mesa</span>
            <strong>${(!window.__naipeState || window.__naipeState.tableSounds !== false) ? 'Ligado' : 'Mudo'}</strong>
          </button>
          <button type="button" class="dom-settings-item leave" id="btnLeaveGameTable">
            <span>Sair da mesa</span>
            <span>✕</span>
          </button>
        </div>
      ` : '';

      const finishModalDomHtml = session.finished ? buildPostMatchScreenHtml(brl) : '';

      overlayEl.innerHTML = `
        <div class="game-table-shell domino-authentic-shell">
          <div class="dom-bg-halftone" aria-hidden="true"></div>

          <!-- Top Header: Gear Settings + Perforated Stamp Scoreboard + Prize Pill -->
          <header class="dom-header-area">
            <div class="dom-top-row">
              <button type="button" class="dom-gear-btn" id="btnDomGear" aria-label="Opções da mesa">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="3.2" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
              </button>

              <div class="dom-stamp-scoreboard">
                ${stampPerforatedSvg}
                <div class="dom-stamp-content">
                  <div class="dom-sb-col left">
                    <span class="dom-sb-team">Você</span>
                    <strong class="dom-sb-num">${session.youScore}</strong>
                  </div>
                  <div class="dom-sb-col mid">
                    <span class="dom-sb-meta-lbl">META</span>
                    <strong class="dom-sb-meta-val">${session.dominoGoal}</strong>
                  </div>
                  <div class="dom-sb-col right">
                    <strong class="dom-sb-num rival">${session.oppScore}</strong>
                    <span class="dom-sb-team rival">Rival</span>
                  </div>
                </div>
              </div>
            </div>

            ${settingsPopoverHtml}

            <div class="dom-prize-subpill">
              <svg class="dom-prize-chip-svg" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="10" cy="10" r="8.5" stroke="#DCE7FA" stroke-width="1.5" />
                <circle cx="10" cy="10" r="6" stroke="#DCE7FA" stroke-width="1.2" stroke-dasharray="2.4 1.8" />
                <text x="10" y="13" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="8.5">N</text>
              </svg>
              <span class="dom-prize-lbl">PRÊMIO</span>
              <strong class="dom-prize-val">R$ ${brl(session.netPrize)}</strong>
              <span class="dom-prize-sep">|</span>
              <span class="dom-prize-goal">VENCE EM ${session.dominoGoal}</span>
            </div>
          </header>

          <!-- 3D Perspective Felt Table + Straddling Opponent & Player Seats -->
          <div class="dom-stage-wrap">
            <div class="dom-table-3d-outer">
              <!-- Opponent Seat Straddling Top Rim -->
              <div class="dom-seat-cluster top">
                <div class="dom-opp-count-pill" title="Peças na mão de ${session.opponent}">
                  <span class="dom-blank-icon"></span>
                  <strong>${d.oppHand.length}</strong>
                </div>

                <div class="dom-seat-avatar-wrap opp ${isOppTurn ? 'active-turn' : ''}">
                  ${renderTurnRing(isOppTurn)}
                  <img src="/domino-av-opp.png?v=20261226z" alt="${session.opponent}" class="dom-seat-avatar-img" />
                </div>

                <div class="dom-seat-name-pill ${isOppTurn ? 'has-sub' : ''}">
                  <strong class="dom-seat-nick">${session.opponent}</strong>
                  ${isOppTurn ? `<span class="dom-seat-sub thinking">PENSANDO...</span>` : ''}
                </div>
              </div>

              <!-- 3D Beige-Rimmed Green Felt Board -->
              <div class="dom-table-3d-rim">
                <div class="dom-table-felt" id="dominoFeltBoard">
                  <span class="dom-dormem-badge">DORMEM ${d.boneyard.length}</span>

                  <svg class="dom-felt-watermark" viewBox="0 0 132 54" aria-hidden="true">
                    <use href="#logo-naipe"></use>
                  </svg>

                  <div class="dom-snake-canvas" style="transform:scale(${layout.scale.toFixed(3)});">
                    ${boardStonesHtml}
                    ${renderGhostHtml(layout.leftGhost, 'left')}
                    ${renderGhostHtml(layout.rightGhost, 'right')}
                  </div>
                </div>
              </div>

              <!-- Player Seat Straddling Bottom Rim -->
              <div class="dom-seat-cluster bottom">
                <div class="dom-seat-avatar-wrap you ${isYouTurn ? 'active-turn' : ''}">
                  ${renderTurnRing(isYouTurn)}
                  <img src="/domino-av-you.png?v=20261226z" alt="Você" class="dom-seat-avatar-img" />
                </div>

                <div class="dom-seat-name-pill ${isYouTurn ? 'has-sub' : ''}">
                  <strong class="dom-seat-nick">Você</strong>
                  ${isYouTurn ? `<span class="dom-seat-sub your-turn">SUA VEZ</span>` : ''}
                </div>
              </div>
            </div>
          </div>

          <!-- Prompt Pill / Dual Ponta Selector + Player Hand Stones -->
          <div class="dom-bottom-controls">
            <div class="dom-prompt-zone">
              ${promptZoneHtml}
            </div>

            <div class="dom-hand-dock" id="dominoPlayerHand">
              ${handTilesHtml}
            </div>
          </div>

          ${handSummaryHtml}
          ${finishModalDomHtml}
        </div>
      `;

      wireTableEvents();
      return;
    }

    // ---- UNIFIED 3D AUTHENTIC SHELL FOR TRUCO & CACHETA + MATCH FINISHED POSTCARD ----
    ensureCardTurnClock();
    const finishModalHtml = session.finished ? buildPostMatchScreenHtml(brl) : '';

    const isTruco = session.modeType === 'truco';
    const isYouCardTurn = !session.finished && (isTruco ? session.truco.turn === 'you' : session.cacheta.phase !== 'opp');
    const isOppCardTurn = !session.finished && !isYouCardTurn;
    const cardSec = Math.max(1, session.cardTurnSec ?? DOMINO_TURN_SECONDS);
    const cardUrgent = cardSec <= 5;
    const cardCirc = 194.78;
    const cardDashOffset = (cardCirc * (1 - cardSec / DOMINO_TURN_SECONDS)).toFixed(2);

    const cardStampSvg = `
      <svg class="dom-stamp-bg-svg" viewBox="0 0 332 58" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <mask id="cardStampTeethMask">
            <rect x="3" y="3" width="326" height="52" rx="2" fill="#FFFFFF" />
            ${Array.from({ length: 28 }).map((_, i) => {
              const cx = 9 + i * 11.6;
              return `<circle cx="${cx.toFixed(1)}" cy="3" r="3.1" fill="#000000" /><circle cx="${cx.toFixed(1)}" cy="55" r="3.1" fill="#000000" />`;
            }).join('')}
            ${Array.from({ length: 5 }).map((_, i) => {
              const cy = 9 + i * 10;
              return `<circle cx="3" cy="${cy}" r="3.1" fill="#000000" /><circle cx="329" cy="${cy}" r="3.1" fill="#000000" />`;
            }).join('')}
          </mask>
        </defs>
        <rect x="3" y="3" width="326" height="52" fill="#E8DFCA" mask="url(#cardStampTeethMask)" />
      </svg>
    `;

    const renderCardTurnRing = (active) => active ? `
      <svg class="dom-turn-ring-svg" viewBox="0 0 68 68" aria-hidden="true">
        <circle class="dom-turn-ring-track" cx="34" cy="34" r="31" />
        <circle class="dom-turn-ring-progress ${cardUrgent ? 'urgent' : ''}" cx="34" cy="34" r="31" stroke-dasharray="${cardCirc}" stroke-dashoffset="${cardDashOffset}" />
      </svg>
      <span class="dom-timer-pill ${cardUrgent ? 'urgent' : ''}">${cardSec}s</span>
    ` : '';

    const cardSettingsPopoverHtml = session.dominoSettingsOpen ? `
      <div class="dom-settings-popover" id="domSettingsPopover">
        <button type="button" class="dom-settings-item" id="btnDomToggleSound">
          <span>Sons da mesa</span>
          <strong>${(!window.__naipeState || window.__naipeState.tableSounds !== false) ? 'Ligado' : 'Mudo'}</strong>
        </button>
        <button type="button" class="dom-settings-item leave" id="btnLeaveGameTable">
          <span>Sair da mesa</span>
          <span>✕</span>
        </button>
      </div>
    ` : '';

    const metaGoalNum = isTruco ? '12' : '3';
    const subGoalText = isTruco ? 'VENCE EM 12' : 'BATIDA 3 JOGOS';
    const feltTopBadge = isTruco
      ? (session.isMineiro ? 'TRUCO MINEIRO' : 'TRUCO PAULISTA')
      : `MONTE ${session.cacheta.stock.length}`;
    const cardPromptText = isTruco ? session.truco.statusMsg : session.cacheta.statusMsg;
    const oppCardsCountNum = isTruco ? session.truco.oppHand.length : 9;

    overlayEl.innerHTML = `
      <div class="game-table-shell domino-authentic-shell">
        <div class="dom-bg-halftone" aria-hidden="true"></div>

        <!-- Top Header: Gear Settings + Perforated Stamp Scoreboard + Prize Pill -->
        <header class="dom-header-area">
          <div class="dom-top-row">
            <button type="button" class="dom-gear-btn" id="btnDomGear" aria-label="Opções da mesa">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="3.2" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </button>

            <div class="dom-stamp-scoreboard">
              ${cardStampSvg}
              <div class="dom-stamp-content">
                <div class="dom-sb-col left">
                  <span class="dom-sb-team">${isTruco ? 'Você' : 'Jogos'}</span>
                  <strong class="dom-sb-num">${scoreLeftVal}</strong>
                </div>
                <div class="dom-sb-col mid">
                  <span class="dom-sb-meta-lbl">META</span>
                  <strong class="dom-sb-meta-val">${metaGoalNum}</strong>
                </div>
                <div class="dom-sb-col right">
                  <strong class="dom-sb-num rival">${isTruco ? scoreRightVal : '0'}</strong>
                  <span class="dom-sb-team rival">Rival</span>
                </div>
              </div>
            </div>
          </div>

          ${cardSettingsPopoverHtml}

          <div class="dom-prize-subpill">
            <svg class="dom-prize-chip-svg" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="10" cy="10" r="8.5" stroke="#DCE7FA" stroke-width="1.5" />
              <circle cx="10" cy="10" r="6" stroke="#DCE7FA" stroke-width="1.2" stroke-dasharray="2.4 1.8" />
              <text x="10" y="13" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="8.5">N</text>
            </svg>
            <span class="dom-prize-lbl">PRÊMIO</span>
            <strong class="dom-prize-val">R$ ${brl(session.netPrize)}</strong>
            <span class="dom-prize-sep">|</span>
            <span class="dom-prize-goal">${subGoalText}</span>
          </div>
        </header>

        ${session.calloutText ? `<div class="gt-callout-bubble">${session.calloutText}</div>` : ''}

        <!-- 3D Perspective Felt Table + Straddling Seats -->
        <div class="dom-stage-wrap">
          <div class="dom-table-3d-outer">
            <div class="dom-seat-cluster top">
              <div class="dom-opp-count-pill" title="Cartas na mão de ${session.opponent}">
                <span class="dom-mini-cardback-icon">♠</span>
                <strong>${oppCardsCountNum}</strong>
              </div>

              <div class="dom-seat-avatar-wrap opp ${isOppCardTurn ? 'active-turn' : ''}">
                ${renderCardTurnRing(isOppCardTurn)}
                <img src="/domino-av-opp.png?v=20261226z" alt="${session.opponent}" class="dom-seat-avatar-img" />
              </div>

              <div class="dom-seat-name-pill ${isOppCardTurn ? 'has-sub' : ''}">
                <strong class="dom-seat-nick">${session.opponent}</strong>
                ${isOppCardTurn ? `<span class="dom-seat-sub thinking">PENSANDO...</span>` : ''}
              </div>
            </div>

            <div class="dom-table-3d-rim">
              <div class="dom-table-felt" style="flex-direction:column;padding:28px 12px;">
                <span class="dom-dormem-badge">${feltTopBadge}</span>
                <svg class="dom-felt-watermark" viewBox="0 0 132 54" aria-hidden="true">
                  <use href="#logo-naipe"></use>
                </svg>
                <div style="position:relative;z-index:4;display:flex;flex-direction:column;align-items:center;">
                  ${centerHtml}
                </div>
              </div>
            </div>

            <div class="dom-seat-cluster bottom">
              <div class="dom-seat-avatar-wrap you ${isYouCardTurn ? 'active-turn' : ''}">
                ${renderCardTurnRing(isYouCardTurn)}
                <img src="/domino-av-you.png?v=20261226z" alt="Você" class="dom-seat-avatar-img" />
              </div>

              <div class="dom-seat-name-pill ${isYouCardTurn ? 'has-sub' : ''}">
                <strong class="dom-seat-nick">Você</strong>
                ${isYouCardTurn ? `<span class="dom-seat-sub your-turn">SUA VEZ</span>` : ''}
              </div>
            </div>
          </div>
        </div>

        <!-- Turn Pill + Player Hand & Actions -->
        <div class="dom-bottom-controls">
          <div class="dom-prompt-zone">
            <div class="dom-turn-pill ${isYouCardTurn ? 'active' : 'waiting'}">
              <span class="dom-pill-dot ${isYouCardTurn ? '' : 'muted'}"></span>
              <span>${isYouCardTurn ? cardPromptText : `Vez de ${session.opponent}`}</span>
            </div>
          </div>
          ${playerZoneHtml}
        </div>

        ${finishModalHtml}
      </div>
    `;

    wireTableEvents();
  }

  function wireTableEvents() {
    document.getElementById('btnLeaveGameTable')?.addEventListener('click', () => {
      closeTable();
    });

    // Finish Modal Buttons
    document.getElementById('btnReturnToLobby')?.addEventListener('click', () => {
      closeTable();
    });

    document.getElementById('btnViewInPartidas')?.addEventListener('click', () => {
      const cb = session?.callbacks;
      closeTable();
      cb?.onOpenPartidas?.();
    });

    document.getElementById('btnPlayAgainSameTable')?.addEventListener('click', () => {
      const { game, ticket, callbacks } = session;
      closeTable();
      callbacks.onReplayRequest(game, ticket);
    });

    document.getElementById('btnPmOpenRanking')?.addEventListener('click', () => {
      const cb = session?.callbacks;
      closeTable();
      cb?.onOpenRanking?.();
    });

    document.getElementById('btnToggleLastHand')?.addEventListener('click', () => {
      if (!session || !session.finished) return;
      session.lastHandExpanded = !session.lastHandExpanded;
      const scrollTopPrev = document.getElementById('pmResultBackdrop')?.scrollTop || 0;
      renderCurrentTable();
      const bd = document.getElementById('pmResultBackdrop');
      if (bd) bd.scrollTop = scrollTopPrev;
    });

    // Truco Events (1:1 Video Flow)
    document.getElementById('trucoPlayerHand')?.addEventListener('click', (e) => {
      const cardEl = e.target.closest('[data-card-idx]');
      if (!cardEl) return;
      playerPlayTrucoCard(Number(cardEl.dataset.cardIdx));
    });

    document.getElementById('btnShoutTruco')?.addEventListener('click', () => playerAskTruco(false));

    document.getElementById('btnTrucoGiveUpHand')?.addEventListener('click', () => {
      const t = session?.truco;
      if (!t || t.locked) return;
      awardTrucoHand('opp', { ranBy: 'you' });
    });

    document.getElementById('btnToggleCoberta')?.addEventListener('click', () => {
      const t = session?.truco;
      if (!t) return;
      t.cobertaArmed = !t.cobertaArmed;
      renderCurrentTable();
    });

    document.getElementById('btnAcceptTruco')?.addEventListener('click', () => {
      const t = session?.truco;
      if (!t) return;
      t.handValue = t.proposedValue;
      t.awaitingYouTrucoDecision = false;
      t.locked = false;
      if (t.turn === 'opp' && !t.oppCard) {
        t.dotColor = 'blue';
        t.statusMsg = `Vez de ${session.opponent}`;
        renderCurrentTable();
        startTrucoTurnClock(TRUCO_TURN_MS);
        scheduleTrucoTimer(aiTrucoTurn, 750);
      } else {
        t.dotColor = 'red';
        t.statusMsg = 'Sua vez · jogue uma carta';
        renderCurrentTable();
        startTrucoTurnClock(TRUCO_TURN_MS, () => playerPlayTrucoCard(0));
      }
    });

    document.getElementById('btnRunTruco')?.addEventListener('click', () => {
      const t = session?.truco;
      if (!t) return;
      t.awaitingYouTrucoDecision = false;
      awardTrucoHand('opp', { ranBy: 'you' });
    });

    document.getElementById('btnReRaiseTruco')?.addEventListener('click', () => {
      playerAskTruco(true);
    });

    document.getElementById('btnPlayMaoCrit')?.addEventListener('click', acceptMaoCrit);

    document.getElementById('btnRunMaoCrit')?.addEventListener('click', () => {
      const t = session?.truco;
      if (!t || !t.awaitingMaoCritDecision) return;
      t.awaitingMaoCritDecision = false;
      awardTrucoHand('opp', { ranBy: 'you', ptsOverride: t.basePts });
    });

    document.getElementById('btnShowMyCards')?.addEventListener('click', () => {
      const t = session?.truco;
      if (!t || !t.canShowMyCards) return;
      t.canShowMyCards = false;
      t.handResultPill = null;
      t.playedCardsOrder = [];
      t.showcasedCards = {
        cards: t.youHand.splice(0, t.youHand.length),
        label: 'Você mostrou'
      };
      playSfx('card');
      renderCurrentTable();
    });

    document.getElementById('btnTrucoRulesMenu')?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!session) return;
      session.trucoRulesOpen = !session.trucoRulesOpen;
      session.dominoSettingsOpen = false;
      renderCurrentTable();
    });

    document.getElementById('btnTrucoReagir')?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!session) return;
      session.trucoEmojiOpen = !session.trucoEmojiOpen;
      renderCurrentTable();
    });

    document.getElementById('trucoEmojiPicker')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tc-emoji]');
      if (!btn || !session) return;
      session.trucoEmojiOpen = false;
      session.trucoFloatingEmoji = btn.dataset.tcEmoji;
      renderCurrentTable();
      scheduleTrucoTimer(() => {
        if (!session) return;
        session.trucoFloatingEmoji = '';
        renderCurrentTable();
      }, 1500);
    });

    // Cacheta Events (1:1 Video Flow: Monte/Lixo Draw, Auto-Group, Bater! & Showcase Tap)
    document.getElementById('btnCachetaMonte')?.addEventListener('click', () => {
      playerDrawCacheta('stock');
    });

    document.getElementById('btnCachetaLixo')?.addEventListener('click', () => {
      const c = session?.cacheta;
      if (!c) return;
      if (c.phase === 'opp') {
        triggerCachetaWaitToast();
        return;
      }
      if (c.phase === 'draw') {
        playerDrawCacheta('discard');
        return;
      }
      // During Discard phase, if a card is lifted/selected, tapping LIXO ("↓ descarte") discards that lifted card!
      if (c.phase === 'discard' && c.selectedCardUid) {
        for (let g = 0; g < c.youGroups.length; g++) {
          const ci = c.youGroups[g].findIndex((x) => x.uid === c.selectedCardUid);
          if (ci !== -1) {
            playerDiscardCachetaCard(g, ci, false);
            return;
          }
        }
      }
    });

    document.getElementById('cachBaterHitWrap')?.addEventListener('click', () => {
      const c = session?.cacheta;
      if (!c) return;
      if (c.phase === 'opp') {
        triggerCachetaWaitToast();
      }
    });

    document.getElementById('btnSortCacheta')?.addEventListener('click', () => {
      const c = session?.cacheta;
      if (!c || c.bateuShowcase) return;
      const flat = c.youGroups.flat();
      c.youGroups = autoGroupCachetaHand(flat);
      playSfx('card');
      renderCurrentTable();
    });

    document.getElementById('btnBaterCacheta')?.addEventListener('click', () => {
      playerKnockCacheta();
    });

    document.getElementById('cachBateuShowcaseCard')?.addEventListener('click', () => {
      if (!session || session.finished || !session.cacheta?.bateuShowcase) return;
      const didWin = session.cacheta.bateuShowcase.winner === 'you';
      clearCachetaTimers();
      finishSession(didWin, didWin ? '1º lugar' : '2º lugar');
    });

    // Dominó Events (1:1 Naipe Interactive Table)
    document.getElementById('btnDomGear')?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!session) return;
      session.dominoSettingsOpen = !session.dominoSettingsOpen;
      renderCurrentTable();
    });

    document.getElementById('btnDomToggleSound')?.addEventListener('click', () => {
      if (window.__naipeState) {
        window.__naipeState.tableSounds = !window.__naipeState.tableSounds;
      }
      session.dominoSettingsOpen = false;
      renderCurrentTable();
    });

    document.getElementById('btnDomPassTurn')?.addEventListener('click', () => {
      const d = session?.domino;
      if (!d || d.turn !== 'you' || d.handSummary) return;
      playSfx('card');
      handleDominoPass('you');
    });

    document.getElementById('dominoPlayerHand')?.addEventListener('click', (e) => {
      const tileEl = e.target.closest('[data-dom-idx]');
      if (!tileEl || !session?.domino) return;
      const d = session.domino;
      if (d.turn !== 'you' || d.handSummary) return;
      const hasAny = d.youHand.some((t) => canPlayDominoTile(t, d));
      if (!hasAny) {
        playSfx('card');
        handleDominoPass('you');
        return;
      }
      const idx = Number(tileEl.dataset.domIdx);
      if (d.pendingChoiceTileIdx === idx) {
        // Clicking the already-selected dual-end tile cancels selection
        d.pendingChoiceTileIdx = null;
        renderCurrentTable();
        updateDominoTimerDomOnly();
        return;
      }
      executePlayerDominoMove(idx);
    });

    document.getElementById('btnDomLeft')?.addEventListener('click', () => {
      const d = session?.domino;
      if (!d || d.pendingChoiceTileIdx === null) return;
      executePlayerDominoMove(d.pendingChoiceTileIdx, 'left');
    });

    document.getElementById('btnDomRight')?.addEventListener('click', () => {
      const d = session?.domino;
      if (!d || d.pendingChoiceTileIdx === null) return;
      executePlayerDominoMove(d.pendingChoiceTileIdx, 'right');
    });

    document.getElementById('dominoFeltBoard')?.addEventListener('click', (e) => {
      const ghostBtn = e.target.closest('[data-ghost-side]');
      if (!ghostBtn || !session?.domino) return;
      const d = session.domino;
      if (d.pendingChoiceTileIdx === null) return;
      executePlayerDominoMove(d.pendingChoiceTileIdx, ghostBtn.dataset.ghostSide);
    });

    document.getElementById('domHandSummaryCard')?.addEventListener('click', () => {
      if (!session || session.finished || !session.domino?.handSummary) return;
      clearDominoTimers();
      const reachedGoal = session.youScore >= session.dominoGoal || session.oppScore >= session.dominoGoal;
      const prevWinner = session.domino.handSummary.winner;
      if (reachedGoal) {
        finishSession(session.youScore >= session.dominoGoal, `${session.youScore} x ${session.oppScore}`);
      } else {
        session.dominoHandNum += 1;
        dealDominoHand(prevWinner);
      }
    });
  }

  function wireCachetaHandInteractions() {
    const handDock = document.getElementById('cachetaPlayerHand');
    if (!handDock) return;

    handDock.addEventListener('pointerdown', (e) => {
      const c = session?.cacheta;
      if (!c || session.finished || c.bateuShowcase || c.animating) return;
      const slotEl = e.target.closest('.cach-card-slot');
      if (!slotEl) return;

      const srcG = Number(slotEl.dataset.cachG);
      const srcC = Number(slotEl.dataset.cachC);
      const cardObj = c.youGroups[srcG]?.[srcC];
      if (!cardObj) return;

      e.preventDefault();
      const startX = e.clientX;
      const startY = e.clientY;
      const initRect = slotEl.getBoundingClientRect();
      let dragging = false;
      let cloneEl = null;

      // Immediate finger/mouse press lift with gold border while holding (41.50s..43.45s in video!)
      slotEl.classList.add('selected-lift');

      const lixoBtn = document.getElementById('btnCachetaLixo');
      const feltBoard = document.getElementById('cachetaFeltBoard');

      const clearLiveGapPreview = () => {
        handDock.querySelectorAll('.drag-gap-before, .drag-gap-after, .drag-group-hover').forEach((el) => {
          el.classList.remove('drag-gap-before', 'drag-gap-after', 'drag-group-hover');
        });
      };

      const updateLiveGapPreview = (pointerX, pointerY) => {
        clearLiveGapPreview();
        const handTop = handDock.getBoundingClientRect().top;
        if (c.phase === 'discard' && pointerY < handTop - 26) return;

        const grpEls = Array.from(handDock.querySelectorAll('.cach-hand-group'));
        if (!grpEls.length) return;
        let closestGrp = null;
        let minDist = Infinity;
        for (const ge of grpEls) {
          const r = ge.getBoundingClientRect();
          let d = 0;
          if (pointerX < r.left) d = r.left - pointerX;
          else if (pointerX > r.right) d = pointerX - r.right;
          if (d < minDist) {
            minDist = d;
            closestGrp = ge;
          }
        }
        if (!closestGrp || minDist > 26) return;
        closestGrp.classList.add('drag-group-hover');

        const slots = Array.from(closestGrp.querySelectorAll('.cach-card-slot:not(.is-dragging-source)'));
        if (!slots.length) return;
        let marked = false;
        for (const sl of slots) {
          const sr = sl.getBoundingClientRect();
          if (pointerX < sr.left + sr.width * 0.48) {
            sl.classList.add('drag-gap-before');
            marked = true;
            break;
          }
        }
        if (!marked) {
          slots[slots.length - 1].classList.add('drag-gap-after');
        }
      };

      const onMove = (ev) => {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        if (!dragging && Math.hypot(dx, dy) >= 7) {
          dragging = true;
          slotEl.classList.remove('selected-lift');
          slotEl.classList.add('is-dragging-source');
          cloneEl = document.createElement('div');
          cloneEl.className = 'cach-drag-clone';
          cloneEl.innerHTML = buildCardHtml(cardObj, { trucoLarge: true, extraCls: 'cach-hand-card-el' });
          cloneEl.style.left = `${initRect.left}px`;
          cloneEl.style.top = `${initRect.top}px`;
          document.body.appendChild(cloneEl);
        }

        if (dragging && cloneEl) {
          const tilt = Math.max(-5, Math.min(5, dx * 0.06));
          cloneEl.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(1.07) rotate(${tilt.toFixed(1)}deg)`;
          if (c.phase === 'discard' && feltBoard && lixoBtn) {
            const handTop = handDock.getBoundingClientRect().top;
            const overFelt = ev.clientY < handTop - 26;
            lixoBtn.classList.toggle('drag-hover-target', overFelt);
          }
          updateLiveGapPreview(ev.clientX, ev.clientY);
        }
      };

      const onUp = (ev) => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        lixoBtn?.classList.remove('drag-hover-target');
        slotEl.classList.remove('is-dragging-source', 'selected-lift');
        clearLiveGapPreview();
        if (cloneEl) {
          cloneEl.remove();
          cloneEl = null;
        }

        if (!session?.cacheta || session.finished || c.bateuShowcase) return;

        // "Toque ou arraste uma carta até o lixo":
        // 1 single tap without dragging immediately flies the card up onto LIXO during Discard phase!
        if (!dragging) {
          if (c.phase === 'discard') {
            playerDiscardCachetaCard(srcG, srcC, false);
          } else if (c.phase === 'opp') {
            triggerCachetaWaitToast();
          }
          return;
        }

        const handRect = handDock.getBoundingClientRect();
        // Dropped up onto the green felt / LIXO area during Discard phase -> discard card!
        if (c.phase === 'discard' && ev.clientY < handRect.top - 26) {
          playerDiscardCachetaCard(srcG, srcC, true);
          return;
        }

        // Dropped inside/along the hand dock -> reorder or move between groups!
        const groupEls = Array.from(handDock.querySelectorAll('.cach-hand-group'));
        if (!groupEls.length) return;

        // Snapshot group bounding boxes BEFORE mutating c.youGroups
        const groupSnapshots = groupEls.map((gEl, gIndex) => {
          const gRect = gEl.getBoundingClientRect();
          const cardEls = Array.from(gEl.querySelectorAll('.cach-card-slot'));
          const cardCenters = cardEls.map((ce) => {
            const r = ce.getBoundingClientRect();
            return r.left + r.width * 0.48;
          });
          return { gIndex, gRect, cardCenters };
        });

        const dropX = ev.clientX;
        const firstBox = groupSnapshots[0].gRect;
        const lastBox = groupSnapshots[groupSnapshots.length - 1].gRect;

        // Remove card from source group first
        const [movedCard] = c.youGroups[srcG].splice(srcC, 1);

        if (dropX < firstBox.left - 12) {
          c.youGroups.unshift([movedCard]);
        } else if (dropX > lastBox.right + 12) {
          c.youGroups.push([movedCard]);
        } else {
          // Find closest target group horizontally
          let bestSnap = groupSnapshots[0];
          let bestDist = Infinity;
          for (const snap of groupSnapshots) {
            let dist = 0;
            if (dropX < snap.gRect.left) dist = snap.gRect.left - dropX;
            else if (dropX > snap.gRect.right) dist = dropX - snap.gRect.right;
            if (dist < bestDist) {
              bestDist = dist;
              bestSnap = snap;
            }
          }

          const targetGrp = c.youGroups[bestSnap.gIndex];
          if (!targetGrp || targetGrp.length === 0) {
            c.youGroups[bestSnap.gIndex] = [movedCard];
          } else if (targetGrp.length >= 4) {
            // Group already has 4 cards -> split cleanly as a new neighbor group
            const insertAfter = dropX > (bestSnap.gRect.left + bestSnap.gRect.right) * 0.5 ? 1 : 0;
            c.youGroups.splice(bestSnap.gIndex + insertAfter, 0, [movedCard]);
          } else {
            // Compute exact insertion index inside targetGrp
            let insIdx = targetGrp.length;
            const centers = bestSnap.cardCenters.filter((_, idx) => !(bestSnap.gIndex === srcG && idx === srcC));
            for (let k = 0; k < centers.length; k++) {
              if (dropX < centers[k]) {
                insIdx = k;
                break;
              }
            }
            targetGrp.splice(insIdx, 0, movedCard);
          }
        }

        c.youGroups = c.youGroups.filter((g) => g && g.length > 0);
        playSfx('card');
        renderCurrentTable();
      };

      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    });
  }

  window.NaipeGameEngine = {
    startTable,
    closeTable,
    setSessionBotWinRate
  };
})();
