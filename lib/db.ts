import { dbClient, getAdminStorageClient } from './supabase';
import { BUSINESS_IDENTITY } from './constants';
import { expandHinglishQuery, slugify } from './utils';
import {
  Property,
  Category,
  Subcategory,
  Society,
  HeroBanner,
  Inquiry,
  PropertyAlert,
  SiteSettings,
  PropertyFilter,
  CrmInventoryItem,
} from './types';

export const PAGE_SIZE = 8;

export const DB_EVENTS = {
  PROPERTIES_UPDATED: 'pb_properties_updated',
  CATEGORIES_UPDATED: 'pb_categories_updated',
  BANNERS_UPDATED: 'pb_banners_updated',
  SETTINGS_UPDATED: 'pb_settings_updated',
  INQUIRIES_UPDATED: 'pb_inquiries_updated',
  SOCIETIES_UPDATED: 'pb_societies_updated',
  CRM_INVENTORY_UPDATED: 'pb_crm_inventory_updated',
  ALERTS_UPDATED: 'pb_alerts_updated',
};

const MEM_TTL_MS = 60_000;
const clientMemoryCache = new Map<string, { ts: number; data: unknown }>();
const inflightRequests = new Map<string, Promise<unknown>>();

export function invalidateCatalogMemoryCache(prefix?: string) {
  if (!prefix) {
    clientMemoryCache.clear();
    return;
  }
  Array.from(clientMemoryCache.keys()).forEach((k) => {
    if (k.startsWith(prefix)) clientMemoryCache.delete(k);
  });
}

async function cachedClientFetch<T>(key: string, fetcher: () => Promise<T>, bypassCache = false): Promise<T> {
  if (typeof window === 'undefined') {
    return fetcher();
  }
  const now = Date.now();
  if (!bypassCache) {
    const cached = clientMemoryCache.get(key);
    if (cached && now - cached.ts < MEM_TTL_MS) {
      return cached.data as T;
    }
  }
  const existing = inflightRequests.get(key);
  if (existing) {
    return existing as Promise<T>;
  }
  const promise = fetcher()
    .then((res) => {
      clientMemoryCache.set(key, { ts: Date.now(), data: res });
      return res;
    })
    .finally(() => {
      inflightRequests.delete(key);
    });
  inflightRequests.set(key, promise);
  return promise;
}

export function dispatchDbEvent(eventName: string, skipBroadcast = false) {
  if (typeof window !== 'undefined') {
    invalidateCatalogMemoryCache();
    window.dispatchEvent(new Event(eventName));
    if (!skipBroadcast && 'BroadcastChannel' in window) {
      try {
        const ch = new BroadcastChannel('pb_catalog_sync');
        ch.postMessage({ eventName });
        ch.close();
      } catch {}
    }
  }
}

const ADMIN_TOKEN_KEY = 'pb_admin_session_token';

export function getAdminSessionToken(): string {
  if (typeof window === 'undefined') return '';
  try {
    return sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setAdminSessionToken(token: string) {
  if (typeof window === 'undefined') return;
  try {
    if (token) sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
    else sessionStorage.removeItem(ADMIN_TOKEN_KEY);
  } catch {}
}

// Lean column projections - NEVER use SELECT *
const PROPERTY_LIST_FIELDS =
  'id, title, slug, purpose, type, category_id, subcategory_id, society_phase, block_name, price, price_prefix, city, location, area_size, area_unit, bedrooms, bathrooms, features, thumbnail_url, possession_status, fda_status, is_featured, is_week_featured, is_flash_deal, is_active, created_at';

const PROPERTY_DETAIL_FIELDS =
  'id, title, slug, purpose, type, category_id, subcategory_id, society_phase, block_name, plot_number, price, price_prefix, city, location, area_size, area_unit, bedrooms, bathrooms, description, features, thumbnail_url, images, youtube_url, map_url, possession_status, fda_status, is_featured, is_week_featured, is_flash_deal, is_active, agent_name, agent_phone, agent_whatsapp, created_at, updated_at';

const SETTINGS_PUBLIC_FIELDS =
  'id, site_name, tagline, phones, whatsapp, email, address, office_hours, google_maps_url, google_review_url, facebook_url, zameen_url, bank_name, bank_account_title, bank_account_number, jazzcash_title, jazzcash_number, easypaisa_title, easypaisa_number, ga_measurement_id, gsc_verification_code, updated_at';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: 'default',
  site_name: BUSINESS_IDENTITY.brandName,
  tagline: BUSINESS_IDENTITY.disclaimer,
  phones: BUSINESS_IDENTITY.phoneDisplay,
  whatsapp: BUSINESS_IDENTITY.whatsappNumber,
  email: BUSINESS_IDENTITY.email,
  address: BUSINESS_IDENTITY.address,
  office_hours: BUSINESS_IDENTITY.officeHours,
  google_maps_url: BUSINESS_IDENTITY.googleMapsUrl,
  google_review_url: BUSINESS_IDENTITY.googleReviewUrl,
  facebook_url: BUSINESS_IDENTITY.facebookUrl,
  zameen_url: BUSINESS_IDENTITY.zameenUrl,
  bank_name: 'Meezan Bank / Allied Bank',
  bank_account_title: 'Property Bank Real Estate Faisalabad (Asif Sadiq)',
  bank_account_number: 'Confirm IBAN on WhatsApp +92 302 8658450',
  jazzcash_title: 'Asif Sadiq',
  jazzcash_number: '+92 302 8658450',
  easypaisa_title: 'Asif Sadiq',
  easypaisa_number: '+92 302 8658450',
  ga_measurement_id: BUSINESS_IDENTITY.gaMeasurementId,
  gsc_verification_code: '',
};

export function extractStoragePath(url?: string, bucketName = 'property-images'): string | null {
  if (!url || typeof url !== 'string') return null;
  for (const kind of ['public', 'sign', 'authenticated']) {
    const marker = `/storage/v1/object/${kind}/${bucketName}/`;
    const idx = url.indexOf(marker);
    if (idx !== -1) {
      return decodeURIComponent(url.substring(idx + marker.length).split('?')[0]);
    }
  }
  return null;
}

async function cleanupStorageUrls(urls: (string | undefined)[], bucket: 'property-images' | 'master-plans' | 'payment-proofs') {
  const paths = urls
    .map((u) => extractStoragePath(u, bucket))
    .filter((p): p is string => Boolean(p));
  if (paths.length === 0) return;
  try {
    const adminClient = getAdminStorageClient(getAdminSessionToken());
    await adminClient.storage.from(bucket).remove(Array.from(new Set(paths)));
  } catch (err) {
    console.warn('Storage cleanup note:', err);
  }
}

export async function getAdminPaymentProofSignedUrl(urlOrPath: string): Promise<string> {
  const path = extractStoragePath(urlOrPath, 'payment-proofs');
  if (!path) return urlOrPath;
  const adminClient = getAdminStorageClient(getAdminSessionToken());
  const { data, error } = await adminClient.storage.from('payment-proofs').createSignedUrl(path, 3600);
  if (error || !data?.signedUrl) {
    throw new Error(error?.message || 'Unable to generate secure payment proof link');
  }
  return data.signedUrl;
}

/* =========================================================================
   PUBLIC CATALOG QUERIES (100% Live Cloud DB - ZERO localStorage)
   ========================================================================= */

export async function getProperties(filter: PropertyFilter = {}): Promise<{
  data: Property[];
  total: number;
  page: number;
  totalPages: number;
}> {
  const page = filter.page && filter.page > 0 ? filter.page : 1;
  const limit = filter.limit || PAGE_SIZE;
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  try {
    let query = dbClient
      .from('properties')
      .select(PROPERTY_LIST_FIELDS, { count: 'exact' })
      .eq('is_active', true);

    if (filter.purpose) query = query.eq('purpose', filter.purpose);
    if (filter.type) query = query.eq('type', filter.type);
    if (filter.city && filter.city !== 'All Cities') query = query.ilike('city', `%${filter.city}%`);
    if (filter.society_phase && filter.society_phase !== 'All Phases') {
      const safePhase = filter.society_phase.replace(/[%_,]/g, '').trim();
      if (/^samundri(\s+road(\s*\(phase\s*2\))?)?$/i.test(safePhase)) {
        query = query.or('society_phase.ilike.%Samundri%,location.ilike.%Samundri%');
      } else {
        query = query.ilike('society_phase', `%${safePhase}%`);
      }
    }
    if (filter.block_name && filter.block_name !== 'All Blocks') {
      const safeBlock = filter.block_name.replace(/[%_,()."']/g, '').trim();
      const shortLetter = safeBlock.replace(/\s+Block$/i, '').trim();
      if (/^[A-G]{1,2}$/i.test(shortLetter)) {
        // Exact block match so "B Block" NEVER falsely matches "Block BB" or "B Block Extension"
        query = query.or(
          `block_name.eq."${safeBlock}",block_name.ilike."${shortLetter} Block",block_name.ilike."Block ${shortLetter}",location.ilike."Block ${shortLetter},%",location.ilike."${shortLetter} Block,%"`
        );
      } else if (/glow park|b block ext/i.test(safeBlock)) {
        query = query.or(
          `block_name.ilike."%Glow Park%",block_name.ilike."%B Block Ext%",location.ilike."%Glow Park%",location.ilike."%B Block Ext%"`
        );
      } else {
        query = query.or(`block_name.ilike."%${safeBlock}%",location.ilike."%${safeBlock}%"`);
      }
    }
    if (filter.category_id) query = query.eq('category_id', filter.category_id);
    if (filter.subcategory_id) query = query.eq('subcategory_id', filter.subcategory_id);
    if (filter.area_size !== undefined && filter.area_size > 0) query = query.eq('area_size', filter.area_size);
    if (filter.minPrice !== undefined && filter.minPrice > 0) query = query.gte('price', filter.minPrice);
    if (filter.maxPrice !== undefined && filter.maxPrice > 0) query = query.lte('price', filter.maxPrice);
    if (filter.bedrooms !== undefined && filter.bedrooms > 0) query = query.gte('bedrooms', filter.bedrooms);
    if (filter.is_featured !== undefined) query = query.eq('is_featured', filter.is_featured);
    if (filter.is_week_featured !== undefined) query = query.eq('is_week_featured', filter.is_week_featured);
    if (filter.is_flash_deal !== undefined) query = query.eq('is_flash_deal', filter.is_flash_deal);

    if (filter.searchQuery && filter.searchQuery.trim()) {
      const terms = expandHinglishQuery(filter.searchQuery).slice(0, 5);
      const orClauses = terms
        .map((t) => {
          const safe = t.replace(/[%_,()."']/g, ' ').replace(/\s+/g, ' ').trim();
          if (!safe) return '';
          return `title.ilike."%${safe}%",location.ilike."%${safe}%",block_name.ilike."%${safe}%",society_phase.ilike."%${safe}%",type.ilike."%${safe}%"`;
        })
        .filter(Boolean)
        .join(',');
      if (orClauses) query = query.or(orClauses);
    }

    query = query
      .order('is_featured', { ascending: false })
      .order('created_at', { ascending: false })
      .range(from, to);

    const { data, count, error } = await query;
    if (error) throw error;

    const total = count || 0;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    return {
      data: (data as Property[]) || [],
      total,
      page,
      totalPages,
    };
  } catch (err) {
    console.warn('Properties query error:', err);
    return { data: [], total: 0, page: 1, totalPages: 1 };
  }
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  try {
    const { data, error } = await dbClient
      .from('properties')
      .select(PROPERTY_DETAIL_FIELDS)
      .eq('slug', slug)
      .maybeSingle();
    if (error) throw error;
    return (data as Property) || null;
  } catch (err) {
    console.warn('Property lookup failed:', err);
    return null;
  }
}

export async function getPropertyById(id: string): Promise<Property | null> {
  try {
    const { data, error } = await dbClient
      .from('properties')
      .select(PROPERTY_DETAIL_FIELDS)
      .eq('id', id)
      .maybeSingle();
    if (error) throw error;
    return (data as Property) || null;
  } catch {
    return null;
  }
}

export async function getAllPropertySlugsBuildSafe(limit = 500, timeoutMs = 2500): Promise<string[]> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const { data, error } = await dbClient
      .from('properties')
      .select('slug')
      .eq('is_active', true)
      .order('updated_at', { ascending: false })
      .limit(limit)
      .abortSignal(controller.signal);
    clearTimeout(timer);
    if (error || !data) return [];
    return data.map((r) => r.slug).filter(Boolean);
  } catch {
    return [];
  }
}

export async function getAllPropertySitemapEntries(
  limit = 500,
  timeoutMs = 2500
): Promise<{ slug: string; updated_at?: string; created_at?: string }[]> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const { data, error } = await dbClient
      .from('properties')
      .select('slug, updated_at, created_at')
      .eq('is_active', true)
      .order('updated_at', { ascending: false })
      .limit(limit)
      .abortSignal(controller.signal);
    clearTimeout(timer);
    if (error || !data) return [];
    return data.filter((r) => Boolean(r.slug));
  } catch {
    return [];
  }
}

export async function getCategories(onlyTop = false): Promise<Category[]> {
  return cachedClientFetch(`categories:${onlyTop ? 'top' : 'all'}`, async () => {
    try {
      let q = dbClient
        .from('categories')
        .select('id, name, slug, image_url, show_in_top_categories, sort_order')
        .order('sort_order', { ascending: true });
      if (onlyTop) q = q.eq('show_in_top_categories', true);
      const { data, error } = await q;
      if (error) throw error;
      return (data as Category[]) || [];
    } catch {
      return [];
    }
  });
}

export async function getSubcategories(categoryId?: string): Promise<Subcategory[]> {
  return cachedClientFetch(`subcategories:${categoryId || 'all'}`, async () => {
    try {
      let q = dbClient
        .from('subcategories')
        .select('id, category_id, parent_subcategory_id, name, slug, sort_order')
        .order('sort_order', { ascending: true });
      if (categoryId) q = q.eq('category_id', categoryId);
      const { data, error } = await q;
      if (error) throw error;
      return (data as Subcategory[]) || [];
    } catch {
      return [];
    }
  });
}

export async function getHeroBanners(): Promise<HeroBanner[]> {
  return cachedClientFetch('hero_banners', async () => {
    try {
      const { data, error } = await dbClient
        .from('hero_banners')
        .select('id, image_url, mobile_image_url, is_active, sort_order')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });
      if (error) throw error;
      return (data as HeroBanner[]) || [];
    } catch {
      return [];
    }
  });
}

export async function getSocieties(onlyActive = true): Promise<Society[]> {
  return cachedClientFetch(`societies:${onlyActive ? 'active' : 'all'}`, async () => {
    try {
      let q = dbClient
        .from('societies')
        .select('id, name, slug, city, location, description, image_url, master_plan_pdf_url, master_plan_image_url, is_featured, is_active, created_at')
        .order('is_featured', { ascending: false });
      if (onlyActive) q = q.eq('is_active', true);
      const { data, error } = await q;
      if (error) throw error;
      return (data as Society[]) || [];
    } catch {
      return [];
    }
  });
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return cachedClientFetch('site_settings', async () => {
    try {
      const { data, error } = await dbClient
        .from('site_settings')
        .select(SETTINGS_PUBLIC_FIELDS)
        .eq('id', 'default')
        .maybeSingle();
      if (error || !data) return DEFAULT_SITE_SETTINGS;
      const row = data as SiteSettings;
      // Upgrade pre-GMB legacy seeded strings transparently to exact live GBP NAP & GA4 ID
      const isLegacyName = row.site_name === 'Property Bank Real Estate';
      const isLegacyPhone = row.phones === '03028658450';
      const isLegacyAddr =
        typeof row.address === 'string' && row.address.startsWith('Office 11 AA Commercial');
      const isLegacyHours =
        typeof row.office_hours === 'string' && row.office_hours.includes('11:00 AM');
      const isLegacyMap =
        typeof row.google_maps_url === 'string' &&
        row.google_maps_url.includes('Property+Bank+Real+Estate+Citi+Housing+Samundri+Road+Faisalabad');

      return {
        ...DEFAULT_SITE_SETTINGS,
        ...row,
        site_name: isLegacyName || !row.site_name ? DEFAULT_SITE_SETTINGS.site_name : row.site_name,
        phones: isLegacyPhone || !row.phones ? DEFAULT_SITE_SETTINGS.phones : row.phones,
        address: isLegacyAddr || !row.address ? DEFAULT_SITE_SETTINGS.address : row.address,
        office_hours:
          isLegacyHours || !row.office_hours ? DEFAULT_SITE_SETTINGS.office_hours : row.office_hours,
        google_maps_url:
          isLegacyMap || !row.google_maps_url ? DEFAULT_SITE_SETTINGS.google_maps_url : row.google_maps_url,
        ga_measurement_id: row.ga_measurement_id?.trim() || DEFAULT_SITE_SETTINGS.ga_measurement_id,
      };
    } catch {
      return DEFAULT_SITE_SETTINGS;
    }
  });
}

export async function getHomeInitialData(): Promise<{
  banners: HeroBanner[];
  categories: Category[];
  latestProperties: Property[];
  flashDeals: Property[];
  weekPick: Property | null;
  settings: SiteSettings;
}> {
  return cachedClientFetch('home_bundle', async () => {
    const [banners, categories, catalogRes, settings] = await Promise.all([
      getHeroBanners(),
      getCategories(true),
      getProperties({ limit: 24 }),
      getSiteSettings(),
    ]);
    const allProps = catalogRes.data;
    const latestProperties = allProps.slice(0, 8);
    const flashDeals = allProps.filter((p) => p.is_flash_deal).slice(0, 4);
    const weekPick = allProps.find((p) => p.is_week_featured) || allProps[0] || null;
    return {
      banners,
      categories,
      latestProperties,
      flashDeals,
      weekPick,
      settings,
    };
  });
}

/* =========================================================================
   PUBLIC LEADS, REQUIREMENT FORM, BOOKING PROOFS & PROPERTY ALERTS
   ========================================================================= */

export async function submitInquiry(inquiry: Partial<Inquiry>): Promise<Inquiry> {
  const id = `inq-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
  const payload: Inquiry = {
    id,
    name: inquiry.name || 'Client',
    phone: inquiry.phone || '',
    email: inquiry.email || '',
    message: inquiry.message || '',
    property_id: inquiry.property_id || '',
    property_title: inquiry.property_title || '',
    status: inquiry.status || 'New',
    type: inquiry.type || 'Direct Inquiry',
    listing_data: inquiry.listing_data || undefined,
    payment_method: inquiry.payment_method || '',
    payment_proof_url: inquiry.payment_proof_url || '',
    payment_amount: Number(inquiry.payment_amount) || 0,
    crm_stage: inquiry.crm_stage || 'New',
    follow_up_date: inquiry.follow_up_date || '',
    budget: inquiry.budget || '',
    preferred_block: inquiry.preferred_block || '',
    preferred_size: inquiry.preferred_size || '',
    crm_notes: inquiry.crm_notes || '',
    created_at: new Date().toISOString(),
  };

  const { error } = await dbClient.from('inquiries').insert(payload);
  if (error) {
    console.error('Inquiry submission failed:', error.message);
    throw new Error('Could not save your inquiry. Please contact us on WhatsApp.');
  }
  dispatchDbEvent(DB_EVENTS.INQUIRIES_UPDATED);
  return payload;
}

export async function submitPropertyAlert(alert: Partial<PropertyAlert>): Promise<PropertyAlert> {
  const id = `alert-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
  const payload: PropertyAlert = {
    id,
    name: alert.name || 'Subscriber',
    phone: alert.phone || '',
    email: alert.email || '',
    preferred_purpose: alert.preferred_purpose || 'buy',
    preferred_type: alert.preferred_type || 'Plots',
    preferred_size: alert.preferred_size || '5 Marla',
    preferred_block: alert.preferred_block || 'Any',
    max_budget: alert.max_budget || '',
    is_active: true,
    created_at: new Date().toISOString(),
  };

  const { error } = await dbClient.from('property_alerts').insert(payload);
  if (error) {
    throw new Error('Could not activate alert subscription. Please try WhatsApp directly.');
  }
  dispatchDbEvent(DB_EVENTS.ALERTS_UPDATED);
  return payload;
}

/* =========================================================================
   REALTIME SUBSCRIPTION FOR INSTANT CROSS-ACCOUNT SYNC
   ========================================================================= */

export function subscribeToLiveCatalogUpdates(onUpdate: () => void): () => void {
  const channel = dbClient
    .channel('pb-live-sync')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'properties' }, () => {
      dispatchDbEvent(DB_EVENTS.PROPERTIES_UPDATED, true);
      onUpdate();
    })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'categories' }, () => {
      dispatchDbEvent(DB_EVENTS.CATEGORIES_UPDATED, true);
      onUpdate();
    })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'subcategories' }, () => {
      dispatchDbEvent(DB_EVENTS.CATEGORIES_UPDATED, true);
      onUpdate();
    })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'hero_banners' }, () => {
      dispatchDbEvent(DB_EVENTS.BANNERS_UPDATED, true);
      onUpdate();
    })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'societies' }, () => {
      dispatchDbEvent(DB_EVENTS.SOCIETIES_UPDATED, true);
      onUpdate();
    })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'site_settings' }, () => {
      dispatchDbEvent(DB_EVENTS.SETTINGS_UPDATED, true);
      onUpdate();
    })
    .subscribe();

  return () => {
    dbClient.removeChannel(channel);
  };
}

/* =========================================================================
   SECURE ADMIN RPC OPERATIONS
   ========================================================================= */

export async function verifyAdminPassword(
  password: string
): Promise<{ valid: boolean; token: string; locked?: boolean }> {
  const { data, error } = await dbClient.rpc('verify_admin_pin', { p_pin: password.trim() });
  if (error || !data) return { valid: false, token: '', locked: false };
  const valid = Boolean(data.valid);
  const locked = Boolean(data.locked);
  const token = String(data.token || '');
  if (valid && token) setAdminSessionToken(token);
  return { valid, token, locked };
}

export async function adminLogout(): Promise<void> {
  const token = getAdminSessionToken();
  setAdminSessionToken('');
  if (!token) return;
  try {
    await dbClient.rpc('admin_logout', { p_token: token });
  } catch {}
}

export async function checkAdminSessionValid(): Promise<boolean> {
  const token = getAdminSessionToken();
  if (!token) return false;
  const { data, error } = await dbClient.rpc('validate_admin_token', { p_token: token });
  if (error || !data) {
    setAdminSessionToken('');
    return false;
  }
  return Boolean(data);
}

export async function adminLoadDashboardBundle(): Promise<{
  properties: Property[];
  categories: Category[];
  subcategories: Subcategory[];
  banners: HeroBanner[];
  societies: Society[];
  inquiries: Inquiry[];
  crm_inventory: CrmInventoryItem[];
  alerts: PropertyAlert[];
  settings: SiteSettings;
}> {
  const token = getAdminSessionToken();
  const { data, error } = await dbClient.rpc('admin_get_bundle', { p_token: token });
  if (error) throw new Error(error.message || 'Session expired');
  return {
    properties: (data?.properties as Property[]) || [],
    categories: (data?.categories as Category[]) || [],
    subcategories: (data?.subcategories as Subcategory[]) || [],
    banners: (data?.banners as HeroBanner[]) || [],
    societies: (data?.societies as Society[]) || [],
    inquiries: (data?.inquiries as Inquiry[]) || [],
    crm_inventory: (data?.crm_inventory as CrmInventoryItem[]) || [],
    alerts: (data?.alerts as PropertyAlert[]) || [],
    settings: { ...DEFAULT_SITE_SETTINGS, ...(data?.settings || {}) },
  };
}

async function ensureUniqueSlug(table: 'properties' | 'categories' | 'societies', rawSlug: string, currentId?: string): Promise<string> {
  const base = slugify(rawSlug || '') || `${table.slice(0, 4)}-${Date.now().toString().slice(-6)}`;
  try {
    const { data } = await dbClient.from(table).select('id').eq('slug', base).maybeSingle();
    if (data && data.id !== currentId) {
      return `${base}-${Date.now().toString().slice(-4)}`;
    }
  } catch {}
  return base;
}

export async function adminSaveProperty(property: Partial<Property>): Promise<Property> {
  const token = getAdminSessionToken();
  const safeSlug = await ensureUniqueSlug('properties', property.slug || property.title || 'property', property.id);
  const payload = { ...property, slug: safeSlug };
  const { data, error } = await dbClient.rpc('admin_upsert_property', { p_token: token, p_data: payload });
  if (error) throw new Error(error.message);
  dispatchDbEvent(DB_EVENTS.PROPERTIES_UPDATED);
  return data as Property;
}

export async function adminDeleteProperty(id: string): Promise<void> {
  const token = getAdminSessionToken();
  const { data, error } = await dbClient.rpc('admin_delete_property', { p_token: token, p_id: id });
  if (error) throw new Error(error.message);
  if (data) {
    const urls = [data.thumbnail_url, ...(Array.isArray(data.images) ? data.images : [])];
    await cleanupStorageUrls(urls, 'property-images');
  }
  dispatchDbEvent(DB_EVENTS.PROPERTIES_UPDATED);
}

export async function adminSaveCategory(cat: Partial<Category>): Promise<Category> {
  const token = getAdminSessionToken();
  const safeSlug = await ensureUniqueSlug('categories', cat.slug || cat.name || 'category', cat.id);
  const { data, error } = await dbClient.rpc('admin_upsert_category', { p_token: token, p_data: { ...cat, slug: safeSlug } });
  if (error) throw new Error(error.message);
  dispatchDbEvent(DB_EVENTS.CATEGORIES_UPDATED);
  return data as Category;
}

export async function adminDeleteCategory(id: string): Promise<void> {
  const token = getAdminSessionToken();
  const { data: oldImg, error } = await dbClient.rpc('admin_delete_category', { p_token: token, p_id: id });
  if (error) throw new Error(error.message);
  if (oldImg) await cleanupStorageUrls([String(oldImg)], 'property-images');
  dispatchDbEvent(DB_EVENTS.CATEGORIES_UPDATED);
}

export async function adminSaveSubcategory(sub: Partial<Subcategory>): Promise<Subcategory> {
  const token = getAdminSessionToken();
  const safeSlug = slugify(sub.slug || sub.name || 'sub') || `sub-${Date.now().toString().slice(-5)}`;
  const { data, error } = await dbClient.rpc('admin_upsert_subcategory', { p_token: token, p_data: { ...sub, slug: safeSlug } });
  if (error) throw new Error(error.message);
  dispatchDbEvent(DB_EVENTS.CATEGORIES_UPDATED);
  return data as Subcategory;
}

export async function adminDeleteSubcategory(id: string): Promise<void> {
  const token = getAdminSessionToken();
  const { error } = await dbClient.rpc('admin_delete_subcategory', { p_token: token, p_id: id });
  if (error) throw new Error(error.message);
  dispatchDbEvent(DB_EVENTS.CATEGORIES_UPDATED);
}

export async function adminSaveBanner(banner: Partial<HeroBanner>): Promise<HeroBanner> {
  const token = getAdminSessionToken();
  const { data, error } = await dbClient.rpc('admin_upsert_banner', { p_token: token, p_data: banner });
  if (error) throw new Error(error.message);
  dispatchDbEvent(DB_EVENTS.BANNERS_UPDATED);
  return data as HeroBanner;
}

export async function adminDeleteBanner(id: string): Promise<void> {
  const token = getAdminSessionToken();
  const { data, error } = await dbClient.rpc('admin_delete_banner', { p_token: token, p_id: id });
  if (error) throw new Error(error.message);
  if (data) await cleanupStorageUrls([data.image_url, data.mobile_image_url], 'property-images');
  dispatchDbEvent(DB_EVENTS.BANNERS_UPDATED);
}

export async function adminSaveSociety(society: Partial<Society>): Promise<Society> {
  const token = getAdminSessionToken();
  const safeSlug = await ensureUniqueSlug('societies', society.slug || society.name || 'society', society.id);
  const { data, error } = await dbClient.rpc('admin_upsert_society', { p_token: token, p_data: { ...society, slug: safeSlug } });
  if (error) throw new Error(error.message);
  dispatchDbEvent(DB_EVENTS.SOCIETIES_UPDATED);
  return data as Society;
}

export async function adminDeleteSociety(id: string): Promise<void> {
  const token = getAdminSessionToken();
  const { data, error } = await dbClient.rpc('admin_delete_society', { p_token: token, p_id: id });
  if (error) throw new Error(error.message);
  if (data) {
    await cleanupStorageUrls([data.master_plan_pdf_url], 'master-plans');
    await cleanupStorageUrls([data.master_plan_image_url, data.image_url], 'property-images');
  }
  dispatchDbEvent(DB_EVENTS.SOCIETIES_UPDATED);
}

export async function adminUpdateInquiry(id: string, updates: Partial<Inquiry>): Promise<void> {
  const token = getAdminSessionToken();
  const { error } = await dbClient.rpc('admin_update_inquiry', { p_token: token, p_id: id, p_updates: updates });
  if (error) throw new Error(error.message);
  dispatchDbEvent(DB_EVENTS.INQUIRIES_UPDATED);
}

export async function adminDeleteInquiry(id: string): Promise<void> {
  const token = getAdminSessionToken();
  const { data, error } = await dbClient.rpc('admin_delete_inquiry', { p_token: token, p_id: id });
  if (error) throw new Error(error.message);
  if (data) {
    if (data.payment_proof_url) await cleanupStorageUrls([data.payment_proof_url], 'payment-proofs');
    const ld = data.listing_data;
    if (ld) {
      await cleanupStorageUrls([ld.thumbnail_url, ...(Array.isArray(ld.images) ? ld.images : [])], 'property-images');
    }
  }
  dispatchDbEvent(DB_EVENTS.INQUIRIES_UPDATED);
}

export async function adminClearAllInquiries(): Promise<void> {
  const token = getAdminSessionToken();
  const { data, error } = await dbClient.rpc('admin_clear_inquiries', { p_token: token });
  if (error) throw new Error(error.message);
  if (Array.isArray(data)) {
    const propImgs: string[] = [];
    const proofs: string[] = [];
    data.forEach((row: any) => {
      if (row.payment_proof_url) proofs.push(row.payment_proof_url);
      if (row.listing_data?.thumbnail_url) propImgs.push(row.listing_data.thumbnail_url);
      if (Array.isArray(row.listing_data?.images)) propImgs.push(...row.listing_data.images);
    });
    await cleanupStorageUrls(propImgs, 'property-images');
    await cleanupStorageUrls(proofs, 'payment-proofs');
  }
  dispatchDbEvent(DB_EVENTS.INQUIRIES_UPDATED);
}

export async function adminSaveCrmItem(item: Partial<CrmInventoryItem>): Promise<CrmInventoryItem> {
  const token = getAdminSessionToken();
  const sizeVal = Number(item.size_value) || 5;
  const demand = Number(item.demand_price) || 0;
  const computedRate =
    item.rate_per_marla && Number(item.rate_per_marla) > 0
      ? Number(item.rate_per_marla)
      : demand > 0 && sizeVal > 0 && (item.size_unit || 'Marla') === 'Marla'
      ? Math.round(demand / sizeVal)
      : 0;

  const { data, error } = await dbClient.rpc('admin_upsert_crm', {
    p_token: token,
    p_data: { ...item, rate_per_marla: computedRate },
  });
  if (error) throw new Error(error.message);
  dispatchDbEvent(DB_EVENTS.CRM_INVENTORY_UPDATED);
  return data as CrmInventoryItem;
}

export async function adminDeleteCrmItem(id: string): Promise<void> {
  const token = getAdminSessionToken();
  const { error } = await dbClient.rpc('admin_delete_crm', { p_token: token, p_id: id });
  if (error) throw new Error(error.message);
  dispatchDbEvent(DB_EVENTS.CRM_INVENTORY_UPDATED);
}

export async function adminBulkInsertCrmInventory(items: Partial<CrmInventoryItem>[]): Promise<number> {
  let count = 0;
  for (const item of items) {
    await adminSaveCrmItem(item);
    count += 1;
  }
  return count;
}

export async function adminDeleteAlert(id: string): Promise<void> {
  const token = getAdminSessionToken();
  const { error } = await dbClient.rpc('admin_delete_alert', { p_token: token, p_id: id });
  if (error) throw new Error(error.message);
  dispatchDbEvent(DB_EVENTS.ALERTS_UPDATED);
}

export async function adminSaveSiteSettings(settings: Partial<SiteSettings> & { new_admin_pin?: string }): Promise<SiteSettings> {
  const token = getAdminSessionToken();
  const { data, error } = await dbClient.rpc('admin_save_settings', { p_token: token, p_data: settings });
  if (error) throw new Error(error.message);
  dispatchDbEvent(DB_EVENTS.SETTINGS_UPDATED);
  return data as SiteSettings;
}

export function exportPropertiesToCsv(
  properties: Property[],
  categories: Category[],
  subcategories: Subcategory[]
): void {
  const catMap = new Map(categories.map((c) => [c.id, c.name]));
  const subMap = new Map(subcategories.map((s) => [s.id, s.name]));

  const headers = [
    'ID', 'Title', 'Slug', 'Purpose', 'Type', 'Category', 'Subcategory',
    'Phase', 'Block', 'Plot Number', 'Price PKR', 'Area Size', 'Area Unit',
    'Bedrooms', 'Bathrooms', 'Possession Status', 'FDA Status',
    'Cover Image URL', 'All Gallery Image URLs', 'YouTube URL', 'Map URL',
    'Featured', 'Property of Week', 'Flash Deal', 'Active', 'Description', 'Created At'
  ];

  const escapeCsv = (val: unknown) => `"${String(val ?? '').replace(/"/g, '""')}"`;

  const rows = properties.map((p) => [
    p.id, p.title, p.slug, p.purpose, p.type,
    catMap.get(p.category_id) || p.category_id,
    (p.subcategory_id && subMap.get(p.subcategory_id)) || '',
    p.society_phase || '', p.block_name || '', p.plot_number || '',
    p.price, p.area_size, p.area_unit, p.bedrooms, p.bathrooms,
    p.possession_status || '', p.fda_status || '',
    p.thumbnail_url || '',
    Array.isArray(p.images) ? p.images.join(' | ') : '',
    p.youtube_url || '', p.map_url || '',
    p.is_featured ? 'Yes' : 'No',
    p.is_week_featured ? 'Yes' : 'No',
    p.is_flash_deal ? 'Yes' : 'No',
    p.is_active ? 'Yes' : 'No',
    p.description || '',
    p.created_at || '',
  ].map(escapeCsv).join(','));

  const csvContent = [headers.map(escapeCsv).join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `property-bank-listings-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
