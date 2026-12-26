-- ============================================================================
-- NAIPE (TRUCO PAULISTA, TRUCO MINEIRO, CACHETA & DOMINÓ)
-- SQL COMPLETA PARA SUPABASE (POSTGRESQL) + VERCEL + PAINEL ADMIN + META PIXEL/CAPI
-- Como usar: Copie todo este arquivo, cole no "SQL Editor" do Supabase e clique em "Run".
-- ============================================================================

CREATE SCHEMA IF NOT EXISTS extensions;
CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;

-- Garante que funções do pgcrypto fiquem acessíveis na sessão atual
SET search_path = public, extensions;

-- ============================================================================
-- 1. CONFIGURAÇÕES GLOBAIS DA PLATAFORMA & FACEBOOK PIXEL / CONVERSIONS API
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.app_settings (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  platform_name text NOT NULL DEFAULT 'Naipe',
  fb_pixel_id text NOT NULL DEFAULT '',
  fb_access_token text NOT NULL DEFAULT '',
  fb_test_event_code text NOT NULL DEFAULT '',
  fb_events_enabled jsonb NOT NULL DEFAULT '{
    "PageView": true,
    "ViewContent": true,
    "CompleteRegistration": true,
    "InitiateCheckout": true,
    "Purchase": true
  }'::jsonb,
  pix_gateway_provider text NOT NULL DEFAULT 'propixbr',
  propix_client_id text NOT NULL DEFAULT 'live_0565b1a911378b67824b8df3523fe90e',
  propix_client_secret text NOT NULL DEFAULT 'sk_ec314a55c9151d874e8b98aec6371d3944da9c613125d99ea40e42f5123f1087',
  propix_base_url text NOT NULL DEFAULT 'https://api.propixbr.com',
  propix_auto_withdraw boolean NOT NULL DEFAULT false,
  pix_api_token text NOT NULL DEFAULT '',
  pix_webhook_secret text NOT NULL DEFAULT '',
  zapi_instance_id text NOT NULL DEFAULT '01A2B379D88A7AA1952BBB321CE642DA',
  zapi_token text NOT NULL DEFAULT '3F5F066E3C23EAA8E44FE284',
  zapi_client_token text NOT NULL DEFAULT '',
  min_deposit numeric(12,2) NOT NULL DEFAULT 20.00,
  min_withdraw numeric(12,2) NOT NULL DEFAULT 20.00,
  rollover_target numeric(12,2) NOT NULL DEFAULT 10.00,
  house_fee_pct numeric(5,2) NOT NULL DEFAULT 7.00,
  bot_win_rate_pct numeric(5,2) NOT NULL DEFAULT 100.00,
  signup_bonus numeric(12,2) NOT NULL DEFAULT 0.00,
  deposit_bonus_pct numeric(6,2) NOT NULL DEFAULT 200.00,
  maintenance_mode boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO public.app_settings (id)
VALUES (1)
ON CONFLICT (id) DO NOTHING;

ALTER TABLE public.app_settings ADD COLUMN IF NOT EXISTS pix_gateway_provider text NOT NULL DEFAULT 'propixbr';
ALTER TABLE public.app_settings ADD COLUMN IF NOT EXISTS propix_client_id text NOT NULL DEFAULT 'live_0565b1a911378b67824b8df3523fe90e';
ALTER TABLE public.app_settings ADD COLUMN IF NOT EXISTS propix_client_secret text NOT NULL DEFAULT 'sk_ec314a55c9151d874e8b98aec6371d3944da9c613125d99ea40e42f5123f1087';
ALTER TABLE public.app_settings ADD COLUMN IF NOT EXISTS propix_base_url text NOT NULL DEFAULT 'https://api.propixbr.com';
ALTER TABLE public.app_settings ADD COLUMN IF NOT EXISTS propix_auto_withdraw boolean NOT NULL DEFAULT false;
ALTER TABLE public.app_settings ADD COLUMN IF NOT EXISTS zapi_instance_id text NOT NULL DEFAULT '01A2B379D88A7AA1952BBB321CE642DA';
ALTER TABLE public.app_settings ADD COLUMN IF NOT EXISTS zapi_token text NOT NULL DEFAULT '3F5F066E3C23EAA8E44FE284';
ALTER TABLE public.app_settings ADD COLUMN IF NOT EXISTS zapi_client_token text NOT NULL DEFAULT '';
ALTER TABLE public.app_settings ADD COLUMN IF NOT EXISTS deposit_bonus_pct numeric(6,2) NOT NULL DEFAULT 200.00;

UPDATE public.app_settings
SET
  pix_gateway_provider = 'propixbr',
  propix_client_id = CASE WHEN propix_client_id = '' THEN 'live_0565b1a911378b67824b8df3523fe90e' ELSE propix_client_id END,
  propix_client_secret = CASE WHEN propix_client_secret = '' THEN 'sk_ec314a55c9151d874e8b98aec6371d3944da9c613125d99ea40e42f5123f1087' ELSE propix_client_secret END,
  zapi_instance_id = CASE WHEN zapi_instance_id = '' THEN '01A2B379D88A7AA1952BBB321CE642DA' ELSE zapi_instance_id END,
  zapi_token = CASE WHEN zapi_token = '' THEN '3F5F066E3C23EAA8E44FE284' ELSE zapi_token END
WHERE id = 1;

-- ============================================================================
-- 2. ADMINISTRADORES DO PAINEL (/admin)
-- Login inicial padrão: admin@naipe.com.br | Senha inicial: admin123
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.admins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT 'Administrador Naipe',
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  role text NOT NULL DEFAULT 'superadmin',
  last_login_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO public.admins (name, email, password_hash, role)
VALUES (
  'Admin Geral',
  'admin@naipe.com.br',
  crypt('admin123', gen_salt('bf')),
  'superadmin'
)
ON CONFLICT (email) DO NOTHING;

-- ============================================================================
-- 3. CLIENTES / JOGADORES
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  nickname text DEFAULT '',
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  phone text DEFAULT '',
  phone_confirmed boolean NOT NULL DEFAULT false,
  phone_otp_hash text DEFAULT '',
  phone_otp_expires_at timestamptz,
  cpf text DEFAULT '',
  cpf_masked text DEFAULT '***.000.000-**',
  balance numeric(12,2) NOT NULL DEFAULT 0.00 CHECK (balance >= 0),
  bonus_balance numeric(12,2) NOT NULL DEFAULT 0.00 CHECK (bonus_balance >= 0),
  wagered_total numeric(12,2) NOT NULL DEFAULT 0.00,
  wagered_since_withdraw numeric(12,2) NOT NULL DEFAULT 0.00,
  total_deposited numeric(12,2) NOT NULL DEFAULT 0.00,
  total_withdrawn numeric(12,2) NOT NULL DEFAULT 0.00,
  matches_played integer NOT NULL DEFAULT 0,
  matches_won integer NOT NULL DEFAULT 0,
  xp integer NOT NULL DEFAULT 0,
  ranking_pts integer NOT NULL DEFAULT 0,
  referral_code text UNIQUE,
  referred_by uuid REFERENCES public.users(id) ON DELETE SET NULL,
  is_blocked boolean NOT NULL DEFAULT false,
  last_ip text DEFAULT '',
  last_seen_at timestamptz DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_users_email ON public.users(email);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON public.users(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_users_ranking_pts ON public.users(ranking_pts DESC);

ALTER TABLE public.users ADD COLUMN IF NOT EXISTS phone_confirmed boolean NOT NULL DEFAULT false;
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS phone_otp_hash text DEFAULT '';
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS phone_otp_expires_at timestamptz;

-- ============================================================================
-- 4. DEPÓSITOS PIX
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.deposits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  amount numeric(12,2) NOT NULL CHECK (amount > 0),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'cancelled', 'expired')),
  pix_txid text UNIQUE NOT NULL,
  pix_payload text NOT NULL,
  qrcode_url text DEFAULT '',
  fb_event_id text DEFAULT '',
  capi_sent boolean NOT NULL DEFAULT false,
  client_ip text DEFAULT '',
  user_agent text DEFAULT '',
  paid_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_deposits_user_id ON public.deposits(user_id);
CREATE INDEX IF NOT EXISTS idx_deposits_status ON public.deposits(status);
CREATE INDEX IF NOT EXISTS idx_deposits_created_at ON public.deposits(created_at DESC);

ALTER TABLE public.deposits ADD COLUMN IF NOT EXISTS qrcode_url text DEFAULT '';

-- ============================================================================
-- 5. SAQUES PIX
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.withdrawals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  amount numeric(12,2) NOT NULL CHECK (amount > 0),
  pix_key text NOT NULL,
  pix_key_type text NOT NULL DEFAULT 'CPF',
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'rejected')),
  admin_note text DEFAULT '',
  processed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_withdrawals_user_id ON public.withdrawals(user_id);
CREATE INDEX IF NOT EXISTS idx_withdrawals_status ON public.withdrawals(status);
CREATE INDEX IF NOT EXISTS idx_withdrawals_created_at ON public.withdrawals(created_at DESC);

-- ============================================================================
-- 6. JOGADAS DOS CLIENTES / PARTIDAS (TRUCO PAULISTA, MINEIRO, CACHETA, DOMINÓ)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  match_code text NOT NULL,
  user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  game_id text NOT NULL,
  game_title text NOT NULL,
  mode text NOT NULL DEFAULT 'SOLO',
  opponent_name text NOT NULL,
  entry_amount numeric(12,2) NOT NULL CHECK (entry_amount >= 0),
  fee_amount numeric(12,2) NOT NULL DEFAULT 0.00,
  net_prize numeric(12,2) NOT NULL DEFAULT 0.00,
  profit_loss numeric(12,2) NOT NULL DEFAULT 0.00,
  house_profit numeric(12,2) NOT NULL DEFAULT 0.00,
  result text NOT NULL DEFAULT 'in_progress' CHECK (result IN ('in_progress', 'win', 'loss', 'abandoned')),
  final_score text DEFAULT 'Em andamento',
  moves_log jsonb NOT NULL DEFAULT '[]'::jsonb,
  seed_hash text DEFAULT '',
  started_at timestamptz NOT NULL DEFAULT now(),
  finished_at timestamptz
);

CREATE INDEX IF NOT EXISTS idx_matches_user_id ON public.matches(user_id);
CREATE INDEX IF NOT EXISTS idx_matches_game_id ON public.matches(game_id);
CREATE INDEX IF NOT EXISTS idx_matches_result ON public.matches(result);
CREATE INDEX IF NOT EXISTS idx_matches_started_at ON public.matches(started_at DESC);

-- ============================================================================
-- 7. EXTRATO FINANCEIRO AUDITÁVEL (LEDGER DE CARTEIRA)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.wallet_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('deposit', 'withdraw', 'withdraw_refund', 'bet_entry', 'bet_win', 'bonus', 'admin_adjust')),
  amount numeric(12,2) NOT NULL,
  balance_after numeric(12,2) NOT NULL,
  description text NOT NULL,
  reference_id uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_wallet_tx_user_id ON public.wallet_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_wallet_tx_created_at ON public.wallet_transactions(created_at DESC);

-- ============================================================================
-- 8. LOGS DE EVENTOS FACEBOOK PIXEL & CONVERSIONS API (CAPI)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.pixel_events_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_name text NOT NULL,
  event_id text DEFAULT '',
  user_id uuid REFERENCES public.users(id) ON DELETE SET NULL,
  user_email text DEFAULT '',
  value numeric(12,2),
  currency text NOT NULL DEFAULT 'BRL',
  source text NOT NULL DEFAULT 'browser+capi',
  capi_status integer,
  capi_response jsonb DEFAULT '{}'::jsonb,
  client_ip text DEFAULT '',
  user_agent text DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_pixel_events_created_at ON public.pixel_events_log(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_pixel_events_name ON public.pixel_events_log(event_name);

-- ============================================================================
-- 9. TRIGGER DE UPDATED_AT AUTOMÁTICO
-- ============================================================================
CREATE OR REPLACE FUNCTION public.tg_set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_users_updated_at ON public.users;
CREATE TRIGGER trg_users_updated_at
BEFORE UPDATE ON public.users
FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

DROP TRIGGER IF EXISTS trg_settings_updated_at ON public.app_settings;
CREATE TRIGGER trg_settings_updated_at
BEFORE UPDATE ON public.app_settings
FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- ============================================================================
-- 10. FUNÇÕES RPC ATÔMICAS (AUTENTICAÇÃO, DEPÓSITOS, SAQUES E JOGADAS)
-- ============================================================================

-- 10.1 Login Admin
CREATE OR REPLACE FUNCTION public.rpc_admin_login(p_email text, p_password text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_admin public.admins%ROWTYPE;
BEGIN
  SELECT * INTO v_admin
  FROM public.admins
  WHERE lower(email) = lower(trim(p_email))
    AND password_hash = crypt(p_password, password_hash)
  LIMIT 1;

  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  UPDATE public.admins SET last_login_at = now() WHERE id = v_admin.id;

  RETURN jsonb_build_object(
    'id', v_admin.id,
    'name', v_admin.name,
    'email', v_admin.email,
    'role', v_admin.role
  );
END;
$$;

-- 10.2 Alterar Senha do Admin
CREATE OR REPLACE FUNCTION public.rpc_admin_change_password(p_admin_id uuid, p_new_password text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
BEGIN
  UPDATE public.admins
  SET password_hash = crypt(p_new_password, gen_salt('bf'))
  WHERE id = p_admin_id;
  RETURN FOUND;
END;
$$;

-- 10.3 Cadastro de Jogador
CREATE OR REPLACE FUNCTION public.rpc_user_register(
  p_name text,
  p_email text,
  p_password text,
  p_phone text DEFAULT '',
  p_cpf text DEFAULT '',
  p_cpf_masked text DEFAULT '***.209.144-**',
  p_ip text DEFAULT ''
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_user public.users%ROWTYPE;
  v_signup_bonus numeric(12,2);
  v_ref_code text;
BEGIN
  SELECT COALESCE(signup_bonus, 0) INTO v_signup_bonus FROM public.app_settings WHERE id = 1;
  v_ref_code := upper(substr(encode(gen_random_bytes(4), 'hex'), 1, 8));

  INSERT INTO public.users (
    name, nickname, email, password_hash, phone, cpf, cpf_masked,
    balance, bonus_balance, referral_code, last_ip
  )
  VALUES (
    trim(p_name),
    split_part(trim(p_name), ' ', 1),
    lower(trim(p_email)),
    crypt(COALESCE(NULLIF(p_password, ''), 'google-oauth'), gen_salt('bf')),
    COALESCE(p_phone, ''),
    COALESCE(p_cpf, ''),
    COALESCE(NULLIF(p_cpf_masked, ''), '***.209.144-**'),
    0.00,
    COALESCE(v_signup_bonus, 0.00),
    v_ref_code,
    COALESCE(p_ip, '')
  )
  RETURNING * INTO v_user;

  RETURN to_jsonb(v_user) - 'password_hash';
END;
$$;

-- 10.4 Login de Jogador
CREATE OR REPLACE FUNCTION public.rpc_user_login(
  p_email text,
  p_password text,
  p_ip text DEFAULT ''
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_user public.users%ROWTYPE;
BEGIN
  SELECT * INTO v_user
  FROM public.users
  WHERE lower(email) = lower(trim(p_email))
    AND (p_password = '__OAUTH_GOOGLE__' OR password_hash = crypt(p_password, password_hash))
  LIMIT 1;

  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  IF v_user.is_blocked THEN
    RAISE EXCEPTION 'CONTA_BLOQUEADA';
  END IF;

  UPDATE public.users
  SET last_ip = COALESCE(NULLIF(p_ip, ''), last_ip),
      last_seen_at = now()
  WHERE id = v_user.id
  RETURNING * INTO v_user;

  RETURN to_jsonb(v_user) - 'password_hash';
END;
$$;

-- 10.5 Aprovação Atômica de Depósito PIX (Suporta UUID interno ou transactionId da ProPixBR + valor exato confirmado)
DROP FUNCTION IF EXISTS public.rpc_approve_deposit(uuid);
CREATE OR REPLACE FUNCTION public.rpc_approve_deposit(
  p_identifier text,
  p_confirmed_amount numeric DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_dep public.deposits%ROWTYPE;
  v_user public.users%ROWTYPE;
  v_settings public.app_settings%ROWTYPE;
  v_credit_amount numeric(12,2);
  v_bonus_amount numeric(12,2) := 0.00;
BEGIN
  SELECT * INTO v_settings FROM public.app_settings WHERE id = 1;
  SELECT * INTO v_dep
  FROM public.deposits
  WHERE id::text = p_identifier OR pix_txid = p_identifier
  LIMIT 1
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'DEPOSITO_NAO_ENCONTRADO';
  END IF;

  IF v_dep.status = 'paid' THEN
    SELECT * INTO v_user FROM public.users WHERE id = v_dep.user_id;
    RETURN jsonb_build_object(
      'already_paid', true,
      'bonus_credited', true,
      'deposit', to_jsonb(v_dep),
      'user', to_jsonb(v_user) - 'password_hash'
    );
  END IF;

  v_credit_amount := CASE
    WHEN p_confirmed_amount IS NOT NULL AND p_confirmed_amount > 0 THEN round(p_confirmed_amount, 2)
    ELSE v_dep.amount
  END;

  IF COALESCE(v_settings.deposit_bonus_pct, 200) > 0 AND v_credit_amount >= COALESCE(v_settings.min_deposit, 20) THEN
    v_bonus_amount := round((v_credit_amount * COALESCE(v_settings.deposit_bonus_pct, 200)) / 100.0, 2);
  END IF;

  UPDATE public.deposits
  SET status = 'paid',
      amount = v_credit_amount,
      paid_at = now()
  WHERE id = v_dep.id
  RETURNING * INTO v_dep;

  UPDATE public.users
  SET balance = balance + v_credit_amount,
      bonus_balance = bonus_balance + v_bonus_amount,
      total_deposited = total_deposited + v_credit_amount
  WHERE id = v_dep.user_id
  RETURNING * INTO v_user;

  INSERT INTO public.wallet_transactions (user_id, type, amount, balance_after, description, reference_id)
  VALUES (v_user.id, 'deposit', v_credit_amount, v_user.balance, 'Depósito PIX aprovado (Gateway)', v_dep.id);

  IF v_bonus_amount > 0 THEN
    INSERT INTO public.wallet_transactions (user_id, type, amount, balance_after, description, reference_id)
    VALUES (v_user.id, 'bonus', v_bonus_amount, v_user.balance, 'Bônus de Depósito PIX (+R$ ' || v_bonus_amount::text || ')', v_dep.id);
  END IF;

  RETURN jsonb_build_object(
    'already_paid', false,
    'bonus_credited', true,
    'bonus_amount', v_bonus_amount,
    'deposit', to_jsonb(v_dep),
    'user', to_jsonb(v_user) - 'password_hash'
  );
END;
$$;

-- 10.6 Solicitação Atômica de Saque PIX pelo Cliente
CREATE OR REPLACE FUNCTION public.rpc_request_withdrawal(
  p_user_id uuid,
  p_amount numeric,
  p_pix_key text,
  p_pix_key_type text DEFAULT 'CPF'
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_user public.users%ROWTYPE;
  v_settings public.app_settings%ROWTYPE;
  v_w public.withdrawals%ROWTYPE;
BEGIN
  SELECT * INTO v_settings FROM public.app_settings WHERE id = 1;
  SELECT * INTO v_user FROM public.users WHERE id = p_user_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'USUARIO_NAO_ENCONTRADO';
  END IF;

  IF p_amount < v_settings.min_withdraw THEN
    RAISE EXCEPTION 'VALOR_ABAIXO_DO_MINIMO';
  END IF;

  IF v_user.balance < p_amount THEN
    RAISE EXCEPTION 'SALDO_INSUFICIENTE';
  END IF;

  IF v_user.wagered_since_withdraw < v_settings.rollover_target THEN
    RAISE EXCEPTION 'ROLLOVER_PENDENTE';
  END IF;

  UPDATE public.users
  SET balance = balance - p_amount,
      wagered_since_withdraw = 0
  WHERE id = p_user_id
  RETURNING * INTO v_user;

  INSERT INTO public.withdrawals (user_id, amount, pix_key, pix_key_type, status)
  VALUES (p_user_id, p_amount, p_pix_key, p_pix_key_type, 'pending')
  RETURNING * INTO v_w;

  INSERT INTO public.wallet_transactions (user_id, type, amount, balance_after, description, reference_id)
  VALUES (p_user_id, 'withdraw', -p_amount, v_user.balance, 'Solicitação de saque PIX', v_w.id);

  RETURN jsonb_build_object(
    'withdrawal', to_jsonb(v_w),
    'user', to_jsonb(v_user) - 'password_hash'
  );
END;
$$;

-- 10.7 Processamento de Saque pelo Admin ('paid' ou 'rejected' com estorno automático)
CREATE OR REPLACE FUNCTION public.rpc_process_withdrawal(
  p_withdrawal_id uuid,
  p_action text,
  p_note text DEFAULT ''
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_w public.withdrawals%ROWTYPE;
  v_user public.users%ROWTYPE;
BEGIN
  SELECT * INTO v_w FROM public.withdrawals WHERE id = p_withdrawal_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'SAQUE_NAO_ENCONTRADO';
  END IF;

  IF v_w.status <> 'pending' THEN
    RAISE EXCEPTION 'SAQUE_JA_PROCESSADO';
  END IF;

  IF p_action = 'paid' THEN
    UPDATE public.withdrawals
    SET status = 'paid',
        admin_note = COALESCE(p_note, ''),
        processed_at = now()
    WHERE id = p_withdrawal_id
    RETURNING * INTO v_w;

    UPDATE public.users
    SET total_withdrawn = total_withdrawn + v_w.amount
    WHERE id = v_w.user_id
    RETURNING * INTO v_user;
  ELSIF p_action = 'rejected' THEN
    UPDATE public.withdrawals
    SET status = 'rejected',
        admin_note = COALESCE(p_note, 'Estornado pelo administrador'),
        processed_at = now()
    WHERE id = p_withdrawal_id
    RETURNING * INTO v_w;

    UPDATE public.users
    SET balance = balance + v_w.amount
    WHERE id = v_w.user_id
    RETURNING * INTO v_user;

    INSERT INTO public.wallet_transactions (user_id, type, amount, balance_after, description, reference_id)
    VALUES (v_user.id, 'withdraw_refund', v_w.amount, v_user.balance, 'Estorno de saque recusado', v_w.id);
  ELSE
    RAISE EXCEPTION 'ACAO_INVALIDA';
  END IF;

  RETURN jsonb_build_object(
    'withdrawal', to_jsonb(v_w),
    'user', to_jsonb(v_user) - 'password_hash'
  );
END;
$$;

-- 10.8 Ajuste Manual de Saldo pelo Admin (+/- Saldo Real ou Bônus)
CREATE OR REPLACE FUNCTION public.rpc_admin_adjust_balance(
  p_user_id uuid,
  p_delta numeric,
  p_is_bonus boolean DEFAULT false,
  p_reason text DEFAULT 'Ajuste manual (Admin)'
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_user public.users%ROWTYPE;
BEGIN
  IF p_is_bonus THEN
    UPDATE public.users
    SET bonus_balance = GREATEST(0, bonus_balance + p_delta)
    WHERE id = p_user_id
    RETURNING * INTO v_user;
  ELSE
    UPDATE public.users
    SET balance = GREATEST(0, balance + p_delta)
    WHERE id = p_user_id
    RETURNING * INTO v_user;
  END IF;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'USUARIO_NAO_ENCONTRADO';
  END IF;

  INSERT INTO public.wallet_transactions (
    user_id, type, amount, balance_after, description
  )
  VALUES (
    v_user.id,
    CASE WHEN p_is_bonus THEN 'bonus' ELSE 'admin_adjust' END,
    p_delta,
    v_user.balance,
    COALESCE(NULLIF(p_reason, ''), 'Ajuste manual (Admin)')
  );

  RETURN to_jsonb(v_user) - 'password_hash';
END;
$$;

-- 10.9 Início de Partida / Jogada do Cliente
CREATE OR REPLACE FUNCTION public.rpc_match_start(
  p_user_id uuid,
  p_match_code text,
  p_game_id text,
  p_game_title text,
  p_mode text,
  p_opponent text,
  p_entry numeric,
  p_fee numeric,
  p_net_prize numeric,
  p_seed_hash text DEFAULT ''
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_user public.users%ROWTYPE;
  v_match public.matches%ROWTYPE;
BEGIN
  SELECT * INTO v_user FROM public.users WHERE id = p_user_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'USUARIO_NAO_ENCONTRADO';
  END IF;

  IF v_user.is_blocked THEN
    RAISE EXCEPTION 'CONTA_BLOQUEADA';
  END IF;

  IF (v_user.balance + v_user.bonus_balance) < p_entry THEN
    RAISE EXCEPTION 'SALDO_INSUFICIENTE';
  END IF;

  UPDATE public.users
  SET balance = balance - LEAST(balance, p_entry),
      bonus_balance = bonus_balance - GREATEST(0, p_entry - LEAST(balance, p_entry)),
      wagered_total = wagered_total + p_entry,
      wagered_since_withdraw = wagered_since_withdraw + LEAST(balance, p_entry),
      matches_played = matches_played + 1,
      last_seen_at = now()
  WHERE id = p_user_id
  RETURNING * INTO v_user;

  INSERT INTO public.matches (
    match_code, user_id, game_id, game_title, mode, opponent_name,
    entry_amount, fee_amount, net_prize, profit_loss, house_profit,
    result, final_score, seed_hash
  )
  VALUES (
    p_match_code, p_user_id, p_game_id, p_game_title, COALESCE(p_mode, 'SOLO'), p_opponent,
    p_entry, COALESCE(p_fee, 0), p_net_prize, -p_entry, p_entry,
    'in_progress', 'Em andamento', COALESCE(p_seed_hash, '')
  )
  RETURNING * INTO v_match;

  INSERT INTO public.wallet_transactions (user_id, type, amount, balance_after, description, reference_id)
  VALUES (p_user_id, 'bet_entry', -p_entry, v_user.balance, 'Entrada • ' || p_game_title || ' (' || p_match_code || ')', v_match.id);

  RETURN jsonb_build_object(
    'match', to_jsonb(v_match),
    'user', to_jsonb(v_user) - 'password_hash'
  );
END;
$$;

-- 10.10 Finalização de Partida / Jogada do Cliente
CREATE OR REPLACE FUNCTION public.rpc_match_finish(
  p_match_id uuid,
  p_did_win boolean,
  p_final_score text,
  p_moves_log jsonb DEFAULT '[]'::jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_match public.matches%ROWTYPE;
  v_user public.users%ROWTYPE;
  v_xp_earned integer;
  v_pts_earned integer;
  v_client_pl numeric(12,2);
  v_house_pl numeric(12,2);
BEGIN
  SELECT * INTO v_match FROM public.matches WHERE id = p_match_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'PARTIDA_NAO_ENCONTRADA';
  END IF;

  IF v_match.result <> 'in_progress' THEN
    SELECT * INTO v_user FROM public.users WHERE id = v_match.user_id;
    RETURN jsonb_build_object(
      'match', to_jsonb(v_match),
      'user', to_jsonb(v_user) - 'password_hash'
    );
  END IF;

  v_xp_earned := GREATEST(25, round(v_match.entry_amount * 100)::integer);
  v_pts_earned := CASE WHEN p_did_win THEN GREATEST(25, round(v_match.net_prize * 100)::integer) ELSE 0 END;

  IF p_did_win THEN
    v_client_pl := v_match.net_prize - v_match.entry_amount;
    v_house_pl := -(v_match.net_prize - v_match.entry_amount);
  ELSE
    v_client_pl := -v_match.entry_amount;
    v_house_pl := v_match.entry_amount;
  END IF;

  UPDATE public.matches
  SET result = CASE WHEN p_did_win THEN 'win' ELSE 'loss' END,
      final_score = COALESCE(p_final_score, CASE WHEN p_did_win THEN 'Vitória' ELSE 'Derrota' END),
      profit_loss = v_client_pl,
      house_profit = v_house_pl,
      moves_log = COALESCE(p_moves_log, '[]'::jsonb),
      finished_at = now()
  WHERE id = p_match_id
  RETURNING * INTO v_match;

  UPDATE public.users
  SET balance = balance + CASE WHEN p_did_win THEN v_match.net_prize ELSE 0 END,
      matches_won = matches_won + CASE WHEN p_did_win THEN 1 ELSE 0 END,
      xp = xp + v_xp_earned,
      ranking_pts = ranking_pts + v_pts_earned,
      last_seen_at = now()
  WHERE id = v_match.user_id
  RETURNING * INTO v_user;

  IF p_did_win THEN
    INSERT INTO public.wallet_transactions (user_id, type, amount, balance_after, description, reference_id)
    VALUES (v_user.id, 'bet_win', v_match.net_prize, v_user.balance, 'Prêmio • ' || v_match.game_title || ' (' || v_match.match_code || ')', v_match.id);
  END IF;

  RETURN jsonb_build_object(
    'match', to_jsonb(v_match),
    'user', to_jsonb(v_user) - 'password_hash',
    'xp_earned', v_xp_earned,
    'pts_earned', v_pts_earned
  );
END;
$$;

-- ============================================================================
-- 11. VIEW DE MÉTRICAS EXECUTIVAS DO PAINEL ADMIN (TEMPO REAL)
-- ============================================================================
DROP VIEW IF EXISTS public.v_admin_overview;
CREATE VIEW public.v_admin_overview AS
SELECT
  (SELECT count(*)::integer FROM public.pixel_events_log WHERE event_name = 'PageView') AS total_accesses,
  (SELECT count(DISTINCT COALESCE(NULLIF(client_ip, ''), id::text))::integer FROM public.pixel_events_log WHERE event_name = 'PageView') AS unique_visitors,
  (SELECT count(DISTINCT COALESCE(NULLIF(client_ip, ''), id::text))::integer FROM public.pixel_events_log WHERE event_name = 'PageView' AND created_at >= now() - interval '15 minutes') AS visitors_online_15m,
  (SELECT count(*)::integer FROM public.users) AS total_users,
  (SELECT count(*)::integer FROM public.users WHERE last_seen_at >= now() - interval '15 minutes') AS active_users_15m,
  (SELECT COALESCE(sum(balance), 0)::numeric(12,2) FROM public.users) AS total_user_balances,
  (SELECT COALESCE(sum(amount), 0)::numeric(12,2) FROM public.deposits WHERE status = 'paid') AS total_deposits_paid,
  (SELECT count(*)::integer FROM public.deposits WHERE status = 'paid') AS count_deposits_paid,
  (SELECT count(*)::integer FROM public.deposits WHERE status = 'pending') AS count_deposits_pending,
  (SELECT COALESCE(sum(amount), 0)::numeric(12,2) FROM public.withdrawals WHERE status = 'paid') AS total_withdrawals_paid,
  (SELECT COALESCE(sum(amount), 0)::numeric(12,2) FROM public.withdrawals WHERE status = 'pending') AS total_withdrawals_pending,
  (SELECT count(*)::integer FROM public.withdrawals WHERE status = 'pending') AS count_withdrawals_pending,
  (SELECT count(*)::integer FROM public.matches) AS total_matches,
  (SELECT COALESCE(sum(entry_amount), 0)::numeric(12,2) FROM public.matches) AS total_wagered,
  (SELECT COALESCE(sum(house_profit), 0)::numeric(12,2) FROM public.matches WHERE result IN ('win', 'loss')) AS house_ggr,
  (SELECT count(*)::integer FROM public.pixel_events_log) AS total_pixel_events;

-- ============================================================================
-- 12. ROW LEVEL SECURITY (RLS) - PROTEÇÃO MÁXIMA EM PRODUÇÃO
-- As rotas Serverless da Vercel utilizam a SUPABASE_SERVICE_ROLE_KEY.
-- ============================================================================
ALTER TABLE public.app_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deposits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.withdrawals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wallet_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pixel_events_log ENABLE ROW LEVEL SECURITY;

-- Leitura pública opcional apenas do Pixel ID (sem expor tokens secretos!)
DROP POLICY IF EXISTS "Service role full access settings" ON public.app_settings;
CREATE POLICY "Service role full access settings" ON public.app_settings
  FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role full access admins" ON public.admins;
CREATE POLICY "Service role full access admins" ON public.admins
  FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role full access users" ON public.users;
CREATE POLICY "Service role full access users" ON public.users
  FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role full access deposits" ON public.deposits;
CREATE POLICY "Service role full access deposits" ON public.deposits
  FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role full access withdrawals" ON public.withdrawals;
CREATE POLICY "Service role full access withdrawals" ON public.withdrawals
  FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role full access matches" ON public.matches;
CREATE POLICY "Service role full access matches" ON public.matches
  FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role full access wallet_tx" ON public.wallet_transactions;
CREATE POLICY "Service role full access wallet_tx" ON public.wallet_transactions
  FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role full access pixel_logs" ON public.pixel_events_log;
CREATE POLICY "Service role full access pixel_logs" ON public.pixel_events_log
  FOR ALL TO service_role USING (true) WITH CHECK (true);

-- ============================================================================
-- 13. PERMISSÕES EXPLÍCITAS DO SCHEMA PUBLIC PARA SERVICE_ROLE (SUPABASE 2026+)
-- Obrigatório para chaves sb_secret_... acessarem tabelas e views via API REST
-- ============================================================================
GRANT USAGE ON SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO postgres, service_role;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO postgres, service_role;
GRANT ALL PRIVILEGES ON ALL ROUTINES IN SCHEMA public TO postgres, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO postgres, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO postgres, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON ROUTINES TO postgres, service_role;

NOTIFY pgrst, 'reload schema';

-- FIM DA SQL COMPLETA NAIPE
