export type DesignFormat = 'PNG' | 'JPG' | 'CDR' | 'AI' | 'EPS' | 'SVG' | 'ZIP' | 'BUNDLE';
export type ProductCategory =
  | 'Logos'
  | 'Flexes & Banners'
  | '3D Designs'
  | 'Social Media'
  | 'Print & Packaging';
export type OrderStatus = 'pending' | 'paid' | 'expired' | 'failed';
export type CustomRequestStatus =
  | 'pending_review'
  | 'payment_requested'
  | 'paid'
  | 'completed'
  | 'rejected';

export interface ProductRow {
  id: string;
  slug: string;
  title: string;
  category: ProductCategory;
  description: string;
  preview_urls: string[];
  is_sample: boolean;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductFormatRow {
  id: string;
  product_id: string;
  format: DesignFormat;
  price_inr: number;
  storage_path: string;
  file_name: string;
  created_at: string;
}

export interface OfferRow {
  id: string;
  code: string;
  title: string;
  discount_percent: number;
  active: boolean;
  expires_at: string | null;
  created_at: string;
}

export interface OrderRow {
  id: string;
  user_id: string;
  customer_email: string;
  product_id: string;
  format: DesignFormat | 'MULTI';
  formats?: DesignFormat[];
  custom_request_id: string | null;
  offer_code: string | null;
  base_amount: number;
  payable_amount: number;
  status: OrderStatus;
  utr: string | null;
  paid_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface CustomRequestRow {
  id: string;
  user_id: string;
  customer_email: string;
  product_id: string;
  requested_format: DesignFormat;
  brand_name: string;
  notes: string;
  reference_url: string | null;
  status: CustomRequestStatus;
  quoted_amount: number | null;
  deliverable_path: string | null;
  deliverable_name: string | null;
  created_at: string;
  updated_at: string;
}
