"use client";
import React, { useState } from "react";
import { Package, Plane, ArrowRight } from "lucide-react";

export default function FreshRecommendations() {
  const [userRole, setUserRole] = useState<"sender" | "traveler">("sender");
  const dummyAvatarUrl = "https://placehold.co/100x100/1e40af/ffffff?text=User";

  const packageRequests = [
    {
      id: 1,
      title: "Send Documents to Delhi",
      origin: "Mumbai",
      destination: "Delhi",
      user: "Amit",
      avatar: dummyAvatarUrl,
    },
    {
      id: 2,
      title: "Medicine Delivery",
      origin: "Bangalore",
      destination: "Hyderabad",
      user: "Priya",
      avatar: dummyAvatarUrl,
    },
    {
      id: 3,
      title: "Laptop Delivery for Student",
      origin: "Pune",
      destination: "Ahmedabad",
      user: "Rohit",
      avatar: dummyAvatarUrl,
    },
    {
      id: 4,
      title: "Gift Parcel to Family",
      origin: "Jaipur",
      destination: "Lucknow",
      user: "Neha",
      avatar: dummyAvatarUrl,
    },
    {
      id: 5,
      title: "Important Documents",
      origin: "Chandigarh",
      destination: "Goa",
      user: "Suresh",
      avatar: dummyAvatarUrl,
    },
    {
      id: 6,
      title: "Clothes Delivery",
      origin: "Kolkata",
      destination: "Bhopal",
      user: "Anjali",
      avatar: dummyAvatarUrl,
    },
    {
      id: 7,
      title: "Books for Cousin",
      origin: "Surat",
      destination: "Patna",
      user: "Vikas",
      avatar: dummyAvatarUrl,
    },
    {
      id: 8,
      title: "Mobile Phone Delivery",
      origin: "Nagpur",
      destination: "Indore",
      user: "Megha",
      avatar: dummyAvatarUrl,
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
    },
    {
      id: 2,
      title: "Business Trip to Pune",
      origin: "Delhi",
      destination: "Pune",
      user: "Sneha",
      avatar: dummyAvatarUrl,
    },
    {
      id: 3,
      title: "Family Vacation to Goa",
      origin: "Mumbai",
      destination: "Goa",
      user: "Vivek",
      avatar: dummyAvatarUrl,
    },
    {
      id: 4,
      title: "Weekend Getaway to Jaipur",
      origin: "Delhi",
      destination: "Jaipur",
      user: "Aditi",
      avatar: dummyAvatarUrl,
    },
    {
      id: 5,
      title: "Return Trip to Lucknow",
      origin: "Chennai",
      destination: "Lucknow",
      user: "Karan",
      avatar: dummyAvatarUrl,
    },
    {
      id: 6,
      title: "Road Trip to Bhopal",
      origin: "Ahmedabad",
      destination: "Bhopal",
      user: "Divya",
      avatar: dummyAvatarUrl,
    },
    {
      id: 7,
      title: "Friends Trip to Hyderabad",
      origin: "Pune",
      destination: "Hyderabad",
      user: "Kabir",
      avatar: dummyAvatarUrl,
    },
    {
      id: 8,
      title: "Business Trip to Indore",
      origin: "Surat",
      destination: "Indore",
      user: "Meera",
      avatar: dummyAvatarUrl,
    },
  ];

  const currentPosts =
    userRole === "traveler" ? packageRequests : tripDetails;
  const cardTitle = userRole === "traveler" ? "Package Request" : "Trip Details";
  const buttonText = userRole === "traveler" ? "View Request" : "View Trip";
  const userLabel = userRole === "traveler" ? "Sender" : "Traveler";
  
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-950/40 via-black/80 to-blue-800/30">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-2">
              Fresh Recommendations
            </h2>
            <p className="text-gray-300 text-lg">
              Posts near you & what's popular right now
            </p>
          </div>
          <div className="flex gap-2 items-center">
            <span className="text-gray-400 font-semibold">View as:</span>
            <button
              className={`flex items-center gap-2 px-5 py-2 rounded-full font-bold text-sm transition-colors duration-200 shadow ${
                userRole === "sender"
                  ? "bg-blue-600 text-white"
                  : "bg-white/10 text-blue-300 hover:bg-blue-600 hover:text-white"
              }`}
              onClick={() => setUserRole("sender")}
            >
              <Package size={16} /> Sender
            </button>
            <button
              className={`flex items-center gap-2 px-5 py-2 rounded-full font-bold text-sm transition-colors duration-200 shadow ${
                userRole === "traveler"
                  ? "bg-blue-600 text-white"
                  : "bg-white/10 text-blue-300 hover:bg-blue-600 hover:text-white"
              }`}
              onClick={() => setUserRole("traveler")}
            >
              <Plane size={16} /> Traveler
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentPosts.map((post) => (
            <div
              key={post.id}
              className="flex flex-col p-6 rounded-2xl bg-gradient-to-br from-blue-900/30 via-black/60 to-blue-800/20 border border-blue-700 shadow-xl hover:scale-105 transition-transform duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={post.avatar}
                  alt={post.user}
                  className="w-12 h-12 rounded-full border-2 border-blue-700 object-cover"
                />
                <div>
                  <div className="font-bold text-white text-lg">
                    {post.user}
                  </div>
                  <div className="text-xs text-gray-400">
                    {userLabel}
                  </div>
                </div>
              </div>
              <div className="mb-2 text-xl font-semibold text-white">
                {post.title}
              </div>
              <div className="flex gap-2 items-center text-gray-300 mb-4">
                <span className="bg-blue-600/20 text-blue-300 px-3 py-1 rounded-full text-xs font-bold">
                  {post.origin}
                </span>
                <ArrowRight size={16} className="text-blue-400 font-bold" />
                <span className="bg-blue-600/20 text-blue-300 px-3 py-1 rounded-full text-xs font-bold">
                  {post.destination}
                </span>
              </div>
              <button className="mt-auto px-5 py-2 rounded-full bg-blue-600 text-white font-bold shadow hover:bg-blue-700 transition-colors duration-200">
                {buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
