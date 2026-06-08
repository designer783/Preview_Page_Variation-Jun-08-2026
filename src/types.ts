export interface VehicleSpec {
  trim: string;
  engineCapacity: string;
  engine: string;
  fuelType: string;
  transmission: string;
  driveType: string;
  doors: string;
  bodyType: string;
  manufacturer: string;
  standardSeating: string;
}

export interface PreviewDetails {
  seller: string;
  imagesCount: number;
  saleRecordsCount: number;
  lastListedPrice: string;
  exteriorColor: string;
  primaryDamage: string;
}

export interface RecordCheckItem {
  key: string;
  label: string;
  status: 'alert' | 'secure' | 'warning' | 'info';
  recordCount: string;
  description: string;
}

export interface MarketValueCategory {
  category: 'Outstanding' | 'Clean' | 'Average' | 'Rough';
  privatePartyPrice: string;
  dealerRetailPrice: string;
  description: string;
}

export interface VehicleData {
  vin: string;
  year: number;
  make: string;
  model: string;
  logoUrl?: string;
  specs: VehicleSpec;
  preview: PreviewDetails;
  checks: RecordCheckItem[];
  marketValues: MarketValueCategory[];
}

export interface PricingPackage {
  id: string;
  name: string;
  pricePerReport: number;
  totalPay: number;
  originalPay?: number;
  billingText: string;
  badge?: string;
  discountBadge?: string;
  highlightColor?: string;
  savePercent?: number;
  features?: string[];
  extraBonusText?: string;
}
