"use client";
import React, { useState } from "react";
import {
  Package,
  Plane,
  TrendingUp,
  Clock,
  MapPin,
  Star,
  Bell,
  Plus,
  Search,
  Filter,
  Calendar,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  DollarSign,
  Users,
  Eye,
  MessageCircle,
  MoreVertical,
  Activity,
  Zap,
} from "lucide-react";

export default function DashboardPage() {
  const [userRole, setUserRole] = useState<"sender" | "traveler">("sender");
  const [activeTab, setActiveTab] = useState<"active" | "completed" | "requests">("active");

  const dummyAvatarUrl = "https://placehold.co/100x100/1e40af/ffffff?text=User";

  // Mock data for active transactions
  const activeTransactions = [
    {
      id: 1,
      type: userRole === "sender" ? "package" : "trip",
      title: userRole === "sender" ? "Documents to Delhi" : "Business Trip to Delhi",
      origin: "Mumbai",
      destination: "Delhi",
      status: "confirmed",
      partner: userRole === "sender" ? "Rahul Singh" : "Amit Sharma",
      partnerAvatar: dummyAvatarUrl,
      partnerRating: 4.8,
      amount: userRole === "sender" ? "₹2,500" : "₹2,500",
      date: "Tomorrow",
      progress: 60,
      nextAction: userRole === "sender" ? "Prepare for pickup" : "Confirm pickup location",
    },
    {
      id: 2,
      type: userRole === "sender" ? "package" : "trip",
      title: userRole === "sender" ? "Medicine Package" : "Family Trip to Goa",
      origin: "Bangalore",
      destination: userRole === "sender" ? "Hyderabad" : "Goa",
      status: "in_transit",
      partner: userRole === "sender" ? "Priya Reddy" : "Neha Gupta",
      partnerAvatar: dummyAvatarUrl,
      partnerRating: 4.9,
      amount: userRole === "sender" ? "₹1,800" : "₹3,200",
      date: "In 2 days",
      progress: 85,
      nextAction: "Track delivery",
    },
  ];

  // Mock data for pending requests
  const pendingRequests = [
    {
      id: 1,
      type: userRole === "sender" ? "sent" : "received",
      title: userRole === "sender" ? "Laptop Delivery Request" : "Package Request from Rohit",
      partner: userRole === "sender" ? "Vivek Joshi" : "Rohit Patel",
      partnerAvatar: dummyAvatarUrl,
      route: "Pune → Ahmedabad",
      amount: "₹3,200",
      date: "3 days ago",
      priority: "medium",
    },
    {
      id: 2,
      type: userRole === "sender" ? "sent" : "received",
      title: userRole === "sender" ? "Gift Package Request" : "Package Request from Anjali",
      partner: userRole === "sender" ? "Aditi Sharma" : "Anjali Das",
      partnerAvatar: dummyAvatarUrl,
      route: "Jaipur → Lucknow",
      amount: "₹1,500",
      date: "1 day ago",
      priority: "low",
    },
  ];

  // Mock stats
  const stats = {
    sender: {
      totalDeliveries: 24,
      successRate: 96,
      avgRating: 4.8,
      totalSpent: "₹45,200",
    },
    traveler: {
      totalTrips: 18,
      successRate: 98,
      avgRating: 4.9,
      totalEarned: "₹32,500",
    },
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "bg-blue-500/20 text-blue-300 border-blue-500/30";
      case "in_transit": return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
      case "delivered": return "bg-green-500/20 text-green-300 border-green-500/30";
      case "pending": return "bg-orange-500/20 text-orange-300 border-orange-500/30";
      default: return "bg-gray-500/20 text-gray-300 border-gray-500/30";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-500/20 text-red-300 border-red-500/30";
      case "medium": return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
      case "low": return "bg-green-500/20 text-green-300 border-green-500/30";
      default: return "bg-gray-500/20 text-gray-300 border-gray-500/30";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950/80 via-black/90 to-blue-800/60 pt-20 pb-12 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-40 w-96 h-96 bg-green-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                Dashboard
              </h1>
              <p className="text-gray-300">
                Welcome back! Here's what's happening with your {userRole === "sender" ? "deliveries" : "trips"}.
              </p>
            </div>
            
            {/* Role Toggle */}
            <div className="flex gap-2 p-1 bg-white/10 rounded-full backdrop-blur-sm border border-white/20">
              <button
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-all duration-300 transform ${
                  userRole === "sender"
                    ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg scale-105"
                    : "text-blue-300 hover:bg-blue-600/20 hover:text-white"
                }`}
                onClick={() => setUserRole("sender")}
              >
                <Package className="w-4 h-4" /> Sender
              </button>
              <button
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-all duration-300 transform ${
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

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <button className="group flex items-center gap-3 p-4 bg-gradient-to-r from-blue-600/20 to-blue-500/10 border border-blue-500/30 rounded-2xl hover:from-blue-600/30 hover:to-blue-500/20 transition-all duration-300 transform hover:scale-105">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <Plus className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <h3 className="text-white font-bold">
                  {userRole === "sender" ? "Post Package" : "Post Trip"}
                </h3>
                <p className="text-blue-200 text-sm">Create new {userRole === "sender" ? "delivery request" : "travel opportunity"}</p>
              </div>
            </button>

            <button className="group flex items-center gap-3 p-4 bg-gradient-to-r from-purple-600/20 to-purple-500/10 border border-purple-500/30 rounded-2xl hover:from-purple-600/30 hover:to-purple-500/20 transition-all duration-300 transform hover:scale-105">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <Search className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <h3 className="text-white font-bold">
                  {userRole === "sender" ? "Find Travelers" : "Find Packages"}
                </h3>
                <p className="text-purple-200 text-sm">Browse available {userRole === "sender" ? "travelers" : "delivery requests"}</p>
              </div>
            </button>

            <button className="group flex items-center gap-3 p-4 bg-gradient-to-r from-green-600/20 to-green-500/10 border border-green-500/30 rounded-2xl hover:from-green-600/30 hover:to-green-500/20 transition-all duration-300 transform hover:scale-105">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <Bell className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <h3 className="text-white font-bold">Notifications</h3>
                <p className="text-green-200 text-sm">Check updates & messages</p>
              </div>
            </button>

            <button className="group flex items-center gap-3 p-4 bg-gradient-to-r from-orange-600/20 to-orange-500/10 border border-orange-500/30 rounded-2xl hover:from-orange-600/30 hover:to-orange-500/20 transition-all duration-300 transform hover:scale-105">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <h3 className="text-white font-bold">Analytics</h3>
                <p className="text-orange-200 text-sm">View your performance stats</p>
              </div>
            </button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-6 backdrop-blur-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-300 text-sm font-semibold">
                Total {userRole === "sender" ? "Deliveries" : "Trips"}
              </h3>
              <Package className="w-5 h-5 text-blue-400" />
            </div>
            <p className="text-2xl font-bold text-white mb-1">
              {userRole === "sender" ? stats.sender.totalDeliveries : stats.traveler.totalTrips}
            </p>
            <span className="text-green-400 text-sm">+12% this month</span>
          </div>

          <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-6 backdrop-blur-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-300 text-sm font-semibold">Success Rate</h3>
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <p className="text-2xl font-bold text-white mb-1">
              {userRole === "sender" ? stats.sender.successRate : stats.traveler.successRate}%
            </p>
            <span className="text-green-400 text-sm">Excellent rating!</span>
          </div>

          <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-6 backdrop-blur-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-300 text-sm font-semibold">Average Rating</h3>
              <Star className="w-5 h-5 text-yellow-400" />
            </div>
            <p className="text-2xl font-bold text-white mb-1">
              {userRole === "sender" ? stats.sender.avgRating : stats.traveler.avgRating}
            </p>
            <span className="text-yellow-400 text-sm">⭐⭐⭐⭐⭐</span>
          </div>

          <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-6 backdrop-blur-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-300 text-sm font-semibold">
                Total {userRole === "sender" ? "Spent" : "Earned"}
              </h3>
              <DollarSign className="w-5 h-5 text-green-400" />
            </div>
            <p className="text-2xl font-bold text-white mb-1">
              {userRole === "sender" ? stats.sender.totalSpent : stats.traveler.totalEarned}
            </p>
            <span className="text-green-400 text-sm">This year</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Active Transactions */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-6 backdrop-blur-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">
                  Active {userRole === "sender" ? "Deliveries" : "Trips"}
                </h2>
                <div className="flex gap-2">
                  {["active", "completed", "requests"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab as any)}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                        activeTab === tab
                          ? "bg-blue-600 text-white"
                          : "bg-white/10 text-gray-400 hover:text-white hover:bg-white/20"
                      }`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {activeTab === "active" && activeTransactions.map((transaction, index) => (
                  <div
                    key={transaction.id}
                    className="group p-4 bg-gradient-to-r from-white/5 to-white/2 border border-white/10 rounded-2xl hover:from-white/10 hover:to-white/5 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-white font-bold text-lg group-hover:text-blue-300 transition-colors duration-200">
                          {transaction.title}
                        </h3>
                        <div className="flex items-center gap-2 text-gray-400 text-sm">
                          <MapPin className="w-4 h-4" />
                          <span>{transaction.origin} → {transaction.destination}</span>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(transaction.status)}`}>
                        {transaction.status.replace('_', ' ').toUpperCase()}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mb-4">
                      <img
                        src={transaction.partnerAvatar}
                        alt={transaction.partner}
                        className="w-10 h-10 rounded-full border-2 border-blue-400"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-white font-semibold">{transaction.partner}</span>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span className="text-yellow-300 text-sm">{transaction.partnerRating}</span>
                          </div>
                        </div>
                        <p className="text-gray-400 text-sm">{transaction.nextAction}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-green-400 font-bold text-lg">{transaction.amount}</p>
                        <p className="text-gray-400 text-sm">{transaction.date}</p>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-3">
                      <div className="flex justify-between text-sm text-gray-400 mb-1">
                        <span>Progress</span>
                        <span>{transaction.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-600 to-green-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${transaction.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200">
                        View Details
                      </button>
                      <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-colors duration-200">
                        <MessageCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}

                {activeTab === "requests" && pendingRequests.map((request, index) => (
                  <div
                    key={request.id}
                    className="group p-4 bg-gradient-to-r from-white/5 to-white/2 border border-white/10 rounded-2xl hover:from-white/10 hover:to-white/5 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-white font-bold text-lg group-hover:text-blue-300 transition-colors duration-200">
                          {request.title}
                        </h3>
                        <div className="flex items-center gap-2 text-gray-400 text-sm">
                          <MapPin className="w-4 h-4" />
                          <span>{request.route}</span>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-bold border ${getPriorityColor(request.priority)}`}>
                        {request.priority.toUpperCase()}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mb-4">
                      <img
                        src={request.partnerAvatar}
                        alt={request.partner}
                        className="w-10 h-10 rounded-full border-2 border-purple-400"
                      />
                      <div className="flex-1">
                        <span className="text-white font-semibold">{request.partner}</span>
                        <p className="text-gray-400 text-sm">Sent {request.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-green-400 font-bold text-lg">{request.amount}</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {userRole === "traveler" ? (
                        <>
                          <button className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors duration-200">
                            Accept
                          </button>
                          <button className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors duration-200">
                            Decline
                          </button>
                        </>
                      ) : (
                        <>
                          <button className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200">
                            View Status
                          </button>
                          <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors duration-200">
                            Cancel
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-6 backdrop-blur-lg">
              <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-400" />
                Recent Activity
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <div className="flex-1">
                    <p className="text-white text-sm font-semibold">Package delivered successfully</p>
                    <p className="text-gray-400 text-xs">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-white text-sm font-semibold">New request received</p>
                    <p className="text-gray-400 text-xs">5 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-white text-sm font-semibold">Payment processed</p>
                    <p className="text-gray-400 text-xs">1 day ago</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Tips */}
            <div className="bg-gradient-to-br from-purple-600/20 to-purple-500/10 border border-purple-500/30 rounded-2xl p-6 backdrop-blur-lg">
              <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-purple-400" />
                Quick Tip
              </h3>
              <p className="text-purple-200 text-sm mb-3">
                {userRole === "sender" 
                  ? "Package your items securely and provide clear pickup instructions to ensure smooth delivery."
                  : "Post your trips in advance to get more package requests and maximize your earnings."
                }
              </p>
              <button className="text-purple-300 text-sm font-semibold hover:text-purple-200 transition-colors duration-200">
                Learn more →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}