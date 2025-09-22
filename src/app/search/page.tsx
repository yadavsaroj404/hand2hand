"use client";
import React, { useState, useEffect } from "react";
import {
  Search,
  Filter,
  MapPin,
  Calendar,
  Package,
  Plane,
  Star,
  Clock,
  DollarSign,
  ArrowRight,
  SlidersHorizontal,
  X,
  TrendingUp,
  Zap,
  Users,
  Grid3x3,
  List,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import Link from "next/link";

// Move mock data outside component to prevent recreation on every render
const dummyAvatarUrl = "https://placehold.co/100x100/1e40af/ffffff?text=User";

const packageRequests = [
  {
    id: 1,
    title: "Send Documents to Delhi",
    description:
      "Important business documents that need urgent delivery for a client meeting.",
    origin: "Mumbai",
    destination: "Delhi",
    user: "Amit Sharma",
    avatar: dummyAvatarUrl,
    priority: "urgent",
    reward: "₹2,500",
    deadline: "2 days",
    rating: 4.9,
    verified: true,
    trending: true,
    weight: "0.5kg",
    size: "A4 envelope",
    createdAt: "2024-01-15",
  },
  {
    id: 2,
    title: "Medicine Delivery",
    description:
      "Life-saving medicines for elderly patient. Handle with extreme care.",
    origin: "Bangalore",
    destination: "Hyderabad",
    user: "Priya Reddy",
    avatar: dummyAvatarUrl,
    priority: "high",
    reward: "₹1,800",
    deadline: "1 day",
    rating: 4.8,
    verified: true,
    trending: false,
    weight: "1kg",
    size: "Small box",
    createdAt: "2024-01-14",
  },
  {
    id: 3,
    title: "Laptop Delivery for Student",
    description: "Brand new laptop for college student starting new semester.",
    origin: "Pune",
    destination: "Ahmedabad",
    user: "Rohit Patel",
    avatar: dummyAvatarUrl,
    priority: "medium",
    reward: "₹3,200",
    deadline: "3 days",
    rating: 4.7,
    verified: true,
    trending: true,
    weight: "2.5kg",
    size: "Laptop bag",
    createdAt: "2024-01-13",
  },
  {
    id: 4,
    title: "Wedding Invitation Cards",
    description: "Custom printed wedding invitations for family celebration.",
    origin: "Jaipur",
    destination: "Lucknow",
    user: "Neha Gupta",
    avatar: dummyAvatarUrl,
    priority: "low",
    reward: "₹1,500",
    deadline: "5 days",
    rating: 4.6,
    verified: false,
    trending: false,
    weight: "3kg",
    size: "Medium box",
    createdAt: "2024-01-12",
  },
  {
    id: 5,
    title: "Important Legal Documents",
    description: "Confidential legal papers for court proceedings.",
    origin: "Chandigarh",
    destination: "Goa",
    user: "Suresh Kumar",
    avatar: dummyAvatarUrl,
    priority: "urgent",
    reward: "₹2,800",
    deadline: "1 day",
    rating: 4.9,
    verified: true,
    trending: true,
    weight: "0.8kg",
    size: "Document folder",
    createdAt: "2024-01-11",
  },
  {
    id: 6,
    title: "Handmade Crafts",
    description: "Traditional handicrafts for cultural exhibition.",
    origin: "Kolkata",
    destination: "Bhopal",
    user: "Anjali Das",
    avatar: dummyAvatarUrl,
    priority: "medium",
    reward: "₹1,200",
    deadline: "4 days",
    rating: 4.5,
    verified: true,
    trending: false,
    weight: "5kg",
    size: "Large box",
    createdAt: "2024-01-10",
  },
];

const tripDetails = [
  {
    id: 1,
    title: "Business Trip to Kolkata",
    description:
      "Weekly business trip with reliable schedule and verified identity.",
    origin: "Chennai",
    destination: "Kolkata",
    user: "Rahul Singh",
    avatar: dummyAvatarUrl,
    capacity: "15kg available",
    price: "₹20/kg",
    departure: "Tomorrow",
    rating: 4.8,
    verified: true,
    trending: true,
    vehicle: "Car",
    duration: "12 hours",
    createdAt: "2024-01-15",
  },
  {
    id: 2,
    title: "Business Trip to Pune",
    description:
      "Regular business commute with extra space for small packages.",
    origin: "Delhi",
    destination: "Pune",
    user: "Sneha Verma",
    avatar: dummyAvatarUrl,
    capacity: "10kg available",
    price: "₹25/kg",
    departure: "3 days",
    rating: 4.9,
    verified: true,
    trending: false,
    vehicle: "Flight",
    duration: "2 hours",
    createdAt: "2024-01-14",
  },
  {
    id: 3,
    title: "Family Vacation to Goa",
    description: "Family road trip with plenty of space for packages.",
    origin: "Mumbai",
    destination: "Goa",
    user: "Vivek Joshi",
    avatar: dummyAvatarUrl,
    capacity: "20kg available",
    price: "₹15/kg",
    departure: "1 week",
    rating: 4.7,
    verified: true,
    trending: true,
    vehicle: "SUV",
    duration: "8 hours",
    createdAt: "2024-01-13",
  },
  {
    id: 4,
    title: "Weekend Getaway to Jaipur",
    description: "Quick weekend trip with return journey option.",
    origin: "Delhi",
    destination: "Jaipur",
    user: "Aditi Sharma",
    avatar: dummyAvatarUrl,
    capacity: "8kg available",
    price: "₹30/kg",
    departure: "2 days",
    rating: 4.6,
    verified: false,
    trending: false,
    vehicle: "Car",
    duration: "5 hours",
    createdAt: "2024-01-12",
  },
  {
    id: 5,
    title: "Return Trip to Lucknow",
    description: "Monthly home visit with consistent schedule.",
    origin: "Chennai",
    destination: "Lucknow",
    user: "Karan Mishra",
    avatar: dummyAvatarUrl,
    capacity: "12kg available",
    price: "₹22/kg",
    departure: "5 days",
    rating: 4.8,
    verified: true,
    trending: true,
    vehicle: "Train",
    duration: "18 hours",
    createdAt: "2024-01-11",
  },
  {
    id: 6,
    title: "Road Trip to Bhopal",
    description: "Scenic road trip with flexible schedule and stops.",
    origin: "Ahmedabad",
    destination: "Bhopal",
    user: "Divya Patel",
    avatar: dummyAvatarUrl,
    capacity: "18kg available",
    price: "₹18/kg",
    departure: "1 week",
    rating: 4.5,
    verified: true,
    trending: false,
    vehicle: "Car",
    duration: "10 hours",
    createdAt: "2024-01-10",
  },
];

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [userRole, setUserRole] = useState<"sender" | "traveler">("sender");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("relevance");
  const [filteredResults, setFilteredResults] = useState<any[]>([]);

  // Filter states
  const [filters, setFilters] = useState({
    origin: "",
    destination: "",
    dateFrom: "",
    dateTo: "",
    priceMin: "",
    priceMax: "",
    priority: "all",
    verified: false,
    trending: false,
  });

  // Get current posts based on user role
  const currentPosts = userRole === "traveler" ? packageRequests : tripDetails;

  // Filter and search logic
  useEffect(() => {
    let results = currentPosts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.user.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesOrigin =
        !filters.origin ||
        post.origin.toLowerCase().includes(filters.origin.toLowerCase());

      const matchesDestination =
        !filters.destination ||
        post.destination
          .toLowerCase()
          .includes(filters.destination.toLowerCase());

      const matchesVerified = !filters.verified || post.verified;
      const matchesTrending = !filters.trending || post.trending;

      const matchesPriority =
        filters.priority === "all" ||
        (userRole === "traveler" &&
          (post as any).priority === filters.priority);

      return (
        matchesSearch &&
        matchesOrigin &&
        matchesDestination &&
        matchesVerified &&
        matchesTrending &&
        matchesPriority
      );
    });

    // Sort results
    if (sortBy === "newest") {
      results.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    } else if (sortBy === "rating") {
      results.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "price" && userRole === "sender") {
      results.sort(
        (a, b) =>
          parseInt((a as any).price.replace(/[₹/kg]/g, "")) -
          parseInt((b as any).price.replace(/[₹/kg]/g, ""))
      );
    } else if (sortBy === "reward" && userRole === "traveler") {
      results.sort(
        (a, b) =>
          parseInt((b as any).reward.replace(/[₹,]/g, "")) -
          parseInt((a as any).reward.replace(/[₹,]/g, ""))
      );
    }

    setFilteredResults(results);
  }, [searchQuery, filters, sortBy, userRole]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-red-500/20 text-red-300 border-red-500/30";
      case "high":
        return "bg-orange-500/20 text-orange-300 border-orange-500/30";
      case "medium":
        return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
      case "low":
        return "bg-green-500/20 text-green-300 border-green-500/30";
      default:
        return "bg-gray-500/20 text-gray-300 border-gray-500/30";
    }
  };

  const clearFilters = () => {
    setFilters({
      origin: "",
      destination: "",
      dateFrom: "",
      dateTo: "",
      priceMin: "",
      priceMax: "",
      priority: "all",
      verified: false,
      trending: false,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950/80 via-black/90 to-blue-800/60 pt-28 pb-12 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-40 w-96 h-96 bg-green-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Search & Discover
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Find the perfect{" "}
            {userRole === "traveler"
              ? "package requests"
              : "trip opportunities"}{" "}
            with advanced search and filtering
          </p>
        </div>

        {/* Search and Controls */}
        <div className="bg-white/10 border border-white/20 rounded-3xl p-6 mb-8 backdrop-blur-xl shadow-2xl">
          {/* Main Search Bar */}
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={`Search ${
                  userRole === "traveler" ? "package requests" : "trips"
                }, locations, users...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* Role Toggle */}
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

          {/* Filter and Sort Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white hover:bg-white/20 transition-all duration-200"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
                {showFilters ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option
                  value="relevance"
                  className="bg-gray-900 text-white hover:bg-blue-600"
                >
                  Sort by Relevance
                </option>
                <option
                  value="newest"
                  className="bg-gray-900 text-white hover:bg-blue-600"
                >
                  Newest First
                </option>
                <option
                  value="rating"
                  className="bg-gray-900 text-white hover:bg-blue-600"
                >
                  Highest Rated
                </option>
                {userRole === "sender" && (
                  <option
                    value="price"
                    className="bg-gray-900 text-white hover:bg-blue-600"
                  >
                    Price: Low to High
                  </option>
                )}
                {userRole === "traveler" && (
                  <option
                    value="reward"
                    className="bg-gray-900 text-white hover:bg-blue-600"
                  >
                    Reward: High to Low
                  </option>
                )}
              </select>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-all duration-200 ${
                    viewMode === "grid"
                      ? "bg-blue-600 text-white"
                      : "bg-white/10 text-gray-400 hover:text-white"
                  }`}
                >
                  <Grid3x3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-all duration-200 ${
                    viewMode === "list"
                      ? "bg-blue-600 text-white"
                      : "bg-white/10 text-gray-400 hover:text-white"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              <span className="text-gray-400 text-sm">
                {filteredResults.length} results found
              </span>
            </div>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-6 p-6 bg-white/5 border border-white/10 rounded-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">
                    Origin
                  </label>
                  <input
                    type="text"
                    placeholder="From city"
                    value={filters.origin}
                    onChange={(e) =>
                      setFilters({ ...filters, origin: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">
                    Destination
                  </label>
                  <input
                    type="text"
                    placeholder="To city"
                    value={filters.destination}
                    onChange={(e) =>
                      setFilters({ ...filters, destination: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {userRole === "traveler" && (
                  <div>
                    <label className="block text-gray-300 text-sm font-semibold mb-2">
                      Priority
                    </label>
                    <select
                      value={filters.priority}
                      onChange={(e) =>
                        setFilters({ ...filters, priority: e.target.value })
                      }
                      className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Priorities</option>
                      <option value="urgent">Urgent</option>
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-2">
                    Date Range
                  </label>
                  <input
                    type="date"
                    value={filters.dateFrom}
                    onChange={(e) =>
                      setFilters({ ...filters, dateFrom: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-4 items-center">
                <label className="flex items-center gap-2 text-gray-300">
                  <input
                    type="checkbox"
                    checked={filters.verified}
                    onChange={(e) =>
                      setFilters({ ...filters, verified: e.target.checked })
                    }
                    className="rounded border-gray-600 bg-white/5 text-blue-600 focus:ring-blue-500"
                  />
                  Verified Users Only
                </label>
                <label className="flex items-center gap-2 text-gray-300">
                  <input
                    type="checkbox"
                    checked={filters.trending}
                    onChange={(e) =>
                      setFilters({ ...filters, trending: e.target.checked })
                    }
                    className="rounded border-gray-600 bg-white/5 text-blue-600 focus:ring-blue-500"
                  />
                  Trending Posts
                </label>
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600/20 border border-red-500/30 rounded-lg text-red-300 hover:bg-red-600/30 transition-all duration-200"
                >
                  <X className="w-4 h-4" />
                  Clear Filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Results Grid/List */}
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              : "space-y-6"
          }
        >
          {filteredResults.map((post, index) => (
            <div
              key={post.id}
              className={`group relative ${
                viewMode === "grid"
                  ? "flex flex-col p-6 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 shadow-2xl backdrop-blur-lg hover:scale-105 hover:shadow-3xl transition-all duration-500 overflow-hidden"
                  : "flex items-center gap-6 p-6 rounded-2xl bg-gradient-to-r from-white/10 to-white/5 border border-white/20 shadow-xl backdrop-blur-lg hover:bg-white/15 transition-all duration-300"
              }`}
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
              <div
                className={`flex items-center gap-4 ${
                  viewMode === "list" ? "flex-shrink-0" : "mb-6"
                }`}
              >
                <div className="relative">
                  <img
                    src={post.avatar}
                    alt={post.user}
                    className="w-14 h-14 rounded-full border-3 border-gradient-to-r from-blue-400 to-purple-400 object-cover shadow-lg"
                  />
                  {post.verified && (
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-white text-lg">
                      {post.user}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-yellow-300 text-sm font-semibold">
                        {post.rating}
                      </span>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400 flex items-center gap-2">
                    <span className="bg-blue-600/20 text-blue-300 px-2 py-1 rounded-full font-semibold">
                      {userRole === "traveler" ? "Sender" : "Traveler"}
                    </span>
                    {post.verified && (
                      <span className="text-green-400 text-xs">✓ Verified</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div
                className={`flex-1 space-y-4 ${
                  viewMode === "list" ? "min-w-0" : ""
                }`}
              >
                <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors duration-200">
                  {post.title}
                </h3>

                {viewMode === "list" && (
                  <p className="text-gray-400 text-sm line-clamp-2">
                    {post.description}
                  </p>
                )}

                {/* Route */}
                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl border border-blue-700/30">
                  <MapPin className="w-4 h-4 text-red-400 flex-shrink-0" />
                  <span className="text-blue-200 text-sm font-medium">
                    {post.origin}
                  </span>
                  <ArrowRight className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <span className="text-green-200 text-sm font-medium">
                    {post.destination}
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-3">
                  {userRole === "traveler" ? (
                    <>
                      {/* Package Request Details */}
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm">Reward:</span>
                        <span className="text-green-400 font-bold text-lg">
                          {(post as any).reward}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm">Deadline:</span>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4 text-orange-400" />
                          <span className="text-orange-300 font-semibold">
                            {(post as any).deadline}
                          </span>
                        </div>
                      </div>
                      {(post as any).priority && (
                        <div
                          className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${getPriorityColor(
                            (post as any).priority
                          )}`}
                        >
                          {(post as any).priority?.toUpperCase() || "NORMAL"}{" "}
                          PRIORITY
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      {/* Trip Details */}
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm">Price:</span>
                        <span className="text-green-400 font-bold text-lg">
                          {(post as any).price}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm">Capacity:</span>
                        <span className="text-blue-300 font-semibold">
                          {(post as any).capacity}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm">
                          Departure:
                        </span>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4 text-orange-400" />
                          <span className="text-orange-300 font-semibold">
                            {(post as any).departure}
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <Link href={userRole === "traveler" ? "/post/abc" : "/post/123"}>
                <button
                  className={`${
                    viewMode === "grid" ? "mt-6 w-full" : "flex-shrink-0"
                  } px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-lg hover:from-blue-700 hover:to-purple-700 hover:shadow-xl transition-all duration-300 transform hover:scale-105 group-hover:shadow-blue-500/25 cursor-pointer`}
                >
                  {userRole === "traveler" ? "View Request" : "View Trip"}
                </button>
              </Link>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-600/0 to-purple-600/0 group-hover:from-blue-600/10 group-hover:to-purple-600/10 transition-all duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredResults.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-700/50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-12 h-12 text-gray-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              No results found
            </h3>
            <p className="text-gray-400 mb-6">
              Try adjusting your search criteria or filters to find what you're
              looking for.
            </p>
            <button
              onClick={clearFilters}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Load More Button */}
        {filteredResults.length > 0 && (
          <div className="text-center mt-12">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-full shadow-lg hover:from-blue-700 hover:to-purple-700 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Load More Results
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
