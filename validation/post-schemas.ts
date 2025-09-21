// API validation schemas using Zod for type safety
import { z } from 'zod';

// Base validation schemas
const LocationSchema = z.object({
  address: z.string().min(1, "Address is required").max(200),
  city: z.string().min(1, "City is required").max(100),
  country: z.string().min(2, "Country is required").max(100),
  coordinates: z.object({
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180)
  }).optional(),
  placeId: z.string().optional()
});

const RouteSchema = z.object({
  origin: LocationSchema,
  destination: LocationSchema,
  distance: z.number().positive().optional(),
  estimatedDuration: z.number().positive().optional()
});

const DimensionsSchema = z.object({
  length: z.number().min(0).max(1000), // max 10 meters
  width: z.number().min(0).max(1000),
  height: z.number().min(0).max(1000)
});

const TimeSlotSchema = z.object({
  day: z.enum(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']),
  startTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format"),
  endTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format")
});

// Enum validations
const PackageTypeSchema = z.enum(['Documents', 'Electronics', 'Clothes', 'Food', 'Fragile', 'Other']);
const UrgencyLevelSchema = z.enum(['Low', 'Medium', 'High', 'Critical']);
const TripTypeSchema = z.enum(['Flight', 'Car', 'Train', 'Bus']);
const SpaceSizeSchema = z.enum(['Small', 'Medium', 'Large', 'Extra Large']);
const ContactPreferenceSchema = z.enum(['WhatsApp', 'Phone', 'In-App']);
const PostStatusSchema = z.enum(['Draft', 'Active', 'Matched', 'In Transit', 'Delivered', 'Cancelled', 'Expired']);
const PaymentMethodSchema = z.enum(['cash', 'digital', 'both']);
const SeatClassSchema = z.enum(['economy', 'premium', 'business', 'first']);
const CurrencySchema = z.enum(['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY']);

// Sender Post Validation Schema
export const SenderPostCreateSchema = z.object({
  // Package details
  package: z.object({
    name: z.string().min(1, "Package name is required").max(100),
    type: PackageTypeSchema,
    description: z.string().max(1000).optional(),
    dimensions: DimensionsSchema.extend({
      weight: z.number().min(0.01, "Weight must be greater than 0").max(1000)
    }),
    specialInstructions: z.array(z.string().max(200)).max(10),
    handlingInstructions: z.string().max(500).optional(),
    isFragile: z.boolean().default(false),
    requiresSignature: z.boolean().default(false)
  }),

  // Route
  route: RouteSchema,

  // Value & Insurance
  value: z.object({
    declaredValue: z.number().min(0).max(1000000),
    insuranceRequired: z.boolean(),
    insuranceValue: z.number().min(0).max(1000000)
  }).refine(data => !data.insuranceRequired || data.insuranceValue > 0, {
    message: "Insurance value is required when insurance is requested",
    path: ["insuranceValue"]
  }),

  // Delivery
  delivery: z.object({
    deadline: z.string().datetime("Invalid deadline format"),
    urgencyLevel: UrgencyLevelSchema,
    flexibleTiming: z.boolean().default(false),
    preferredDeliveryTime: z.object({
      start: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
      end: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    }).optional()
  }).refine(data => new Date(data.deadline) > new Date(), {
    message: "Deadline must be in the future",
    path: ["deadline"]
  }),

  // Payment
  payment: z.object({
    offeredAmount: z.number().min(0.01, "Payment must be greater than 0").max(10000),
    currency: CurrencySchema,
    paymentMethod: PaymentMethodSchema,
    isNegotiable: z.boolean().default(true),
    includesTip: z.boolean().default(false)
  }),

  // Tracking preferences
  tracking: z.object({
    smsUpdates: z.boolean().default(true),
    emailUpdates: z.boolean().default(true),
    realTimeTracking: z.boolean().default(false),
    pushNotifications: z.boolean().default(true)
  }),

  // Security
  security: z.object({
    requiresIdVerification: z.boolean().default(false),
    requiresBackgroundCheck: z.boolean().default(false),
    allowsPhotoUpdates: z.boolean().default(true)
  }),

  // Post settings
  status: PostStatusSchema.default('Draft'),
  visibility: z.object({
    isPublic: z.boolean().default(true),
    showContact: z.boolean().default(false)
  })
});

// Traveler Post Validation Schema
export const TravelerPostCreateSchema = z.object({
  // Trip information
  trip: z.object({
    title: z.string().min(1, "Trip title is required").max(100),
    description: z.string().max(1000).optional(),
    type: TripTypeSchema,
    dates: z.object({
      departure: z.string().datetime("Invalid departure date"),
      arrival: z.string().datetime("Invalid arrival date"),
      flexibilityDays: z.number().min(0).max(30).default(0)
    }).refine(data => new Date(data.departure) > new Date(), {
      message: "Departure date must be in the future",
      path: ["departure"]
    }).refine(data => new Date(data.arrival) > new Date(data.departure), {
      message: "Arrival date must be after departure",
      path: ["arrival"]
    }),
    transport: z.object({
      details: z.string().max(200).optional(),
      airlineCode: z.string().length(2).optional(),
      flightNumber: z.string().max(10).optional(),
      seatClass: SeatClassSchema.optional()
    })
  }),

  // Route
  route: RouteSchema,

  // Capacity
  capacity: z.object({
    availableSpace: SpaceSizeSchema,
    weightLimit: z.number().min(0.1, "Weight limit must be greater than 0").max(1000),
    dimensionLimits: DimensionsSchema,
    remainingCapacity: z.number().min(0).default(0)
  }),

  // Pricing
  pricing: z.object({
    pricePerKg: z.number().min(0.01, "Price must be greater than 0").max(1000),
    minimumCharge: z.number().min(0).max(1000).default(0),
    currency: CurrencySchema,
    discounts: z.object({
      bulkDiscount: z.number().min(0).max(50).default(0),
      frequentCustomer: z.number().min(0).max(50).default(0),
      longDistance: z.number().min(0).max(50).default(0)
    })
  }),

  // Restrictions
  restrictions: z.object({
    acceptableItems: z.array(z.string().max(50)).max(20),
    restrictedItems: z.array(z.string().max(50)).max(20),
    prohibitedItems: z.array(z.string().max(50)).max(20),
    requiresPreApproval: z.boolean().default(false)
  }),

  // Meeting preferences
  meetingPreferences: z.object({
    flexiblePickup: z.boolean().default(false),
    flexibleDropoff: z.boolean().default(false),
    contactPreference: ContactPreferenceSchema,
    preferredMeetingLocations: z.object({
      pickup: z.array(z.string().max(100)).max(10),
      dropoff: z.array(z.string().max(100)).max(10)
    }),
    availableTimeSlots: z.array(TimeSlotSchema).max(21) // Max 3 slots per day * 7 days
  }),

  // Experience
  experience: z.object({
    level: z.number().min(1).max(5).default(1),
    completedDeliveries: z.number().min(0).default(0),
    totalDistance: z.number().min(0).default(0),
    averageRating: z.number().min(0).max(5).default(0),
    frequentRoute: z.boolean().default(false)
  }),

  // Post settings
  status: PostStatusSchema.default('Draft'),
  visibility: z.object({
    isPublic: z.boolean().default(true),
    showContact: z.boolean().default(false)
  })
});

// Update schemas (for partial updates)
export const SenderPostUpdateSchema = SenderPostCreateSchema.partial();
export const TravelerPostUpdateSchema = TravelerPostCreateSchema.partial();

// Search/Filter schemas
export const PostSearchSchema = z.object({
  postType: z.enum(['sender', 'traveler']),
  origin: z.string().min(1).max(100).optional(),
  destination: z.string().min(1).max(100).optional(),
  departureDate: z.string().datetime().optional(),
  packageType: PackageTypeSchema.optional(),
  urgencyLevel: UrgencyLevelSchema.optional(),
  tripType: TripTypeSchema.optional(),
  maxWeight: z.number().positive().max(1000).optional(),
  maxPrice: z.number().positive().max(10000).optional(),
  minRating: z.number().min(1).max(5).optional(),
  sortBy: z.enum(['date', 'price', 'rating', 'distance']).default('date'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
  page: z.number().positive().default(1),
  limit: z.number().min(1).max(100).default(20)
});

// File upload schema
export const ImageUploadSchema = z.object({
  filename: z.string().min(1),
  mimetype: z.string().regex(/^image\/(jpeg|png|webp|gif)$/, "Invalid image format"),
  size: z.number().max(5 * 1024 * 1024, "Image must be less than 5MB")
});

// Response schemas
export const PostResponseSchema = z.object({
  id: z.string(),
  userId: z.string(),
  postType: z.enum(['sender', 'traveler']),
  status: PostStatusSchema,
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  expiresAt: z.string().datetime().optional()
});

export const PostListResponseSchema = z.object({
  posts: z.array(PostResponseSchema),
  total: z.number(),
  page: z.number(),
  totalPages: z.number(),
  hasNext: z.boolean(),
  hasPrev: z.boolean()
});

// Validation helper functions
export const validateSenderPost = (data: unknown) => {
  return SenderPostCreateSchema.safeParse(data);
};

export const validateTravelerPost = (data: unknown) => {
  return TravelerPostCreateSchema.safeParse(data);
};

export const validatePostSearch = (data: unknown) => {
  return PostSearchSchema.safeParse(data);
};

// Type exports for TypeScript
export type SenderPostInput = z.infer<typeof SenderPostCreateSchema>;
export type TravelerPostInput = z.infer<typeof TravelerPostCreateSchema>;
export type PostSearchInput = z.infer<typeof PostSearchSchema>;
export type PostResponse = z.infer<typeof PostResponseSchema>;
export type PostListResponse = z.infer<typeof PostListResponseSchema>;

// Custom validation rules
export const customValidations = {
  // Check if deadline is reasonable (not too far in future)
  reasonableDeadline: (deadline: string) => {
    const deadlineDate = new Date(deadline);
    const maxFutureDate = new Date();
    maxFutureDate.setFullYear(maxFutureDate.getFullYear() + 1);
    return deadlineDate <= maxFutureDate;
  },

  // Check if package dimensions are reasonable
  reasonableDimensions: (dimensions: { length: number; width: number; height: number; weight: number }) => {
    const volume = dimensions.length * dimensions.width * dimensions.height;
    const density = dimensions.weight / (volume / 1000000); // kg/m³
    return density >= 0.01 && density <= 2000; // Reasonable density range
  },

  // Check if route is not too short (minimum distance)
  minimumDistance: (origin: string, destination: string) => {
    // This would integrate with a mapping service
    return origin.toLowerCase() !== destination.toLowerCase();
  },

  // Check if pricing is reasonable
  reasonablePricing: (pricePerKg: number, distance?: number) => {
    const minPrice = 0.01;
    const maxPrice = distance ? distance * 0.5 : 100; // Max $0.50 per km
    return pricePerKg >= minPrice && pricePerKg <= maxPrice;
  }
};

export default {
  SenderPostCreateSchema,
  TravelerPostCreateSchema,
  PostSearchSchema,
  validateSenderPost,
  validateTravelerPost,
  validatePostSearch,
  customValidations
};