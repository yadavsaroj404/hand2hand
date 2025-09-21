"use client";
import React, { useState } from "react";
import {
  Plane,
  MapPin,
  Calendar,
  Weight,
  DollarSign,
  Clock,
  Users,
  Car,
  Train,
  Bus,
  Plus,
  Edit,
  Trash2,
  Eye,
  Star,
  Package,
  ArrowRight,
  Navigation,
  Shield,
  CheckCircle,
  AlertCircle,
  Filter,
  Search,
} from "lucide-react";

export default function TripsPage() {
  const [activeTab, setActiveTab] = useState<"my-trips" | "post-trip">("my-trips");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "completed" | "cancelled">("all");
  
  // Form state for posting new trip
  const [tripForm, setTripForm] = useState({
    origin: "",
    destination: "",
    departureDate: "",
    departureTime: "",
    arrivalDate: "",
    arrivalTime: "",
    vehicle: "car",
    availableWeight: "",
    pricePerKg: "",
    stops: [] as string[],
    description: "",
    flexible: false,
  });

  const dummyAvatarUrl = "https://placehold.co/100x100/1e40af/ffffff?text=User";

  // Mock trips data
  const myTrips = [
    {
      id: 1,
      title: "Business Trip to Delhi",
      origin: "Mumbai",
      destination: "Delhi",
      date: "2024-01-20",
      time: "09:00 AM",
      vehicle: "Flight",
      availableWeight: "15kg",
      pricePerKg: "₹25",
      status: "active",
      requests: 3,
      confirmed: 1,
      earnings: "₹750",
      rating: 4.8,
      description: "Regular business trip with reliable schedule. Professional service.",
      stops: ["Bhopal"],
      passengers: 1,
    },
    {
      id: 2,
      title: "Weekend Trip to Goa",
      origin: "Pune",
      destination: "Goa",
      date: "2024-01-25",
      time: "07:00 AM",
      vehicle: "Car",
      availableWeight: "20kg",
      pricePerKg: "₹20",
      status: "active",
      requests: 5,
      confirmed: 2,
      earnings: "₹1200",
      rating: 4.9,
      description: "Family road trip with spacious SUV. Scenic route via coastal highways.",
      stops: ["Kolhapur", "Belgaum"],
      passengers: 3,
    },
    {
      id: 3,
      title: "Home Visit to Lucknow",
      origin: "Bangalore",
      destination: "Lucknow",
      date: "2024-01-15",
      time: "11:30 PM",
      vehicle: "Train",
      availableWeight: "10kg",
      pricePerKg: "₹18",
      status: "completed",
      requests: 2,
      confirmed: 2,
      earnings: "₹540",
      rating: 4.7,
      description: "Monthly home visit. Reliable and punctual service.",
      stops: ["Nagpur", "Bhopal"],
      passengers: 1,
    },
  ];

  const vehicles = [
    { id: "car", name: "Car", icon: Car, capacity: "50kg max" },
    { id: "train", name: "Train", icon: Train, capacity: "30kg max" },
    { id: "bus", name: "Bus", icon: Bus, capacity: "25kg max" },
    { id: "flight", name: "Flight", icon: Plane, capacity: "20kg max" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-blue-500/20 text-blue-300 border-blue-500/30";
      case "completed": return "bg-green-500/20 text-green-300 border-green-500/30";
      case "cancelled": return "bg-red-500/20 text-red-300 border-red-500/30";
      default: return "bg-gray-500/20 text-gray-300 border-gray-500/30";
    }
  };

  const filteredTrips = myTrips.filter(trip => {
    if (filterStatus === "all") return true;
    return trip.status === filterStatus;
  });

  const handleSubmitTrip = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Trip posted:", tripForm);
    // Reset form
    setTripForm({
      origin: "",
      destination: "",
      departureDate: "",
      departureTime: "",
      arrivalDate: "",
      arrivalTime: "",
      vehicle: "car",
      availableWeight: "",
      pricePerKg: "",
      stops: [],
      description: "",
      flexible: false,
    });
    setActiveTab("my-trips");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950/80 via-black/90 to-blue-800/60 pt-20 pb-12">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-40 w-96 h-96 bg-green-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
            Manage Your Trips
          </h1>
          <p className="text-gray-300">Post new trips and manage your travel opportunities</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 p-1 bg-white/10 rounded-full backdrop-blur-sm border border-white/20 w-fit">
          <button
            onClick={() => setActiveTab("my-trips")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 ${
              activeTab === "my-trips"
                ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg"
                : "text-blue-300 hover:bg-blue-600/20 hover:text-white"
            }`}
          >
            <Plane className="w-4 h-4" />
            My Trips
          </button>
          <button
            onClick={() => setActiveTab("post-trip")}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 ${
              activeTab === "post-trip"
                ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg"
                : "text-purple-300 hover:bg-purple-600/20 hover:text-white"
            }`}
          >
            <Plus className="w-4 h-4" />
            Post New Trip
          </button>
        </div>

        {activeTab === "my-trips" ? (
          <>
            {/* Filters and Search */}
            <div className="bg-white/10 border border-white/20 rounded-2xl p-4 mb-8 backdrop-blur-xl">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Filter className="w-5 h-5 text-gray-400" />
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value as any)}
                    className="px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all" className="bg-gray-900">All Trips</option>
                    <option value="active" className="bg-gray-900">Active</option>
                    <option value="completed" className="bg-gray-900">Completed</option>
                    <option value="cancelled" className="bg-gray-900">Cancelled</option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400 text-sm">{filteredTrips.length} trips found</span>
                </div>
              </div>
            </div>

            {/* Trips Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTrips.map((trip, index) => (
                <div
                  key={trip.id}
                  className="group bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-6 backdrop-blur-lg hover:scale-105 hover:shadow-3xl transition-all duration-500 overflow-hidden"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Status Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(trip.status)}`}>
                      {trip.status.toUpperCase()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-yellow-300 text-sm font-semibold">{trip.rating}</span>
                    </div>
                  </div>

                  {/* Trip Title */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors duration-200">
                    {trip.title}
                  </h3>

                  {/* Route */}
                  <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl border border-blue-700/30 mb-4">
                    <MapPin className="w-4 h-4 text-red-400 flex-shrink-0" />
                    <span className="text-blue-200 text-sm font-medium">{trip.origin}</span>
                    <ArrowRight className="w-4 h-4 text-blue-400 flex-shrink-0" />
                    <span className="text-green-200 text-sm font-medium">{trip.destination}</span>
                  </div>

                  {/* Trip Details */}
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">Date & Time:</span>
                      <span className="text-white font-semibold text-sm">{trip.date} at {trip.time}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">Vehicle:</span>
                      <span className="text-blue-300 font-semibold">{trip.vehicle}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">Available:</span>
                      <span className="text-purple-300 font-semibold">{trip.availableWeight}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">Price:</span>
                      <span className="text-green-400 font-bold text-lg">{trip.pricePerKg}/kg</span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="text-center p-2 bg-white/5 rounded-lg">
                      <p className="text-orange-400 font-bold">{trip.requests}</p>
                      <p className="text-gray-400 text-xs">Requests</p>
                    </div>
                    <div className="text-center p-2 bg-white/5 rounded-lg">
                      <p className="text-blue-400 font-bold">{trip.confirmed}</p>
                      <p className="text-gray-400 text-xs">Confirmed</p>
                    </div>
                    <div className="text-center p-2 bg-white/5 rounded-lg">
                      <p className="text-green-400 font-bold">{trip.earnings}</p>
                      <p className="text-gray-400 text-xs">Earned</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 flex items-center justify-center gap-2">
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                    {trip.status === "active" && (
                      <>
                        <button className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white font-semibold rounded-lg transition-colors duration-200">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors duration-200">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-600/0 to-purple-600/0 group-hover:from-blue-600/10 group-hover:to-purple-600/10 transition-all duration-500 pointer-events-none"></div>
                </div>
              ))}
            </div>
          </>
        ) : (
          /* Post New Trip Form */
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-8 backdrop-blur-lg">
              <h2 className="text-2xl font-bold text-white mb-6">Post a New Trip</h2>
              
              <form onSubmit={handleSubmitTrip} className="space-y-6">
                {/* Route Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-300 font-semibold mb-2">From (Origin)</label>
                    <input
                      type="text"
                      value={tripForm.origin}
                      onChange={(e) => setTripForm({...tripForm, origin: e.target.value})}
                      placeholder="Enter origin city"
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 font-semibold mb-2">To (Destination)</label>
                    <input
                      type="text"
                      value={tripForm.destination}
                      onChange={(e) => setTripForm({...tripForm, destination: e.target.value})}
                      placeholder="Enter destination city"
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                {/* Date and Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Departure Date</label>
                      <input
                        type="date"
                        value={tripForm.departureDate}
                        onChange={(e) => setTripForm({...tripForm, departureDate: e.target.value})}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Departure Time</label>
                      <input
                        type="time"
                        value={tripForm.departureTime}
                        onChange={(e) => setTripForm({...tripForm, departureTime: e.target.value})}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Arrival Date</label>
                      <input
                        type="date"
                        value={tripForm.arrivalDate}
                        onChange={(e) => setTripForm({...tripForm, arrivalDate: e.target.value})}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Arrival Time</label>
                      <input
                        type="time"
                        value={tripForm.arrivalTime}
                        onChange={(e) => setTripForm({...tripForm, arrivalTime: e.target.value})}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Vehicle Selection */}
                <div>
                  <label className="block text-gray-300 font-semibold mb-4">Mode of Transport</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {vehicles.map((vehicle) => {
                      const IconComponent = vehicle.icon;
                      return (
                        <button
                          key={vehicle.id}
                          type="button"
                          onClick={() => setTripForm({...tripForm, vehicle: vehicle.id})}
                          className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                            tripForm.vehicle === vehicle.id
                              ? "border-blue-500 bg-blue-600/20 text-blue-300"
                              : "border-white/20 bg-white/5 text-gray-300 hover:border-white/40"
                          }`}
                        >
                          <IconComponent className="w-8 h-8 mx-auto mb-2" />
                          <p className="font-semibold text-sm">{vehicle.name}</p>
                          <p className="text-xs opacity-70">{vehicle.capacity}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Capacity and Pricing */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-300 font-semibold mb-2">Available Weight (kg)</label>
                    <input
                      type="number"
                      value={tripForm.availableWeight}
                      onChange={(e) => setTripForm({...tripForm, availableWeight: e.target.value})}
                      placeholder="e.g. 20"
                      min="1"
                      max="50"
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 font-semibold mb-2">Price per kg (₹)</label>
                    <input
                      type="number"
                      value={tripForm.pricePerKg}
                      onChange={(e) => setTripForm({...tripForm, pricePerKg: e.target.value})}
                      placeholder="e.g. 25"
                      min="10"
                      max="100"
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-gray-300 font-semibold mb-2">Trip Description</label>
                  <textarea
                    value={tripForm.description}
                    onChange={(e) => setTripForm({...tripForm, description: e.target.value})}
                    placeholder="Describe your trip, any special conditions, stops, etc."
                    rows={4}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                {/* Flexible Timing */}
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="flexible"
                    checked={tripForm.flexible}
                    onChange={(e) => setTripForm({...tripForm, flexible: e.target.checked})}
                    className="w-5 h-5 text-blue-600 bg-white/5 border-white/20 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="flexible" className="text-gray-300">
                    I'm flexible with timing (allows package senders to negotiate pickup/delivery times)
                  </label>
                </div>

                {/* Submit Button */}
                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveTab("my-trips")}
                    className="flex-1 px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded-xl transition-colors duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-xl transition-all duration-200 transform hover:scale-105"
                  >
                    Post Trip
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}