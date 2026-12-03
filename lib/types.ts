export type PropertyPurpose = 'buy' | 'rent' | (string & {});
export type PropertyType = 'Plots' | 'Homes' | 'Commercial' | 'Flats' | (string & {});
export type AreaUnit = 'Marla' | 'Kanal' | 'Sq. Ft' | 'Sq. Yds' | 'Acre' | (string & {});

export interface Category {
  id: string;
  name: string;
  slug: string;
  image_url?: string;
  show_in_top_categories?: boolean;
  sort_order?: number;
  created_at?: string;
}

export interface Subcategory {
  id: string;
  category_id: string;
  parent_subcategory_id?: string | null;
  name: string;
  slug: string;
  sort_order?: number;
  created_at?: string;
}

export interface Society {
  id: string;
  name: string;
  slug: string;
  city: string;
  location: string;
  description?: string;
  image_url?: string;
  master_plan_pdf_url?: string;
  master_plan_image_url?: string;
  is_featured: boolean;
  is_active: boolean;
  created_at?: string;
}

export interface Property {
  id: string;
  title: string;
  slug: string;
  purpose: PropertyPurpose;
  type: PropertyType;
  category_id: string;
  subcategory_id?: string;
  society_phase?: string;
  block_name?: string;
  plot_number?: string;
  price: number;
  price_prefix?: string;
  city: string;
  location: string;
  area_size: number;
  area_unit: AreaUnit;
  bedrooms: number;
  bathrooms: number;
  description: string;
  features: string[];
  thumbnail_url: string;
  images: string[];
  youtube_url?: string;
  map_url?: string;
  possession_status?: string;
  fda_status?: string;
  is_featured: boolean;
  is_week_featured?: boolean;
  is_flash_deal?: boolean;
  is_active: boolean;
  agent_name?: string;
  agent_phone?: string;
  agent_whatsapp?: string;
  created_at?: string;
  updated_at?: string;
}

export interface HeroBanner {
  id: string;
  image_url: string;
  mobile_image_url?: string;
  is_active: boolean;
  sort_order: number;
  created_at?: string;
}

export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  message: string;
  property_id?: string;
  property_title?: string;
  status: 'New' | 'Contacted' | 'Approved' | 'Confirmed' | 'Closed' | (string & {});
  type?: 'Direct Inquiry' | 'Requirement Form' | 'Listing Submission' | 'Token Booking' | (string & {});
  listing_data?: Partial<Property>;
  payment_method?: 'Cash / Office' | 'Bank Transfer' | 'JazzCash' | 'EasyPaisa' | (string & {});
  payment_proof_url?: string;
  payment_amount?: number;
  crm_stage?: 'New' | 'Contacted' | 'Site Visit' | 'Negotiation' | 'Closed Won' | 'Lost' | (string & {});
  follow_up_date?: string;
  budget?: string;
  preferred_block?: string;
  preferred_size?: string;
  crm_notes?: string;
  created_at?: string;
}

export interface PropertyAlert {
  id: string;
  name: string;
  phone: string;
  email?: string;
  preferred_purpose: string;
  preferred_type: string;
  preferred_size: string;
  preferred_block: string;
  max_budget?: string;
  is_active: boolean;
  created_at?: string;
}

export interface CrmInventoryItem {
  id: string;
  plot_number: string;
  block: string;
  society_phase: string;
  category: 'Residential Plot' | 'House / Villa' | 'Commercial Plot / Shop' | 'File / Affidavit' | 'Rental' | (string & {});
  size_value: number;
  size_unit: AreaUnit;
  road_width?: string;
  plot_features?: string;
  demand_price: number;
  rate_per_marla?: number;
  owner_name?: string;
  owner_phone?: string;
  deal_type?: 'Direct Owner' | 'Dealer / Mandate' | 'Company File' | (string & {});
  status: 'Available' | 'Token / Hold' | 'Sold' | 'Rented' | (string & {});
  notes?: string;
  linked_property_id?: string;
  created_at?: string;
  updated_at?: string;
}

export interface SiteSettings {
  id: string;
  site_name: string;
  tagline: string;
  phones: string;
  whatsapp: string;
  email: string;
  address: string;
  office_hours?: string;
  google_maps_url: string;
  google_review_url: string;
  facebook_url: string;
  zameen_url?: string;
  bank_name?: string;
  bank_account_title?: string;
  bank_account_number?: string;
  jazzcash_title?: string;
  jazzcash_number?: string;
  easypaisa_title?: string;
  easypaisa_number?: string;
  ga_measurement_id?: string;
  gsc_verification_code?: string;
  admin_pin?: string;
  updated_at?: string;
}

export interface CustomSpecification {
  id?: string;
  key: string;
  value: string;
  enabled: boolean;
}

export interface PropertyFilter {
  purpose?: PropertyPurpose;
  type?: PropertyType;
  city?: string;
  society_phase?: string;
  block_name?: string;
  category_id?: string;
  subcategory_id?: string;
  area_size?: number;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  searchQuery?: string;
  is_featured?: boolean;
  is_week_featured?: boolean;
  is_flash_deal?: boolean;
  page?: number;
  limit?: number;
}

export interface PropertyAnalyticsRecord {
  id: string;
  date: string;
  day: number;
  month_key: string;
  property_id: string;
  property_title: string;
  property_slug?: string;
  property_type?: string;
  views: number;
  whatsapp_clicks: number;
  call_clicks: number;
  updated_at?: string;
}

export interface AnalyticsSummary {
  totalViews: number;
  totalWhatsApp: number;
  totalCalls: number;
  currentMonth: string;
  records: PropertyAnalyticsRecord[];
  dailyChart: {
    day: number;
    date: string;
    views: number;
    whatsapp: number;
    calls: number;
  }[];
  topProperties: {
    property_id: string;
    property_title: string;
    property_slug?: string;
    property_type?: string;
    views: number;
    whatsapp: number;
    calls: number;
    totalEngagement: number;
  }[];
}
