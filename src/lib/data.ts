import { PlaceHolderImages } from './placeholder-images';
import type { User, Freight, Bid, Message, UserRole } from './types';

const adminAvatar = PlaceHolderImages.find(p => p.id === 'admin-avatar')?.imageUrl || '';
const clientAvatar = PlaceHolderImages.find(p => p.id === 'client-avatar')?.imageUrl || '';
const driverAvatar1 = PlaceHolderImages.find(p => p.id === 'driver-avatar-1')?.imageUrl || '';
const driverAvatar2 = PlaceHolderImages.find(p => p.id === 'driver-avatar-2')?.imageUrl || '';

// Mock users are now only for fallback or reference, authentication is handled by Firebase.
export const users: User[] = [
  { id: 'user-admin', name: 'Admin User', email: 'admin@ejemplo.com', avatarUrl: adminAvatar, role: 'admin', rating: 5, reviews: 10 },
  { id: 'user-client-1', name: 'Cliente de Ejemplo', email: 'cliente@ejemplo.com', avatarUrl: clientAvatar, role: 'client', rating: 4.8, reviews: 45 },
  { id: 'user-driver-1', name: 'Conductor de Ejemplo', email: 'conductor@ejemplo.com', avatarUrl: driverAvatar1, role: 'driver', rating: 4.9, reviews: 120 },
  { id: 'user-driver-2', name: 'Maria Rodriguez', email: 'maria.r@fastmovers.com', avatarUrl: driverAvatar2, role: 'driver', rating: 4.7, reviews: 85 },
];

// Mock data will be replaced by Firestore data.
export const freights: Freight[] = [
  {
    id: 'freight-1',
    clientId: 'user-client-1',
    title: 'Electrónica desde Puerto a Almacén',
    description: 'Entrega urgente de 2 palets de electrónica de consumo. Manejar con cuidado.',
    type: 'Electrónica',
    weight: 500,
    dimensions: '1.2m x 1m x 1.5m por palet',
    origin: 'Puerto de Valencia, España',
    destination: 'Parque Logístico, Madrid, España',
    pickupDate: '2024-08-15',
    deliveryDate: '2024-08-16',
    status: 'pending',
  },
  {
    id: 'freight-2',
    clientId: 'user-client-1',
    driverId: 'user-driver-1',
    winningBidId: 'bid-3',
    title: 'Mercancías Congeladas',
    description: 'Requiere camión refrigerado. La temperatura debe mantenerse a -18°C.',
    type: 'Perecederos',
    weight: 2000,
    dimensions: 'Carga completa de camión',
    origin: 'Murcia, España',
    destination: 'París, Francia',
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
    description: '10 cajas de ropa.',
    type: 'Mercancía General',
    weight: 300,
    dimensions: '10 cajas de 50x50x50cm',
    origin: 'Barcelona, España',
    destination: 'Lisboa, Portugal',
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
    { id: 'msg-1', freightId: 'freight-2', senderId: 'user-client-1', content: 'Hola Juan, ¿alguna actualización sobre la hora de llegada?', timestamp: new Date(Date.now() - 7200000).toISOString() },
    { id: 'msg-2', freightId: 'freight-2', senderId: 'user-driver-1', content: '¡Hola! Todo según lo previsto. Debería estar en París mañana por la mañana.', timestamp: new Date(Date.now() - 7140000).toISOString() },
    { id: 'msg-3', freightId: 'freight-2', senderId: 'user-client-1', content: 'Genial, ¡gracias!', timestamp: new Date(Date.now() - 7080000).toISOString() },
];
