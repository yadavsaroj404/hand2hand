const mongoose = require('mongoose');

// Enum definitions for better data consistency
const PACKAGE_TYPES = ['Documents', 'Electronics', 'Clothes', 'Food', 'Fragile', 'Other'];
const URGENCY_LEVELS = ['Low', 'Medium', 'High', 'Critical'];
const TRIP_TYPES = ['Flight', 'Car', 'Train', 'Bus'];
const SPACE_SIZES = ['Small', 'Medium', 'Large', 'Extra Large'];
const CONTACT_PREFERENCES = ['WhatsApp', 'Phone', 'In-App'];
const POST_STATUS = ['Draft', 'Active', 'Matched', 'In Transit', 'Delivered', 'Cancelled', 'Expired'];
const POST_TYPES = ['sender', 'traveler'];

// Base schema for common fields
const BasePostSchema = {
  // User and Post Management
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  postType: {
    type: String,
    enum: POST_TYPES,
    required: true,
    index: true
  },
  status: {
    type: String,
    enum: POST_STATUS,
    default: 'Draft',
    index: true
  },
  
  // Location Data (Common to both types)
  route: {
    origin: {
      address: { type: String, required: true },
      city: { type: String, required: true },
      country: { type: String, required: true },
      coordinates: {
        lat: { type: Number },
        lng: { type: Number }
      },
      placeId: String // Google Places ID for accuracy
    },
    destination: {
      address: { type: String, required: true },
      city: { type: String, required: true },
      country: { type: String, required: true },
      coordinates: {
        lat: { type: Number },
        lng: { type: Number }
      },
      placeId: String
    },
    distance: Number, // in kilometers
    estimatedDuration: Number // in hours
  },
  
  // Timing
  timeline: {
    createdAt: { type: Date, default: Date.now, index: true },
    updatedAt: { type: Date, default: Date.now },
    expiresAt: { type: Date, index: true }, // Auto-expire posts
    isUrgent: { type: Boolean, default: false }
  },
  
  // Visibility and Privacy
  visibility: {
    isPublic: { type: Boolean, default: true },
    isPromoted: { type: Boolean, default: false },
    showContact: { type: Boolean, default: false }
  },
  
  // Analytics and Engagement
  analytics: {
    views: { type: Number, default: 0 },
    interests: { type: Number, default: 0 }, // How many people showed interest
    matches: [{ 
      userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      matchedAt: { type: Date, default: Date.now },
      status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' }
    }],
    reports: [{
      reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      reason: String,
      reportedAt: { type: Date, default: Date.now }
    }]
  },
  
  // Reviews and Trust
  reviews: [{
    reviewerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    rating: { type: Number, min: 1, max: 5 },
    comment: String,
    reviewedAt: { type: Date, default: Date.now }
  }],
  
  // Communication
  communications: [{
    participantId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    lastMessage: String,
    lastMessageAt: Date,
    unreadCount: { type: Number, default: 0 }
  }]
};

// Sender-specific schema
const SenderPostSchema = new mongoose.Schema({
  ...BasePostSchema,
  
  // Package Details
  package: {
    name: { type: String, required: true, trim: true },
    type: { 
      type: String, 
      enum: PACKAGE_TYPES, 
      required: true,
      index: true 
    },
    description: { type: String, trim: true },
    
    // Physical Properties
    dimensions: {
      length: { type: Number, min: 0 }, // in cm
      width: { type: Number, min: 0 },
      height: { type: Number, min: 0 },
      weight: { type: Number, required: true, min: 0 } // in kg
    },
    
    // Value and Insurance
    declaredValue: { type: Number, min: 0 }, // in USD
    insuranceRequired: { type: Boolean, default: false },
    insuranceValue: { type: Number, min: 0 },
    
    // Visual Documentation
    images: [{
      url: String,
      filename: String,
      uploadedAt: { type: Date, default: Date.now },
      isMain: { type: Boolean, default: false }
    }],
    
    // Handling Instructions
    specialInstructions: [String],
    handlingInstructions: { type: String, trim: true },
    isFragile: { type: Boolean, default: false },
    requiresSignature: { type: Boolean, default: false }
  },
  
  // Delivery Requirements
  delivery: {
    deadline: { type: Date, required: true, index: true },
    urgencyLevel: { 
      type: String, 
      enum: URGENCY_LEVELS,
      default: 'Medium',
      index: true 
    },
    flexibleTiming: { type: Boolean, default: false },
    preferredDeliveryTime: {
      start: String, // "09:00"
      end: String    // "17:00"
    }
  },
  
  // Payment and Incentives
  payment: {
    offeredAmount: { type: Number, required: true, min: 0 },
    currency: { type: String, default: 'USD' },
    paymentMethod: { type: String, enum: ['cash', 'digital', 'both'], default: 'digital' },
    isNegotiable: { type: Boolean, default: true },
    includesTip: { type: Boolean, default: false }
  },
  
  // Tracking and Notifications
  tracking: {
    preferences: {
      smsUpdates: { type: Boolean, default: true },
      emailUpdates: { type: Boolean, default: true },
      realTimeTracking: { type: Boolean, default: false },
      pushNotifications: { type: Boolean, default: true }
    },
    trackingNumber: String,
    currentLocation: {
      lat: Number,
      lng: Number,
      updatedAt: Date
    }
  },
  
  // Security and Verification
  security: {
    requiresIdVerification: { type: Boolean, default: false },
    requiresBackgroundCheck: { type: Boolean, default: false },
    allowsPhotoUpdates: { type: Boolean, default: true }
  }
});

// Traveler-specific schema
const TravelerPostSchema = new mongoose.Schema({
  ...BasePostSchema,
  
  // Trip Information
  trip: {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    type: { 
      type: String, 
      enum: TRIP_TYPES,
      required: true,
      index: true 
    },
    
    // Travel Dates
    dates: {
      departure: { type: Date, required: true, index: true },
      arrival: { type: Date, required: true },
      flexibilityDays: { type: Number, default: 0 } // How many days flexible
    },
    
    // Vehicle/Transport Details
    transport: {
      details: { type: String, trim: true }, // "2020 Honda Civic", "Flight AA123"
      airlineCode: String,
      flightNumber: String,
      seatClass: { type: String, enum: ['economy', 'premium', 'business', 'first'] }
    }
  },
  
  // Capacity and Space
  capacity: {
    availableSpace: { 
      type: String, 
      enum: SPACE_SIZES,
      required: true 
    },
    weightLimit: { type: Number, required: true, min: 0 }, // in kg
    dimensionLimits: {
      maxLength: { type: Number, min: 0 },
      maxWidth: { type: Number, min: 0 },
      maxHeight: { type: Number, min: 0 }
    },
    remainingCapacity: { type: Number, default: 0 } // Dynamically updated
  },
  
  // Pricing and Economics
  pricing: {
    pricePerKg: { type: Number, required: true, min: 0 },
    minimumCharge: { type: Number, default: 0 },
    currency: { type: String, default: 'USD' },
    discounts: {
      bulkDiscount: { type: Number, default: 0 }, // percentage
      frequentCustomer: { type: Number, default: 0 },
      longDistance: { type: Number, default: 0 }
    }
  },
  
  // Item Restrictions and Preferences
  restrictions: {
    acceptableItems: [String],
    restrictedItems: [String],
    prohibitedItems: [String],
    requiresPreApproval: { type: Boolean, default: false }
  },
  
  // Meeting and Coordination
  meetingPreferences: {
    flexiblePickup: { type: Boolean, default: false },
    flexibleDropoff: { type: Boolean, default: false },
    contactPreference: { 
      type: String, 
      enum: CONTACT_PREFERENCES,
      default: 'In-App' 
    },
    preferredMeetingLocations: {
      pickup: [String], // Array of preferred pickup locations
      dropoff: [String]
    },
    availableTimeSlots: [{
      day: String, // "monday", "tuesday", etc.
      startTime: String, // "09:00"
      endTime: String    // "17:00"
    }]
  },
  
  // Experience and Trust
  experience: {
    level: { type: Number, min: 1, max: 5, default: 1 }, // 1-5 stars
    completedDeliveries: { type: Number, default: 0 },
    totalDistance: { type: Number, default: 0 }, // Total km traveled
    averageRating: { type: Number, default: 0 },
    frequentRoute: { type: Boolean, default: false }
  },
  
  // Current Trip Status
  tripStatus: {
    currentStatus: { 
      type: String, 
      enum: ['planned', 'boarding', 'in-transit', 'arrived', 'completed'],
      default: 'planned' 
    },
    currentLocation: {
      lat: Number,
      lng: Number,
      updatedAt: Date
    },
    estimatedArrival: Date,
    delays: [{
      reason: String,
      delayMinutes: Number,
      reportedAt: { type: Date, default: Date.now }
    }]
  }
});

// Indexes for better query performance
SenderPostSchema.index({ 'route.origin.city': 1, 'route.destination.city': 1 });
SenderPostSchema.index({ 'delivery.deadline': 1, status: 1 });
SenderPostSchema.index({ 'package.type': 1, 'delivery.urgencyLevel': 1 });
SenderPostSchema.index({ userId: 1, 'timeline.createdAt': -1 });

TravelerPostSchema.index({ 'route.origin.city': 1, 'route.destination.city': 1 });
TravelerPostSchema.index({ 'trip.dates.departure': 1, status: 1 });
TravelerPostSchema.index({ 'trip.type': 1, 'capacity.availableSpace': 1 });
TravelerPostSchema.index({ userId: 1, 'timeline.createdAt': -1 });

// Middleware for automatic updates
SenderPostSchema.pre('save', function(next) {
  this.timeline.updatedAt = new Date();
  
  // Auto-expire posts after 30 days if no expiry set
  if (!this.timeline.expiresAt) {
    this.timeline.expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  }
  
  // Set urgency flag
  if (this.delivery.urgencyLevel === 'Critical' || this.delivery.urgencyLevel === 'High') {
    this.timeline.isUrgent = true;
  }
  
  next();
});

TravelerPostSchema.pre('save', function(next) {
  this.timeline.updatedAt = new Date();
  
  // Auto-expire posts after trip arrival + 7 days
  if (!this.timeline.expiresAt && this.trip.dates.arrival) {
    this.timeline.expiresAt = new Date(this.trip.dates.arrival.getTime() + 7 * 24 * 60 * 60 * 1000);
  }
  
  // Update remaining capacity based on confirmed bookings
  // This would be calculated based on related booking documents
  
  next();
});

// Instance methods for business logic
SenderPostSchema.methods.canBeMatched = function() {
  return this.status === 'Active' && 
         this.delivery.deadline > new Date() && 
         this.timeline.expiresAt > new Date();
};

TravelerPostSchema.methods.hasAvailableCapacity = function(requiredWeight) {
  return this.capacity.remainingCapacity >= requiredWeight &&
         this.trip.dates.departure > new Date() &&
         this.status === 'Active';
};

// Static methods for common queries
SenderPostSchema.statics.findActiveInRoute = function(origin, destination) {
  return this.find({
    status: 'Active',
    'route.origin.city': new RegExp(origin, 'i'),
    'route.destination.city': new RegExp(destination, 'i'),
    'delivery.deadline': { $gte: new Date() }
  }).populate('userId', 'name rating profileImage');
};

TravelerPostSchema.statics.findAvailableForRoute = function(origin, destination, departureDate) {
  return this.find({
    status: 'Active',
    'route.origin.city': new RegExp(origin, 'i'),
    'route.destination.city': new RegExp(destination, 'i'),
    'trip.dates.departure': { 
      $gte: new Date(departureDate),
      $lte: new Date(new Date(departureDate).getTime() + 7 * 24 * 60 * 60 * 1000)
    },
    'capacity.remainingCapacity': { $gt: 0 }
  }).populate('userId', 'name rating profileImage experienceLevel');
};

// Create models
const SenderPost = mongoose.model('SenderPost', SenderPostSchema);
const TravelerPost = mongoose.model('TravelerPost', TravelerPostSchema);

module.exports = {
  SenderPost,
  TravelerPost,
  PACKAGE_TYPES,
  URGENCY_LEVELS,
  TRIP_TYPES,
  SPACE_SIZES,
  CONTACT_PREFERENCES,
  POST_STATUS,
  POST_TYPES
};