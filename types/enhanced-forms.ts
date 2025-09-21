// Enhanced TypeScript interfaces matching MongoDB schema

export type PackageType = 'Documents' | 'Electronics' | 'Clothes' | 'Food' | 'Fragile' | 'Other';
export type UrgencyLevel = 'Low' | 'Medium' | 'High' | 'Critical';
export type TripType = 'Flight' | 'Car' | 'Train' | 'Bus';
export type SpaceSize = 'Small' | 'Medium' | 'Large' | 'Extra Large';
export type ContactPreference = 'WhatsApp' | 'Phone' | 'In-App';
export type PostStatus = 'Draft' | 'Active' | 'Matched' | 'In Transit' | 'Delivered' | 'Cancelled' | 'Expired';
export type PaymentMethod = 'cash' | 'digital' | 'both';
export type SeatClass = 'economy' | 'premium' | 'business' | 'first';
export type Currency = 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD' | 'JPY';

// Common interfaces
export interface LocationData {
  address: string;
  city: string;
  country: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  placeId?: string;
}

export interface Route {
  origin: LocationData;
  destination: LocationData;
  distance?: number; // in kilometers
  estimatedDuration?: number; // in hours
}

export interface TimeSlot {
  day: string;
  startTime: string; // "09:00"
  endTime: string;   // "17:00"
}

export interface Dimensions {
  length: number;
  width: number;
  height: number;
}

export interface ImageData {
  url: string;
  filename: string;
  uploadedAt: Date;
  isMain: boolean;
}

// Enhanced Sender Form Interface
export interface EnhancedSenderFormState {
  // Basic Package Info
  package: {
    name: string;
    type: PackageType | '';
    description: string;
    dimensions: Dimensions & { weight: number };
    images: File[] | ImageData[];
    specialInstructions: string[];
    handlingInstructions: string;
    isFragile: boolean;
    requiresSignature: boolean;
  };

  // Location & Route
  route: Route;

  // Value & Insurance
  value: {
    declaredValue: number;
    insuranceRequired: boolean;
    insuranceValue: number;
  };

  // Delivery Requirements
  delivery: {
    deadline: string;
    urgencyLevel: UrgencyLevel | '';
    flexibleTiming: boolean;
    preferredDeliveryTime?: {
      start: string;
      end: string;
    };
  };

  // Payment
  payment: {
    offeredAmount: number;
    currency: Currency;
    paymentMethod: PaymentMethod;
    isNegotiable: boolean;
    includesTip: boolean;
  };

  // Tracking Preferences
  tracking: {
    smsUpdates: boolean;
    emailUpdates: boolean;
    realTimeTracking: boolean;
    pushNotifications: boolean;
  };

  // Security & Verification
  security: {
    requiresIdVerification: boolean;
    requiresBackgroundCheck: boolean;
    allowsPhotoUpdates: boolean;
  };

  // Post Management
  status: PostStatus;
  visibility: {
    isPublic: boolean;
    showContact: boolean;
  };
}

// Enhanced Traveler Form Interface
export interface EnhancedTravelerFormState {
  // Trip Information
  trip: {
    title: string;
    description: string;
    type: TripType | '';
    dates: {
      departure: string;
      arrival: string;
      flexibilityDays: number;
    };
    transport: {
      details: string;
      airlineCode?: string;
      flightNumber?: string;
      seatClass?: SeatClass;
    };
  };

  // Location & Route
  route: Route;

  // Capacity & Limitations
  capacity: {
    availableSpace: SpaceSize | '';
    weightLimit: number;
    dimensionLimits: Dimensions;
    remainingCapacity: number;
  };

  // Pricing
  pricing: {
    pricePerKg: number;
    minimumCharge: number;
    currency: Currency;
    discounts: {
      bulkDiscount: number;
      frequentCustomer: number;
      longDistance: number;
    };
  };

  // Item Restrictions
  restrictions: {
    acceptableItems: string[];
    restrictedItems: string[];
    prohibitedItems: string[];
    requiresPreApproval: boolean;
  };

  // Meeting Preferences
  meetingPreferences: {
    flexiblePickup: boolean;
    flexibleDropoff: boolean;
    contactPreference: ContactPreference | '';
    preferredMeetingLocations: {
      pickup: string[];
      dropoff: string[];
    };
    availableTimeSlots: TimeSlot[];
  };

  // Experience & Trust
  experience: {
    level: number; // 1-5 stars
    completedDeliveries: number;
    totalDistance: number;
    averageRating: number;
    frequentRoute: boolean;
  };

  // Post Management
  status: PostStatus;
  visibility: {
    isPublic: boolean;
    showContact: boolean;
  };
}

// Form validation interfaces
export interface ValidationError {
  field: string;
  message: string;
}

export interface FormValidation {
  isValid: boolean;
  errors: ValidationError[];
  warnings: ValidationError[];
}

// API Response interfaces
export interface PostCreationResponse {
  success: boolean;
  postId?: string;
  message: string;
  errors?: ValidationError[];
}

export interface PostSearchParams {
  postType: 'sender' | 'traveler';
  origin?: string;
  destination?: string;
  departureDate?: string;
  packageType?: PackageType;
  urgencyLevel?: UrgencyLevel;
  maxWeight?: number;
  maxPrice?: number;
  sortBy?: 'date' | 'price' | 'rating' | 'distance';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface PostSearchResponse {
  posts: (EnhancedSenderFormState | EnhancedTravelerFormState)[];
  total: number;
  page: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Utility interfaces for dropdowns and selections
export interface DropdownOption<T = string> {
  value: T;
  label: string;
  disabled?: boolean;
}

export interface CountryOption extends DropdownOption {
  code: string; // ISO country code
  flag?: string; // Flag emoji or URL
}

export interface CurrencyOption extends DropdownOption<Currency> {
  symbol: string; // $, €, £, etc.
  rate?: number; // Exchange rate to USD
}

// Form step interfaces for multi-step forms
export interface FormStep {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
  isActive: boolean;
  requiredFields: string[];
}

export interface MultiStepFormState {
  currentStep: number;
  totalSteps: number;
  steps: FormStep[];
  isValid: boolean;
  canProceed: boolean;
  canGoBack: boolean;
}

// Constants for form options
export const PACKAGE_TYPE_OPTIONS: DropdownOption<PackageType>[] = [
  { value: 'Documents', label: 'Documents' },
  { value: 'Electronics', label: 'Electronics' },
  { value: 'Clothes', label: 'Clothes & Fashion' },
  { value: 'Food', label: 'Food & Beverages' },
  { value: 'Fragile', label: 'Fragile Items' },
  { value: 'Other', label: 'Other' }
];

export const URGENCY_LEVEL_OPTIONS: DropdownOption<UrgencyLevel>[] = [
  { value: 'Low', label: 'Low Priority' },
  { value: 'Medium', label: 'Medium Priority' },
  { value: 'High', label: 'High Priority' },
  { value: 'Critical', label: 'Critical/Urgent' }
];

export const TRIP_TYPE_OPTIONS: DropdownOption<TripType>[] = [
  { value: 'Flight', label: 'Flight' },
  { value: 'Car', label: 'Car/Road Trip' },
  { value: 'Train', label: 'Train' },
  { value: 'Bus', label: 'Bus' }
];

export const SPACE_SIZE_OPTIONS: DropdownOption<SpaceSize>[] = [
  { value: 'Small', label: 'Small (Backpack)' },
  { value: 'Medium', label: 'Medium (Carry-on)' },
  { value: 'Large', label: 'Large (Suitcase)' },
  { value: 'Extra Large', label: 'Extra Large (Multiple bags)' }
];

export const CONTACT_PREFERENCE_OPTIONS: DropdownOption<ContactPreference>[] = [
  { value: 'In-App', label: 'In-App Messaging' },
  { value: 'WhatsApp', label: 'WhatsApp' },
  { value: 'Phone', label: 'Phone Call' }
];

export const CURRENCY_OPTIONS: CurrencyOption[] = [
  { value: 'USD', label: 'US Dollar', symbol: '$' },
  { value: 'EUR', label: 'Euro', symbol: '€' },
  { value: 'GBP', label: 'British Pound', symbol: '£' },
  { value: 'CAD', label: 'Canadian Dollar', symbol: 'C$' },
  { value: 'AUD', label: 'Australian Dollar', symbol: 'A$' },
  { value: 'JPY', label: 'Japanese Yen', symbol: '¥' }
];

export const PAYMENT_METHOD_OPTIONS: DropdownOption<PaymentMethod>[] = [
  { value: 'digital', label: 'Digital Payment Only' },
  { value: 'cash', label: 'Cash Only' },
  { value: 'both', label: 'Both Cash & Digital' }
];

export const SEAT_CLASS_OPTIONS: DropdownOption<SeatClass>[] = [
  { value: 'economy', label: 'Economy' },
  { value: 'premium', label: 'Premium Economy' },
  { value: 'business', label: 'Business Class' },
  { value: 'first', label: 'First Class' }
];