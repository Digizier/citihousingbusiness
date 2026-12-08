import { dbClient } from './supabase';
import { getAdminSessionToken } from './db';
import { PropertyAnalyticsRecord, AnalyticsSummary } from './types';

export async function trackEvent(
  eventType: 'view' | 'whatsapp' | 'call',
  property?: { id?: string; title?: string; slug?: string; type?: string }
): Promise<void> {
  if (typeof window === 'undefined') return;
  const propId = property?.id || 'site';
  const today = new Date().toISOString().split('T')[0];

  if (eventType === 'view') {
    const key = `pb_view_${propId}_${today}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    } catch {}
  }

  try {
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    if (typeof w.gtag === 'function') {
      const eventName =
        eventType === 'whatsapp'
          ? 'whatsapp_click'
          : eventType === 'call'
          ? 'phone_call_click'
          : 'view_item';
      w.gtag('event', eventName, {
        item_id: propId,
        item_name: property?.title || (propId === 'site' ? 'Homepage / Site' : 'Property Listing'),
        item_category: property?.type || 'General',
      });
    }
  } catch {}

  try {
    await dbClient.rpc('record_analytics_event', {
      p_property_id: propId,
      p_property_title: property?.title || (propId === 'site' ? 'Homepage / Site' : 'Property Listing'),
      p_property_slug: property?.slug || '',
      p_property_type: property?.type || 'General',
      p_event_type: eventType,
    });
  } catch {}
}

function getKarachiDateStr(offsetDays = 0): string {
  const d = new Date(Date.now() + offsetDays * 86_400_000);
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Karachi',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d);
}

export async function getAnalyticsData(filterRange: 'today' | 'week' | 'month' = 'month'): Promise<AnalyticsSummary> {
  const todayStr = getKarachiDateStr(0);
  const currentMonth = todayStr.slice(0, 7);
  const [yr, mo] = currentMonth.split('-').map(Number);

  try {
    let query = dbClient
      .from('property_analytics')
      .select('id, date, day, month_key, property_id, property_title, property_slug, property_type, views, whatsapp_clicks, call_clicks, updated_at')
      .eq('month_key', currentMonth);

    if (filterRange === 'today') {
      query = query.eq('date', todayStr);
    } else if (filterRange === 'week') {
      const sevenDaysAgo = getKarachiDateStr(-7);
      query = query.gte('date', sevenDaysAgo);
    }

    const { data, error } = await query.order('date', { ascending: true });
    if (error) throw error;

    const records = (data as PropertyAnalyticsRecord[]) || [];
    let totalViews = 0;
    let totalWhatsApp = 0;
    let totalCalls = 0;

    const daysInMonth = new Date(yr, mo, 0).getDate();
    const dailyMap: Record<number, { day: number; views: number; whatsapp: number; calls: number; date: string }> = {};
    for (let d = 1; d <= daysInMonth; d++) {
      dailyMap[d] = { day: d, date: `${currentMonth}-${String(d).padStart(2, '0')}`, views: 0, whatsapp: 0, calls: 0 };
    }

    const propMap: Record<string, { property_id: string; property_title: string; property_slug?: string; property_type?: string; views: number; whatsapp: number; calls: number; totalEngagement: number }> = {};

    for (const r of records) {
      totalViews += r.views || 0;
      totalWhatsApp += r.whatsapp_clicks || 0;
      totalCalls += r.call_clicks || 0;

      if (dailyMap[r.day]) {
        dailyMap[r.day].views += r.views || 0;
        dailyMap[r.day].whatsapp += r.whatsapp_clicks || 0;
        dailyMap[r.day].calls += r.call_clicks || 0;
      }

      if (!propMap[r.property_id]) {
        propMap[r.property_id] = {
          property_id: r.property_id,
          property_title: r.property_title,
          property_slug: r.property_slug,
          property_type: r.property_type,
          views: 0,
          whatsapp: 0,
          calls: 0,
          totalEngagement: 0,
        };
      }
      propMap[r.property_id].views += r.views || 0;
      propMap[r.property_id].whatsapp += r.whatsapp_clicks || 0;
      propMap[r.property_id].calls += r.call_clicks || 0;
      propMap[r.property_id].totalEngagement += (r.whatsapp_clicks || 0) + (r.call_clicks || 0);
    }

    const topProperties = Object.values(propMap)
      .sort((a, b) => b.totalEngagement - a.totalEngagement || b.views - a.views)
      .slice(0, 12);

    return {
      totalViews,
      totalWhatsApp,
      totalCalls,
      currentMonth,
      records,
      dailyChart: Object.values(dailyMap),
      topProperties,
    };
  } catch {
    return {
      totalViews: 0,
      totalWhatsApp: 0,
      totalCalls: 0,
      currentMonth,
      records: [],
      dailyChart: [],
      topProperties: [],
    };
  }
}

export async function adminResetAnalytics(): Promise<void> {
  const token = getAdminSessionToken();
  const { error } = await dbClient.rpc('admin_reset_analytics', { p_token: token });
  if (error) throw new Error(error.message);
}
