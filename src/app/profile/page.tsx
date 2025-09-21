"use client";
import React, { useState } from "react";
import {
  BadgeCheck,
  Plane,
  Package,
  Star,
  StarHalf,
  MessageSquare,
  MapPin,
  Shield,
  Calendar,
  Weight,
  DollarSign,
  Clock,
  Phone,
  Mail,
  CheckCircle,
  X,
  Award,
  TrendingUp,
  Camera,
  FileText,
  Eye,
  EyeOff,
  Settings,
  Lock,
  Globe,
} from "lucide-react";
import keti from "@/assets/images/people/nepaliKeti1.jpg";
import Image from "next/image";

interface User {
  name: string;
  role: string;
  location: string;
  isVerified: boolean;
  avatar: string | null;
}
interface Activity {
  id: number;
  title: string;
  origin: string;
  destination: string;
  status: string;
  date: string;
}
interface QuickStats {
  tripsCompleted: number;
  packagesDelivered: number;
}

interface ProfileHeaderProps {
  DUMMY_USER: User;
  quickStats: QuickStats;
}

const DUMMY_USER: User = {
  name: "Shreya Rai",
  role: "Traveler & Sender",
  location: "Taplejung, Nepal",
  isVerified: true,
  avatar: null, // Using null to fall back to the placeholder
};

const DUMMY_STATS: QuickStats = {
  tripsCompleted: 15,
  packagesDelivered: 25,
};

const DUMMY_TRUST_SCORE = {
  score: 92,
  kycVerified: true,
  idVerified: true,
  phoneVerified: true,
  emailVerified: true,
  backgroundCheck: true,
  joinedDate: "March 2023",
  responseRate: 98,
  responseTime: "2 hours",
};

const DUMMY_SPECIALIZATIONS = [
  { type: "Documents", icon: FileText, preferred: true },
  { type: "Electronics", icon: Camera, preferred: true },
  { type: "Clothing", icon: Package, preferred: false },
  { type: "Medicine", icon: Shield, preferred: true },
  { type: "Food Items", icon: X, preferred: false },
];

const DUMMY_PREFERENCES = {
  maxWeight: "5 kg",
  maxValue: "$500",
  availableRoutes: ["Kathmandu-Delhi", "Mumbai-Pune", "Delhi-Kolkata"],
  earnings: {
    totalEarned: 2450,
    thisMonth: 320,
    avgPerTrip: 163,
  },
};
const DUMMY_RATINGS = {
  averageRating: 4.8,
  reviewCount: 42,
  reviews: [
    {
      id: 1,
      user: "Rahul S.",
      rating: 5,
      comment: "Quick and reliable delivery! Communication was excellent.",
      date: "2 days ago",
    },
    {
      id: 2,
      user: "Priya K.",
      rating: 5,
      comment: "Very trustworthy traveler. My parcel arrived perfectly.",
      date: "1 week ago",
    },
    {
      id: 3,
      user: "Amit V.",
      rating: 4,
      comment:
        "A little delayed, but the communication was fantastic. Good experience overall.",
      date: "1 month ago",
    },
    {
      id: 4,
      user: "Sneha M.",
      rating: 5,
      comment: "Saved me a ton of money. So much cheaper than a courier!",
      date: "2 months ago",
    },
  ],
};
const packagesSent: Activity[] = [
  {
    id: 1,
    title: "Documents to Delhi",
    origin: "Mumbai",
    destination: "Delhi",
    status: "Delivered",
    date: "Oct 12, 2023",
  },
  {
    id: 2,
    title: "Books for Cousin",
    origin: "Surat",
    destination: "Patna",
    status: "In Transit",
    date: "Nov 5, 2023",
  },
  {
    id: 3,
    title: "Mobile Phone Delivery",
    origin: "Nagpur",
    destination: "Indore",
    status: "Delivered",
    date: "Aug 20, 2023",
  },
];

const tripsPosted: Activity[] = [
  {
    id: 1,
    title: "Business Trip to Pune",
    origin: "Delhi",
    destination: "Pune",
    status: "Completed",
    date: "Oct 25, 2023",
  },
  {
    id: 2,
    title: "Weekend Trip to Goa",
    origin: "Mumbai",
    destination: "Goa",
    status: "Upcoming",
    date: "Dec 1, 2023",
  },
  {
    id: 3,
    title: "Family Visit to Kolkata",
    origin: "Chennai",
    destination: "Kolkata",
    status: "Completed",
    date: "Sep 15, 2023",
  },
];
export default function ProfileHeader() {
  const [view, setView] = useState<"packages" | "trips">("packages");

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={`full-${i}`} size={20} fill="#FFD700" stroke="#FFD700" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <StarHalf key="half" size={20} fill="#FFD700" stroke="#FFD700" />
      );
    }

    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star
          key={`empty-${i}`}
          size={20}
          stroke="#FFD700"
          className="text-gray-600"
        />
      );
    }

    return stars;
  };
  const currentActivities = view === "packages" ? packagesSent : tripsPosted;
  return (
    <>
      <section className="relative py-12 px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col md:flex-row items-center md:items-start md:space-x-8 p-8 rounded-2xl bg-white/5 border border-white/10 shadow-lg backdrop-blur-sm">
          {/* Profile Picture */}
          <div className="flex-shrink-0 relative mb-6 md:mb-0">
            <Image
              width={128}
              height={128}
              src={keti}
              alt={DUMMY_USER.name}
              className="w-32 h-32 rounded-full border-4 border-blue-600 object-cover shadow-xl"
            />
            {DUMMY_USER.isVerified && (
              <div className="absolute bottom-0 right-0 p-1 bg-green-500 rounded-full border-2 border-white transform translate-x-1 translate-y-1">
                <BadgeCheck size={20} className="text-white" />
              </div>
            )}
          </div>

          {/* User Info & Stats */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
              {DUMMY_USER.name}
            </h1>
            <p className="text-lg text-gray-300 mt-1">
              <span className="font-semibold">{DUMMY_USER.role}</span> |{" "}
              {DUMMY_USER.location}
            </p>
            <p className="text-sm text-blue-300 mt-1">
              Member since {DUMMY_TRUST_SCORE.joinedDate}
            </p>

            {/* Contact Info (Conditional) */}
            <div className="mt-4 flex gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Phone size={16} className="text-blue-400" />
                <span>+977-98xxxxxxxx</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Mail size={16} className="text-blue-400" />
                <span>shreya.r***@gmail.com</span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-6">
              <div className="flex items-center gap-2 p-3 rounded-xl bg-blue-600/20 text-blue-300 font-bold">
                <Plane size={20} />
                <span>{DUMMY_STATS.tripsCompleted} Trips</span>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-blue-600/20 text-blue-300 font-bold">
                <Package size={20} />
                <span>{DUMMY_STATS.packagesDelivered} Packages</span>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-green-600/20 text-green-300 font-bold">
                <Award size={20} />
                <span>{DUMMY_TRUST_SCORE.score}% Trust Score</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-4">
              <button className="px-6 py-2 rounded-full bg-blue-600 text-white font-bold shadow hover:bg-blue-700 transition-colors duration-200 flex items-center gap-2">
                <MessageSquare size={18} /> Message
              </button>
              <button className="px-6 py-2 rounded-full bg-white/10 text-blue-300 font-bold shadow hover:bg-blue-600 hover:text-white transition-colors duration-200 flex items-center gap-2">
                <Phone size={18} /> Call
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Safety Section */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 max-w-4xl mx-auto p-8 rounded-2xl bg-white/5 border border-white/10 shadow-lg backdrop-blur-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-extrabold text-white leading-tight">
              Trust & Safety
            </h2>
            <div className="flex items-center gap-2 text-green-400">
              <Globe size={20} />
              <span className="text-sm">Public Information</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Verification Status */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">
                Verification Status
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-green-400" />
                  <span className="text-gray-300">KYC Verified</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-green-400" />
                  <span className="text-gray-300">Government ID Verified</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-green-400" />
                  <span className="text-gray-300">Phone Number Verified</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-green-400" />
                  <span className="text-gray-300">Email Verified</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-green-400" />
                  <span className="text-gray-300">
                    Background Check Completed
                  </span>
                </div>
              </div>
            </div>

            {/* Response Metrics */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4">
                Response Metrics
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-xl bg-blue-600/20">
                  <span className="text-blue-300 font-semibold">
                    Response Rate
                  </span>
                  <span className="text-white font-bold">
                    {DUMMY_TRUST_SCORE.responseRate}%
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-blue-600/20">
                  <span className="text-blue-300 font-semibold">
                    Avg. Response Time
                  </span>
                  <span className="text-white font-bold">
                    {DUMMY_TRUST_SCORE.responseTime}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specializations & Preferences */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 max-w-4xl mx-auto p-8 rounded-2xl bg-white/5 border border-white/10 shadow-lg backdrop-blur-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Specializations */}
            <div>
              <h2 className="text-2xl font-extrabold text-white leading-tight mb-6">
                Item Specializations
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {DUMMY_SPECIALIZATIONS.map((spec, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 ${
                      spec.preferred
                        ? "bg-green-600/20 border-green-600 text-green-300"
                        : "bg-red-600/20 border-red-600 text-red-300"
                    }`}
                  >
                    <spec.icon size={20} />
                    <span className="font-semibold">{spec.type}</span>
                    {spec.preferred ? (
                      <CheckCircle size={16} className="ml-auto" />
                    ) : (
                      <X size={16} className="ml-auto" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Preferences & Limits */}
            <div>
              <h2 className="text-2xl font-extrabold text-white leading-tight mb-6">
                Preferences & Limits
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-xl bg-blue-600/20">
                  <div className="flex items-center gap-2">
                    <Weight size={18} className="text-blue-400" />
                    <span className="text-blue-300 font-semibold">
                      Max Weight
                    </span>
                  </div>
                  <span className="text-white font-bold">
                    {DUMMY_PREFERENCES.maxWeight}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-blue-600/20">
                  <div className="flex items-center gap-2">
                    <DollarSign size={18} className="text-blue-400" />
                    <span className="text-blue-300 font-semibold">
                      Max Value
                    </span>
                  </div>
                  <span className="text-white font-bold">
                    {DUMMY_PREFERENCES.maxValue}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Earnings Overview */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 max-w-4xl mx-auto p-8 rounded-2xl bg-white/5 border border-white/10 shadow-lg backdrop-blur-sm">
          <h2 className="text-3xl font-extrabold text-white leading-tight mb-8">
            Earnings Overview
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center p-6 rounded-xl bg-gradient-to-br from-green-600/20 to-green-800/20 border border-green-600">
              <TrendingUp size={32} className="text-green-400 mb-2" />
              <span className="text-2xl font-bold text-white">
                ${DUMMY_PREFERENCES.earnings.totalEarned}
              </span>
              <span className="text-green-300 font-semibold">Total Earned</span>
            </div>
            <div className="flex flex-col items-center p-6 rounded-xl bg-gradient-to-br from-blue-600/20 to-blue-800/20 border border-blue-600">
              <Calendar size={32} className="text-blue-400 mb-2" />
              <span className="text-2xl font-bold text-white">
                ${DUMMY_PREFERENCES.earnings.thisMonth}
              </span>
              <span className="text-blue-300 font-semibold">This Month</span>
            </div>
            <div className="flex flex-col items-center p-6 rounded-xl bg-gradient-to-br from-purple-600/20 to-purple-800/20 border border-purple-600">
              <DollarSign size={32} className="text-purple-400 mb-2" />
              <span className="text-2xl font-bold text-white">
                ${DUMMY_PREFERENCES.earnings.avgPerTrip}
              </span>
              <span className="text-purple-300 font-semibold">
                Avg. Per Trip
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 max-w-4xl mx-auto p-8 rounded-2xl bg-white/5 border border-white/10 shadow-lg backdrop-blur-sm">
          <h2 className="text-3xl font-extrabold text-white leading-tight mb-8">
            Popular Routes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {DUMMY_PREFERENCES.availableRoutes.map((route, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-4 rounded-xl bg-blue-600/20 border border-blue-700 text-blue-300"
              >
                <MapPin size={20} className="text-blue-400" />
                <span className="font-semibold">{route}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-12 px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 max-w-4xl mx-auto p-8 rounded-2xl bg-white/5 border border-white/10 shadow-lg backdrop-blur-sm">
          {/* Ratings Summary */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-extrabold text-white leading-tight">
                Reputation & Reviews
              </h2>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center">
                  {renderStars(DUMMY_RATINGS.averageRating)}
                </div>
                <span className="text-2xl font-bold text-white">
                  {DUMMY_RATINGS.averageRating.toFixed(1)}
                </span>
                <span className="text-gray-400">
                  ({DUMMY_RATINGS.reviewCount} reviews)
                </span>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2 p-3 rounded-xl bg-blue-600/20 text-blue-300 font-bold">
              <MessageSquare size={20} />
              <span>Read All Reviews</span>
            </div>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DUMMY_RATINGS.reviews.map((review) => (
              <div
                key={review.id}
                className="flex flex-col p-6 rounded-xl bg-white/5 border border-white/10 shadow-md"
              >
                <div className="flex items-center gap-4 mb-4">
                  <Image
                    width={40}
                    height={40}
                    src={keti}
                    alt={review.user}
                    className="w-10 h-10 rounded-full border-2 border-blue-600 object-cover"
                  />
                  <div>
                    <h4 className="text-lg font-bold text-white">
                      {review.user}
                    </h4>
                    <div className="flex items-center mt-1">
                      {renderStars(review.rating)}
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 italic mb-4">"{review.comment}"</p>
                <p className="text-sm text-gray-500 mt-auto">{review.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-12 px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 max-w-4xl mx-auto p-8 rounded-2xl bg-white/5 border border-white/10 shadow-lg backdrop-blur-sm">
          {/* Header & Toggle */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
            <h2 className="text-3xl font-extrabold text-white leading-tight">
              My Activities
            </h2>
            <div className="flex gap-2 p-1 rounded-full bg-blue-900/40">
              <button
                onClick={() => setView("packages")}
                className={`px-5 py-2 rounded-full font-bold text-sm transition-colors duration-200 ${
                  view === "packages"
                    ? "bg-blue-600 text-white shadow"
                    : "text-blue-300 hover:bg-blue-600/20 hover:text-white"
                }`}
              >
                <Package size={20} className="inline-block mr-2" /> Packages
                Sent
              </button>
              <button
                onClick={() => setView("trips")}
                className={`flex-1 px-5 py-2 rounded-full font-bold text-sm transition-colors duration-200 ${
                  view === "trips"
                    ? "bg-blue-600 text-white shadow"
                    : "text-blue-300 hover:bg-blue-600/20 hover:text-white"
                }`}
              >
                <Plane size={20} className="inline-block mr-2" /> Trips Posted
              </button>
            </div>
          </div>

          {/* Activities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex flex-col p-6 rounded-xl bg-white/5 border border-white/10 shadow-md transition-transform duration-300 hover:scale-[1.02]"
              >
                <div className="flex items-center gap-4 mb-4">
                  <Image
                    width={40}
                    height={40}
                    src={keti}
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-blue-600 object-cover"
                  />
                  <div>
                    <div className="font-bold text-white text-lg">
                      {activity.title}
                    </div>
                    <div className="text-xs text-gray-400">
                      {view === "packages" ? "Sent" : "Posted"} on{" "}
                      {activity.date}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300 mb-4">
                  <MapPin size={16} className="text-blue-400" />
                  <span className="font-semibold">{activity.origin}</span>
                  <span className="text-blue-400 font-bold">→</span>
                  <span className="font-semibold">{activity.destination}</span>
                </div>
                <div className="mt-auto">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                      activity.status === "Delivered" ||
                      activity.status === "Completed"
                        ? "bg-green-600/20 text-green-300"
                        : activity.status === "In Transit"
                        ? "bg-yellow-600/20 text-yellow-300"
                        : "bg-purple-600/20 text-purple-300"
                    }`}
                  >
                    {activity.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
