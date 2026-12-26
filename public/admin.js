(() => {
  const TOKEN_KEY = 'naipe_admin_jwt';
  let adminToken = localStorage.getItem(TOKEN_KEY) || '';
  let currentTab = 'overview';
  let cachedSqlText = '';

  const loginScreen = document.getElementById('admLoginScreen');
  const admApp = document.getElementById('admApp');
  const admContent = document.getElementById('admContent');
  const admPageTitle = document.getElementById('admPageTitle');
  const admPageSub = document.getElementById('admPageSub');
  const admStorageBadge = document.getElementById('admStorageBadge');
  const admSidebar = document.getElementById('admSidebar');
  const admToast = document.getElementById('admToast');
  const modalBackdrop = document.getElementById('admModalBackdrop');
  const modalTitle = document.getElementById('admModalTitle');
  const modalBody = document.getElementById('admModalBody');

  const TAB_META = {
    overview: ['Visão Geral', 'Métricas financeiras, partidas por jogo e conversões em tempo real'],
    gateway: ['Gateway — ProPixBR', 'Integração oficial ProPixBR (Cash-In PIX instantâneo, Webhook automático e Cash-Out)'],
    pixel: ['Facebook Pixel & Conversions API', 'Configure ID do Pixel, Token CAPI da Meta e audite os disparos'],
    matches: ['Jogadas dos Clientes', 'Histórico auditável de todas as mesas de Truco, Cacheta e Dominó'],
    deposits: ['Depósitos PIX', 'Acompanhe os depósitos gerados na Gateway ProPixBR e confirmações via API'],
    withdrawals: ['Saques PIX', 'Aprove pagamentos PIX (manual ou via Gateway ProPixBR) ou estorne ao cliente'],
    users: ['Clientes Registrados', 'Lista completa em tempo real de todos os clientes cadastrados, dados, status ao vivo e saldos'],
    settings: ['Configurações & SQL Supabase', 'Regras financeiras, Omni Z-API e script SQL completo para o Supabase']
  };

  function brl(val) {
    return Number(val || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function fmtDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  }

  function fmtCpfFull(cpfRaw, cpfMasked) {
    const digits = String(cpfRaw || '').replace(/\D/g, '');
    if (digits.length === 11) {
      return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9, 11)}`;
    }
    return cpfMasked || cpfRaw || '—';
  }

  function fmtDurationSec(firstSeenMs) {
    if (!firstSeenMs) return 'agora';
    const sec = Math.max(1, Math.floor((Date.now() - Number(firstSeenMs)) / 1000));
    if (sec < 60) return `${sec}s online`;
    const min = Math.floor(sec / 60);
    return `${min}m ${sec % 60}s online`;
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(msg) {
    if (!admToast) return;
    admToast.textContent = msg;
    admToast.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => admToast.classList.add('hidden'), 3400);
  }

  function openAdmModal(title, html) {
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.classList.remove('hidden');
  }

  function closeAdmModal() {
    modalBackdrop.classList.add('hidden');
    modalBody.innerHTML = '';
  }

  async function apiFetch(url, opts = {}) {
    const res = await fetch(url, {
      ...opts,
      headers: {
        'Content-Type': 'application/json',
        ...(adminToken ? { Authorization: `Bearer ${adminToken}` } : {}),
        ...(opts.headers || {})
      }
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401 && url !== '/api/admin/login') {
      logoutAdmin();
      throw new Error('Sessão expirada. Faça login novamente.');
    }
    if (!res.ok) {
      throw new Error(data.error || `Erro HTTP ${res.status}`);
    }
    return data;
  }

  function renderStorageWarningBanner(status) {
    if (!status) return '';
    if (status.is_ephemeral_vercel) {
      const envList = Array.isArray(status.detected_env_names) && status.detected_env_names.length > 0
        ? status.detected_env_names.join(', ')
        : 'Nenhuma variável SUPABASE recebida neste ambiente';
      return `
        <div class="adm-panel" style="border-color:rgba(255,112,92,0.65);background:rgba(180,35,24,0.18);margin-bottom:18px;">
          <strong style="color:#FFB4A8;font-size:14px;display:block;margin-bottom:6px;">⚠️ ATENÇÃO: SUPABASE AINDA NÃO CONECTADO NESTE DEPLOY DA VERCEL</strong>
          <div style="font-size:13px;line-height:1.55;color:#F8E9D2;">
            <strong>Diagnóstico ao vivo deste link:</strong> Ambiente Vercel = <code>${esc(status.vercel_env || 'production')}</code> · URL válida = <code>${status.has_url ? 'SIM' : 'NÃO'}</code> · Chave = <code>${status.has_key ? 'SIM' : 'NÃO'}</code> · Variáveis vistas = <code>${esc(envList)}</code><br><br>
            <strong>Confira os 3 motivos mais comuns na Vercel:</strong><br>
            1. Você tem que entrar <strong>dentro do projeto <code>emicas</code> → Settings → Environment Variables</strong> (se adicionar nas configurações gerais da conta/time sem vincular ao projeto <code>emicas</code>, a Vercel não envia para o site!).<br>
            2. Em <strong>Environments</strong>, marque <strong>Production, Preview e Development</strong> (todos) ao salvar.<br>
            3. Depois de clicar em <strong>Save</strong>, faça um novo deploy (ou rode <code>git push origin main</code>).
          </div>
        </div>
      `;
    }
    if (status.missing_grants) {
      return `
        <div class="adm-panel" style="border-color:rgba(255,168,76,0.65);background:rgba(180,95,12,0.18);margin-bottom:18px;">
          <strong style="color:#FFD28A;font-size:14px;display:block;margin-bottom:6px;">⚠️ QUASE LÁ! SUPABASE CONECTADO — FALTA LIBERAR PERMISSÃO GRANT NO SQL EDITOR</strong>
          <div style="font-size:13px;line-height:1.55;color:#F8E9D2;">
            A Vercel já conectou no seu Supabase, mas falta liberar o comando <code>GRANT</code> para a chave <code>sb_secret_...</code> ler e salvar nas tabelas.<br>
            Abra o <strong>Supabase → SQL Editor</strong>, cole estas 4 linhas e clique em <strong>Run</strong>:<br>
            <pre style="background:rgba(0,0,0,0.45);padding:10px;border-radius:8px;margin-top:8px;overflow-x:auto;color:#7FF5B8;">GRANT USAGE ON SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO postgres, service_role;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO postgres, service_role;
GRANT ALL PRIVILEGES ON ALL ROUTINES IN SCHEMA public TO postgres, service_role;</pre>
          </div>
        </div>
      `;
    }
    if (status.is_anon_key) {
      return `
        <div class="adm-panel" style="border-color:rgba(255,168,76,0.65);background:rgba(180,95,12,0.18);margin-bottom:18px;">
          <strong style="color:#FFD28A;font-size:14px;display:block;margin-bottom:6px;">⚠️ CHAVE PÚBLICA (ANON) DETECTADA NA VERCEL — TROQUE PELA SERVICE_ROLE!</strong>
          <div style="font-size:13px;line-height:1.55;color:#F8E9D2;">
            A variável <code>SUPABASE_SERVICE_ROLE_KEY</code> na Vercel está preenchida com a chave pública <code>anon</code>. Como o banco tem proteção RLS ativa, o Supabase oculta os clientes cadastrados para chaves <code>anon</code>.<br>
            Vá em <strong>Supabase → Project Settings → API</strong>, copie a chave secreta <strong><code>service_role</code></strong>, atualize <code>SUPABASE_SERVICE_ROLE_KEY</code> na Vercel e clique em <strong>Redeploy</strong>!
          </div>
        </div>
      `;
    }
    return '';
  }

  function updateStorageBadge(mode, status = null) {
    if (!admStorageBadge) return;
    if (mode === 'supabase' && status?.missing_grants) {
      admStorageBadge.className = 'adm-db-pill local';
      admStorageBadge.textContent = '⚠️ Supabase Conectado (Falta rodar GRANT no SQL Editor)';
    } else if (mode === 'supabase' && !status?.is_anon_key) {
      admStorageBadge.className = 'adm-db-pill supabase';
      admStorageBadge.textContent = '● Supabase PostgreSQL Conectado (Permanente)';
    } else if (status?.is_anon_key) {
      admStorageBadge.className = 'adm-db-pill local';
      admStorageBadge.textContent = '⚠️ Chave ANON na Vercel (Use service_role!)';
    } else if (status?.is_ephemeral_vercel) {
      admStorageBadge.className = 'adm-db-pill local';
      admStorageBadge.textContent = '⚠️ Memória Temporária Vercel (Conecte SUPABASE_URL!)';
    } else {
      admStorageBadge.className = 'adm-db-pill local';
      admStorageBadge.textContent = '● Banco Local (data/local-db.json)';
    }
  }

  function logoutAdmin() {
    adminToken = '';
    localStorage.removeItem(TOKEN_KEY);
    admApp.classList.add('hidden');
    loginScreen.classList.remove('hidden');
  }

  // ==================== 1. VISÃO GERAL (TEMPO REAL) ====================
  let overviewAutoTimer = null;

  async function renderOverview({ silent = false } = {}) {
    if (!silent) {
      admContent.innerHTML = `<div class="adm-panel">Carregando métricas em tempo real...</div>`;
    }
    const data = await apiFetch('/api/admin/overview');
    if (currentTab !== 'overview') return;

    updateStorageBadge(data.storage_mode, data.storage_status);
    const k = data.kpis || {};

    const pendDepBadge = document.getElementById('badgePendingDeposits');
    const pendWithBadge = document.getElementById('badgePendingWithdrawals');
    const totalUsersBadge = document.getElementById('badgeTotalUsers');
    if (pendDepBadge) {
      pendDepBadge.textContent = k.count_deposits_pending || 0;
      pendDepBadge.classList.toggle('hidden', !(k.count_deposits_pending > 0));
    }
    if (pendWithBadge) {
      pendWithBadge.textContent = k.count_withdrawals_pending || 0;
      pendWithBadge.classList.toggle('hidden', !(k.count_withdrawals_pending > 0));
    }
    if (totalUsersBadge) {
      totalUsersBadge.textContent = k.total_users || 0;
      totalUsersBadge.classList.toggle('hidden', !(k.total_users > 0));
    }

    const onlineNow = Number(k.online_now || 0);
    const liveVisitors = Array.isArray(data.online_visitors) ? data.online_visitors : [];
    const recentUsers = Array.isArray(data.recent_users) ? data.recent_users : [];

    admContent.innerHTML = `
      ${renderStorageWarningBanner(data.storage_status)}
      <div class="adm-kpi-grid">
        <div class="adm-kpi-card" style="border-color:${onlineNow > 0 ? 'rgba(70,234,155,0.55)' : 'var(--adm-border)'};">
          <span class="adm-kpi-lbl">🟢 Acessos ao Site (Ao Vivo)</span>
          <strong class="adm-kpi-val ${onlineNow > 0 ? 'green' : 'cream'}">${onlineNow} ${onlineNow === 1 ? 'online agora' : 'online agora'}</strong>
          <span class="adm-kpi-sub">Total de acessos: ${k.total_accesses || 0} · Visitantes únicos: ${k.unique_visitors || 0}</span>
        </div>
        <div class="adm-kpi-card">
          <span class="adm-kpi-lbl">Recargas / Depósitos PIX</span>
          <strong class="adm-kpi-val green">R$ ${brl(k.total_deposits_paid)}</strong>
          <span class="adm-kpi-sub">${k.count_deposits_paid || 0} aprovados · ${k.count_deposits_pending || 0} pendentes</span>
        </div>
        <div class="adm-kpi-card">
          <span class="adm-kpi-lbl">Jogadas Realizadas</span>
          <strong class="adm-kpi-val">${k.total_matches || 0}</strong>
          <span class="adm-kpi-sub">Volume apostado: R$ ${brl(k.total_wagered)}</span>
        </div>
        <div class="adm-kpi-card">
          <span class="adm-kpi-lbl">Resultado da Casa (GGR)</span>
          <strong class="adm-kpi-val ${Number(k.house_ggr) >= 0 ? 'green' : 'amber'}">R$ ${brl(k.house_ggr)}</strong>
          <span class="adm-kpi-sub">Truco, Cacheta &amp; Dominó</span>
        </div>
        <div class="adm-kpi-card" style="cursor:pointer;" data-jump-tab="users">
          <span class="adm-kpi-lbl">Clientes Registrados →</span>
          <strong class="adm-kpi-val cream">${k.total_users || 0}</strong>
          <span class="adm-kpi-sub">${k.active_users_15m || 0} logados ao vivo · Saldo em contas: R$ ${brl(k.total_user_balances)}</span>
        </div>
        <div class="adm-kpi-card">
          <span class="adm-kpi-lbl">Saques PIX</span>
          <strong class="adm-kpi-val amber">R$ ${brl(k.total_withdrawals_paid)}</strong>
          <span class="adm-kpi-sub">Pendentes: R$ ${brl(k.total_withdrawals_pending)} (${k.count_withdrawals_pending || 0})</span>
        </div>
      </div>

      <div class="adm-two-col">
        <div class="adm-panel">
          <div class="adm-panel-head">
            <h3 class="adm-panel-title">🟢 Visitantes no Site Agora — Ao Vivo (${onlineNow})</h3>
          </div>
          <div class="adm-table-wrap">
            <table class="adm-table">
              <thead>
                <tr>
                  <th>Visitante / Cliente</th>
                  <th>Dispositivo</th>
                  <th>Tela Atual</th>
                  <th>IP</th>
                  <th>Tempo</th>
                </tr>
              </thead>
              <tbody>
                ${liveVisitors.map((v) => `
                  <tr>
                    <td>
                      ${v.user_name
                        ? `<strong style="color:#46EA9B;">● ${esc(v.user_name)}</strong><br><small style="color:var(--adm-muted)">${esc(v.user_email || '')}</small>`
                        : `<span>● Visitante anônimo</span>`}
                    </td>
                    <td><span class="adm-badge blue">${esc(v.device || 'Web')}</span></td>
                    <td><code>${esc(v.path || '/')}</code></td>
                    <td><code>${esc(v.ip || '—')}</code></td>
                    <td><small style="color:#46EA9B;">${fmtDurationSec(v.firstSeenMs)}</small></td>
                  </tr>
                `).join('') || '<tr><td colspan="5" style="color:var(--adm-muted);">Nenhum visitante com o site aberto neste exato momento.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>

        <div class="adm-panel">
          <div class="adm-panel-head">
            <h3 class="adm-panel-title">👥 Últimos Clientes Registrados (${k.total_users || 0})</h3>
            <button type="button" class="adm-btn adm-btn-sm adm-btn-cream" data-jump-tab="users">Abrir aba Clientes →</button>
          </div>
          <div class="adm-table-wrap">
            <table class="adm-table">
              <thead>
                <tr>
                  <th>Nome / E-mail</th>
                  <th>Celular</th>
                  <th>Saldo / Bônus</th>
                  <th>Cadastro</th>
                </tr>
              </thead>
              <tbody>
                ${recentUsers.slice(0, 6).map((u) => `
                  <tr>
                    <td>
                      <strong>${esc(u.name)}</strong><br>
                      <small style="color:var(--adm-muted)">${esc(u.email)}</small>
                    </td>
                    <td><small>${esc(u.phone || '—')}</small></td>
                    <td><strong style="color:#46EA9B;">R$ ${brl(u.balance)}</strong> <small style="color:#F7C971;">(+Bônus R$ ${brl(u.bonus_balance)})</small></td>
                    <td>${fmtDate(u.created_at)}</td>
                  </tr>
                `).join('') || '<tr><td colspan="4" style="color:var(--adm-muted);">Nenhum cliente registrado ainda.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="adm-panel">
        <div class="adm-panel-head">
          <h3 class="adm-panel-title">Desempenho por Jogo (Jogadas &amp; Receita da Casa)</h3>
        </div>
        <div class="adm-table-wrap">
          <table class="adm-table">
            <thead>
              <tr>
                <th>Jogo</th>
                <th>Partidas</th>
                <th>Vitórias Clientes</th>
                <th>Derrotas Clientes</th>
                <th>Volume Apostado</th>
                <th>Resultado da Casa</th>
              </tr>
            </thead>
            <tbody>
              ${(data.by_game || []).map((g) => `
                <tr>
                  <td><strong>${esc(g.game_title)}</strong></td>
                  <td>${g.count}</td>
                  <td><span class="adm-badge green">${g.wins}</span></td>
                  <td><span class="adm-badge red">${g.losses}</span></td>
                  <td>R$ ${brl(g.wagered)}</td>
                  <td><strong style="color:${g.house_profit >= 0 ? '#46EA9B' : '#FFA89B'}">R$ ${brl(g.house_profit)}</strong></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="adm-two-col">
        <div class="adm-panel">
          <div class="adm-panel-head">
            <h3 class="adm-panel-title">Últimas Jogadas dos Clientes</h3>
            <button type="button" class="adm-btn adm-btn-sm adm-btn-outline" data-jump-tab="matches">Ver todas →</button>
          </div>
          <div class="adm-table-wrap">
            <table class="adm-table">
              <thead>
                <tr>
                  <th>Mesa</th>
                  <th>Cliente</th>
                  <th>Jogo</th>
                  <th>Entrada</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${(data.recent_matches || []).map((m) => `
                  <tr>
                    <td><code>${esc(m.match_code)}</code></td>
                    <td>${esc(m.users?.name || 'Cliente')}</td>
                    <td>${esc(m.game_title)}</td>
                    <td>R$ ${brl(m.entry_amount)}</td>
                    <td>${renderMatchBadge(m.result, m.final_score)}</td>
                  </tr>
                `).join('') || '<tr><td colspan="5">Nenhuma partida registrada ainda.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>

        <div class="adm-panel">
          <div class="adm-panel-head">
            <h3 class="adm-panel-title">Últimos Depósitos PIX</h3>
            <button type="button" class="adm-btn adm-btn-sm adm-btn-outline" data-jump-tab="deposits">Ver todos →</button>
          </div>
          <div class="adm-table-wrap">
            <table class="adm-table">
              <thead>
                <tr>
                  <th>TXID</th>
                  <th>Cliente</th>
                  <th>Valor</th>
                  <th>Status</th>
                  <th>Data</th>
                </tr>
              </thead>
              <tbody>
                ${(data.recent_deposits || []).map((d) => `
                  <tr>
                    <td><code>${esc(d.pix_txid)}</code></td>
                    <td>${esc(d.users?.name || 'Cliente')}</td>
                    <td><strong>R$ ${brl(d.amount)}</strong></td>
                    <td>${renderDepositBadge(d.status)}</td>
                    <td>${fmtDate(d.created_at)}</td>
                  </tr>
                `).join('') || '<tr><td colspan="5">Nenhum depósito registrado ainda.</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    admContent.querySelectorAll('[data-jump-tab]').forEach((b) => {
      b.addEventListener('click', () => switchAdmTab(b.dataset.jumpTab));
    });
  }

  function renderMatchBadge(result, score) {
    if (result === 'win') return `<span class="adm-badge green">Vitória (${esc(score)})</span>`;
    if (result === 'loss') return `<span class="adm-badge red">Derrota (${esc(score)})</span>`;
    return `<span class="adm-badge blue">Ao vivo</span>`;
  }

  function renderDepositBadge(status) {
    if (status === 'paid') return `<span class="adm-badge green">Pago ✓</span>`;
    if (status === 'pending') return `<span class="adm-badge amber">Pendente</span>`;
    return `<span class="adm-badge red">Cancelado</span>`;
  }

  // ==================== 1.5 GATEWAY PIX OFICIAL (PROPIXBR) ====================
  async function renderGatewayTab() {
    admContent.innerHTML = `<div class="adm-panel">Carregando integração da Gateway ProPixBR...</div>`;
    const { settings, storage_mode } = await apiFetch('/api/admin/settings');
    updateStorageBadge(storage_mode);

    const hasCreds = Boolean((settings.propix_client_id || '').trim() && (settings.propix_client_secret || '').trim());
    const webhookPropixUrl = `${window.location.origin}/api/webhooks/propix`;

    admContent.innerHTML = `
      <div class="adm-panel">
        <div class="adm-panel-head">
          <div>
            <h3 class="adm-panel-title">⚡ Gateway PIX Oficial — ProPixBR (<code>api.propixbr.com</code>)</h3>
            <small style="color:var(--adm-muted);">Todos os depósitos PIX geram QR Code real na ProPixBR e creditam o saldo instantaneamente após confirmação via API / Webhook.</small>
          </div>
          <span class="adm-badge ${hasCreds ? 'green' : 'amber'}">
            ${hasCreds ? '● Credenciais Configuradas' : '● Aguardando X-Client-ID & Secret'}
          </span>
        </div>

        <form id="formGatewaySettings">
          <div class="adm-form-grid">
            <div class="adm-field">
              <label for="inpPropixProvider">GATEWAY ATIVA</label>
              <select id="inpPropixProvider">
                <option value="propixbr" selected>ProPixBR Oficial (https://propixbr.com/app/api)</option>
              </select>
              <span class="adm-field-hint">Modo PIX Teste desativado — 100% das recargas passam pela gateway real.</span>
            </div>

            <div class="adm-field">
              <label for="inpPropixBaseUrl">BASE URL DA API PROPIXBR</label>
              <input id="inpPropixBaseUrl" type="text" value="${esc(settings.propix_base_url || 'https://api.propixbr.com')}" required autocomplete="off" />
              <span class="adm-field-hint">Endpoints usados: <code>/api/v1/deposit</code>, <code>/api/v1/check</code>, <code>/api/v1/withdraw</code> e <code>/api/v1/balance</code>.</span>
            </div>
          </div>

          <div class="adm-form-grid">
            <div class="adm-field">
              <label for="inpPropixClientId">CLIENT ID (CABEÇALHO <code>X-Client-ID</code>)</label>
              <input id="inpPropixClientId" type="text" placeholder="Cole aqui seu Client ID gerado em propixbr.com/app/api" value="${esc(settings.propix_client_id || '')}" autocomplete="off" />
              <span class="adm-field-hint">Obtido no painel <a href="https://propixbr.com/app/api" target="_blank" style="color:var(--adm-cream);text-decoration:underline;">propixbr.com/app/api</a>.</span>
            </div>

            <div class="adm-field">
              <label for="inpPropixClientSecret">CLIENT SECRET (CABEÇALHO <code>X-Client-Secret</code>)</label>
              <div style="display:flex;gap:8px;">
                <input id="inpPropixClientSecret" type="password" style="flex:1;" placeholder="Cole aqui seu Client Secret da ProPixBR" value="${esc(settings.propix_client_secret || '')}" autocomplete="off" />
                <button type="button" class="adm-btn adm-btn-outline" id="btnTogglePropixSecret">Mostrar</button>
              </div>
              <span class="adm-field-hint">Guardado somente no servidor/banco (nunca exposto no navegador dos jogadores).</span>
            </div>
          </div>

          <div class="adm-field">
            <label for="inpPropixWebhookUrl">URL DO WEBHOOK AUTOMÁTICO (CADASTRAR NO PAINEL PROPIXBR)</label>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <input id="inpPropixWebhookUrl" type="text" readonly style="flex:1;min-width:240px;opacity:0.92;" value="${esc(webhookPropixUrl)}" />
              <button type="button" class="adm-btn adm-btn-cream" id="btnCopyPropixWebhook">📋 Copiar URL Webhook</button>
            </div>
            <span class="adm-field-hint">Cadastre esta URL HTTPS em <strong>propixbr.com/app/api → Webhooks</strong>. Assim que a ProPixBR enviar <code>status: "COMPLETO"</code> (ou na checagem em tempo real a cada 3s), o valor exato depositado entra na hora no saldo do cliente!</span>
          </div>

          <div class="adm-check-grid" style="margin:12px 0 16px;">
            <label class="adm-check-pill">
              <input type="checkbox" id="chkPropixAutoWithdraw" ${settings.propix_auto_withdraw ? 'checked' : ''} />
              <span>Disparar Cash-Out PIX automático pela ProPixBR (<code>/api/v1/withdraw</code>) ao aprovar saques no painel</span>
            </label>
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="submit" class="adm-btn adm-btn-green">💾 Salvar Credenciais Gateway</button>
            <button type="button" class="adm-btn adm-btn-cream" id="btnTestPropixConnection">🔌 Testar Conexão &amp; Consultar Saldo ProPixBR</button>
          </div>
        </form>

        <div id="propixTestResultBox" class="hidden" style="margin-top:16px;padding:13px;border-radius:12px;background:#041030;border:1px solid var(--adm-border);font-family:'JetBrains Mono',monospace;font-size:12px;white-space:pre-wrap;"></div>
      </div>

      <div class="adm-panel">
        <div class="adm-panel-head">
          <h3 class="adm-panel-title">Passo a Passo de Ativação na ProPixBR</h3>
        </div>
        <div style="font-size:13.5px;line-height:1.65;color:var(--adm-muted);display:grid;gap:8px;">
          <div><strong style="color:var(--adm-cream);">1. Gere suas credenciais:</strong> Acesse <a href="https://propixbr.com/app/api" target="_blank" style="color:#46EA9B;">https://propixbr.com/app/api</a>, copie o <code>Client ID</code> e o <code>Client Secret</code> e salve nos campos acima.</div>
          <div><strong style="color:var(--adm-cream);">2. Cadastre o Webhook HTTPS:</strong> No painel da ProPixBR, adicione a URL <code>${esc(webhookPropixUrl)}</code> para receber notificações automáticas <code>COMPLETO</code>.</div>
          <div><strong style="color:var(--adm-cream);">3. Atenção à Restrição de IP na ProPixBR:</strong> Caso sua conta ProPixBR esteja com lista de IPs restrita ativa, deixe liberada para servidores serverless (Vercel) ou autorize o IP do seu servidor para permitir as chamadas <code>POST /api/v1/deposit</code> e <code>POST /api/v1/check</code>.</div>
          <div><strong style="color:var(--adm-cream);">4. Confirmação Dupla Instantânea:</strong> O saldo do jogador é creditado automaticamente e sem duplicidade tanto pelo <strong>Webhook</strong> quanto pela <strong>verificação ao vivo a cada 3 segundos</strong> (<code>/api/v1/check</code>) com a tela PIX aberta, disparando também o evento <code>Purchase</code> para o Facebook Pixel/CAPI.</div>
        </div>
      </div>
    `;

    document.getElementById('btnTogglePropixSecret')?.addEventListener('click', (e) => {
      const inp = document.getElementById('inpPropixClientSecret');
      const isPass = inp.type === 'password';
      inp.type = isPass ? 'text' : 'password';
      e.currentTarget.textContent = isPass ? 'Ocultar' : 'Mostrar';
    });

    document.getElementById('btnCopyPropixWebhook')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(webhookPropixUrl);
      showToast('URL do Webhook ProPixBR copiada!');
    });

    document.getElementById('formGatewaySettings')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      await apiFetch('/api/admin/settings', {
        method: 'PUT',
        body: JSON.stringify({
          pix_gateway_provider: 'propixbr',
          propix_base_url: document.getElementById('inpPropixBaseUrl').value.trim() || 'https://api.propixbr.com',
          propix_client_id: document.getElementById('inpPropixClientId').value.trim(),
          propix_client_secret: document.getElementById('inpPropixClientSecret').value.trim(),
          propix_auto_withdraw: document.getElementById('chkPropixAutoWithdraw').checked
        })
      });
      showToast('Credenciais da Gateway ProPixBR salvas com sucesso!');
      renderGatewayTab();
    });

    document.getElementById('btnTestPropixConnection')?.addEventListener('click', async () => {
      const box = document.getElementById('propixTestResultBox');
      box.classList.remove('hidden');
      box.textContent = 'Consultando GET https://api.propixbr.com/api/v1/balance com suas credenciais...';
      try {
        const res = await apiFetch('/api/admin/gateway/test', {
          method: 'POST',
          body: JSON.stringify({
            propix_base_url: document.getElementById('inpPropixBaseUrl').value.trim() || 'https://api.propixbr.com',
            propix_client_id: document.getElementById('inpPropixClientId').value.trim(),
            propix_client_secret: document.getElementById('inpPropixClientSecret').value.trim()
          })
        });
        box.textContent = `✅ Conexão ProPixBR autenticada com sucesso!\n\n${JSON.stringify(res.balance, null, 2)}`;
        showToast('Conexão com a ProPixBR validada!');
      } catch (err) {
        box.textContent = `❌ Falha ao autenticar na ProPixBR:\n${err.message}`;
        showToast(`Erro ProPixBR: ${err.message}`);
      }
    });
  }

  // ==================== 2. FACEBOOK PIXEL & CONVERSIONS API (ID + TOKEN) ====================
  async function renderPixelTab() {
    admContent.innerHTML = `<div class="adm-panel">Carregando configurações do Facebook Pixel &amp; CAPI...</div>`;
    const [{ settings, storage_mode }, { logs }] = await Promise.all([
      apiFetch('/api/admin/settings'),
      apiFetch('/api/admin/pixel-logs')
    ]);
    updateStorageBadge(storage_mode);
    const ev = settings.fb_events_enabled || {};

    admContent.innerHTML = `
      <div class="adm-panel">
        <div class="adm-panel-head">
          <h3 class="adm-panel-title">Credenciais Meta Ads — Facebook Pixel ID &amp; Access Token (CAPI)</h3>
          <span class="adm-badge ${settings.fb_pixel_id ? 'green' : 'amber'}">
            ${settings.fb_pixel_id ? `Pixel Ativo: ${esc(settings.fb_pixel_id)}` : 'Aguardando ID do Pixel'}
          </span>
        </div>

        <form id="formPixelSettings">
          <div class="adm-form-grid">
            <div class="adm-field">
              <label for="inpFbPixelId">FACEBOOK PIXEL ID</label>
              <input id="inpFbPixelId" type="text" placeholder="Ex: 108293847561029" value="${esc(settings.fb_pixel_id || '')}" autocomplete="off" />
              <span class="adm-field-hint">Injetado automaticamente no navegador dos jogadores (<code>fbq('init', ID)</code>).</span>
            </div>

            <div class="adm-field">
              <label for="inpFbTestCode">TEST EVENT CODE (OPCIONAL)</label>
              <input id="inpFbTestCode" type="text" placeholder="Ex: TEST49201 (deixe vazio em produção)" value="${esc(settings.fb_test_event_code || '')}" autocomplete="off" />
              <span class="adm-field-hint">Código da aba "Testar eventos" no Gerenciador de Eventos da Meta.</span>
            </div>
          </div>

          <div class="adm-field">
            <label for="inpFbToken">FACEBOOK ACCESS TOKEN (API DE CONVERSÕES / CAPI SERVER-SIDE)</label>
            <div style="display:flex;gap:8px;">
              <input id="inpFbToken" type="password" style="flex:1;" placeholder="EAABwzLixnjYBO..." value="${esc(settings.fb_access_token || '')}" autocomplete="off" />
              <button type="button" class="adm-btn adm-btn-outline" id="btnToggleTokenEye">Mostrar</button>
            </div>
            <span class="adm-field-hint">Dispara conversões direto do servidor Vercel para <code>graph.facebook.com/v19.0/{PIXEL_ID}/events</code> com SHA-256 de e-mail/telefone e deduplicação por <code>event_id</code>.</span>
          </div>

          <label style="font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:700;color:var(--adm-muted);">EVENTOS AUTOMÁTICOS HABILITADOS</label>
          <div class="adm-check-grid">
            ${['PageView', 'ViewContent', 'CompleteRegistration', 'InitiateCheckout', 'Purchase'].map((name) => `
              <label class="adm-check-pill">
                <input type="checkbox" data-fb-ev="${name}" ${ev[name] !== false ? 'checked' : ''} />
                <span>${name}</span>
              </label>
            `).join('')}
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="submit" class="adm-btn adm-btn-green">💾 Salvar Pixel ID &amp; Token</button>
            <button type="button" class="adm-btn adm-btn-cream" id="btnTestFacebookCapi">🚀 Disparar Evento Purchase de Teste (CAPI)</button>
          </div>
        </form>

        <div id="capiTestResultBox" class="hidden" style="margin-top:16px;padding:13px;border-radius:12px;background:#041030;border:1px solid var(--adm-border);font-family:'JetBrains Mono',monospace;font-size:12px;white-space:pre-wrap;"></div>
      </div>

      <div class="adm-panel">
        <div class="adm-panel-head">
          <h3 class="adm-panel-title">Últimos Eventos Disparados (Browser Pixel + Server CAPI)</h3>
        </div>
        <div class="adm-table-wrap">
          <table class="adm-table">
            <thead>
              <tr>
                <th>Data/Hora</th>
                <th>Evento</th>
                <th>Event ID (Deduplicação)</th>
                <th>Cliente</th>
                <th>Valor</th>
                <th>Origem</th>
                <th>Status CAPI</th>
              </tr>
            </thead>
            <tbody>
              ${(logs || []).map((l) => `
                <tr>
                  <td>${fmtDate(l.created_at)}</td>
                  <td><strong>${esc(l.event_name)}</strong></td>
                  <td><code>${esc(l.event_id || '—')}</code></td>
                  <td>${esc(l.user_email || 'Visitante')}</td>
                  <td>${l.value ? `R$ ${brl(l.value)}` : '—'}</td>
                  <td><code>${esc(l.source)}</code></td>
                  <td>
                    ${l.capi_status === 200
                      ? `<span class="adm-badge green">HTTP 200 OK</span>`
                      : (l.capi_status ? `<span class="adm-badge red">HTTP ${l.capi_status}</span>` : `<span class="adm-badge blue">Local/Browser</span>`)}
                  </td>
                </tr>
              `).join('') || '<tr><td colspan="7">Nenhum evento registrado ainda.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('btnToggleTokenEye')?.addEventListener('click', (e) => {
      const inp = document.getElementById('inpFbToken');
      const isPass = inp.type === 'password';
      inp.type = isPass ? 'text' : 'password';
      e.currentTarget.textContent = isPass ? 'Ocultar' : 'Mostrar';
    });

    document.getElementById('formPixelSettings')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fb_events_enabled = {};
      admContent.querySelectorAll('[data-fb-ev]').forEach((chk) => {
        fb_events_enabled[chk.dataset.fbEv] = chk.checked;
      });
      await apiFetch('/api/admin/settings', {
        method: 'PUT',
        body: JSON.stringify({
          fb_pixel_id: document.getElementById('inpFbPixelId').value.trim(),
          fb_access_token: document.getElementById('inpFbToken').value.trim(),
          fb_test_event_code: document.getElementById('inpFbTestCode').value.trim(),
          fb_events_enabled
        })
      });
      showToast('Facebook Pixel ID e Access Token salvos com sucesso!');
      renderPixelTab();
    });

    document.getElementById('btnTestFacebookCapi')?.addEventListener('click', async () => {
      const box = document.getElementById('capiTestResultBox');
      box.classList.remove('hidden');
      box.textContent = 'Enviando evento de teste para Graph API da Meta...';
      try {
        const res = await apiFetch('/api/admin/pixel/test', {
          method: 'POST',
          body: JSON.stringify({
            fb_pixel_id: document.getElementById('inpFbPixelId').value.trim(),
            fb_access_token: document.getElementById('inpFbToken').value.trim(),
            fb_test_event_code: document.getElementById('inpFbTestCode').value.trim(),
            eventName: 'Purchase'
          })
        });
        box.textContent = JSON.stringify(res, null, 2);
        showToast(res.sent ? 'Evento recebido pela Meta Graph API!' : 'Teste executado — verifique o retorno JSON abaixo.');
      } catch (err) {
        box.textContent = `Erro: ${err.message}`;
      }
    });
  }

  // ==================== 3. JOGADAS DOS CLIENTES ====================
  async function renderMatchesTab(filters = {}) {
    const qs = new URLSearchParams();
    if (filters.game_id) qs.set('game_id', filters.game_id);
    if (filters.result) qs.set('result', filters.result);
    if (filters.search) qs.set('search', filters.search);

    const { matches } = await apiFetch(`/api/admin/matches?${qs.toString()}`);

    admContent.innerHTML = `
      <div class="adm-panel">
        <div class="adm-panel-head">
          <h3 class="adm-panel-title">Histórico Completo de Jogadas dos Clientes (${matches.length})</h3>
        </div>

        <div class="adm-filters-bar">
          <input id="fltMatchSearch" type="text" placeholder="Buscar por #NP-código, cliente ou e-mail..." value="${esc(filters.search || '')}" />
          <select id="fltMatchGame">
            <option value="">Todos os jogos</option>
            <option value="truco-paulista" ${filters.game_id === 'truco-paulista' ? 'selected' : ''}>Truco Paulista</option>
            <option value="truco-mineiro" ${filters.game_id === 'truco-mineiro' ? 'selected' : ''}>Truco Mineiro</option>
            <option value="cacheta" ${filters.game_id === 'cacheta' ? 'selected' : ''}>Cacheta</option>
            <option value="domino" ${filters.game_id === 'domino' ? 'selected' : ''}>Dominó</option>
          </select>
          <select id="fltMatchResult">
            <option value="">Todos os resultados</option>
            <option value="win" ${filters.result === 'win' ? 'selected' : ''}>Vitória do Cliente</option>
            <option value="loss" ${filters.result === 'loss' ? 'selected' : ''}>Derrota do Cliente (Casa Ganhou)</option>
            <option value="in_progress" ${filters.result === 'in_progress' ? 'selected' : ''}>Em andamento</option>
          </select>
          <button type="button" class="adm-btn adm-btn-cream" id="btnApplyMatchFilter">Filtrar</button>
        </div>

        <div class="adm-table-wrap">
          <table class="adm-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Início</th>
                <th>Cliente</th>
                <th>Jogo / Modo</th>
                <th>Adversário</th>
                <th>Entrada</th>
                <th>Prêmio Mesa</th>
                <th>Resultado Cliente</th>
                <th>Lucro Casa</th>
                <th>Auditoria</th>
              </tr>
            </thead>
            <tbody>
              ${matches.map((m, idx) => `
                <tr>
                  <td><code>${esc(m.match_code)}</code></td>
                  <td>${fmtDate(m.started_at)}</td>
                  <td>
                    <strong>${esc(m.users?.name || 'Cliente')}</strong><br>
                    <small style="color:var(--adm-muted)">${esc(m.users?.email || '')}</small>
                  </td>
                  <td>${esc(m.game_title)} <span class="adm-badge blue">${esc(m.mode)}</span></td>
                  <td>${esc(m.opponent_name)}</td>
                  <td>R$ ${brl(m.entry_amount)}</td>
                  <td>R$ ${brl(m.net_prize)}</td>
                  <td>${renderMatchBadge(m.result, m.final_score)}</td>
                  <td><strong style="color:${Number(m.house_profit) >= 0 ? '#46EA9B' : '#FFA89B'}">R$ ${brl(m.house_profit)}</strong></td>
                  <td><button type="button" class="adm-btn adm-btn-sm adm-btn-outline" data-inspect-match="${idx}">Detalhes</button></td>
                </tr>
              `).join('') || '<tr><td colspan="10">Nenhuma jogada encontrada para este filtro.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('btnApplyMatchFilter')?.addEventListener('click', () => {
      renderMatchesTab({
        search: document.getElementById('fltMatchSearch').value.trim(),
        game_id: document.getElementById('fltMatchGame').value,
        result: document.getElementById('fltMatchResult').value
      });
    });

    admContent.querySelectorAll('[data-inspect-match]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = matches[Number(btn.dataset.inspectMatch)];
        if (!m) return;
        openAdmModal(`Auditoria da Partida ${m.match_code}`, `
          <div style="display:grid;gap:9px;font-size:13.5px;">
            <div><strong>Cliente:</strong> ${esc(m.users?.name)} (${esc(m.users?.email)})</div>
            <div><strong>Jogo:</strong> ${esc(m.game_title)} · Modo ${esc(m.mode)}</div>
            <div><strong>Adversário na Mesa:</strong> ${esc(m.opponent_name)}</div>
            <div><strong>Entrada:</strong> R$ ${brl(m.entry_amount)} · <strong>Taxa incluída:</strong> R$ ${brl(m.fee_amount)} · <strong>Prêmio:</strong> R$ ${brl(m.net_prize)}</div>
            <div><strong>Placar Final:</strong> ${esc(m.final_score)}</div>
            <div><strong>Hash de Auditoria (Seed):</strong> <code>${esc(m.seed_hash || 'N/A')}</code></div>
            <div><strong>Início:</strong> ${fmtDate(m.started_at)} · <strong>Fim:</strong> ${fmtDate(m.finished_at)}</div>
          </div>
        `);
      });
    });
  }

  // ==================== 4. DEPÓSITOS PIX ====================
  async function renderDepositsTab(filters = {}) {
    const qs = new URLSearchParams();
    if (filters.status) qs.set('status', filters.status);
    if (filters.search) qs.set('search', filters.search);
    const { deposits } = await apiFetch(`/api/admin/deposits?${qs.toString()}`);

    admContent.innerHTML = `
      <div class="adm-panel">
        <div class="adm-panel-head">
          <h3 class="adm-panel-title">Depósitos PIX (${deposits.length})</h3>
        </div>

        <div class="adm-filters-bar">
          <input id="fltDepSearch" type="text" placeholder="Buscar por TXID, nome ou e-mail..." value="${esc(filters.search || '')}" />
          <select id="fltDepStatus">
            <option value="">Todos os status</option>
            <option value="paid" ${filters.status === 'paid' ? 'selected' : ''}>Pagos</option>
            <option value="pending" ${filters.status === 'pending' ? 'selected' : ''}>Pendentes</option>
            <option value="cancelled" ${filters.status === 'cancelled' ? 'selected' : ''}>Cancelados</option>
          </select>
          <button type="button" class="adm-btn adm-btn-cream" id="btnApplyDepFilter">Filtrar</button>
        </div>

        <div class="adm-table-wrap">
          <table class="adm-table">
            <thead>
              <tr>
                <th>TXID</th>
                <th>Data</th>
                <th>Cliente</th>
                <th>Valor</th>
                <th>Status</th>
                <th>Purchase CAPI</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              ${deposits.map((d) => `
                <tr>
                  <td><code>${esc(d.pix_txid)}</code></td>
                  <td>${fmtDate(d.created_at)}</td>
                  <td>
                    <strong>${esc(d.users?.name || 'Cliente')}</strong><br>
                    <small style="color:var(--adm-muted)">${esc(d.users?.email || '')}</small>
                  </td>
                  <td><strong>R$ ${brl(d.amount)}</strong></td>
                  <td>${renderDepositBadge(d.status)}</td>
                  <td>${d.capi_sent ? `<span class="adm-badge green">Enviado ✓</span>` : `<span class="adm-badge blue">${d.status === 'paid' ? 'Registrado' : 'Aguardando'}</span>`}</td>
                  <td>
                    ${d.status === 'pending' ? `
                      <div style="display:flex;gap:6px;">
                        <button type="button" class="adm-btn adm-btn-sm adm-btn-green" data-dep-approve="${esc(d.id)}">Aprovar PIX</button>
                        <button type="button" class="adm-btn adm-btn-sm adm-btn-red" data-dep-cancel="${esc(d.id)}">Cancelar</button>
                      </div>
                    ` : `<small style="color:var(--adm-muted)">Pago em ${fmtDate(d.paid_at)}</small>`}
                  </td>
                </tr>
              `).join('') || '<tr><td colspan="7">Nenhum depósito encontrado.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('btnApplyDepFilter')?.addEventListener('click', () => {
      renderDepositsTab({
        search: document.getElementById('fltDepSearch').value.trim(),
        status: document.getElementById('fltDepStatus').value
      });
    });

    admContent.querySelectorAll('[data-dep-approve]').forEach((b) => {
      b.addEventListener('click', async () => {
        b.disabled = true;
        await apiFetch('/api/admin/deposits/action', {
          method: 'POST',
          body: JSON.stringify({ depositId: b.dataset.depApprove, action: 'approve' })
        });
        showToast('Depósito aprovado! Saldo creditado e evento Purchase enviado.');
        renderDepositsTab(filters);
      });
    });

    admContent.querySelectorAll('[data-dep-cancel]').forEach((b) => {
      b.addEventListener('click', async () => {
        b.disabled = true;
        await apiFetch('/api/admin/deposits/action', {
          method: 'POST',
          body: JSON.stringify({ depositId: b.dataset.depCancel, action: 'cancel' })
        });
        showToast('Depósito cancelado.');
        renderDepositsTab(filters);
      });
    });
  }

  // ==================== 5. SAQUES PIX ====================
  async function renderWithdrawalsTab(statusFilter = '') {
    const qs = statusFilter ? `?status=${encodeURIComponent(statusFilter)}` : '';
    const { withdrawals } = await apiFetch(`/api/admin/withdrawals${qs}`);

    admContent.innerHTML = `
      <div class="adm-panel">
        <div class="adm-panel-head">
          <h3 class="adm-panel-title">Solicitações de Saque PIX (${withdrawals.length})</h3>
          <select id="fltWithStatus" style="height:36px;padding:0 12px;border-radius:9px;background:#05143D;color:#fff;border:1px solid var(--adm-border);">
            <option value="">Todos</option>
            <option value="pending" ${statusFilter === 'pending' ? 'selected' : ''}>Pendentes</option>
            <option value="paid" ${statusFilter === 'paid' ? 'selected' : ''}>Pagos</option>
            <option value="rejected" ${statusFilter === 'rejected' ? 'selected' : ''}>Recusados / Estornados</option>
          </select>
        </div>

        <div class="adm-table-wrap">
          <table class="adm-table">
            <thead>
              <tr>
                <th>Data</th>
                <th>Cliente</th>
                <th>Valor do Saque</th>
                <th>Chave PIX</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              ${withdrawals.map((w) => `
                <tr>
                  <td>${fmtDate(w.created_at)}</td>
                  <td>
                    <strong>${esc(w.users?.name || 'Cliente')}</strong><br>
                    <small style="color:var(--adm-muted)">${esc(w.users?.email || '')}</small>
                  </td>
                  <td><strong style="color:#F7C971">R$ ${brl(w.amount)}</strong></td>
                  <td><code>${esc(w.pix_key)}</code></td>
                  <td>
                    ${w.status === 'paid'
                      ? `<span class="adm-badge green">Pago ✓</span>`
                      : (w.status === 'pending' ? `<span class="adm-badge amber">Pendente</span>` : `<span class="adm-badge red">Estornado</span>`)}
                  </td>
                  <td>
                    ${w.status === 'pending' ? `
                      <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        <button type="button" class="adm-btn adm-btn-sm adm-btn-green" data-with-pay-gw="${esc(w.id)}">⚡ Pagar via Gateway</button>
                        <button type="button" class="adm-btn adm-btn-sm adm-btn-outline" data-with-pay="${esc(w.id)}">Marcar Pago</button>
                        <button type="button" class="adm-btn adm-btn-sm adm-btn-red" data-with-rej="${esc(w.id)}">Recusar &amp; Estornar</button>
                      </div>
                    ` : `<small style="color:var(--adm-muted)">${esc(w.admin_note || fmtDate(w.processed_at))}</small>`}
                  </td>
                </tr>
              `).join('') || '<tr><td colspan="6">Nenhum saque encontrado.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('fltWithStatus')?.addEventListener('change', (e) => {
      renderWithdrawalsTab(e.target.value);
    });

    admContent.querySelectorAll('[data-with-pay-gw]').forEach((b) => {
      b.addEventListener('click', async () => {
        b.disabled = true;
        try {
          await apiFetch('/api/admin/withdrawals/action', {
            method: 'POST',
            body: JSON.stringify({ withdrawalId: b.dataset.withPayGw, action: 'paid', payViaGateway: true })
          });
          showToast('Saque enviado via Gateway ProPixBR e marcado como PAGO!');
          renderWithdrawalsTab(statusFilter);
        } catch (err) {
          b.disabled = false;
          showToast(`Erro Gateway: ${err.message}`);
        }
      });
    });

    admContent.querySelectorAll('[data-with-pay]').forEach((b) => {
      b.addEventListener('click', async () => {
        b.disabled = true;
        await apiFetch('/api/admin/withdrawals/action', {
          method: 'POST',
          body: JSON.stringify({ withdrawalId: b.dataset.withPay, action: 'paid', note: 'Pago via PIX pelo Admin' })
        });
        showToast('Saque marcado como PAGO!');
        renderWithdrawalsTab(statusFilter);
      });
    });

    admContent.querySelectorAll('[data-with-rej]').forEach((b) => {
      b.addEventListener('click', async () => {
        b.disabled = true;
        await apiFetch('/api/admin/withdrawals/action', {
          method: 'POST',
          body: JSON.stringify({ withdrawalId: b.dataset.withRej, action: 'rejected', note: 'Recusado — valor estornado ao saldo' })
        });
        showToast('Saque recusado e valor devolvido ao saldo do cliente.');
        renderWithdrawalsTab(statusFilter);
      });
    });
  }

  // ==================== 6. ABA CLIENTES REGISTRADOS ====================
  let lastUsersSearch = '';

  async function renderUsersTab(search = lastUsersSearch) {
    lastUsersSearch = search;
    const { users } = await apiFetch(`/api/admin/users?search=${encodeURIComponent(search)}`);
    if (currentTab !== 'users') return;

    const totalUsersBadge = document.getElementById('badgeTotalUsers');
    if (totalUsersBadge && !search) {
      totalUsersBadge.textContent = users.length;
      totalUsersBadge.classList.toggle('hidden', !(users.length > 0));
    }

    const onlineClientsCount = users.filter((u) => u.is_online_now).length;

    admContent.innerHTML = `
      <div class="adm-panel">
        <div class="adm-panel-head">
          <div>
            <h3 class="adm-panel-title">👥 Clientes Registrados (${users.length})</h3>
            <small style="color:var(--adm-muted);">Todos os clientes que criaram conta na plataforma · <strong style="color:#46EA9B;">${onlineClientsCount} online agora</strong></small>
          </div>
        </div>

        <div class="adm-filters-bar">
          <input id="fltUserSearch" type="text" placeholder="Buscar cliente por nome, e-mail, CPF ou WhatsApp..." value="${esc(search)}" />
          <button type="button" class="adm-btn adm-btn-cream" id="btnSearchUsers">Buscar</button>
          ${search ? `<button type="button" class="adm-btn adm-btn-outline" id="btnClearUserSearch">Limpar</button>` : ''}
        </div>

        <div class="adm-table-wrap">
          <table class="adm-table">
            <thead>
              <tr>
                <th>Cadastro</th>
                <th>Ao Vivo</th>
                <th>Cliente / E-mail</th>
                <th>WhatsApp / CPF</th>
                <th>Saldo Real</th>
                <th>Saldo Bônus</th>
                <th>Depositado</th>
                <th>Jogadas (V/Total)</th>
                <th>Conta</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              ${users.map((u) => `
                <tr>
                  <td><small>${fmtDate(u.created_at)}</small></td>
                  <td>
                    ${u.is_online_now
                      ? `<span class="adm-badge green">● Online</span>`
                      : `<span class="adm-badge blue" style="opacity:0.7;">Offline</span>`}
                  </td>
                  <td>
                    <strong>${esc(u.name)}</strong> ${u.nickname ? `<small style="color:#F7C971;">(@${esc(u.nickname)})</small>` : ''}<br>
                    <small style="color:var(--adm-muted)">${esc(u.email)}</small>
                  </td>
                  <td>
                    <small>${esc(u.phone || '—')}</small> ${u.phone_confirmed ? `<span style="color:#46EA9B;font-size:11px;font-weight:700;">✓</span>` : ''}<br>
                    <code>${esc(fmtCpfFull(u.cpf, u.cpf_masked))}</code>
                  </td>
                  <td><strong style="color:#46EA9B">R$ ${brl(u.balance)}</strong></td>
                  <td><strong style="color:#F7C971">R$ ${brl(u.bonus_balance)}</strong></td>
                  <td>R$ ${brl(u.total_deposited)}</td>
                  <td>${u.matches_won || 0} / ${u.matches_played || 0}</td>
                  <td>${u.is_blocked ? `<span class="adm-badge red">Bloqueado</span>` : `<span class="adm-badge green">Ativo</span>`}</td>
                  <td>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                      <button type="button" class="adm-btn adm-btn-sm adm-btn-cream" data-usr-bal="${esc(u.id)}" data-usr-name="${esc(u.name)}">± Saldo</button>
                      <button type="button" class="adm-btn adm-btn-sm adm-btn-outline" data-usr-hist="${esc(u.id)}">Ficha</button>
                      <button type="button" class="adm-btn adm-btn-sm adm-btn-red" data-usr-blk="${esc(u.id)}" data-usr-blocked="${u.is_blocked ? '1' : '0'}">
                        ${u.is_blocked ? 'Desbloquear' : 'Bloquear'}
                      </button>
                    </div>
                  </td>
                </tr>
              `).join('') || '<tr><td colspan="10" style="color:var(--adm-muted);">Nenhum cliente registrado ainda. Assim que um jogador criar conta, ele aparecerá aqui automaticamente.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('btnSearchUsers')?.addEventListener('click', () => {
      renderUsersTab(document.getElementById('fltUserSearch').value.trim());
    });
    document.getElementById('fltUserSearch')?.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        renderUsersTab(document.getElementById('fltUserSearch').value.trim());
      }
    });
    document.getElementById('btnClearUserSearch')?.addEventListener('click', () => {
      renderUsersTab('');
    });

    admContent.querySelectorAll('[data-usr-bal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const uid = btn.dataset.usrBal;
        const uname = btn.dataset.usrName;
        openAdmModal(`Ajustar Saldo — ${uname}`, `
          <form id="formAdjustBalance">
            <div class="adm-field">
              <label>TIPO DE CARTEIRA</label>
              <select id="adjWalletType">
                <option value="real">Saldo Real (Sacável)</option>
                <option value="bonus">Saldo Bônus</option>
              </select>
            </div>
            <div class="adm-field">
              <label>VALOR EM R$ (USE POSITIVO PARA CREDITAR OU NEGATIVO EX: -20 PARA DEBITAR)</label>
              <input id="adjAmount" type="number" step="0.01" placeholder="Ex: 50.00 ou -15.00" required />
            </div>
            <div class="adm-field">
              <label>MOTIVO / DESCRIÇÃO NO EXTRATO</label>
              <input id="adjReason" type="text" value="Bônus / Ajuste administrativo" required />
            </div>
            <button type="submit" class="adm-btn adm-btn-green adm-btn-full">Confirmar Ajuste</button>
          </form>
        `);
        document.getElementById('formAdjustBalance')?.addEventListener('submit', async (e) => {
          e.preventDefault();
          await apiFetch('/api/admin/users/adjust-balance', {
            method: 'POST',
            body: JSON.stringify({
              userId: uid,
              delta: Number(document.getElementById('adjAmount').value),
              isBonus: document.getElementById('adjWalletType').value === 'bonus',
              reason: document.getElementById('adjReason').value.trim()
            })
          });
          closeAdmModal();
          showToast('Saldo do cliente atualizado!');
          renderUsersTab(search);
        });
      });
    });

    admContent.querySelectorAll('[data-usr-blk]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const nextBlocked = btn.dataset.usrBlocked !== '1';
        await apiFetch('/api/admin/users/toggle-block', {
          method: 'POST',
          body: JSON.stringify({ userId: btn.dataset.usrBlk, isBlocked: nextBlocked })
        });
        showToast(nextBlocked ? 'Conta bloqueada.' : 'Conta desbloqueada.');
        renderUsersTab(search);
      });
    });

    admContent.querySelectorAll('[data-usr-hist]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const detail = await apiFetch(`/api/admin/users/detail?user_id=${encodeURIComponent(btn.dataset.usrHist)}`);
        const u = detail.user;
        openAdmModal(`Ficha de ${u.name}`, `
          <div style="font-size:13px;display:grid;gap:8px;margin-bottom:14px;">
            <div><strong>E-mail:</strong> ${esc(u.email)} · <strong>Telefone:</strong> ${esc(u.phone || '—')}</div>
            <div><strong>Saldo Real:</strong> R$ ${brl(u.balance)} · <strong>Bônus:</strong> R$ ${brl(u.bonus_balance)} · <strong>Movimentado:</strong> R$ ${brl(u.wagered_total)}</div>
            <div><strong>Último IP:</strong> <code>${esc(u.last_ip || '—')}</code> · <strong>Cadastro:</strong> ${fmtDate(u.created_at)}</div>
          </div>
          <h4 style="margin:10px 0 6px;color:var(--adm-cream);">Últimas Jogadas (${detail.matches.length})</h4>
          <div style="max-height:190px;overflow-y:auto;">
            <table class="adm-table">
              <thead><tr><th>Código</th><th>Jogo</th><th>Entrada</th><th>Status</th></tr></thead>
              <tbody>
                ${detail.matches.map((m) => `
                  <tr>
                    <td><code>${esc(m.match_code)}</code></td>
                    <td>${esc(m.game_title)}</td>
                    <td>R$ ${brl(m.entry_amount)}</td>
                    <td>${renderMatchBadge(m.result, m.final_score)}</td>
                  </tr>
                `).join('') || '<tr><td colspan="4">Sem partidas.</td></tr>'}
              </tbody>
            </table>
          </div>
        `);
      });
    });
  }

  // ==================== 7. CONFIGURAÇÕES & SQL COMPLETA DO SUPABASE ====================
  async function renderSettingsTab() {
    const [{ settings, storage_mode }, sqlData] = await Promise.all([
      apiFetch('/api/admin/settings'),
      cachedSqlText ? Promise.resolve({ sql: cachedSqlText }) : apiFetch('/api/admin/sql')
    ]);
    cachedSqlText = sqlData.sql || '';
    updateStorageBadge(storage_mode);

    const webhookUrl = `${window.location.origin}/api/webhooks/pix`;

    admContent.innerHTML = `
      <div class="adm-two-col">
        <div class="adm-panel">
          <div class="adm-panel-head">
            <h3 class="adm-panel-title">Regras Financeiras, Mesas &amp; Gateway PIX</h3>
          </div>
          <form id="formGeneralSettings">
            <div class="adm-form-grid">
              <div class="adm-field">
                <label>DEPÓSITO MÍNIMO (R$)</label>
                <input id="setMinDep" type="number" step="0.01" value="${settings.min_deposit}" required />
              </div>
              <div class="adm-field">
                <label>SAQUE MÍNIMO (R$)</label>
                <input id="setMinWith" type="number" step="0.01" value="${settings.min_withdraw}" required />
              </div>
              <div class="adm-field">
                <label>META DE ROLLOVER P/ SAQUE (R$)</label>
                <input id="setRollover" type="number" step="0.01" value="${settings.rollover_target}" required />
              </div>
              <div class="adm-field">
                <label>BÔNUS DE DEPÓSITO PIX (%)</label>
                <input id="setDepositBonusPct" type="number" step="1" min="0" value="${settings.deposit_bonus_pct ?? 200}" required />
                <span class="adm-field-hint">200% = Deposite R$ 20 ganha R$ 40 / R$ 50 ganha R$ 100.</span>
              </div>
              <div class="adm-field">
                <label>BÔNUS DE NOVO CADASTRO (R$)</label>
                <input id="setSignupBonus" type="number" step="0.01" value="${settings.signup_bonus || 0}" required />
              </div>
              <div class="adm-field">
                <label>TAXA PADRÃO DAS MESAS (%)</label>
                <input id="setHouseFee" type="number" step="0.1" value="${settings.house_fee_pct}" required />
              </div>
              <div class="adm-field">
                <label>DIFICULDADE / WIN-RATE BOTS (%)</label>
                <input id="setBotWin" type="number" step="1" min="0" max="100" value="${settings.bot_win_rate_pct ?? 100}" required />
                <span class="adm-field-hint">100% = Bot vence 100% das partidas em Truco, Cacheta e Dominó.</span>
              </div>
            </div>

            <div class="adm-field">
              <label>GATEWAY PIX ATIVA</label>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 13px;border-radius:10px;background:#05143D;border:1px solid var(--adm-border);">
                <span style="font-size:13px;color:var(--adm-cream);">⚡ <strong>ProPixBR</strong> — configurada na categoria exclusiva <strong>Gateway</strong></span>
                <button type="button" class="adm-btn adm-btn-sm adm-btn-cream" id="btnJumpToGatewayCfg">Abrir Gateway →</button>
              </div>
            </div>

            <div class="adm-field">
              <label>SEGREDO OPCIONAL DO WEBHOOK PIX (HEADER x-webhook-secret)</label>
              <input id="setPixSecret" type="text" value="${esc(settings.pix_webhook_secret || '')}" />
              <span class="adm-field-hint">Endpoint Webhook ProPixBR: <code>${esc(`${window.location.origin}/api/webhooks/propix`)}</code></span>
            </div>

            <hr style="border:none;border-top:1px solid var(--adm-border);margin:18px 0;" />
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
              <h4 style="margin:0;color:var(--adm-cream);font-size:14px;">📲 Verificação de Celular via Omni Z-API (Canal WhatsApp "Truco")</h4>
              <span class="adm-badge ${(settings.zapi_client_token || '').trim() ? 'green' : 'amber'}">
                ${(settings.zapi_client_token || '').trim() ? '● Secret Key Configurada' : '● Cole a Secret Key (sk_live_...) abaixo'}
              </span>
            </div>

            <div class="adm-field">
              <label>URL DA API OMNI Z-API (CONFIGURADA AUTOMATICAMENTE)</label>
              <input type="text" readonly value="https://api.omni.z-api.io/v1/channels/${esc(settings.zapi_instance_id || '01A2B379D88A7AA1952BBB321CE642DA')}/messages" style="opacity:0.8;" />
            </div>

            <div class="adm-form-grid">
              <div class="adm-field">
                <label>ID DO CANAL (CHANNEL ID)</label>
                <input id="setZapiInstance" type="text" value="${esc(settings.zapi_instance_id || '01A2B379D88A7AA1952BBB321CE642DA')}" />
              </div>
              <div class="adm-field">
                <label>TOKEN DO CANAL</label>
                <input id="setZapiToken" type="password" value="${esc(settings.zapi_token || '3F5F066E3C23EAA8E44FE284')}" />
              </div>
            </div>

            <div class="adm-field">
              <label>SECRET KEY / CHAVE DE API DO WORKSPACE (COMEÇA COM <code>sk_live_...</code>)</label>
              <div style="display:flex;gap:8px;">
                <input id="setZapiClientToken" type="password" style="flex:1;" placeholder="Cole aqui sua Secret Key (sk_live_...) e clique em Salvar" value="${esc(settings.zapi_client_token || '')}" autocomplete="off" />
                <button type="button" class="adm-btn adm-btn-outline" id="btnToggleZapiSecret">Mostrar</button>
              </div>
              <span class="adm-field-hint">Na Vercel/Supabase: cole sua Secret Key (<code>sk_live_...</code>) neste campo e clique em <strong>Salvar Configurações</strong> (ela fica salva no banco sem passar pelo GitHub).</span>
            </div>

            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button type="submit" class="adm-btn adm-btn-green">💾 Salvar Configurações</button>
              <button type="button" class="adm-btn adm-btn-outline" id="btnTestZapiOtp">📲 Testar Disparo Z-API</button>
            </div>
          </form>
        </div>

        <div class="adm-panel">
          <div class="adm-panel-head">
            <h3 class="adm-panel-title">Segurança do Administrador &amp; Deploy Vercel</h3>
          </div>
          <form id="formChangeAdminPass">
            <div class="adm-field">
              <label>ALTERAR SENHA DO PAINEL ADMIN</label>
              <input id="inpNewAdmPass" type="password" minlength="6" placeholder="Nova senha (mínimo 6 caracteres)" required />
            </div>
            <button type="submit" class="adm-btn adm-btn-outline">Atualizar Senha Admin</button>
          </form>

          <hr style="border:none;border-top:1px solid var(--adm-border);margin:20px 0;" />

          <div style="padding:13px;border-radius:12px;background:rgba(217, 78, 55, 0.09);border:1px solid rgba(217, 78, 55, 0.35);margin-bottom:20px;">
            <strong style="color:#FFB4A8;display:block;font-size:13.5px;margin-bottom:5px;">🗑️ Zerar Contadores &amp; Dados de Teste</strong>
            <p style="font-size:12.5px;color:var(--adm-muted);margin:0 0 11px;line-height:1.45;">
              Limpa todos os acessos, clientes, jogadas, depósitos e saques (mantendo suas credenciais da Gateway ProPixBR, Facebook Pixel, Z-API e senha Admin intactas).
            </p>
            <button type="button" class="adm-btn adm-btn-sm adm-btn-red" id="btnResetAdminCounters">Zerar Painel Agora</button>
          </div>

          <div style="font-size:13px;line-height:1.55;color:var(--adm-muted);">
            <strong style="color:var(--adm-cream);display:block;margin-bottom:6px;">Como conectar na Vercel + Supabase em 2 minutos:</strong>
            1. No painel do <strong>Supabase → SQL Editor</strong>, cole a SQL completa abaixo e clique em <strong>Run</strong>.<br>
            2. No projeto da <strong>Vercel → Settings → Environment Variables</strong>, adicione:<br>
            • <code>SUPABASE_URL</code> (URL do projeto Supabase)<br>
            • <code>SUPABASE_SERVICE_ROLE_KEY</code> (chave <code>service_role</code> do Supabase)<br>
            • <code>JWT_SECRET</code> (qualquer frase secreta forte)<br>
            3. Faça o deploy na Vercel — o sistema passa a gravar tudo no PostgreSQL automaticamente!
          </div>
        </div>
      </div>

      <div class="adm-panel">
        <div class="adm-panel-head">
          <h3 class="adm-panel-title">SQL Completa do Supabase (<code>supabase/schema.sql</code>)</h3>
          <div style="display:flex;gap:8px;">
            <button type="button" class="adm-btn adm-btn-sm adm-btn-cream" id="btnCopyFullSql">📋 Copiar SQL Completa</button>
            <button type="button" class="adm-btn adm-btn-sm adm-btn-outline" id="btnDownloadSql">⬇ Baixar schema.sql</button>
          </div>
        </div>
        <div class="adm-sql-viewer" id="admSqlViewer">${esc(cachedSqlText)}</div>
      </div>
    `;

    document.getElementById('formGeneralSettings')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = e.currentTarget.querySelector('button[type="submit"]');
      const origLabel = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Salvando...';
      }
      try {
        const res = await apiFetch('/api/admin/settings', {
          method: 'PUT',
          body: JSON.stringify({
            min_deposit: Number(document.getElementById('setMinDep').value),
            min_withdraw: Number(document.getElementById('setMinWith').value),
            rollover_target: Number(document.getElementById('setRollover').value),
            deposit_bonus_pct: Number(document.getElementById('setDepositBonusPct').value),
            signup_bonus: Number(document.getElementById('setSignupBonus').value),
            house_fee_pct: Number(document.getElementById('setHouseFee').value),
            bot_win_rate_pct: Math.max(0, Math.min(100, Number(document.getElementById('setBotWin').value))),
            pix_webhook_secret: document.getElementById('setPixSecret').value.trim(),
            zapi_instance_id: document.getElementById('setZapiInstance').value.trim(),
            zapi_token: document.getElementById('setZapiToken').value.trim(),
            zapi_client_token: document.getElementById('setZapiClientToken').value.trim()
          })
        });
        if (res?.settings && document.getElementById('setBotWin')) {
          document.getElementById('setBotWin').value = Number(res.settings.bot_win_rate_pct ?? 100);
        }
        showToast('Configurações salvas com sucesso!');
      } catch (err) {
        showToast(`Erro ao salvar: ${err.message}`);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = origLabel;
        }
      }
    });

    document.getElementById('btnJumpToGatewayCfg')?.addEventListener('click', () => {
      switchAdmTab('gateway');
    });

    document.getElementById('btnToggleZapiSecret')?.addEventListener('click', (e) => {
      const inp = document.getElementById('setZapiClientToken');
      const isPass = inp.type === 'password';
      inp.type = isPass ? 'text' : 'password';
      e.currentTarget.textContent = isPass ? 'Ocultar' : 'Mostrar';
    });

    document.getElementById('btnTestZapiOtp')?.addEventListener('click', async () => {
      const testPhone = window.prompt('Digite seu número de WhatsApp com DDD para receber o código de teste (ex: 11999999999):', '');
      if (!testPhone) return;
      try {
        await apiFetch('/api/admin/zapi/test', {
          method: 'POST',
          body: JSON.stringify({
            phone: testPhone,
            zapi_instance_id: document.getElementById('setZapiInstance').value.trim(),
            zapi_token: document.getElementById('setZapiToken').value.trim(),
            zapi_client_token: document.getElementById('setZapiClientToken').value.trim()
          })
        });
        showToast('Código de teste enviado com sucesso para o WhatsApp!');
      } catch (err) {
        showToast(`Erro Z-API: ${err.message}`);
      }
    });

    document.getElementById('formChangeAdminPass')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const newPassword = document.getElementById('inpNewAdmPass').value;
      await apiFetch('/api/admin/password', {
        method: 'POST',
        body: JSON.stringify({ newPassword })
      });
      document.getElementById('inpNewAdmPass').value = '';
      showToast('Senha administrativa alterada com sucesso!');
    });

    document.getElementById('btnResetAdminCounters')?.addEventListener('click', async () => {
      const ok = window.confirm('Deseja realmente ZERAR todos os acessos, clientes, jogadas, recargas e saques do painel? Suas credenciais de Gateway, Pixel e Z-API serão mantidas.');
      if (!ok) return;
      await apiFetch('/api/admin/reset-data', { method: 'POST' });
      showToast('Painel Admin 100% zerado! Contando apenas novos acessos, jogos e recargas.');
      switchAdmTab('overview');
    });

    document.getElementById('btnCopyFullSql')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(cachedSqlText);
      showToast('SQL completa copiada para a área de transferência!');
    });

    document.getElementById('btnDownloadSql')?.addEventListener('click', () => {
      const blob = new Blob([cachedSqlText], { type: 'text/sql;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'naipe_supabase_schema.sql';
      a.click();
    });
  }

  // ==================== NAVIGATION & BOOT ====================
  async function switchAdmTab(tab) {
    currentTab = tab;
    if (overviewAutoTimer) {
      clearInterval(overviewAutoTimer);
      overviewAutoTimer = null;
    }
    admSidebar.classList.remove('open');
    document.querySelectorAll('.adm-nav-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.admTab === tab);
    });
    const [title, sub] = TAB_META[tab] || TAB_META.overview;
    admPageTitle.textContent = title;
    admPageSub.textContent = sub;

    try {
      if (tab === 'overview') {
        await renderOverview();
        overviewAutoTimer = setInterval(() => {
          if (currentTab === 'overview' && !document.hidden) {
            renderOverview({ silent: true }).catch(() => {});
          }
        }, 4000);
      }
      else if (tab === 'gateway') await renderGatewayTab();
      else if (tab === 'pixel') await renderPixelTab();
      else if (tab === 'matches') await renderMatchesTab();
      else if (tab === 'deposits') await renderDepositsTab();
      else if (tab === 'withdrawals') await renderWithdrawalsTab();
      else if (tab === 'users') {
        await renderUsersTab('');
        overviewAutoTimer = setInterval(() => {
          const searchFocused = document.activeElement && document.activeElement.id === 'fltUserSearch';
          const modalOpen = modalBackdrop && !modalBackdrop.classList.contains('hidden');
          if (currentTab === 'users' && !document.hidden && !searchFocused && !modalOpen) {
            renderUsersTab(lastUsersSearch).catch(() => {});
          }
        }, 5000);
      }
      else if (tab === 'settings') await renderSettingsTab();
    } catch (err) {
      admContent.innerHTML = `<div class="adm-panel" style="color:#FFB4A8;">Erro: ${esc(err.message)}</div>`;
    }
  }

  document.getElementById('admNav')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-adm-tab]');
    if (!btn) return;
    switchAdmTab(btn.dataset.admTab);
  });

  document.getElementById('btnAdmRefresh')?.addEventListener('click', () => switchAdmTab(currentTab));
  document.getElementById('btnAdmLogout')?.addEventListener('click', logoutAdmin);
  document.getElementById('btnAdmBurger')?.addEventListener('click', () => admSidebar.classList.toggle('open'));
  document.getElementById('btnCloseAdmModal')?.addEventListener('click', closeAdmModal);
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeAdmModal();
  });

  document.getElementById('admLoginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('admLoginError');
    const btn = document.getElementById('admLoginSubmit');
    errEl.classList.add('hidden');
    btn.disabled = true;
    try {
      const email = document.getElementById('admLoginEmail').value.trim();
      const password = document.getElementById('admLoginPass').value;
      const res = await apiFetch('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      adminToken = res.token;
      localStorage.setItem(TOKEN_KEY, adminToken);
      loginScreen.classList.add('hidden');
      admApp.classList.remove('hidden');
      switchAdmTab('overview');
    } catch (err) {
      errEl.textContent = err.message;
      errEl.classList.remove('hidden');
    } finally {
      btn.disabled = false;
    }
  });

  // Auto-boot if token exists
  if (adminToken) {
    loginScreen.classList.add('hidden');
    admApp.classList.remove('hidden');
    switchAdmTab('overview');
  }
})();
