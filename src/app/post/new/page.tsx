"use client";
import React, { useState, useEffect } from "react";
import {
  Package,
  Plane,
  Shield,
  CheckCircle,
  MapPin,
  Calendar,
  DollarSign,
  Briefcase,
  Shirt,
  Smartphone,
  Camera,
  Upload,
  Send,
  PlaneTakeoff,
  Clock,
  Weight,
  Ruler,
  Star,
  Eye,
  Save,
  AlertCircle,
  ImageIcon,
  FileText,
  Zap,
  Users,
  MessageSquare,
  Bell,
  Globe,
  ArrowRight,
  Plus,
  X,
} from "lucide-react";
import Image from "next/image";

// Define user role type (this would come from Redux in the future)
type UserRole = "sender" | "traveler";

// Enhanced sender form state with new features
interface SenderFormState {
  packageName: string;
  packageType:
    | "Documents"
    | "Electronics"
    | "Clothes"
    | "Food"
    | "Fragile"
    | "Other"
    | "";
  weight: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  value: number;
  origin: string;
  destination: string;
  deliveryDeadline: string;
  paymentOffer: number;
  description: string;
  images: File[];
  urgencyLevel: "Low" | "Medium" | "High" | "Critical" | "";
  specialInstructions: string[];
  trackingPreferences: {
    smsUpdates: boolean;
    emailUpdates: boolean;
    realTimeTracking: boolean;
  };
  insuranceRequired: boolean;
  handlingInstructions: string;
}

// Enhanced traveler form state with new features
interface TravelerFormState {
  tripTitle: string;
  origin: string;
  destination: string;
  departureDate: string;
  arrivalDate: string;
  availableSpace: "Small" | "Medium" | "Large" | "Extra Large" | "";
  weightLimit: number;
  pricePerKg: number;
  description: string;
  tripType: "Flight" | "Car" | "Train" | "Bus" | "";
  vehicleDetails: string;
  acceptableItems: string[];
  restrictedItems: string[];
  meetingPreferences: {
    flexiblePickup: boolean;
    flexibleDropoff: boolean;
    contactPreference: "WhatsApp" | "Phone" | "In-App" | "";
  };
  frequentRoute: boolean;
  experienceLevel: number; // 1-5 stars
}

// Sender Form Component
const SenderForm: React.FC<{
  form: SenderFormState;
  onChange: (field: keyof SenderFormState, value: any) => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  packageTypeIcons: any;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemoveImage: (index: number) => void;
  onAddInstruction: (instruction: string) => void;
  onRemoveInstruction: (index: number) => void;
}> = ({
  form,
  onChange,
  currentStep,
  packageTypeIcons,
  onImageUpload,
  onRemoveImage,
  onAddInstruction,
  onRemoveInstruction,
}) => {
  const [newInstruction, setNewInstruction] = useState("");

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white mb-6">
              Package Details
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Package Name *
                </label>
                <input
                  type="text"
                  value={form.packageName}
                  onChange={(e) => onChange("packageName", e.target.value)}
                  className="w-full px-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="e.g., Birthday gift for mom"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Package Type *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {Object.entries(packageTypeIcons).map(([type, iconData]) => {
                    const { icon, color } = iconData as {
                      icon: React.ReactNode;
                      color: string;
                    };
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => onChange("packageType", type)}
                        className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all ${
                          form.packageType === type
                            ? "border-blue-400 bg-blue-500/20 text-white"
                            : "border-blue-700/30 hover:border-blue-600/50 text-gray-300"
                        }`}
                      >
                        <div className={color}>{icon}</div>
                        <span className="text-xs mt-1 text-current">
                          {type}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  value={form.weight}
                  onChange={(e) =>
                    onChange("weight", parseFloat(e.target.value) || 0)
                  }
                  className="w-full px-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="0.0"
                  step="0.1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Length (cm)
                </label>
                <input
                  type="number"
                  value={form.dimensions.length}
                  onChange={(e) =>
                    onChange("dimensions", {
                      ...form.dimensions,
                      length: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-full px-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Value ($)
                </label>
                <input
                  type="number"
                  value={form.value}
                  onChange={(e) =>
                    onChange("value", parseFloat(e.target.value) || 0)
                  }
                  className="w-full px-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="0.00"
                  step="0.01"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white mb-6">
              Locations & Timeline
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  From *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={form.origin}
                    onChange={(e) => onChange("origin", e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., New York, NY"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  To *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={form.destination}
                    onChange={(e) => onChange("destination", e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Los Angeles, CA"
                  />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Delivery Deadline *
                </label>
                <input
                  type="date"
                  value={form.deliveryDeadline}
                  onChange={(e) => onChange("deliveryDeadline", e.target.value)}
                  className="w-full px-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Payment Offer ($)
                </label>
                <input
                  type="number"
                  value={form.paymentOffer}
                  onChange={(e) =>
                    onChange("paymentOffer", parseFloat(e.target.value) || 0)
                  }
                  className="w-full px-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="0.00"
                  step="0.01"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Urgency Level
              </label>
              <div className="grid grid-cols-4 gap-2">
                {["Low", "Medium", "High", "Critical"].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => onChange("urgencyLevel", level)}
                    className={`p-3 rounded-xl border-2 transition-all ${
                      form.urgencyLevel === level
                        ? "border-orange-400 bg-orange-500/20 text-white"
                        : "border-blue-700/30 hover:border-blue-600/50 text-gray-300"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white mb-6">
              Additional Details
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Package Images
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={onImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-400">Click to upload images</p>
                </label>

                {form.images.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 mt-4">
                    {form.images.map((file, index) => (
                      <div key={index} className="relative">
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`Package image ${index + 1}`}
                          className="w-full h-20 object-cover rounded-lg"
                        />
                        <button
                          onClick={() => onRemoveImage(index)}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Special Instructions
              </label>
              <div className="flex space-x-2 mb-2">
                <input
                  type="text"
                  value={newInstruction}
                  onChange={(e) => setNewInstruction(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Add special instruction..."
                />
                <button
                  type="button"
                  onClick={() => {
                    onAddInstruction(newInstruction);
                    setNewInstruction("");
                  }}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2">
                {form.specialInstructions.map((instruction, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-blue-900/20 p-2 rounded-lg"
                  >
                    <span className="text-sm">{instruction}</span>
                    <button
                      onClick={() => onRemoveInstruction(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Description
              </label>
              <textarea
                value={form.description}
                onChange={(e) => onChange("description", e.target.value)}
                rows={4}
                className="w-full px-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Provide additional details about your package..."
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white mb-6">
              Preferences & Security
            </h3>

            <div className="bg-blue-900/20 p-6 rounded-xl border border-blue-700/30">
              <h4 className="font-medium text-white mb-4">
                Tracking Preferences
              </h4>
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={form.trackingPreferences.smsUpdates}
                    onChange={(e) =>
                      onChange("trackingPreferences", {
                        ...form.trackingPreferences,
                        smsUpdates: e.target.checked,
                      })
                    }
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-300">
                    SMS Updates
                  </span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={form.trackingPreferences.emailUpdates}
                    onChange={(e) =>
                      onChange("trackingPreferences", {
                        ...form.trackingPreferences,
                        emailUpdates: e.target.checked,
                      })
                    }
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-300">
                    Email Updates
                  </span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={form.trackingPreferences.realTimeTracking}
                    onChange={(e) =>
                      onChange("trackingPreferences", {
                        ...form.trackingPreferences,
                        realTimeTracking: e.target.checked,
                      })
                    }
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-300">
                    Real-time GPS Tracking
                  </span>
                </label>
              </div>
            </div>

            <div className="bg-blue-900/20 p-6 rounded-xl border border-blue-700/30">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={form.insuranceRequired}
                  onChange={(e) =>
                    onChange("insuranceRequired", e.target.checked)
                  }
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-300">
                  Require Insurance Coverage
                </span>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Handling Instructions
              </label>
              <textarea
                value={form.handlingInstructions}
                onChange={(e) =>
                  onChange("handlingInstructions", e.target.value)
                }
                rows={3}
                className="w-full px-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Any special handling requirements..."
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return <div>{renderStep()}</div>;
};

// Traveler Form Component
const TravelerForm: React.FC<{
  form: TravelerFormState;
  onChange: (field: keyof TravelerFormState, value: any) => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  tripTypeIcons: any;
}> = ({ form, onChange, currentStep, tripTypeIcons }) => {
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white mb-6">
              Trip Details
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Trip Title *
              </label>
              <input
                type="text"
                value={form.tripTitle}
                onChange={(e) => onChange("tripTitle", e.target.value)}
                className="w-full px-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Business trip to LA"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Trip Type
              </label>
              <div className="grid grid-cols-4 gap-2">
                {Object.entries(tripTypeIcons).map(([type, iconData]) => {
                  const { icon, color } = iconData as {
                    icon: React.ReactNode;
                    color: string;
                  };
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => onChange("tripType", type)}
                      className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all ${
                        form.tripType === type
                          ? "border-purple-400 bg-purple-500/20 text-white"
                          : "border-blue-700/30 hover:border-blue-600/50 text-gray-300"
                      }`}
                    >
                      <div className={color}>{icon}</div>
                      <span className="text-xs mt-1 text-current">{type}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  From *
                </label>
                <input
                  type="text"
                  value={form.origin}
                  onChange={(e) => onChange("origin", e.target.value)}
                  className="w-full px-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., New York, NY"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  To *
                </label>
                <input
                  type="text"
                  value={form.destination}
                  onChange={(e) => onChange("destination", e.target.value)}
                  className="w-full px-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Los Angeles, CA"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Departure Date *
                </label>
                <input
                  type="date"
                  value={form.departureDate}
                  onChange={(e) => onChange("departureDate", e.target.value)}
                  className="w-full px-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Arrival Date *
                </label>
                <input
                  type="date"
                  value={form.arrivalDate}
                  onChange={(e) => onChange("arrivalDate", e.target.value)}
                  className="w-full px-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white mb-6">
              Capacity & Pricing
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Available Space
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {["Small", "Medium", "Large", "Extra Large"].map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => onChange("availableSpace", size)}
                      className={`p-3 rounded-xl border-2 transition-all text-sm ${
                        form.availableSpace === size
                          ? "border-purple-400 bg-purple-500/20 text-white"
                          : "border-blue-700/30 hover:border-blue-600/50 text-gray-300"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Weight Limit (kg)
                </label>
                <input
                  type="number"
                  value={form.weightLimit}
                  onChange={(e) =>
                    onChange("weightLimit", parseFloat(e.target.value) || 0)
                  }
                  className="w-full px-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., 10"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Price per kg ($)
              </label>
              <input
                type="number"
                value={form.pricePerKg}
                onChange={(e) =>
                  onChange("pricePerKg", parseFloat(e.target.value) || 0)
                }
                className="w-full px-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., 5.00"
                step="0.01"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Experience Level
              </label>
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => onChange("experienceLevel", star)}
                    className={`w-8 h-8 ${
                      star <= form.experienceLevel
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                  >
                    <Star className="w-full h-full fill-current" />
                  </button>
                ))}
                <span className="ml-4 text-sm text-gray-400">
                  {form.experienceLevel === 1 && "Beginner"}
                  {form.experienceLevel === 2 && "Novice"}
                  {form.experienceLevel === 3 && "Intermediate"}
                  {form.experienceLevel === 4 && "Advanced"}
                  {form.experienceLevel === 5 && "Expert"}
                </span>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white mb-6">
              Preferences & Details
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Trip Description
              </label>
              <textarea
                value={form.description}
                onChange={(e) => onChange("description", e.target.value)}
                rows={4}
                className="w-full px-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Describe your trip and any special considerations..."
              />
            </div>

            <div className="bg-blue-900/20 p-6 rounded-xl border border-blue-700/30">
              <h4 className="font-medium text-white mb-4">
                Meeting Preferences
              </h4>
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={form.meetingPreferences.flexiblePickup}
                    onChange={(e) =>
                      onChange("meetingPreferences", {
                        ...form.meetingPreferences,
                        flexiblePickup: e.target.checked,
                      })
                    }
                    className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                  />
                  <span className="ml-2 text-sm text-gray-300">
                    Flexible pickup times
                  </span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={form.meetingPreferences.flexibleDropoff}
                    onChange={(e) =>
                      onChange("meetingPreferences", {
                        ...form.meetingPreferences,
                        flexibleDropoff: e.target.checked,
                      })
                    }
                    className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                  />
                  <span className="ml-2 text-sm text-gray-300">
                    Flexible dropoff times
                  </span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={form.frequentRoute}
                    onChange={(e) =>
                      onChange("frequentRoute", e.target.checked)
                    }
                    className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                  />
                  <span className="ml-2 text-sm text-gray-300">
                    This is a frequent route for me
                  </span>
                </label>
              </div>
            </div>

            {form.tripType && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Vehicle Details
                </label>
                <input
                  type="text"
                  value={form.vehicleDetails}
                  onChange={(e) => onChange("vehicleDetails", e.target.value)}
                  className="w-full px-4 py-3 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., 2020 Honda Civic, Flight AA123"
                />
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return <div>{renderStep()}</div>;
};

// Preview Modal Component
const PreviewModal: React.FC<{
  userRole: UserRole;
  senderForm: SenderFormState;
  travelerForm: TravelerFormState;
  onClose: () => void;
}> = ({ userRole, senderForm, travelerForm, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <div className="p-6 border-b border-blue-700/30">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold text-white">
              Preview Your Post
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-300"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {userRole === "sender" ? (
            <div className="space-y-4">
              <h4 className="font-medium text-lg">{senderForm.packageName}</h4>
              <div className="text-sm text-gray-400">
                <p>
                  <strong>Type:</strong> {senderForm.packageType}
                </p>
                <p>
                  <strong>Route:</strong> {senderForm.origin} →{" "}
                  {senderForm.destination}
                </p>
                <p>
                  <strong>Deadline:</strong> {senderForm.deliveryDeadline}
                </p>
                <p>
                  <strong>Payment:</strong> ${senderForm.paymentOffer}
                </p>
              </div>
              <p className="text-gray-700">{senderForm.description}</p>
            </div>
          ) : (
            <div className="space-y-4">
              <h4 className="font-medium text-lg">{travelerForm.tripTitle}</h4>
              <div className="text-sm text-gray-400">
                <p>
                  <strong>Route:</strong> {travelerForm.origin} →{" "}
                  {travelerForm.destination}
                </p>
                <p>
                  <strong>Dates:</strong> {travelerForm.departureDate} -{" "}
                  {travelerForm.arrivalDate}
                </p>
                <p>
                  <strong>Space:</strong> {travelerForm.availableSpace}
                </p>
                <p>
                  <strong>Price:</strong> ${travelerForm.pricePerKg}/kg
                </p>
              </div>
              <p className="text-gray-700">{travelerForm.description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const PostCreationPage: React.FC = () => {
  // This would eventually come from Redux store
  const [userRole, setUserRole] = useState<UserRole>("sender"); // Simulated user role
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [showPreview, setShowPreview] = useState<boolean>(false);
  const [isDraft, setIsDraft] = useState<boolean>(false);

  const [senderForm, setSenderForm] = useState<SenderFormState>({
    packageName: "",
    packageType: "",
    weight: 0,
    dimensions: { length: 0, width: 0, height: 0 },
    value: 0,
    origin: "",
    destination: "",
    deliveryDeadline: "",
    paymentOffer: 0,
    description: "",
    images: [],
    urgencyLevel: "",
    specialInstructions: [],
    trackingPreferences: {
      smsUpdates: true,
      emailUpdates: true,
      realTimeTracking: false,
    },
    insuranceRequired: false,
    handlingInstructions: "",
  });

  const [travelerForm, setTravelerForm] = useState<TravelerFormState>({
    tripTitle: "",
    origin: "",
    destination: "",
    departureDate: "",
    arrivalDate: "",
    availableSpace: "",
    weightLimit: 0,
    pricePerKg: 0,
    description: "",
    tripType: "",
    vehicleDetails: "",
    acceptableItems: [],
    restrictedItems: [],
    meetingPreferences: {
      flexiblePickup: false,
      flexibleDropoff: false,
      contactPreference: "",
    },
    frequentRoute: false,
    experienceLevel: 1,
  });

  // Simulate user role detection (would come from Redux)
    // useEffect(() => {
    //   // This would be: const userRole = useSelector(state => state.user.role)
    //   setUserRole("sender"); // Temporary hardcoded value
    // }, []);

  const totalSteps = userRole === "sender" ? 4 : 3;

  // Enhanced form validation
  const validateForm = () => {
    if (userRole === "sender") {
      return (
        senderForm.packageName &&
        senderForm.packageType &&
        senderForm.origin &&
        senderForm.destination &&
        senderForm.deliveryDeadline
      );
    } else {
      return (
        travelerForm.tripTitle &&
        travelerForm.origin &&
        travelerForm.destination &&
        travelerForm.departureDate &&
        travelerForm.arrivalDate
      );
    }
  };

  // Handle form field changes for sender
  const handleSenderInputChange = (
    field: keyof SenderFormState,
    value: any
  ) => {
    setSenderForm((prev) => ({ ...prev, [field]: value }));
  };

  // Handle form field changes for traveler
  const handleTravelerInputChange = (
    field: keyof TravelerFormState,
    value: any
  ) => {
    setTravelerForm((prev) => ({ ...prev, [field]: value }));
  };

  // Handle form submission with enhanced feedback
  const handlePostCreation = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      alert("Please fill in all required fields");
      return;
    }

    setIsLoading(true);

    if (userRole === "sender") {
      console.log("Creating sender post with data:", senderForm);
      // Enhanced sender API call would go here
    } else {
      console.log("Creating traveler post with data:", travelerForm);
      // Enhanced traveler API call would go here
    }

    // Simulate API call with realistic delay
    setTimeout(() => {
      setIsLoading(false);
      const message =
        userRole === "sender"
          ? "Package delivery request created successfully! We'll notify you when travelers respond."
          : "Travel offer posted successfully! Senders can now contact you for deliveries.";
      alert(message);
      // In production: clear form, redirect, or show success modal
    }, 2000);
  };

  const saveDraft = () => {
    setIsDraft(true);
    setTimeout(() => setIsDraft(false), 1000);
  };

  // Enhanced package type icons with colors
  const packageTypeIcons = {
    Documents: {
      icon: <FileText className="w-5 h-5" />,
      color: "text-blue-500",
    },
    Electronics: {
      icon: <Smartphone className="w-5 h-5" />,
      color: "text-purple-500",
    },
    Clothes: { icon: <Shirt className="w-5 h-5" />, color: "text-pink-500" },
    Food: { icon: <Package className="w-5 h-5" />, color: "text-orange-500" },
    Fragile: {
      icon: <AlertCircle className="w-5 h-5" />,
      color: "text-red-500",
    },
    Other: { icon: <Package className="w-5 h-5" />, color: "text-gray-500" },
  };

  const tripTypeIcons = {
    Flight: { icon: <Plane className="w-5 h-5" />, color: "text-blue-500" },
    Car: { icon: <MapPin className="w-5 h-5" />, color: "text-green-500" },
    Train: { icon: <Clock className="w-5 h-5" />, color: "text-purple-500" },
    Bus: { icon: <Users className="w-5 h-5" />, color: "text-orange-500" },
  };

  const addSpecialInstruction = (instruction: string) => {
    if (
      instruction.trim() &&
      !senderForm.specialInstructions.includes(instruction)
    ) {
      setSenderForm((prev) => ({
        ...prev,
        specialInstructions: [...prev.specialInstructions, instruction],
      }));
    }
  };

  const removeSpecialInstruction = (index: number) => {
    setSenderForm((prev) => ({
      ...prev,
      specialInstructions: prev.specialInstructions.filter(
        (_, i) => i !== index
      ),
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setSenderForm((prev) => ({ ...prev, images: [...prev.images, ...files] }));
  };

  const removeImage = (index: number) => {
    setSenderForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950/60 via-black/90 to-blue-800/40 pt-20">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-600/20 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-purple-600/20 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-40 w-72 h-72 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Enhanced Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mb-6 shadow-lg">
            {userRole === "sender" ? (
              <Package className="w-10 h-10 text-white" />
            ) : (
              <PlaneTakeoff className="w-10 h-10 text-white" />
            )}
          </div>

          <h1 className="text-4xl font-bold text-white mb-4">
            {userRole === "sender" ? "Send a Package" : "Offer Travel Space"}
          </h1>

          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {userRole === "sender"
              ? "Connect with travelers heading your way and get your packages delivered safely and affordably."
              : "Help others by offering space in your journey and earn money while you travel."}
          </p>

          {/* Dynamic role indicator */}
          <div className="mt-6 inline-flex items-center px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 shadow-sm">
            <div
              className={`w-3 h-3 rounded-full mr-3 ${
                userRole === "sender" ? "bg-blue-500" : "bg-purple-500"
              }`}
            ></div>
            <span className="text-sm font-medium text-gray-300 capitalize">
              {userRole} Mode
            </span>
          </div>
        </div>

        {/* Main Form Container */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/5 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/10 overflow-hidden">
            {/* Progress Bar */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6">
              <div className="flex justify-between items-center text-white">
                <div className="flex items-center space-x-4">
                  <div className="text-sm font-medium">
                    Step {currentStep} of {totalSteps}
                  </div>
                  <div className="flex-1 bg-white/20 rounded-full h-2 w-64">
                    <div
                      className="bg-white rounded-full h-2 transition-all duration-500 ease-out"
                      style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={saveDraft}
                    disabled={isDraft}
                    className="flex items-center space-x-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    <span className="text-sm">
                      {isDraft ? "Saved!" : "Save Draft"}
                    </span>
                  </button>
                  <button
                    onClick={() => setShowPreview(!showPreview)}
                    className="flex items-center space-x-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    <span className="text-sm">Preview</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Form Content */}
            <form onSubmit={handlePostCreation} className="p-8">
              {userRole === "sender" ? (
                <SenderForm
                  form={senderForm}
                  onChange={handleSenderInputChange}
                  currentStep={currentStep}
                  setCurrentStep={setCurrentStep}
                  packageTypeIcons={packageTypeIcons}
                  onImageUpload={handleImageUpload}
                  onRemoveImage={removeImage}
                  onAddInstruction={addSpecialInstruction}
                  onRemoveInstruction={removeSpecialInstruction}
                />
              ) : (
                <TravelerForm
                  form={travelerForm}
                  onChange={handleTravelerInputChange}
                  currentStep={currentStep}
                  setCurrentStep={setCurrentStep}
                  tripTypeIcons={tripTypeIcons}
                />
              )}

              {/* Action Buttons */}
              <div className="flex justify-between items-center mt-12 pt-8 border-t border-blue-700/30">
                <div className="flex space-x-4">
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={() => setCurrentStep(currentStep - 1)}
                      className="px-6 py-3 border border-blue-700/30 text-gray-300 rounded-xl hover:bg-blue-900/20 transition-colors"
                    >
                      Previous
                    </button>
                  )}
                </div>

                <div className="flex space-x-4">
                  {currentStep < totalSteps ? (
                    <button
                      type="button"
                      onClick={() => setCurrentStep(currentStep + 1)}
                      className="flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      <span>Next Step</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isLoading || !validateForm()}
                      className="flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                          <span>Creating...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>
                            Create {userRole === "sender" ? "Request" : "Offer"}
                          </span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <PreviewModal
          userRole={userRole}
          senderForm={senderForm}
          travelerForm={travelerForm}
          onClose={() => setShowPreview(false)}
        />
      )}
    </div>
  );
};

export default PostCreationPage;
