export type UserRole = 'admin' | 'client' | 'driver';

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: UserRole;
  rating: number;
  reviews: number;
};

export type FreightStatus = 'pending' | 'active' | 'in-transit' | 'completed' | 'cancelled';

export type Freight = {
  id: string;
  clientId: string;
  driverId?: string;
  title: string;
  description: string;
  type: string;
  weight: number; // in kg
  dimensions: string; // L x W x H
  origin: string;
  destination: string;
  pickupDate: string;
  deliveryDate: string;
  status: FreightStatus;
  winningBidId?: string;
  currentLocation?: { lat: number; lng: number };
};

export type Bid = {
  id: string;
  freightId: string;
  driverId: string;
  amount: number;
  timestamp: string;
};

export type Message = {
  id: string;
  freightId: string;
  senderId: string;
  content: string;
  timestamp: string;
};
