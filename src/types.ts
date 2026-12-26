export type AppView =
  | 'home'
  | 'marketplace'
  | 'dashboard'
  | 'list-crop'
  | 'buyer'
  | 'calculator'
  | 'ai';

export type BuyerTab = 'offers' | 'browse' | 'saved';

export type CropUnit = 'tonnes' | 'kg';

export type OfferStatus = 'pending' | 'accepted' | 'rejected';

export type Language = 'en' | 'ur';

export interface PreviousSale {
  id: string;
  crop: string;
  quantity: string;
  buyer: string;
  totalPkr: number;
  date: string;
}

export interface Farmer {
  id: string;
  name: string;
  city: string;
  tehsil: string;
  farmName: string;
  acreage: string;
  irrigation: string;
  experience: string;
  primaryCrops: string[];
  avatar: string;
  bio: string;
  completedSalesBase: number;
  previousSales: PreviousSale[];
}

export interface Crop {
  id: string;
  name: string;
  category: string;
  farmerId: string;
  city: string;
  quantity: number;
  unit: CropUnit;
  pricePerUnit: number;
  harvestDate: string;
  quality: string;
  image: string;
  description: string;
}

export interface Offer {
  id: string;
  cropId: string;
  farmerId: string;
  buyerName: string;
  buyerCompany: string;
  buyerCity: string;
  quantity: number;
  unit: CropUnit;
  offeredPricePerUnit: number;
  status: OfferStatus;
  notes: string;
  createdAt: string;
}

export interface Inquiry {
  id: string;
  farmerId: string;
  senderName: string;
  message: string;
  date: string;
}

export interface ToastState {
  title: string;
  message?: string;
  type: 'success' | 'error';
}

export interface MonthlySale {
  month: string;
  valuePkr: number;
  tonnes: number;
}
