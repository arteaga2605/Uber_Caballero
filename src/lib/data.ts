import { PlaceHolderImages } from './placeholder-images';
import type { User, Freight, Bid, Message, UserRole } from './types';

const adminAvatar = PlaceHolderImages.find(p => p.id === 'admin-avatar')?.imageUrl || '';
const clientAvatar = PlaceHolderImages.find(p => p.id === 'client-avatar')?.imageUrl || '';
const driverAvatar1 = PlaceHolderImages.find(p => p.id === 'driver-avatar-1')?.imageUrl || '';
const driverAvatar2 = PlaceHolderImages.find(p => p.id === 'driver-avatar-2')?.imageUrl || '';

export const users: User[] = [
  { id: 'user-admin', name: 'Admin User', email: 'admin@freightlink.com', avatarUrl: adminAvatar, role: 'admin', rating: 5, reviews: 10 },
  { id: 'user-client-1', name: 'Global Imports Inc.', email: 'contact@globalimports.com', avatarUrl: clientAvatar, role: 'client', rating: 4.8, reviews: 45 },
  { id: 'user-driver-1', name: 'Juan Pérez', email: 'juan.perez@transport.com', avatarUrl: driverAvatar1, role: 'driver', rating: 4.9, reviews: 120 },
  { id: 'user-driver-2', name: 'Maria Rodriguez', email: 'maria.r@fastmovers.com', avatarUrl: driverAvatar2, role: 'driver', rating: 4.7, reviews: 85 },
];

export const freights: Freight[] = [
  {
    id: 'freight-1',
    clientId: 'user-client-1',
    title: 'Electronics from Port to Warehouse',
    description: 'Urgent delivery of 2 pallets of consumer electronics. Handle with care.',
    type: 'Electronics',
    weight: 500,
    dimensions: '1.2m x 1m x 1.5m per pallet',
    origin: 'Port of Valencia, Spain',
    destination: 'Logistics Park, Madrid, Spain',
    pickupDate: '2024-08-15',
    deliveryDate: '2024-08-16',
    status: 'pending',
  },
  {
    id: 'freight-2',
    clientId: 'user-client-1',
    driverId: 'user-driver-1',
    winningBidId: 'bid-3',
    title: 'Frozen Goods',
    description: 'Requires refrigerated truck. Temperature must be kept at -18°C.',
    type: 'Perishables',
    weight: 2000,
    dimensions: 'Full truck load',
    origin: 'Murcia, Spain',
    destination: 'Paris, France',
    pickupDate: '2024-08-10',
    deliveryDate: '2024-08-12',
    status: 'in-transit',
    currentLocation: { lat: 43.6, lng: 1.44 },
  },
  {
    id: 'freight-3',
    clientId: 'user-client-1',
    driverId: 'user-driver-2',
    winningBidId: 'bid-4',
    title: 'Textiles',
    description: '10 boxes of clothing.',
    type: 'General Goods',
    weight: 300,
    dimensions: '10 boxes of 50x50x50cm',
    origin: 'Barcelona, Spain',
    destination: 'Lisbon, Portugal',
    pickupDate: '2024-08-01',
    deliveryDate: '2024-08-03',
    status: 'completed',
  },
];

export const bids: Bid[] = [
    { id: 'bid-1', freightId: 'freight-1', driverId: 'user-driver-1', amount: 450, timestamp: new Date(Date.now() - 3600000).toISOString() },
    { id: 'bid-2', freightId: 'freight-1', driverId: 'user-driver-2', amount: 420, timestamp: new Date(Date.now() - 1800000).toISOString() },
    { id: 'bid-3', freightId: 'freight-2', driverId: 'user-driver-1', amount: 1200, timestamp: new Date(Date.now() - 86400000 * 3).toISOString() },
    { id: 'bid-4', freightId: 'freight-3', driverId: 'user-driver-2', amount: 300, timestamp: new Date(Date.now() - 86400000 * 7).toISOString() },
];

export const messages: Message[] = [
    { id: 'msg-1', freightId: 'freight-2', senderId: 'user-client-1', content: 'Hi Juan, any update on the ETA?', timestamp: new Date(Date.now() - 7200000).toISOString() },
    { id: 'msg-2', freightId: 'freight-2', senderId: 'user-driver-1', content: 'Hello! Everything on schedule. I should be in Paris tomorrow morning.', timestamp: new Date(Date.now() - 7140000).toISOString() },
    { id: 'msg-3', freightId: 'freight-2', senderId: 'user-client-1', content: 'Great, thank you!', timestamp: new Date(Date.now() - 7080000).toISOString() },
];

export const getAppUser = (role: UserRole) => users.find(u => u.role === role);
