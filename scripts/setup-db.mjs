import pg from 'pg';
import { createClient } from '@supabase/supabase-js';

const { Client } = pg;

const PROJECT_REF = process.env.SUPABASE_PROJECT_REF || 'hzsimjpdzegssgcntczb';
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || `https://${PROJECT_REF}.supabase.co`;
const DB_PASS = process.env.SUPABASE_DB_PASSWORD || '';
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const ADMIN_INITIAL_PASSWORD = process.env.ADMIN_INITIAL_PASSWORD || '';

if (!DB_PASS || !SERVICE_ROLE_KEY || !ADMIN_INITIAL_PASSWORD) {
  console.error('Missing required env vars: SUPABASE_DB_PASSWORD, SUPABASE_SERVICE_ROLE_KEY, ADMIN_INITIAL_PASSWORD');
  process.exit(1);
}

async function connectDatabase() {
  const candidates = [
    {
      label: 'Pooler ap-southeast-2 (6543)',
      config: {
        user: `postgres.${PROJECT_REF}`,
        password: DB_PASS,
        host: 'aws-1-ap-southeast-2.pooler.supabase.com',
        port: 6543,
        database: 'postgres',
        ssl: { rejectUnauthorized: false },
        connectionTimeoutMillis: 10000,
      },
    },
    {
      label: 'Direct DB (5432)',
      config: {
        user: 'postgres',
        password: DB_PASS,
        host: `db.${PROJECT_REF}.supabase.co`,
        port: 5432,
        database: 'postgres',
        ssl: { rejectUnauthorized: false },
        connectionTimeoutMillis: 8000,
      },
    },
    ...['ap-south-1', 'ap-southeast-1', 'ap-northeast-1', 'eu-central-1', 'eu-west-1', 'us-east-1', 'us-west-1'].map(
      (region) => ({
        label: `Pooler ${region} (6543)`,
        config: {
          user: `postgres.${PROJECT_REF}`,
          password: DB_PASS,
          host: `aws-0-${region}.pooler.supabase.com`,
          port: 6543,
          database: 'postgres',
          ssl: { rejectUnauthorized: false },
          connectionTimeoutMillis: 7000,
        },
      })
    ),
  ];

  for (const candidate of candidates) {
    const client = new Client(candidate.config);
    try {
      await client.connect();
      console.log(`Connected via ${candidate.label}`);
      return client;
    } catch (err) {
      try {
        await client.end();
      } catch {}
      console.log(`Skipped ${candidate.label}: ${err.message}`);
    }
  }
  throw new Error('Could not connect to PostgreSQL host on direct or pooler ports.');
}

async function setup() {
  const client = await connectDatabase();

  console.log('1. Creating tables & columns...');
  await client.query(`
    CREATE TABLE IF NOT EXISTS public.categories (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      image_url TEXT DEFAULT '',
      show_in_top_categories BOOLEAN DEFAULT true,
      sort_order INT DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS public.subcategories (
      id TEXT PRIMARY KEY,
      category_id TEXT REFERENCES public.categories(id) ON DELETE CASCADE,
      parent_subcategory_id TEXT DEFAULT NULL,
      name TEXT NOT NULL,
      slug TEXT NOT NULL,
      sort_order INT DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS public.societies (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      city TEXT NOT NULL DEFAULT 'Faisalabad',
      location TEXT DEFAULT '',
      description TEXT DEFAULT '',
      image_url TEXT DEFAULT '',
      master_plan_pdf_url TEXT DEFAULT '',
      master_plan_image_url TEXT DEFAULT '',
      is_featured BOOLEAN DEFAULT false,
      is_active BOOLEAN DEFAULT true,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS public.properties (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      purpose TEXT NOT NULL DEFAULT 'buy',
      type TEXT NOT NULL DEFAULT 'Plots',
      category_id TEXT,
      subcategory_id TEXT DEFAULT '',
      society_phase TEXT DEFAULT 'Samundri Road (Phase 2)',
      block_name TEXT DEFAULT '',
      plot_number TEXT DEFAULT '',
      price BIGINT NOT NULL DEFAULT 0,
      price_prefix TEXT DEFAULT 'PKR',
      city TEXT NOT NULL DEFAULT 'Faisalabad',
      location TEXT NOT NULL,
      area_size NUMERIC NOT NULL DEFAULT 5,
      area_unit TEXT NOT NULL DEFAULT 'Marla',
      bedrooms INT DEFAULT 0,
      bathrooms INT DEFAULT 0,
      description TEXT DEFAULT '',
      features JSONB DEFAULT '[]'::jsonb,
      thumbnail_url TEXT DEFAULT '',
      images JSONB DEFAULT '[]'::jsonb,
      youtube_url TEXT DEFAULT '',
      map_url TEXT DEFAULT '',
      possession_status TEXT DEFAULT 'On-Ground Possession',
      fda_status TEXT DEFAULT 'Chak 234/RB Approved',
      is_featured BOOLEAN DEFAULT false,
      is_week_featured BOOLEAN DEFAULT false,
      is_flash_deal BOOLEAN DEFAULT false,
      is_active BOOLEAN DEFAULT true,
      agent_name TEXT DEFAULT 'Property Bank Real Estate',
      agent_phone TEXT DEFAULT '03028658450',
      agent_whatsapp TEXT DEFAULT '923028658450',
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS public.hero_banners (
      id TEXT PRIMARY KEY,
      image_url TEXT NOT NULL,
      mobile_image_url TEXT DEFAULT '',
      is_active BOOLEAN DEFAULT true,
      sort_order INT DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS public.inquiries (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT DEFAULT '',
      message TEXT DEFAULT '',
      property_id TEXT DEFAULT '',
      property_title TEXT DEFAULT '',
      status TEXT DEFAULT 'New',
      type TEXT DEFAULT 'Direct Inquiry',
      listing_data JSONB,
      payment_method TEXT DEFAULT '',
      payment_proof_url TEXT DEFAULT '',
      payment_amount BIGINT DEFAULT 0,
      crm_stage TEXT DEFAULT 'New',
      follow_up_date TEXT DEFAULT '',
      budget TEXT DEFAULT '',
      preferred_block TEXT DEFAULT '',
      preferred_size TEXT DEFAULT '',
      crm_notes TEXT DEFAULT '',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS public.property_alerts (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT DEFAULT '',
      preferred_purpose TEXT DEFAULT 'buy',
      preferred_type TEXT DEFAULT 'Plots',
      preferred_size TEXT DEFAULT '5 Marla',
      preferred_block TEXT DEFAULT 'Any',
      max_budget TEXT DEFAULT '',
      is_active BOOLEAN DEFAULT true,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS public.crm_inventory (
      id TEXT PRIMARY KEY,
      plot_number TEXT NOT NULL,
      block TEXT NOT NULL DEFAULT 'A Block',
      society_phase TEXT NOT NULL DEFAULT 'Samundri Road (Phase 2)',
      category TEXT NOT NULL DEFAULT 'Residential Plot',
      size_value NUMERIC NOT NULL DEFAULT 5,
      size_unit TEXT NOT NULL DEFAULT 'Marla',
      road_width TEXT DEFAULT '',
      plot_features TEXT DEFAULT '',
      demand_price BIGINT NOT NULL DEFAULT 0,
      rate_per_marla BIGINT DEFAULT 0,
      owner_name TEXT DEFAULT '',
      owner_phone TEXT DEFAULT '',
      deal_type TEXT DEFAULT 'Direct Owner',
      status TEXT NOT NULL DEFAULT 'Available',
      notes TEXT DEFAULT '',
      linked_property_id TEXT DEFAULT '',
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS public.site_settings (
      id TEXT PRIMARY KEY,
      site_name TEXT NOT NULL,
      tagline TEXT,
      phones TEXT,
      whatsapp TEXT,
      email TEXT,
      address TEXT,
      office_hours TEXT,
      google_maps_url TEXT,
      google_review_url TEXT,
      facebook_url TEXT,
      zameen_url TEXT,
      bank_name TEXT DEFAULT '',
      bank_account_title TEXT DEFAULT '',
      bank_account_number TEXT DEFAULT '',
      jazzcash_title TEXT DEFAULT '',
      jazzcash_number TEXT DEFAULT '',
      easypaisa_title TEXT DEFAULT '',
      easypaisa_number TEXT DEFAULT '',
      ga_measurement_id TEXT DEFAULT '',
      gsc_verification_code TEXT DEFAULT '',
      admin_pin TEXT NOT NULL,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS public.property_analytics (
      id TEXT PRIMARY KEY,
      date TEXT NOT NULL,
      day INT NOT NULL,
      month_key TEXT NOT NULL,
      property_id TEXT NOT NULL,
      property_title TEXT NOT NULL,
      property_slug TEXT DEFAULT '',
      property_type TEXT DEFAULT 'General',
      views INT DEFAULT 0,
      whatsapp_clicks INT DEFAULT 0,
      call_clicks INT DEFAULT 0,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS public.admin_sessions (
      token TEXT PRIMARY KEY,
      expires_at TIMESTAMPTZ NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS public.admin_login_attempts (
      id BIGSERIAL PRIMARY KEY,
      attempted_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);

  console.log('2. Creating performance indexes...');
  await client.query(`
    CREATE INDEX IF NOT EXISTS idx_properties_purpose ON public.properties(purpose);
    CREATE INDEX IF NOT EXISTS idx_properties_type ON public.properties(type);
    CREATE INDEX IF NOT EXISTS idx_properties_city ON public.properties(city);
    CREATE INDEX IF NOT EXISTS idx_properties_phase ON public.properties(society_phase);
    CREATE INDEX IF NOT EXISTS idx_properties_block ON public.properties(block_name);
    CREATE INDEX IF NOT EXISTS idx_properties_active ON public.properties(is_active);
    CREATE INDEX IF NOT EXISTS idx_properties_featured ON public.properties(is_featured);
    CREATE INDEX IF NOT EXISTS idx_properties_week ON public.properties(is_week_featured);
    CREATE INDEX IF NOT EXISTS idx_properties_flash ON public.properties(is_flash_deal);
    CREATE INDEX IF NOT EXISTS idx_properties_cat ON public.properties(category_id);
    CREATE INDEX IF NOT EXISTS idx_properties_sub ON public.properties(subcategory_id);
    CREATE INDEX IF NOT EXISTS idx_properties_created ON public.properties(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_subcategories_cat ON public.subcategories(category_id);
    CREATE INDEX IF NOT EXISTS idx_analytics_month ON public.property_analytics(month_key, date);
    CREATE INDEX IF NOT EXISTS idx_inquiries_created ON public.inquiries(created_at DESC);
  `);

  console.log('3. Applying Post-October 30 GRANTs & Strict RLS Policies...');
  await client.query(`
    GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
    GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;
    GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO service_role;

    REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon, authenticated;

    GRANT SELECT ON public.categories, public.subcategories, public.societies, public.properties, public.hero_banners, public.property_analytics TO anon, authenticated;
    GRANT SELECT (
      id, site_name, tagline, phones, whatsapp, email, address, office_hours,
      google_maps_url, google_review_url, facebook_url, zameen_url,
      bank_name, bank_account_title, bank_account_number,
      jazzcash_title, jazzcash_number, easypaisa_title, easypaisa_number,
      ga_measurement_id, gsc_verification_code, updated_at
    ) ON public.site_settings TO anon, authenticated;

    GRANT INSERT ON public.inquiries, public.property_alerts TO anon, authenticated;

    ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.subcategories ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.societies ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.hero_banners ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.property_alerts ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.crm_inventory ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.property_analytics ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.admin_sessions ENABLE ROW LEVEL SECURITY;
    ALTER TABLE public.admin_login_attempts ENABLE ROW LEVEL SECURITY;

    DROP POLICY IF EXISTS "Public read categories" ON public.categories;
    CREATE POLICY "Public read categories" ON public.categories FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public read subcategories" ON public.subcategories;
    CREATE POLICY "Public read subcategories" ON public.subcategories FOR SELECT USING (true);

    DROP POLICY IF EXISTS "Public read active societies" ON public.societies;
    CREATE POLICY "Public read active societies" ON public.societies FOR SELECT USING (is_active = true);

    DROP POLICY IF EXISTS "Public read active properties" ON public.properties;
    CREATE POLICY "Public read active properties" ON public.properties FOR SELECT USING (is_active = true);

    DROP POLICY IF EXISTS "Public read active banners" ON public.hero_banners;
    CREATE POLICY "Public read active banners" ON public.hero_banners FOR SELECT USING (is_active = true);

    DROP POLICY IF EXISTS "Public insert inquiries" ON public.inquiries;
    CREATE POLICY "Public insert inquiries" ON public.inquiries FOR INSERT WITH CHECK (length(trim(coalesce(name, ''))) > 0 AND length(trim(coalesce(phone, ''))) > 0);

    DROP POLICY IF EXISTS "Public insert alerts" ON public.property_alerts;
    CREATE POLICY "Public insert alerts" ON public.property_alerts FOR INSERT WITH CHECK (length(trim(coalesce(name, ''))) > 0 AND length(trim(coalesce(phone, ''))) > 0);

    DROP POLICY IF EXISTS "Public read site settings" ON public.site_settings;
    CREATE POLICY "Public read site settings" ON public.site_settings FOR SELECT USING (id = 'default');

    DROP POLICY IF EXISTS "Public read analytics" ON public.property_analytics;
    CREATE POLICY "Public read analytics" ON public.property_analytics FOR SELECT USING (true);
  `);

  console.log('4. Creating SECURITY DEFINER RPC functions...');
  await client.query(`
    CREATE OR REPLACE FUNCTION public.verify_admin_pin(p_pin TEXT)
    RETURNS JSONB
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public, extensions
    AS $$
    DECLARE
      v_stored TEXT;
      v_token TEXT;
      v_recent_failures INT;
      v_pin_ok BOOLEAN := false;
    BEGIN
      DELETE FROM public.admin_login_attempts WHERE attempted_at < NOW() - INTERVAL '15 minutes';
      SELECT count(*)::int INTO v_recent_failures FROM public.admin_login_attempts;
      IF v_recent_failures >= 8 THEN
        RETURN jsonb_build_object('valid', false, 'token', NULL, 'locked', true);
      END IF;

      SELECT admin_pin INTO v_stored FROM public.site_settings WHERE id = 'default' LIMIT 1;
      IF v_stored IS NOT NULL AND coalesce(trim(p_pin), '') <> '' THEN
        IF v_stored LIKE '$2%' THEN
          v_pin_ok := (extensions.crypt(trim(p_pin), v_stored) = v_stored);
        ELSE
          v_pin_ok := (trim(p_pin) = trim(v_stored));
        END IF;
      END IF;

      IF NOT v_pin_ok THEN
        INSERT INTO public.admin_login_attempts DEFAULT VALUES;
        RETURN jsonb_build_object('valid', false, 'token', NULL, 'locked', false);
      END IF;

      DELETE FROM public.admin_login_attempts WHERE true;
      DELETE FROM public.admin_sessions WHERE expires_at < NOW();
      v_token := encode(extensions.gen_random_bytes(32), 'hex');
      INSERT INTO public.admin_sessions (token, expires_at)
      VALUES (v_token, NOW() + INTERVAL '24 hours');

      RETURN jsonb_build_object('valid', true, 'token', v_token, 'locked', false);
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_logout(p_token TEXT)
    RETURNS BOOLEAN
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    BEGIN
      IF coalesce(trim(p_token), '') = '' THEN
        RETURN false;
      END IF;
      DELETE FROM public.admin_sessions WHERE token = trim(p_token);
      RETURN true;
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.is_admin_request()
    RETURNS BOOLEAN
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    DECLARE
      v_hdrs TEXT := current_setting('request.headers', true);
      v_tok TEXT;
    BEGIN
      IF v_hdrs IS NULL OR v_hdrs = '' THEN
        RETURN false;
      END IF;
      v_tok := (v_hdrs::jsonb)->>'x-admin-token';
      RETURN public.validate_admin_token(v_tok);
    EXCEPTION WHEN OTHERS THEN
      RETURN false;
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.validate_admin_token(p_token TEXT)
    RETURNS BOOLEAN
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    BEGIN
      IF coalesce(trim(p_token), '') = '' THEN
        RETURN false;
      END IF;
      RETURN EXISTS (
        SELECT 1 FROM public.admin_sessions
        WHERE token = trim(p_token) AND expires_at > NOW()
      );
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_get_bundle(p_token TEXT)
    RETURNS JSONB
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN
        RAISE EXCEPTION 'Unauthorized session';
      END IF;

      RETURN jsonb_build_object(
        'properties', coalesce((SELECT jsonb_agg(row_to_json(t) ORDER BY t.created_at DESC) FROM public.properties t), '[]'::jsonb),
        'categories', coalesce((SELECT jsonb_agg(row_to_json(t) ORDER BY t.sort_order ASC) FROM public.categories t), '[]'::jsonb),
        'subcategories', coalesce((SELECT jsonb_agg(row_to_json(t) ORDER BY t.sort_order ASC) FROM public.subcategories t), '[]'::jsonb),
        'banners', coalesce((SELECT jsonb_agg(row_to_json(t) ORDER BY t.sort_order ASC) FROM public.hero_banners t), '[]'::jsonb),
        'societies', coalesce((SELECT jsonb_agg(row_to_json(t) ORDER BY t.created_at DESC) FROM public.societies t), '[]'::jsonb),
        'inquiries', coalesce((SELECT jsonb_agg(row_to_json(t) ORDER BY t.created_at DESC) FROM public.inquiries t), '[]'::jsonb),
        'crm_inventory', coalesce((SELECT jsonb_agg(row_to_json(t) ORDER BY t.updated_at DESC) FROM public.crm_inventory t), '[]'::jsonb),
        'alerts', coalesce((SELECT jsonb_agg(row_to_json(t) ORDER BY t.created_at DESC) FROM public.property_alerts t), '[]'::jsonb),
        'settings', (
          SELECT jsonb_build_object(
            'id', s.id, 'site_name', s.site_name, 'tagline', s.tagline, 'phones', s.phones,
            'whatsapp', s.whatsapp, 'email', s.email, 'address', s.address, 'office_hours', s.office_hours,
            'google_maps_url', s.google_maps_url, 'google_review_url', s.google_review_url,
            'facebook_url', s.facebook_url, 'zameen_url', s.zameen_url,
            'bank_name', s.bank_name, 'bank_account_title', s.bank_account_title, 'bank_account_number', s.bank_account_number,
            'jazzcash_title', s.jazzcash_title, 'jazzcash_number', s.jazzcash_number,
            'easypaisa_title', s.easypaisa_title, 'easypaisa_number', s.easypaisa_number,
            'ga_measurement_id', s.ga_measurement_id, 'gsc_verification_code', s.gsc_verification_code,
            'updated_at', s.updated_at
          )
          FROM public.site_settings s WHERE s.id = 'default' LIMIT 1
        )
      );
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_upsert_property(p_token TEXT, p_data JSONB)
    RETURNS JSONB
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    DECLARE
      v_id TEXT;
      v_result JSONB;
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN
        RAISE EXCEPTION 'Unauthorized session';
      END IF;

      v_id := coalesce(nullif(p_data->>'id', ''), 'prop-' || extract(epoch from now())::bigint::text || '-' || floor(random()*10000)::int::text);

      -- If this property is marked as Featured of the Week, unset others cleanly
      IF coalesce((p_data->>'is_week_featured')::boolean, false) = true THEN
        UPDATE public.properties SET is_week_featured = false WHERE id <> v_id AND is_week_featured = true;
      END IF;

      INSERT INTO public.properties (
        id, title, slug, purpose, type, category_id, subcategory_id,
        society_phase, block_name, plot_number, price, price_prefix,
        city, location, area_size, area_unit, bedrooms, bathrooms,
        description, features, thumbnail_url, images, youtube_url, map_url,
        possession_status, fda_status, is_featured, is_week_featured, is_flash_deal, is_active,
        agent_name, agent_phone, agent_whatsapp, created_at, updated_at
      ) VALUES (
        v_id,
        coalesce(p_data->>'title', 'Untitled Property'),
        coalesce(nullif(p_data->>'slug', ''), v_id),
        coalesce(p_data->>'purpose', 'buy'),
        coalesce(p_data->>'type', 'Plots'),
        coalesce(p_data->>'category_id', 'cat-plots'),
        coalesce(p_data->>'subcategory_id', ''),
        coalesce(p_data->>'society_phase', 'Samundri Road (Phase 2)'),
        coalesce(p_data->>'block_name', ''),
        coalesce(p_data->>'plot_number', ''),
        coalesce((p_data->>'price')::bigint, 0),
        coalesce(p_data->>'price_prefix', 'PKR'),
        coalesce(p_data->>'city', 'Faisalabad'),
        coalesce(p_data->>'location', 'Citi Housing, Faisalabad'),
        coalesce((p_data->>'area_size')::numeric, 5),
        coalesce(p_data->>'area_unit', 'Marla'),
        coalesce((p_data->>'bedrooms')::int, 0),
        coalesce((p_data->>'bathrooms')::int, 0),
        coalesce(p_data->>'description', ''),
        coalesce(p_data->'features', '[]'::jsonb),
        coalesce(p_data->>'thumbnail_url', ''),
        coalesce(p_data->'images', '[]'::jsonb),
        coalesce(p_data->>'youtube_url', ''),
        coalesce(p_data->>'map_url', ''),
        coalesce(p_data->>'possession_status', 'On-Ground Possession'),
        coalesce(p_data->>'fda_status', 'Chak 234/RB Approved'),
        coalesce((p_data->>'is_featured')::boolean, false),
        coalesce((p_data->>'is_week_featured')::boolean, false),
        coalesce((p_data->>'is_flash_deal')::boolean, false),
        coalesce((p_data->>'is_active')::boolean, true),
        coalesce(p_data->>'agent_name', 'Property Bank Real Estate'),
        coalesce(p_data->>'agent_phone', '03028658450'),
        coalesce(p_data->>'agent_whatsapp', '923028658450'),
        NOW(),
        NOW()
      )
      ON CONFLICT (id) DO UPDATE SET
        title = EXCLUDED.title,
        slug = EXCLUDED.slug,
        purpose = EXCLUDED.purpose,
        type = EXCLUDED.type,
        category_id = EXCLUDED.category_id,
        subcategory_id = EXCLUDED.subcategory_id,
        society_phase = EXCLUDED.society_phase,
        block_name = EXCLUDED.block_name,
        plot_number = EXCLUDED.plot_number,
        price = EXCLUDED.price,
        price_prefix = EXCLUDED.price_prefix,
        city = EXCLUDED.city,
        location = EXCLUDED.location,
        area_size = EXCLUDED.area_size,
        area_unit = EXCLUDED.area_unit,
        bedrooms = EXCLUDED.bedrooms,
        bathrooms = EXCLUDED.bathrooms,
        description = EXCLUDED.description,
        features = EXCLUDED.features,
        thumbnail_url = EXCLUDED.thumbnail_url,
        images = EXCLUDED.images,
        youtube_url = EXCLUDED.youtube_url,
        map_url = EXCLUDED.map_url,
        possession_status = EXCLUDED.possession_status,
        fda_status = EXCLUDED.fda_status,
        is_featured = EXCLUDED.is_featured,
        is_week_featured = EXCLUDED.is_week_featured,
        is_flash_deal = EXCLUDED.is_flash_deal,
        is_active = EXCLUDED.is_active,
        agent_name = EXCLUDED.agent_name,
        agent_phone = EXCLUDED.agent_phone,
        agent_whatsapp = EXCLUDED.agent_whatsapp,
        updated_at = NOW();

      SELECT row_to_json(t)::jsonb INTO v_result FROM public.properties t WHERE t.id = v_id;
      RETURN v_result;
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_delete_property(p_token TEXT, p_id TEXT)
    RETURNS JSONB
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    DECLARE
      v_deleted JSONB;
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN
        RAISE EXCEPTION 'Unauthorized session';
      END IF;
      SELECT jsonb_build_object('thumbnail_url', thumbnail_url, 'images', images) INTO v_deleted
      FROM public.properties WHERE id = p_id;
      DELETE FROM public.properties WHERE id = p_id;
      RETURN coalesce(v_deleted, '{}'::jsonb);
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_upsert_category(p_token TEXT, p_data JSONB)
    RETURNS JSONB
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    DECLARE
      v_id TEXT;
      v_res JSONB;
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
      v_id := coalesce(nullif(p_data->>'id', ''), 'cat-' || extract(epoch from now())::bigint::text || '-' || floor(random()*10000)::int::text);
      INSERT INTO public.categories (id, name, slug, image_url, show_in_top_categories, sort_order)
      VALUES (
        v_id,
        coalesce(p_data->>'name', 'Category'),
        coalesce(nullif(p_data->>'slug', ''), v_id),
        coalesce(p_data->>'image_url', ''),
        coalesce((p_data->>'show_in_top_categories')::boolean, true),
        coalesce((p_data->>'sort_order')::int, 0)
      )
      ON CONFLICT (id) DO UPDATE SET
        name = EXCLUDED.name,
        slug = EXCLUDED.slug,
        image_url = EXCLUDED.image_url,
        show_in_top_categories = EXCLUDED.show_in_top_categories,
        sort_order = EXCLUDED.sort_order;
      SELECT row_to_json(t)::jsonb INTO v_res FROM public.categories t WHERE t.id = v_id;
      RETURN v_res;
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_delete_category(p_token TEXT, p_id TEXT)
    RETURNS TEXT
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    DECLARE v_img TEXT;
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
      SELECT image_url INTO v_img FROM public.categories WHERE id = p_id;
      DELETE FROM public.categories WHERE id = p_id;
      RETURN coalesce(v_img, '');
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_upsert_subcategory(p_token TEXT, p_data JSONB)
    RETURNS JSONB
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    DECLARE
      v_id TEXT;
      v_res JSONB;
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
      v_id := coalesce(nullif(p_data->>'id', ''), 'sub-' || extract(epoch from now())::bigint::text || '-' || floor(random()*10000)::int::text);
      INSERT INTO public.subcategories (id, category_id, parent_subcategory_id, name, slug, sort_order)
      VALUES (
        v_id,
        p_data->>'category_id',
        nullif(p_data->>'parent_subcategory_id', ''),
        coalesce(p_data->>'name', 'Subcategory'),
        coalesce(nullif(p_data->>'slug', ''), v_id),
        coalesce((p_data->>'sort_order')::int, 0)
      )
      ON CONFLICT (id) DO UPDATE SET
        category_id = EXCLUDED.category_id,
        parent_subcategory_id = EXCLUDED.parent_subcategory_id,
        name = EXCLUDED.name,
        slug = EXCLUDED.slug,
        sort_order = EXCLUDED.sort_order;
      SELECT row_to_json(t)::jsonb INTO v_res FROM public.subcategories t WHERE t.id = v_id;
      RETURN v_res;
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_delete_subcategory(p_token TEXT, p_id TEXT)
    RETURNS BOOLEAN
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
      DELETE FROM public.subcategories WHERE parent_subcategory_id = p_id;
      DELETE FROM public.subcategories WHERE id = p_id;
      RETURN true;
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_upsert_banner(p_token TEXT, p_data JSONB)
    RETURNS JSONB
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    DECLARE
      v_id TEXT;
      v_res JSONB;
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
      v_id := coalesce(nullif(p_data->>'id', ''), 'banner-' || extract(epoch from now())::bigint::text || '-' || floor(random()*10000)::int::text);
      INSERT INTO public.hero_banners (id, image_url, mobile_image_url, is_active, sort_order)
      VALUES (
        v_id,
        coalesce(p_data->>'image_url', ''),
        coalesce(nullif(p_data->>'mobile_image_url', ''), p_data->>'image_url', ''),
        coalesce((p_data->>'is_active')::boolean, true),
        coalesce((p_data->>'sort_order')::int, 0)
      )
      ON CONFLICT (id) DO UPDATE SET
        image_url = EXCLUDED.image_url,
        mobile_image_url = EXCLUDED.mobile_image_url,
        is_active = EXCLUDED.is_active,
        sort_order = EXCLUDED.sort_order;
      SELECT row_to_json(t)::jsonb INTO v_res FROM public.hero_banners t WHERE t.id = v_id;
      RETURN v_res;
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_delete_banner(p_token TEXT, p_id TEXT)
    RETURNS JSONB
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    DECLARE v_deleted JSONB;
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
      SELECT jsonb_build_object('image_url', image_url, 'mobile_image_url', mobile_image_url) INTO v_deleted
      FROM public.hero_banners WHERE id = p_id;
      DELETE FROM public.hero_banners WHERE id = p_id;
      RETURN coalesce(v_deleted, '{}'::jsonb);
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_upsert_society(p_token TEXT, p_data JSONB)
    RETURNS JSONB
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    DECLARE
      v_id TEXT;
      v_res JSONB;
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
      v_id := coalesce(nullif(p_data->>'id', ''), 'soc-' || extract(epoch from now())::bigint::text || '-' || floor(random()*10000)::int::text);
      INSERT INTO public.societies (
        id, name, slug, city, location, description, image_url,
        master_plan_pdf_url, master_plan_image_url, is_featured, is_active
      ) VALUES (
        v_id,
        coalesce(p_data->>'name', 'Society Map'),
        coalesce(nullif(p_data->>'slug', ''), v_id),
        coalesce(p_data->>'city', 'Faisalabad'),
        coalesce(p_data->>'location', ''),
        coalesce(p_data->>'description', ''),
        coalesce(p_data->>'image_url', ''),
        coalesce(p_data->>'master_plan_pdf_url', ''),
        coalesce(p_data->>'master_plan_image_url', ''),
        coalesce((p_data->>'is_featured')::boolean, false),
        coalesce((p_data->>'is_active')::boolean, true)
      )
      ON CONFLICT (id) DO UPDATE SET
        name = EXCLUDED.name, slug = EXCLUDED.slug, city = EXCLUDED.city,
        location = EXCLUDED.location, description = EXCLUDED.description,
        image_url = EXCLUDED.image_url, master_plan_pdf_url = EXCLUDED.master_plan_pdf_url,
        master_plan_image_url = EXCLUDED.master_plan_image_url,
        is_featured = EXCLUDED.is_featured, is_active = EXCLUDED.is_active;
      SELECT row_to_json(t)::jsonb INTO v_res FROM public.societies t WHERE t.id = v_id;
      RETURN v_res;
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_delete_society(p_token TEXT, p_id TEXT)
    RETURNS JSONB
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    DECLARE v_deleted JSONB;
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
      SELECT jsonb_build_object(
        'master_plan_pdf_url', master_plan_pdf_url,
        'master_plan_image_url', master_plan_image_url,
        'image_url', image_url
      ) INTO v_deleted FROM public.societies WHERE id = p_id;
      DELETE FROM public.societies WHERE id = p_id;
      RETURN coalesce(v_deleted, '{}'::jsonb);
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_update_inquiry(p_token TEXT, p_id TEXT, p_updates JSONB)
    RETURNS BOOLEAN
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
      UPDATE public.inquiries SET
        status = coalesce(p_updates->>'status', status),
        crm_stage = coalesce(p_updates->>'crm_stage', crm_stage),
        follow_up_date = coalesce(p_updates->>'follow_up_date', follow_up_date),
        budget = coalesce(p_updates->>'budget', budget),
        preferred_block = coalesce(p_updates->>'preferred_block', preferred_block),
        preferred_size = coalesce(p_updates->>'preferred_size', preferred_size),
        crm_notes = coalesce(p_updates->>'crm_notes', crm_notes)
      WHERE id = p_id;
      RETURN true;
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_delete_inquiry(p_token TEXT, p_id TEXT)
    RETURNS JSONB
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    DECLARE v_deleted JSONB;
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
      SELECT jsonb_build_object('listing_data', listing_data, 'payment_proof_url', payment_proof_url)
      INTO v_deleted FROM public.inquiries WHERE id = p_id;
      DELETE FROM public.inquiries WHERE id = p_id;
      RETURN coalesce(v_deleted, '{}'::jsonb);
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_clear_inquiries(p_token TEXT)
    RETURNS JSONB
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    DECLARE v_deleted JSONB;
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
      SELECT coalesce(jsonb_agg(jsonb_build_object('listing_data', listing_data, 'payment_proof_url', payment_proof_url)), '[]'::jsonb)
      INTO v_deleted FROM public.inquiries;
      DELETE FROM public.inquiries WHERE true;
      RETURN v_deleted;
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_upsert_crm(p_token TEXT, p_data JSONB)
    RETURNS JSONB
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    DECLARE
      v_id TEXT;
      v_res JSONB;
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
      v_id := coalesce(nullif(p_data->>'id', ''), 'inv-' || extract(epoch from now())::bigint::text || '-' || floor(random()*1000)::int::text);
      INSERT INTO public.crm_inventory (
        id, plot_number, block, society_phase, category, size_value, size_unit,
        road_width, plot_features, demand_price, rate_per_marla, owner_name, owner_phone,
        deal_type, status, notes, linked_property_id, created_at, updated_at
      ) VALUES (
        v_id,
        coalesce(p_data->>'plot_number', ''),
        coalesce(p_data->>'block', 'A Block'),
        coalesce(p_data->>'society_phase', 'Samundri Road (Phase 2)'),
        coalesce(p_data->>'category', 'Residential Plot'),
        coalesce((p_data->>'size_value')::numeric, 5),
        coalesce(p_data->>'size_unit', 'Marla'),
        coalesce(p_data->>'road_width', ''),
        coalesce(p_data->>'plot_features', ''),
        coalesce((p_data->>'demand_price')::bigint, 0),
        coalesce((p_data->>'rate_per_marla')::bigint, 0),
        coalesce(p_data->>'owner_name', ''),
        coalesce(p_data->>'owner_phone', ''),
        coalesce(p_data->>'deal_type', 'Direct Owner'),
        coalesce(p_data->>'status', 'Available'),
        coalesce(p_data->>'notes', ''),
        coalesce(p_data->>'linked_property_id', ''),
        NOW(),
        NOW()
      )
      ON CONFLICT (id) DO UPDATE SET
        plot_number = EXCLUDED.plot_number, block = EXCLUDED.block, society_phase = EXCLUDED.society_phase,
        category = EXCLUDED.category, size_value = EXCLUDED.size_value, size_unit = EXCLUDED.size_unit,
        road_width = EXCLUDED.road_width, plot_features = EXCLUDED.plot_features,
        demand_price = EXCLUDED.demand_price, rate_per_marla = EXCLUDED.rate_per_marla,
        owner_name = EXCLUDED.owner_name, owner_phone = EXCLUDED.owner_phone,
        deal_type = EXCLUDED.deal_type, status = EXCLUDED.status, notes = EXCLUDED.notes,
        linked_property_id = EXCLUDED.linked_property_id, updated_at = NOW();
      SELECT row_to_json(t)::jsonb INTO v_res FROM public.crm_inventory t WHERE t.id = v_id;
      RETURN v_res;
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_delete_crm(p_token TEXT, p_id TEXT)
    RETURNS BOOLEAN
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
      DELETE FROM public.crm_inventory WHERE id = p_id;
      RETURN true;
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_delete_alert(p_token TEXT, p_id TEXT)
    RETURNS BOOLEAN
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
      DELETE FROM public.property_alerts WHERE id = p_id;
      RETURN true;
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_save_settings(p_token TEXT, p_data JSONB)
    RETURNS JSONB
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public, extensions
    AS $$
    DECLARE
      v_res JSONB;
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
      UPDATE public.site_settings SET
        site_name = coalesce(nullif(p_data->>'site_name', ''), site_name),
        tagline = coalesce(p_data->>'tagline', tagline),
        phones = coalesce(p_data->>'phones', phones),
        whatsapp = coalesce(p_data->>'whatsapp', whatsapp),
        email = coalesce(p_data->>'email', email),
        address = coalesce(p_data->>'address', address),
        office_hours = coalesce(p_data->>'office_hours', office_hours),
        google_maps_url = coalesce(p_data->>'google_maps_url', google_maps_url),
        google_review_url = coalesce(p_data->>'google_review_url', google_review_url),
        facebook_url = coalesce(p_data->>'facebook_url', facebook_url),
        zameen_url = coalesce(p_data->>'zameen_url', zameen_url),
        bank_name = coalesce(p_data->>'bank_name', bank_name),
        bank_account_title = coalesce(p_data->>'bank_account_title', bank_account_title),
        bank_account_number = coalesce(p_data->>'bank_account_number', bank_account_number),
        jazzcash_title = coalesce(p_data->>'jazzcash_title', jazzcash_title),
        jazzcash_number = coalesce(p_data->>'jazzcash_number', jazzcash_number),
        easypaisa_title = coalesce(p_data->>'easypaisa_title', easypaisa_title),
        easypaisa_number = coalesce(p_data->>'easypaisa_number', easypaisa_number),
        ga_measurement_id = coalesce(p_data->>'ga_measurement_id', ga_measurement_id),
        gsc_verification_code = coalesce(p_data->>'gsc_verification_code', gsc_verification_code),
        admin_pin = CASE
          WHEN coalesce(trim(p_data->>'new_admin_pin'), '') <> '' THEN extensions.crypt(trim(p_data->>'new_admin_pin'), extensions.gen_salt('bf'))
          ELSE admin_pin
        END,
        updated_at = NOW()
      WHERE id = 'default';

      SELECT jsonb_build_object(
        'id', s.id, 'site_name', s.site_name, 'tagline', s.tagline, 'phones', s.phones,
        'whatsapp', s.whatsapp, 'email', s.email, 'address', s.address, 'office_hours', s.office_hours,
        'google_maps_url', s.google_maps_url, 'google_review_url', s.google_review_url,
        'facebook_url', s.facebook_url, 'zameen_url', s.zameen_url,
        'bank_name', s.bank_name, 'bank_account_title', s.bank_account_title, 'bank_account_number', s.bank_account_number,
        'jazzcash_title', s.jazzcash_title, 'jazzcash_number', s.jazzcash_number,
        'easypaisa_title', s.easypaisa_title, 'easypaisa_number', s.easypaisa_number,
        'ga_measurement_id', s.ga_measurement_id, 'gsc_verification_code', s.gsc_verification_code,
        'updated_at', s.updated_at
      ) INTO v_res FROM public.site_settings s WHERE s.id = 'default';
      RETURN v_res;
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.record_analytics_event(
      p_property_id TEXT,
      p_property_title TEXT,
      p_property_slug TEXT,
      p_property_type TEXT,
      p_event_type TEXT
    )
    RETURNS VOID
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    DECLARE
      v_date TEXT := to_char(now() AT TIME ZONE 'Asia/Karachi', 'YYYY-MM-DD');
      v_day INT := extract(day from (now() AT TIME ZONE 'Asia/Karachi'))::int;
      v_month TEXT := to_char(now() AT TIME ZONE 'Asia/Karachi', 'YYYY-MM');
      v_id TEXT := to_char(now() AT TIME ZONE 'Asia/Karachi', 'YYYY-MM-DD') || '_' || coalesce(p_property_id, 'site');
    BEGIN
      INSERT INTO public.property_analytics (
        id, date, day, month_key, property_id, property_title, property_slug, property_type,
        views, whatsapp_clicks, call_clicks, updated_at
      ) VALUES (
        v_id, v_date, v_day, v_month, coalesce(p_property_id, 'site'),
        coalesce(p_property_title, 'Website'), coalesce(p_property_slug, ''), coalesce(p_property_type, 'General'),
        CASE WHEN p_event_type = 'view' THEN 1 ELSE 0 END,
        CASE WHEN p_event_type = 'whatsapp' THEN 1 ELSE 0 END,
        CASE WHEN p_event_type = 'call' THEN 1 ELSE 0 END,
        NOW()
      )
      ON CONFLICT (id) DO UPDATE SET
        views = public.property_analytics.views + CASE WHEN p_event_type = 'view' THEN 1 ELSE 0 END,
        whatsapp_clicks = public.property_analytics.whatsapp_clicks + CASE WHEN p_event_type = 'whatsapp' THEN 1 ELSE 0 END,
        call_clicks = public.property_analytics.call_clicks + CASE WHEN p_event_type = 'call' THEN 1 ELSE 0 END,
        updated_at = NOW();
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.clean_old_analytics()
    RETURNS VOID
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    DECLARE
      v_month TEXT := to_char(now() AT TIME ZONE 'Asia/Karachi', 'YYYY-MM');
    BEGIN
      DELETE FROM public.property_analytics WHERE month_key <> v_month;
    END;
    $$;

    CREATE OR REPLACE FUNCTION public.admin_reset_analytics(p_token TEXT)
    RETURNS BOOLEAN
    LANGUAGE plpgsql
    SECURITY DEFINER
    SET search_path = public
    AS $$
    BEGIN
      IF NOT public.validate_admin_token(p_token) THEN RAISE EXCEPTION 'Unauthorized'; END IF;
      DELETE FROM public.property_analytics WHERE true;
      RETURN true;
    END;
    $$;

    GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO anon, authenticated, service_role;
    REVOKE EXECUTE ON FUNCTION public.clean_old_analytics() FROM PUBLIC, anon, authenticated;
  `);

  console.log('5. Enabling Realtime replication on public content tables...');
  for (const tbl of ['properties', 'categories', 'subcategories', 'hero_banners', 'societies', 'site_settings']) {
    try {
      await client.query(`ALTER PUBLICATION supabase_realtime ADD TABLE public.${tbl};`);
    } catch (e) {
      if (!e.message.includes('already member')) {
        console.warn(`Realtime notice (${tbl}):`, e.message);
      }
    }
  }

  console.log('6. Creating Storage Buckets & Policies...');
  const sb = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);
  for (const bucketSpec of [
    { name: 'property-images', public: true, allowedMimeTypes: ['image/webp', 'image/jpeg', 'image/png'], limit: 3145728 },
    { name: 'master-plans', public: true, allowedMimeTypes: ['application/pdf', 'image/webp', 'image/png'], limit: 52428800 },
    { name: 'payment-proofs', public: false, allowedMimeTypes: ['image/webp', 'image/jpeg', 'image/png'], limit: 3145728 },
  ]) {
    const { data: buckets } = await sb.storage.listBuckets();
    if (!buckets?.some((b) => b.name === bucketSpec.name)) {
      const { error } = await sb.storage.createBucket(bucketSpec.name, {
        public: bucketSpec.public,
        fileSizeLimit: bucketSpec.limit,
        allowedMimeTypes: bucketSpec.allowedMimeTypes,
      });
      if (error) console.warn(`Bucket ${bucketSpec.name} notice:`, error.message);
      else console.log(`Created bucket: ${bucketSpec.name}`);
    }
  }

  // Storage RLS policies: public read for property-images/master-plans; payment-proofs insert-only for anon; admin token required for admin writes/deletes/proof viewing
  await client.query(`
    DROP POLICY IF EXISTS "Public read storage objects" ON storage.objects;
    CREATE POLICY "Public read storage objects" ON storage.objects
      FOR SELECT USING (
        bucket_id IN ('property-images', 'master-plans')
        OR (bucket_id = 'payment-proofs' AND public.is_admin_request())
      );

    DROP POLICY IF EXISTS "Allow upload storage objects" ON storage.objects;
    CREATE POLICY "Allow upload storage objects" ON storage.objects
      FOR INSERT WITH CHECK (
        (bucket_id IN ('property-images', 'master-plans') AND public.is_admin_request())
        OR (bucket_id = 'payment-proofs')
      );

    DROP POLICY IF EXISTS "Allow update storage objects" ON storage.objects;
    CREATE POLICY "Allow update storage objects" ON storage.objects
      FOR UPDATE USING (
        bucket_id IN ('property-images', 'master-plans', 'payment-proofs') AND public.is_admin_request()
      );

    DROP POLICY IF EXISTS "Allow delete storage objects" ON storage.objects;
    CREATE POLICY "Allow delete storage objects" ON storage.objects
      FOR DELETE USING (
        bucket_id IN ('property-images', 'master-plans', 'payment-proofs') AND public.is_admin_request()
      );
  `);

  console.log('7. Seeding Property Bank initial data...');
  await client.query(
    `
    INSERT INTO public.site_settings (
      id, site_name, tagline, phones, whatsapp, email, address, office_hours,
      google_maps_url, google_review_url, facebook_url, zameen_url,
      bank_name, bank_account_title, bank_account_number,
      jazzcash_title, jazzcash_number, easypaisa_title, easypaisa_number,
      ga_measurement_id, admin_pin
    ) VALUES (
      'default',
      'Property Bank Real Estate Faisalabad',
      'Independent Property Consultancy — Since 2017. Specializing in Citi Housing, Samundri Rd, Faisalabad.',
      '+92 302 8658450',
      '923028658450',
      'asifsadiq123@gmail.com',
      'Citi Housing, Samundri Rd, A Faisalabad, 38000, Pakistan',
      'Open 24 hours (Sunday–Saturday)',
      'https://www.google.com/maps/search/?api=1&query=Property+Bank+Real+Estate+Faisalabad,+83JH%2BRX+Faisalabad,+Pakistan',
      'https://www.google.com/search?q=Property+Bank+Real+Estate+Faisalabad',
      'https://www.facebook.com/share/1ENorMXvuw/',
      'https://www.zameen.com/agents/Faisalabad/Property_Bank_And_Developer-204676/',
      'Meezan Bank / Allied Bank',
      'Property Bank Real Estate Faisalabad (Asif Sadiq)',
      'Confirm IBAN on WhatsApp +92 302 8658450',
      'Asif Sadiq',
      '+92 302 8658450',
      'Asif Sadiq',
      '+92 302 8658450',
      'G-72NXRBWXN9',
      $1
    )
    ON CONFLICT (id) DO NOTHING;
    `,
    [ADMIN_INITIAL_PASSWORD]
  );

  // Seed 4 Main Categories + 14 Nested Subcategories (Daraz-style hierarchy, no images on subcategories)
  const categories = [
    { id: 'cat-plots', name: 'Residential Plots', slug: 'plots', image_url: '/images/cat-plots.webp', show_in_top_categories: true, sort_order: 1 },
    { id: 'cat-homes', name: 'Houses & Villas', slug: 'homes', image_url: '/images/cat-homes.webp', show_in_top_categories: true, sort_order: 2 },
    { id: 'cat-commercial', name: 'Commercial & Shops', slug: 'commercial', image_url: '/images/cat-commercial.webp', show_in_top_categories: true, sort_order: 3 },
    { id: 'cat-flats', name: 'Flats & Apartments', slug: 'flats', image_url: '/images/cat-flats.webp', show_in_top_categories: true, sort_order: 4 },
  ];
  for (const c of categories) {
    await client.query(
      `INSERT INTO public.categories (id, name, slug, image_url, show_in_top_categories, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (id) DO UPDATE SET image_url = EXCLUDED.image_url;`,
      [c.id, c.name, c.slug, c.image_url, c.show_in_top_categories, c.sort_order]
    );
  }

  const subcategories = [
    { id: 'sub-plot-5m', category_id: 'cat-plots', parent: null, name: '5 Marla Plots', slug: '5-marla-plots', sort: 1 },
    { id: 'sub-plot-7m', category_id: 'cat-plots', parent: null, name: '7 Marla Plots', slug: '7-marla-plots', sort: 2 },
    { id: 'sub-plot-10m', category_id: 'cat-plots', parent: null, name: '10 Marla Plots', slug: '10-marla-plots', sort: 3 },
    { id: 'sub-plot-1k', category_id: 'cat-plots', parent: null, name: '1 Kanal & 2 Kanal Plots', slug: '1-kanal-plots', sort: 4 },
    { id: 'sub-plot-files', category_id: 'cat-plots', parent: null, name: 'Booking & Allotment Files', slug: 'plot-files', sort: 5 },
    { id: 'sub-plot-5m-samundri', category_id: 'cat-plots', parent: 'sub-plot-5m', name: 'Samundri Rd (Glow / Sports / E)', slug: '5-marla-samundri', sort: 1 },
    { id: 'sub-plot-5m-sargodha', category_id: 'cat-plots', parent: 'sub-plot-5m', name: 'Sargodha Rd Phase 1 (A-G)', slug: '5-marla-sargodha-p1', sort: 2 },
    { id: 'sub-home-5m', category_id: 'cat-homes', parent: null, name: '5 Marla Designer Houses', slug: '5-marla-houses', sort: 1 },
    { id: 'sub-home-10m', category_id: 'cat-homes', parent: null, name: '10 Marla Modern Houses', slug: '10-marla-houses', sort: 2 },
    { id: 'sub-home-1k', category_id: 'cat-homes', parent: null, name: '1 Kanal & 2 Kanal Villas', slug: '1-kanal-villas', sort: 3 },
    { id: 'sub-comm-4m', category_id: 'cat-commercial', parent: null, name: '4 & 5 Marla Commercial Plots', slug: 'commercial-plots', sort: 1 },
    { id: 'sub-comm-shops', category_id: 'cat-commercial', parent: null, name: 'Commercial Shops & Plazas', slug: 'commercial-shops', sort: 2 },
    { id: 'sub-flat-1bed', category_id: 'cat-flats', parent: null, name: '1 & 2 Bed Apartments', slug: 'luxury-apartments', sort: 1 },
    { id: 'sub-flat-pent', category_id: 'cat-flats', parent: null, name: 'Penthouses & Portions', slug: 'penthouses', sort: 2 },
  ];
  for (const s of subcategories) {
    await client.query(
      `INSERT INTO public.subcategories (id, category_id, parent_subcategory_id, name, slug, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT (id) DO NOTHING;`,
      [s.id, s.category_id, s.parent, s.name, s.slug, s.sort]
    );
  }

  // Seed 3 clean image-only banners
  const banners = [
    { id: 'banner-1', image_url: '/images/banner-gate-v2.webp', mobile_image_url: '/images/banner-gate-v2.webp', sort: 1 },
    { id: 'banner-2', image_url: '/images/banner-boulevard-v2.webp', mobile_image_url: '/images/banner-boulevard-v2.webp', sort: 2 },
    { id: 'banner-3', image_url: '/images/banner-colonnade-v2.webp', mobile_image_url: '/images/banner-colonnade-v2.webp', sort: 3 },
  ];
  for (const b of banners) {
    await client.query(
      `INSERT INTO public.hero_banners (id, image_url, mobile_image_url, is_active, sort_order)
       VALUES ($1, $2, $3, true, $4) ON CONFLICT (id) DO NOTHING;`,
      [b.id, b.image_url, b.mobile_image_url, b.sort]
    );
  }

  // Seed Societies / Master Plans
  await client.query(`
    INSERT INTO public.societies (
      id, name, slug, city, location, description, image_url, master_plan_image_url, is_featured, is_active
    ) VALUES
    (
      'soc-samundri',
      'Citi Housing Samundri Road (Phase 2 — Chak 234/RB)',
      'citi-housing-samundri-road-master-plan',
      'Faisalabad',
      'Samundri Road, Faisalabad',
      'Covers Blocks A, B, B Block Extension, C, D, E, Glow Park Block, Sports Arena Block, and Executive Block. Chak 234/RB listed Approved on FDA private schemes registry (2,157 plots).',
      '/images/real-gate.webp',
      '/images/real-gate.webp',
      true,
      true
    ),
    (
      'soc-phase1',
      'Citi Housing Phase 1 (Sargodha Road — Chak 4&5/JB)',
      'citi-housing-phase-1-sargodha-road-master-plan',
      'Faisalabad',
      'Sargodha Road, Faisalabad',
      'Established developed residential and commercial blocks A through G plus extensions. Chak 4&5/JB listed Approved on FDA registry (2,182 plots).',
      '/images/real-colonnade.webp',
      '/images/real-colonnade.webp',
      true,
      true
    )
    ON CONFLICT (id) DO NOTHING;
  `);

  // Seed 10 initial verified Property Bank properties (unique humanized SEO copy, zero duplicate boilerplate)
  const seedProps = [
    {
      id: 'pb-fsd-01',
      title: '5 Marla On-Ground Possession Plot in Glow Park Block Samundri Road',
      slug: '5-marla-plot-glow-park-block-citi-housing-samundri-road',
      purpose: 'buy',
      type: 'Plots',
      category_id: 'cat-plots',
      subcategory_id: 'sub-plot-5m-samundri',
      society_phase: 'Glow Park Block (B Block Ext, Samundri Rd)',
      block_name: 'Glow Park Block',
      plot_number: '',
      price: 4850000,
      location: 'Glow Park Block (B Block Extension), Citi Housing Samundri Road, Faisalabad',
      area_size: 5,
      area_unit: 'Marla',
      bedrooms: 0,
      bathrooms: 0,
      description:
        'Ready-to-build 5 Marla residential plot in Glow Park Block (also known locally as B Block Extension) on Citi Housing Samundri Road. Surrounded by inhabited double-storey homes, carpeted roads, underground electricity, and walking access to Glow Park and the sector mosque. Asking range sits near PKR 48.5 Lac on cash transfer; monthly society utility billing is PKR 1,000 while vacant (doubling to PKR 2,000 once constructed). Walk in at Office 11 AA Commercial or message 0302 8658450 for ground demarcation and NDC check.',
      features: ['Underground Electricity', 'Possession Ready', 'Near Glow Park', '24/7 Gated Security', 'Clear Registry / Allotment'],
      thumbnail_url: '/images/real-parkbelt.webp',
      images: ['/images/real-parkbelt.webp', '/images/real-marigold.webp', '/images/real-gate.webp'],
      possession_status: 'On-Ground Possession (Cash)',
      fda_status: 'Chak 234/RB Approved',
      is_featured: true,
      is_week_featured: true,
      is_flash_deal: true,
    },
    {
      id: 'pb-fsd-02',
      title: '5 Marla Residential Plot in Sports Arena Block Citi Housing Samundri Road',
      slug: '5-marla-plot-sports-arena-block-citi-housing-samundri-road',
      purpose: 'buy',
      type: 'Plots',
      category_id: 'cat-plots',
      subcategory_id: 'sub-plot-5m-samundri',
      society_phase: 'Sports Arena Block (Samundri Rd)',
      block_name: 'Sports Arena Block',
      plot_number: '',
      price: 4250000,
      location: 'Sports Arena Block, Citi Housing Samundri Road, Faisalabad',
      area_size: 5,
      area_unit: 'Marla',
      bedrooms: 0,
      bathrooms: 0,
      description:
        'Accessible 5 Marla plot opportunity in Sports Arena Block on Citi Housing Samundri Road — the Samundri Road sector currently under active development with a 2-year installment plan alongside paid-milestone resale transfers. Positioned near the upcoming cricket and recreational zone inside FDA-approved Chak 234/RB, Sports Arena lets buyers enter Samundri Road without full lump-sum cash upfront. Before paying biana, Asif Sadiq reviews paid challans and remaining balance directly on the society ledger at Office 11 AA Commercial (0302 8658450).',
      features: ['Underground Electricity', 'Wide Carpeted Road', 'Near Sports Complex', '24/7 Gated Security'],
      thumbnail_url: '/images/real-obelisk.webp',
      images: ['/images/real-obelisk.webp', '/images/real-boulevard.webp', '/images/real-gate.webp'],
      possession_status: 'Under Development (2-Yr Installment Plan)',
      fda_status: 'Chak 234/RB Approved',
      is_featured: true,
      is_week_featured: false,
      is_flash_deal: true,
    },
    {
      id: 'pb-fsd-03',
      title: '10 Marla Brand New Double-Storey House in Citi Housing Samundri Road Block A',
      slug: '10-marla-house-for-sale-citi-housing-samundri-road-block-a',
      purpose: 'buy',
      type: 'Homes',
      category_id: 'cat-homes',
      subcategory_id: 'sub-home-10m',
      society_phase: 'Samundri Road (Phase 2)',
      block_name: 'A Block',
      plot_number: '',
      price: 34500000,
      location: 'Block A, Citi Housing Samundri Road, Faisalabad',
      area_size: 10,
      area_unit: 'Marla',
      bedrooms: 4,
      bathrooms: 5,
      description:
        'Newly constructed 10 Marla double-storey family residence in settled Block A, Citi Housing Samundri Road. Designed with four spacious bedrooms with attached tiled bathrooms, dual fitted kitchens, sunlit TV lounges, servant quarter, and a wide two-car porch steps away from Main Commercial Market and neighborhood parks. Constructed 10 Marla houses carry PKR 3,000 monthly society utility charges. Property Bank inspects active electricity meter status, completion clearance, and NDC eligibility in person — book a private showing on 0302 8658450.',
      features: ['Sui Gas', 'Underground Electricity', '24/7 Gated Security', 'Near Grand Mosque', 'Possession Ready'],
      thumbnail_url: '/images/cat-homes.webp',
      images: ['/images/cat-homes.webp', '/images/real-promenade.webp', '/images/real-gate.webp'],
      possession_status: 'On-Ground Possession (Cash)',
      fda_status: 'Chak 234/RB Approved',
      is_featured: true,
      is_week_featured: false,
      is_flash_deal: true,
    },
    {
      id: 'pb-fsd-04',
      title: '5 Marla Designer House in Citi Housing Phase 1 Sargodha Road Block C',
      slug: '5-marla-house-citi-housing-phase-1-sargodha-road-block-c',
      purpose: 'buy',
      type: 'Homes',
      category_id: 'cat-homes',
      subcategory_id: 'sub-home-5m',
      society_phase: 'Phase 1 (Sargodha Road)',
      block_name: 'C Block',
      plot_number: '',
      price: 16500000,
      location: 'Block C, Citi Housing Phase 1 Sargodha Road, Faisalabad',
      area_size: 5,
      area_unit: 'Marla',
      bedrooms: 3,
      bathrooms: 4,
      description:
        'Move-in ready 5 Marla double-storey house in populated Block C, Citi Housing Phase 1 Sargodha Road (Chak 4&5/JB Approved), offering quick access to the M-4 Motorway interchange, Citi Grammar School, and neighborhood parks. Includes three bedrooms with modern baths, functional main kitchen, neat ceiling woodwork, and covered parking; built 5 Marla residences carry PKR 2,000 monthly maintenance fees. Overseas and local buyers can request an unedited WhatsApp walkthrough video and seller CNIC verification via 0302 8658450.',
      features: ['Sui Gas', 'Underground Electricity', 'Near Citi Grammar School', 'Possession Ready', 'Clear Registry / Allotment'],
      thumbnail_url: '/images/real-promenade.webp',
      images: ['/images/real-promenade.webp', '/images/cat-homes.webp', '/images/real-colonnade.webp'],
      possession_status: 'On-Ground Possession (Cash)',
      fda_status: 'Chak 4&5/JB Approved',
      is_featured: true,
      is_week_featured: false,
      is_flash_deal: true,
    },
    {
      id: 'pb-fsd-05',
      title: '10 Marla Executive Block Plot on Samundri Road Citi Housing Faisalabad',
      slug: '10-marla-executive-block-plot-citi-housing-samundri-road',
      purpose: 'buy',
      type: 'Plots',
      category_id: 'cat-plots',
      subcategory_id: 'sub-plot-10m',
      society_phase: 'Executive Block (Samundri Rd)',
      block_name: 'Executive Block',
      plot_number: '',
      price: 10800000,
      location: 'Executive Block, Citi Housing Samundri Road, Faisalabad',
      area_size: 10,
      area_unit: 'Marla',
      bedrooms: 0,
      bathrooms: 0,
      description:
        'Prime 10 Marla residential plot in Samundri Road Executive Block featuring wide carpeted avenues, underground electrification, and rapid custom villa development near Main Commercial Market. Ideal for immediate construction on full cash possession; vacant 10 Marla plots pay PKR 1,500 monthly society maintenance (PKR 3,000 once built). Visit our nearby Samundri Road office at 11 AA Commercial (Mon–Sat 11 AM–7 PM) or message 0302 8658450 for street location and corner comparisons.',
      features: ['Underground Electricity', 'Water Filtration', 'Sewerage Ready', 'Possession Ready'],
      thumbnail_url: '/images/real-boulevard.webp',
      images: ['/images/real-boulevard.webp', '/images/real-promenade.webp', '/images/real-gate.webp'],
      possession_status: 'On-Ground Possession (Cash)',
      fda_status: 'Chak 234/RB Approved',
      is_featured: true,
      is_week_featured: false,
      is_flash_deal: false,
    },
    {
      id: 'pb-fsd-06',
      title: '5 Marla Plot File in Phase 2 Sargodha Road Block BB Citi Housing',
      slug: '5-marla-file-phase-2-sargodha-road-block-bb-citi-housing',
      purpose: 'buy',
      type: 'Plots',
      category_id: 'cat-plots',
      subcategory_id: 'sub-plot-files',
      society_phase: 'Phase 2 (Sargodha Road)',
      block_name: 'BB Block',
      plot_number: '',
      price: 2550000,
      location: 'Block BB, Phase 2 Sargodha Road, Citi Housing Faisalabad',
      area_size: 5,
      area_unit: 'Marla',
      bedrooms: 0,
      bathrooms: 0,
      description:
        'Budget-entry 5 Marla plot file in Block BB, Phase 2 Sargodha Road — note that AA–EE files are developing-sector files suited to longer holding horizons, NOT immediate possession plots on Samundri Road. Important regulatory disclosure: on the live fda.gov.pk registry, Citi Housing Phase-II Chak 4/JB appears Under Process (whereas Samundri Road Chak 234/RB and Phase 1 Chak 4&5/JB are Approved). Confirm printed ledger installments and biometric file transfer terms on 0302 8658450 before token.',
      features: ['Ledger Verification Included', 'Direct Transfer Support'],
      thumbnail_url: '/images/real-garden.webp',
      images: ['/images/real-garden.webp', '/images/real-colonnade.webp'],
      possession_status: 'File / Developing Ledger',
      fda_status: 'Chak 4/JB Under Process',
      is_featured: true,
      is_week_featured: false,
      is_flash_deal: false,
    },
    {
      id: 'pb-fsd-07',
      title: '1 Kanal Park-Facing Plot in Citi Housing Phase 1 Sargodha Road Block A',
      slug: '1-kanal-park-facing-plot-phase-1-sargodha-road-block-a',
      purpose: 'buy',
      type: 'Plots',
      category_id: 'cat-plots',
      subcategory_id: 'sub-plot-1k',
      society_phase: 'Phase 1 (Sargodha Road)',
      block_name: 'A Block',
      plot_number: '',
      price: 23500000,
      location: 'Block A, Phase 1 Sargodha Road, Citi Housing Faisalabad',
      area_size: 1,
      area_unit: 'Kanal',
      bedrooms: 0,
      bathrooms: 0,
      description:
        'Prestigious 1 Kanal park-facing residential plot in Block A, Citi Housing Phase 1 Sargodha Road (Chak 4&5/JB Approved), surrounded by occupied luxury bungalows and mature green belts. Immediate possession on cash transfer enables custom architect construction right away; standard society billing is PKR 2,500 monthly while vacant (PKR 5,000 once constructed). Property Bank handles demarcation inspection, NDC clearance, and pay-order settlement cleanly — reach Asif Sadiq 24/7 on 0302 8658450.',
      features: ['Park Facing', 'Sui Gas', 'Underground Electricity', 'Possession Ready', 'Clear Registry / Allotment'],
      thumbnail_url: '/images/real-colonnade.webp',
      images: ['/images/real-colonnade.webp', '/images/real-parkbelt.webp', '/images/real-gate.webp'],
      possession_status: 'On-Ground Possession (Cash)',
      fda_status: 'Chak 4&5/JB Approved',
      is_featured: true,
      is_week_featured: false,
      is_flash_deal: false,
    },
    {
      id: 'pb-fsd-08',
      title: '4 Marla Commercial Plot in Main Commercial Market Samundri Road',
      slug: '4-marla-commercial-plot-samundri-road-citi-housing-faisalabad',
      purpose: 'buy',
      type: 'Commercial',
      category_id: 'cat-commercial',
      subcategory_id: 'sub-comm-4m',
      society_phase: 'Samundri Road (Phase 2)',
      block_name: 'Main Commercial Market',
      plot_number: '',
      price: 7800000,
      location: 'Main Commercial Market, Citi Housing Samundri Road, Faisalabad',
      area_size: 4,
      area_unit: 'Marla',
      bedrooms: 0,
      bathrooms: 0,
      description:
        'Well-positioned 4 Marla commercial plot inside Main Commercial Market on Citi Housing Samundri Road — the active retail, banking, clinic, and office hub serving Blocks A–F, Glow Park, Executive, and Sports Arena (and home to Property Bank at Office 11 AA Commercial). Because commercial rates vary sharply between main road fronts and inner market streets, confirm exact plaza by-laws, FAR limits, and live owner demand directly at our Samundri Road office or via WhatsApp 0302 8658450.',
      features: ['Main Boulevard', 'Commercial Zone', '24/7 Gated Security', 'Underground Electricity'],
      thumbnail_url: '/images/cat-commercial.webp',
      images: ['/images/cat-commercial.webp', '/images/real-gate.webp', '/images/real-boulevard.webp'],
      possession_status: 'On-Ground Possession (Cash)',
      fda_status: 'Chak 234/RB Approved',
      is_featured: true,
      is_week_featured: false,
      is_flash_deal: false,
    },
    {
      id: 'pb-fsd-09',
      title: '5 Marla Double-Storey House for Rent in Citi Housing Samundri Road',
      slug: '5-marla-house-for-rent-citi-housing-samundri-road',
      purpose: 'rent',
      type: 'Homes',
      category_id: 'cat-homes',
      subcategory_id: 'sub-home-5m',
      society_phase: 'Samundri Road (Phase 2)',
      block_name: 'B Block',
      plot_number: '',
      price: 85000,
      location: 'Block B, Citi Housing Samundri Road, Faisalabad',
      area_size: 5,
      area_unit: 'Marla',
      bedrooms: 3,
      bathrooms: 3,
      description:
        'Well-maintained 5 Marla double-storey family house for rent in Block B, Citi Housing Samundri Road at PKR 85,000/month asking rent. Features three bedrooms with attached baths, modern kitchen, bright drawing/dining lounge, and covered car porch inside a gated, underground-electrified street walking distance from parks and Main Commercial Market. Note PKR 2,000 monthly built-home society utility charge applies; confirm security deposit and 11-month lease terms on WhatsApp 0302 8658450.',
      features: ['24/7 Gated Security', 'Underground Electricity', 'Near Grand Mosque', 'Near Citi Medicare'],
      thumbnail_url: '/images/real-marigold.webp',
      images: ['/images/real-marigold.webp', '/images/cat-homes.webp'],
      possession_status: 'Rental Ready (Active Utilities)',
      fda_status: 'Chak 234/RB Approved',
      is_featured: false,
      is_week_featured: false,
      is_flash_deal: false,
    },
    {
      id: 'pb-fsd-10',
      title: '2 Bed Modern Apartment for Sale in Citi Housing Phase 1 Commercial Zone',
      slug: '2-bed-apartment-citi-housing-faisalabad',
      purpose: 'buy',
      type: 'Flats',
      category_id: 'cat-flats',
      subcategory_id: 'sub-flat-1bed',
      society_phase: 'Phase 1 (Sargodha Road)',
      block_name: 'Main Boulevard',
      plot_number: '',
      price: 14500000,
      location: 'Main Boulevard Commercial Zone, Citi Housing Phase 1 Sargodha Road, Faisalabad',
      area_size: 1150,
      area_unit: 'Sq. Ft',
      bedrooms: 2,
      bathrooms: 2,
      description:
        'Modern 1,150 Sq. Ft two-bedroom apartment mandate near the Citi Housing Phase 1 Sargodha Road commercial hub (Chak 4&5/JB Approved), suited to small families, overseas lock-and-leave buyers, and yield-focused investors. Offers two bedrooms with attached bathrooms, open living lounge, elevator access, standby power backup, dedicated parking, and 24/7 gated security steps from groceries and medical clinics. Confirm exact floor level, builder completion status, and transfer fees on WhatsApp 0302 8658450.',
      features: ['24/7 Gated Security', 'CCTV Surveillance', 'Underground Electricity', 'Commercial Zone'],
      thumbnail_url: '/images/cat-flats.webp',
      images: ['/images/cat-flats.webp', '/images/real-boulevard.webp', '/images/real-gate.webp'],
      possession_status: 'Ready / Verify Floor & Allotment',
      fda_status: 'Chak 4&5/JB Approved',
      is_featured: false,
      is_week_featured: false,
      is_flash_deal: false,
    },
  ];

  for (const p of seedProps) {
    await client.query(
      `INSERT INTO public.properties (
        id, title, slug, purpose, type, category_id, subcategory_id, society_phase, block_name,
        price, location, area_size, area_unit, bedrooms, bathrooms, description,
        features, thumbnail_url, images, possession_status, fda_status,
        is_featured, is_week_featured, is_flash_deal, is_active,
        agent_name, agent_phone, agent_whatsapp
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24,true,
        'Property Bank Real Estate','03028658450','923028658450'
      ) ON CONFLICT (id) DO NOTHING;`,
      [
        p.id, p.title, p.slug, p.purpose, p.type, p.category_id, p.subcategory_id,
        p.society_phase, p.block_name, p.price, p.location, p.area_size, p.area_unit,
        p.bedrooms, p.bathrooms, p.description, JSON.stringify(p.features),
        p.thumbnail_url, JSON.stringify(p.images), p.possession_status, p.fda_status,
        p.is_featured, p.is_week_featured, p.is_flash_deal,
      ]
    );
  }

  // Seed 3 sample CRM Inventory plots for Property Bank Samundri Rd office
  await client.query(`
    INSERT INTO public.crm_inventory (
      id, plot_number, block, society_phase, category, size_value, size_unit,
      road_width, plot_features, demand_price, rate_per_marla, deal_type, status, notes
    ) VALUES
    ('inv-pb-1', '142', 'Glow Park Block', 'Samundri Road (Phase 2)', 'Residential Plot', 5, 'Marla', '40 ft', 'Near Park', 4850000, 970000, 'Direct Owner', 'Available', 'Confirm transfer dues before token'),
    ('inv-pb-2', '78', 'Sports Arena Block', 'Samundri Road (Phase 2)', 'Residential Plot', 5, 'Marla', '40 ft', 'Level Plot', 4250000, 850000, 'Company File', 'Available', 'Structured installment / cash option'),
    ('inv-pb-3', '24', 'A Executive Block', 'Samundri Road (Phase 2)', 'Residential Plot', 10, 'Marla', '50 ft', 'Corner / Boulevard Approach', 10800000, 1080000, 'Direct Owner', 'Available', 'Possession ready')
    ON CONFLICT (id) DO NOTHING;
  `);

  await client.end();
  console.log('ALL DATABASE TABLES, PERMISSIONS, BUCKETS, AND SEED DATA READY!');
}

setup().catch((err) => {
  console.error('Database setup failed:', err);
  process.exit(1);
});
