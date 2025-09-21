"use client";
import React, { useState } from "react";
import { Package, Plane, ArrowRight, MapPin, Clock, Star, Zap, TrendingUp, Filter, Search, ExternalLink, ChevronRight } from "lucide-react";

export default function FreshRecommendations() {
  const [userRole, setUserRole] = useState<"sender" | "traveler">("sender");
  const [activeFilter, setActiveFilter] = useState<"all" | "trending" | "recent">("all");
  const dummyAvatarUrl = "https://placehold.co/100x100/1e40af/ffffff?text=User";

  const packageRequests = [
    {
      id: 1,
      title: "Send Documents to Delhi",
      origin: "Mumbai",
      destination: "Delhi",
      user: "Amit",
      avatar: dummyAvatarUrl,
      priority: "urgent",
      reward: "₹2,500",
      deadline: "2 days",
      rating: 4.9,
      verified: true,
      trending: true,
    },
    {
      id: 2,
      title: "Medicine Delivery",
      origin: "Bangalore",
      destination: "Hyderabad",
      user: "Priya",
      avatar: dummyAvatarUrl,
      priority: "high",
      reward: "₹1,800",
      deadline: "1 day",
      rating: 4.8,
      verified: true,
      trending: false,
    },
    {
      id: 3,
      title: "Laptop Delivery for Student",
      origin: "Pune",
      destination: "Ahmedabad",
      user: "Rohit",
      avatar: dummyAvatarUrl,
      priority: "medium",
      reward: "₹3,200",
      deadline: "3 days",
      rating: 4.7,
      verified: true,
      trending: true,
    },
    {
      id: 4,
      title: "Gift Parcel to Family",
      origin: "Jaipur",
      destination: "Lucknow",
      user: "Neha",
      avatar: dummyAvatarUrl,
      priority: "low",
      reward: "₹1,500",
      deadline: "5 days",
      rating: 4.6,
      verified: false,
      trending: false,
    },
    {
      id: 5,
      title: "Important Documents",
      origin: "Chandigarh",
      destination: "Goa",
      user: "Suresh",
      avatar: dummyAvatarUrl,
      priority: "urgent",
      reward: "₹2,800",
      deadline: "1 day",
      rating: 4.9,
      verified: true,
      trending: true,
    },
    {
      id: 6,
      title: "Clothes Delivery",
      origin: "Kolkata",
      destination: "Bhopal",
      user: "Anjali",
      avatar: dummyAvatarUrl,
      priority: "medium",
      reward: "₹1,200",
      deadline: "4 days",
      rating: 4.5,
      verified: true,
      trending: false,
    },
  ];

  const tripDetails = [
    {
      id: 1,
      title: "Trip to Kolkata",
      origin: "Chennai",
      destination: "Kolkata",
      user: "Rahul",
      avatar: dummyAvatarUrl,
      capacity: "15kg available",
      price: "₹20/kg",
      departure: "Tomorrow",
      rating: 4.8,
      verified: true,
      trending: true,
    },
    {
      id: 2,
      title: "Business Trip to Pune",
      origin: "Delhi",
      destination: "Pune",
      user: "Sneha",
      avatar: dummyAvatarUrl,
      capacity: "10kg available",
      price: "₹25/kg",
      departure: "3 days",
      rating: 4.9,
      verified: true,
      trending: false,
    },
    {
      id: 3,
      title: "Family Vacation to Goa",
      origin: "Mumbai",
      destination: "Goa",
      user: "Vivek",
      avatar: dummyAvatarUrl,
      capacity: "20kg available",
      price: "₹15/kg",
      departure: "1 week",
      rating: 4.7,
      verified: true,
      trending: true,
    },
    {
      id: 4,
      title: "Weekend Getaway to Jaipur",
      origin: "Delhi",
      destination: "Jaipur",
      user: "Aditi",
      avatar: dummyAvatarUrl,
      capacity: "8kg available",
      price: "₹30/kg",
      departure: "2 days",
      rating: 4.6,
      verified: false,
      trending: false,
    },
    {
      id: 5,
      title: "Return Trip to Lucknow",
      origin: "Chennai",
      destination: "Lucknow",
      user: "Karan",
      avatar: dummyAvatarUrl,
      capacity: "12kg available",
      price: "₹22/kg",
      departure: "5 days",
      rating: 4.8,
      verified: true,
      trending: true,
    },
    {
      id: 6,
      title: "Road Trip to Bhopal",
      origin: "Ahmedabad",
      destination: "Bhopal",
      user: "Divya",
      avatar: dummyAvatarUrl,
      capacity: "18kg available",
      price: "₹18/kg",
      departure: "1 week",
      rating: 4.5,
      verified: true,
      trending: false,
    },
  ];

  const currentPosts = userRole === "traveler" ? packageRequests : tripDetails;
  const cardTitle = userRole === "traveler" ? "Package Request" : "Trip Details";
  const buttonText = userRole === "traveler" ? "View Request" : "View Trip";
  const userLabel = userRole === "traveler" ? "Sender" : "Traveler";

  // Filter posts based on active filter
  const filteredPosts = currentPosts.filter(post => {
    if (activeFilter === "trending") return post.trending;
    if (activeFilter === "recent") return post.id <= 3; // Mock recent filter
    return true; // "all"
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent": return "bg-red-500/20 text-red-300 border-red-500/30";
      case "high": return "bg-orange-500/20 text-orange-300 border-orange-500/30";
      case "medium": return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
      case "low": return "bg-green-500/20 text-green-300 border-green-500/30";
      default: return "bg-gray-500/20 text-gray-300 border-gray-500/30";
    }
  };
  
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-950/80 via-black/90 to-blue-800/60 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-40 w-96 h-96 bg-green-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Enhanced Header Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <TrendingUp className="w-8 h-8 text-blue-400 animate-pulse" />
            <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Fresh Recommendations
            </h2>
          </div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Discover trending posts near you and connect with verified community members
          </p>
        </div>

        {/* Control Panel */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-12 gap-6">
          {/* Role Toggle */}
          <div className="flex items-center gap-4">
            <span className="text-gray-400 font-semibold">View as:</span>
            <div className="flex gap-2 p-1 bg-white/10 rounded-full backdrop-blur-sm border border-white/20">
              <button
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 transform ${
                  userRole === "sender"
                    ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg scale-105"
                    : "text-blue-300 hover:bg-blue-600/20 hover:text-white"
                }`}
                onClick={() => setUserRole("sender")}
              >
                <Package className="w-4 h-4" /> Sender
              </button>
              <button
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 transform ${
                  userRole === "traveler"
                    ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg scale-105"
                    : "text-purple-300 hover:bg-purple-600/20 hover:text-white"
                }`}
                onClick={() => setUserRole("traveler")}
              >
                <Plane className="w-4 h-4" /> Traveler
              </button>
            </div>
          </div>

          {/* Filter Options */}
          <div className="flex items-center gap-4">
            <Filter className="w-5 h-5 text-gray-400" />
            <div className="flex gap-2">
              {[
                { key: "all", label: "All Posts", icon: null },
                { key: "trending", label: "Trending", icon: <TrendingUp className="w-4 h-4" /> },
                { key: "recent", label: "Recent", icon: <Clock className="w-4 h-4" /> },
              ].map((filter) => (
                <button
                  key={filter.key}
                  onClick={() => setActiveFilter(filter.key as any)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    activeFilter === filter.key
                      ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg"
                      : "bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white border border-white/20"
                  }`}
                >
                  {filter.icon}
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        {/* Enhanced Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => (
            <div
              key={post.id}
              className="group relative flex flex-col p-6 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 shadow-2xl backdrop-blur-lg hover:scale-105 hover:shadow-3xl transition-all duration-500 overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Trending Badge */}
              {post.trending && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 animate-pulse">
                  <Zap className="w-3 h-3" />
                  Trending
                </div>
              )}

              {/* User Section */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <img
                    src={post.avatar}
                    alt={post.user}
                    className="w-14 h-14 rounded-full border-3 border-gradient-to-r from-blue-400 to-purple-400 object-cover shadow-lg"
                  />
                  {post.verified && (
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-white text-lg">{post.user}</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-yellow-300 text-sm font-semibold">{post.rating}</span>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400 flex items-center gap-2">
                    <span className="bg-blue-600/20 text-blue-300 px-2 py-1 rounded-full font-semibold">
                      {userLabel}
                    </span>
                    {post.verified && <span className="text-green-400 text-xs">✓ Verified</span>}
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="flex-1 space-y-4">
                <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors duration-200">
                  {post.title}
                </h3>

                {/* Route */}
                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl border border-blue-700/30">
                  <MapPin className="w-4 h-4 text-red-400 flex-shrink-0" />
                  <span className="text-blue-200 text-sm font-medium">{post.origin}</span>
                  <ArrowRight className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span className="text-green-200 text-sm font-medium">{post.destination}</span>
                </div>

                {/* Details */}
                <div className="space-y-3">
                  {userRole === "traveler" ? (
                    <>
                      {/* Package Request Details */}
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm">Reward:</span>
                        <span className="text-green-400 font-bold text-lg">{(post as any).reward}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm">Deadline:</span>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4 text-orange-400" />
                          <span className="text-orange-300 font-semibold">{(post as any).deadline}</span>
                        </div>
                      </div>
                      <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${getPriorityColor((post as any).priority)}`}>
                        {(post as any).priority.toUpperCase()} PRIORITY
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Trip Details */}
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm">Price:</span>
                        <span className="text-green-400 font-bold text-lg">{(post as any).price}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm">Capacity:</span>
                        <span className="text-blue-300 font-semibold">{(post as any).capacity}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm">Departure:</span>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4 text-orange-400" />
                          <span className="text-orange-300 font-semibold">{(post as any).departure}</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <button className="mt-6 w-full px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-lg hover:from-blue-700 hover:to-purple-700 hover:shadow-xl transition-all duration-300 transform hover:scale-105 group-hover:shadow-blue-500/25">
                {buttonText}
              </button>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-600/0 to-purple-600/0 group-hover:from-blue-600/10 group-hover:to-purple-600/10 transition-all duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Search CTA Section */}
        <div className="mt-16 relative overflow-hidden">
          {/* Background Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-green-600/20 rounded-3xl blur-3xl"></div>
          
          <div className="relative bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-8 md:p-12 backdrop-blur-xl shadow-2xl">
            <div className="text-center max-w-4xl mx-auto">
              {/* Header */}
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                  <Search className="w-8 h-8 text-white" />
                </div>
              </div>
              
              <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Looking for Something Specific?
              </h3>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Explore thousands of {userRole === "traveler" ? "package requests" : "trip opportunities"} with advanced search filters. 
                Find the perfect match for your {userRole === "traveler" ? "travel route" : "delivery needs"}.
              </p>
              
              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/10">
                  <MapPin className="w-6 h-6 text-blue-400 flex-shrink-0" />
                  <div className="text-left">
                    <h4 className="text-white font-semibold">Location Based</h4>
                    <p className="text-gray-400 text-sm">Search by city, route, or region</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/10">
                  <Filter className="w-6 h-6 text-purple-400 flex-shrink-0" />
                  <div className="text-left">
                    <h4 className="text-white font-semibold">Smart Filters</h4>
                    <p className="text-gray-400 text-sm">Price, date, size, and priority filters</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/10">
                  <Star className="w-6 h-6 text-yellow-400 flex-shrink-0" />
                  <div className="text-left">
                    <h4 className="text-white font-semibold">Verified Users</h4>
                    <p className="text-gray-400 text-sm">Connect with trusted community members</p>
                  </div>
                </div>
              </div>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-full shadow-lg hover:from-blue-700 hover:to-purple-700 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <Search className="w-5 h-5" />
                  <span>Browse All {userRole === "traveler" ? "Requests" : "Trips"}</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
                
                <button className="group flex items-center gap-3 px-8 py-4 bg-white/10 text-white font-bold rounded-full border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm">
                  <ExternalLink className="w-5 h-5" />
                  <span>Advanced Search</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
              
              {/* Quick Stats */}
              <div className="mt-8 flex items-center justify-center gap-8 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>Live Updates</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <span>Real-time Matching</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                  <span>Instant Notifications</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-gradient-to-br from-blue-900/30 to-blue-700/20 border border-blue-700/30 rounded-2xl backdrop-blur-sm">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">2,547+</h3>
            <p className="text-blue-200">Active Requests</p>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-purple-900/30 to-purple-700/20 border border-purple-700/30 rounded-2xl backdrop-blur-sm">
            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">1,832+</h3>
            <p className="text-purple-200">Available Trips</p>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-green-900/30 to-green-700/20 border border-green-700/30 rounded-2xl backdrop-blur-sm">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">4.9/5</h3>
            <p className="text-green-200">Average Rating</p>
          </div>
        </div>
      </div>
    </section>
  );
}
