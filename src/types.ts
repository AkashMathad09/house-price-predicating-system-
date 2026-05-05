export interface Location {
  lat: number;
  lng: number;
}

export interface PredictionData {
  predictedPrice: number;
  confidence: number;
  factors: string[];
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  carpetArea: number;
  bedrooms: number;
  bathrooms: number;
  builtYear: number;
  address: string;
  city: string;
  location: Location;
  amenities: string[];
  surroundings: string[];
  transport: string[];
  ownerId: string;
  ownerEmail: string;
  createdAt: any;
  updatedAt: any;
  aiReport?: string;
  predictionData?: PredictionData;
  images: string[];
}

export interface SavedSearch {
  id: string;
  userId: string;
  name: string;
  filters: any;
  createdAt: any;
}

export interface MarketTrend {
  id: string;
  locality: string;
  averagePricePerSqFt: number;
  trend: 'up' | 'down' | 'stable';
  lastUpdated: any;
}
