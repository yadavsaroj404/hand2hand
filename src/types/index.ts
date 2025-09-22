// TypeScript interfaces for Hand2Hand application

export interface User {
  id: string;
  email: string;
  password?: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: 'sender' | 'traveler';
  isVerified: boolean;
  kycStatus: 'pending' | 'under_review' | 'completed' | 'rejected';
  rating: number;
  totalTransactions: number;
  joinDate: string;
  profilePicture?: string;
  wallet: {
    balance: number;
  };
  documents: {
    idCard?: {
      verified: boolean;
      url: string;
    };
    license?: {
      verified: boolean;
      url: string;
    };
  };
}

export interface Trip {
  id: string;
  travelerId: string;
  travelerName: string;
  travelerRating: number;
  title: string;
  description: string;
  fromLocation: string;
  toLocation: string;
  departureDate: string;
  arrivalDate: string;
  transportMethod: 'flight' | 'train' | 'bus' | 'car' | 'other';
  flexibility: 'exact' | 'flexible' | 'very-flexible';
  maxWeight: number;
  pricePerKg: number;
  availableSpace: number;
  status: 'active' | 'inactive' | 'completed';
  specialOffers?: string;
  contactInfo?: string;
  createdAt: string;
  requests: string[];
}

export interface Package {
  id: string;
  senderId: string;
  senderName: string;
  senderRating: number;
  title: string;
  description: string;
  fromLocation: string;
  toLocation: string;
  pickupLocation: string;
  deliveryLocation: string;
  weight: number;
  dimensions?: string;
  value?: number;
  deliveryDate: string;
  deadline: string;
  reward: number;
  budget: number;
  category: 'documents' | 'electronics' | 'clothing' | 'food' | 'gifts' | 'medical' | 'books' | 'other';
  urgency: 'low' | 'normal' | 'high' | 'urgent' | 'flexible';
  specialInstructions?: string;
  insurance?: boolean;
  insuranceValue?: number;
  status: 'active' | 'inactive' | 'assigned' | 'in_transit' | 'delivered';
  createdAt: string;
  requests: string[];
}

export interface Request {
  id: string;
  type: 'package_to_trip' | 'trip_to_package';
  fromId: string; // package ID or trip ID
  toId: string; // trip ID or package ID
  requesterId: string;
  requesterName: string;
  status: 'pending' | 'accepted' | 'rejected' | 'cancelled';
  details: {
    message?: string;
    offeredPrice?: number;
    pickupAddress?: string;
    deliveryAddress?: string;
    pickupTime?: string;
    deliveryTime?: string;
  };
  counterOffer?: {
    price: number;
    message: string;
  };
  createdAt: string;
  respondedAt?: string;
}

export interface Transaction {
  id: string;
  senderId: string;
  travelerId: string;
  packageId: string;
  tripId: string;
  status: 'confirmed' | 'in_progress' | 'picked_up' | 'delivered' | 'completed' | 'cancelled';
  amount: number;
  pickup: {
    address: string;
    scheduledTime: string;
    otp: string;
    completed: boolean;
    completedAt?: string;
  };
  delivery: {
    address: string;
    scheduledTime: string;
    otp: string;
    completed: boolean;
    completedAt?: string;
  };
  createdAt: string;
  timeline: TimelineEvent[];
}

export interface TimelineEvent {
  status: string;
  timestamp: string;
  message: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'new_request' | 'request_accepted' | 'request_rejected' | 'status_update' | 'pickup_reminder' | 'delivery_reminder' | 'kyc_approved' | 'kyc_rejected';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

export interface DashboardData {
  stats: {
    activePackages?: number;
    completedDeliveries?: number;
    totalSpent?: number;
    activeRequests?: number;
    activeTrips?: number;
    completedTrips?: number;
    totalEarned?: number;
    packagesCarried?: number;
  };
  recentActivity: ActivityEvent[];
}

export interface ActivityEvent {
  type: 'package_created' | 'trip_posted' | 'request_received' | 'request_sent';
  title: string;
  description: string;
  timestamp: string;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  message?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
}

export interface KYCDocuments {
  idCard?: {
    front: File | string;
    back: File | string;
  };
  license?: {
    front: File | string;
    back: File | string;
  };
  selfie?: File | string;
}

export interface SearchFilters {
  from?: string;
  to?: string;
  date?: string;
  minWeight?: number;
  maxWeight?: number;
  maxPrice?: number;
  category?: string;
  urgency?: string;
}

// Form data types
export interface SignupFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  role: 'sender' | 'traveler';
  terms: boolean;
}

export interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface PackageFormData {
  title: string;
  description: string;
  fromLocation: string;
  toLocation: string;
  weight: string;
  dimensions: string;
  value: string;
  deliveryDate: string;
  reward: string;
  category: string;
  urgency: string;
  specialInstructions: string;
  photos: File[];
}

export interface TripFormData {
  title: string;
  description: string;
  fromLocation: string;
  toLocation: string;
  departureDate: string;
  arrivalDate: string;
  availableSpace: string;
  maxWeight: string;
  pricePerKg: string;
  transportMethod: string;
  flexibility: string;
  specialOffers: string;
  contactInfo: string;
}