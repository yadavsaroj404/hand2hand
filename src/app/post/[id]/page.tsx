"use client";
import React, { useEffect, useState } from "react";
import {
  MapPin,
  Calendar,
  DollarSign,
  User,
  Package,
  Plane,
  Clock,
  Briefcase,
  Smartphone,
  CheckCircle,
  MessageCircle,
  Camera,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useParams } from "next/navigation";

// Mock data to simulate fetching a post from the database
const mockPosts = {
  sender123: {
    _id: "sender123",
    userId: "userA",
    role: "sender",
    packageName: "Important Documents",
    packageType: "Documents",
    weight: 2,
    dimensions: "A4, 2cm thick",
    origin: "London, UK",
    destination: "New York, USA",
    deliveryDeadline: "2024-12-25",
    paymentOffer: 350,
    description:
      "Urgent business documents that need to be delivered to a client before the end of the year. Please handle with care.",
    status: "active",
    createdAt: "2024-11-20T10:00:00Z",
    images: [
      "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1589652717521-10c0d092dea9?w=400&h=300&fit=crop",
    ],
  },
  traveler456: {
    _id: "traveler456",
    userId: "userB",
    role: "traveler",
    tripTitle: "Trip to London",
    origin: "Paris, France",
    destination: "London, UK",
    departureDate: "2024-12-10",
    arrivalDate: "2024-12-12",
    availableSpace: "Medium",
    pricePerKg: 100,
    description:
      "I'll be driving from Paris to London and have plenty of space in my car. Can accommodate medium-sized packages. Looking for a trustworthy sender.",
    status: "active",
    createdAt: "2024-11-21T14:30:00Z",
    images: [
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
    ],
  },
};

// Mock user data
const mockUsers = {
  userA: {
    name: "John Doe",
    isVerified: true,
    profilePic: "https://placehold.co/100x100/A0B2C3/FFFFFF?text=JD",
  },
  userB: {
    name: "Jane Smith",
    isVerified: true,
    profilePic: "https://placehold.co/100x100/987654/FFFFFF?text=JS",
  },
};

type SenderPost = typeof mockPosts.sender123;
type TravelerPost = typeof mockPosts.traveler456;
type PostType = SenderPost | TravelerPost;
type UserType = typeof mockUsers.userA;

const PostDetailsPage = () => {
  const [post, setPost] = useState<PostType | null>(null);
  const [user, setUser] = useState<UserType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const params = useParams();
  const postId = params.id;

  useEffect(() => {
    // Simulate fetching post and user
    const fetchedPost = Object.values(mockPosts)[postId === "abc" ? 0 : 1];
    const fetchedUser = Object.values(mockUsers)[postId === "abc" ? 0 : 1];
    setPost(fetchedPost as PostType);
    setUser(fetchedUser as UserType);
    setIsLoading(false);
  }, []);

  if (isLoading || !post || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-950 via-black to-blue-800 text-white">
        <div className="animate-pulse text-2xl font-bold">
          Loading post details...
        </div>
      </div>
    );
  }
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-900 via-black to-red-800 text-red-300">
        <div className="text-xl">Error: {error}</div>
      </div>
    );
  }

  // Image Gallery Component
  const ImageGallery = () => {
    if (!post || !post.images || post.images.length === 0) return null;

    const nextImage = () => {
      setCurrentImageIndex((prev) =>
        prev === post.images.length - 1 ? 0 : prev + 1
      );
    };

    const prevImage = () => {
      setCurrentImageIndex((prev) =>
        prev === 0 ? post.images.length - 1 : prev - 1
      );
    };

    return (
      <div className="bg-white/10 border border-white/20 p-8 rounded-3xl shadow-2xl backdrop-blur-lg">
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Camera className="text-blue-400" />
          {post.role === "sender" ? "Package Images" : "Trip & Vehicle Photos"}
        </h3>

        <div className="relative">
          {/* Main Image Display */}
          <div className="relative w-full h-80 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 shadow-xl">
            <img
              src={post.images[currentImageIndex]}
              alt={
                post.role === "sender"
                  ? `Package image ${currentImageIndex + 1}`
                  : `Trip image ${currentImageIndex + 1}`
              }
              className="w-full h-full object-cover transition-all duration-500 hover:scale-105"
            />

            {/* Navigation Arrows */}
            {post.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-200 backdrop-blur-sm"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-200 backdrop-blur-sm"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            {/* Image Counter */}
            {post.images.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                {currentImageIndex + 1} / {post.images.length}
              </div>
            )}
          </div>

          {/* Thumbnail Strip */}
          {post.images.length > 1 && (
            <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
              {post.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                    index === currentImageIndex
                      ? "border-blue-400 scale-105"
                      : "border-gray-600 hover:border-gray-400"
                  }`}
                >
                  <img
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Image Context Info */}
        <div className="mt-4 p-4 bg-gradient-to-r from-blue-900/30 to-purple-900/20 rounded-xl border border-blue-700/30">
          <p className="text-blue-200 text-sm">
            {post.role === "sender"
              ? "📦 Package photos help travelers understand size, condition, and handling requirements"
              : "🚗 Trip photos show vehicle space, route conditions, and provide transparency for senders"}
          </p>
        </div>
      </div>
    );
  };

  // Conditional details block with type guards
  const ConditionalDetails = () => {
    if (!post) return null;
    if (post.role === "sender") {
      const sender = post as SenderPost;
      return (
        <div className="space-y-8">
          <div className="bg-gradient-to-r from-blue-900/40 to-blue-700/20 border border-blue-700/30 p-8 rounded-2xl shadow-xl backdrop-blur-md">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Briefcase className="text-blue-400 animate-bounce" /> Package
              Details
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-gray-300">
                <span className="font-semibold text-white">Name:</span>{" "}
                {sender.packageName}
              </div>
              <div className="text-gray-300">
                <span className="font-semibold text-white">Type:</span>{" "}
                {sender.packageType}
              </div>
              <div className="text-gray-300">
                <span className="font-semibold text-white">Weight:</span>{" "}
                {sender.weight} kg
              </div>
              <div className="text-gray-300">
                <span className="font-semibold text-white">Dimensions:</span>{" "}
                {sender.dimensions}
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-green-900/40 to-green-700/20 border border-green-700/30 p-8 rounded-2xl shadow-xl backdrop-blur-md">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <DollarSign className="text-green-400 animate-bounce" /> Payment
              Offer
            </h3>
            <div className="text-gray-300 text-lg">
              <span className="font-semibold text-white">Offered Amount:</span>{" "}
              Rs {sender.paymentOffer}
            </div>
          </div>
        </div>
      );
    } else {
      const traveler = post as TravelerPost;
      return (
        <div className="space-y-8">
          <div className="bg-gradient-to-r from-purple-900/40 to-purple-700/20 border border-purple-700/30 p-8 rounded-2xl shadow-xl backdrop-blur-md">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Plane className="text-purple-400 animate-bounce" /> Trip Details
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-gray-300">
                <span className="font-semibold text-white">Trip Title:</span>{" "}
                {traveler.tripTitle}
              </div>
              <div className="text-gray-300">
                <span className="font-semibold text-white">
                  Departure Date:
                </span>{" "}
                {traveler.departureDate
                  ? new Date(traveler.departureDate).toDateString()
                  : ""}
              </div>
              <div className="text-gray-300">
                <span className="font-semibold text-white">Arrival Date:</span>{" "}
                {traveler.arrivalDate
                  ? new Date(traveler.arrivalDate).toDateString()
                  : ""}
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-yellow-900/40 to-yellow-700/20 border border-yellow-700/30 p-8 rounded-2xl shadow-xl backdrop-blur-md">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Package className="text-yellow-400 animate-bounce" /> Offer &
              Capacity
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-gray-300">
                <span className="font-semibold text-white">
                  Available Space:
                </span>{" "}
                {traveler.availableSpace}
              </div>
              <div className="text-gray-300">
                <span className="font-semibold text-white">Price Per Kg:</span>{" "}
                Rs {traveler.pricePerKg}
              </div>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950/80 via-black/90 to-blue-800/60 pt-20 pb-20">
      {/* Animated background blobs */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-32 left-32 w-72 h-72 bg-blue-600/30 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob"></div>
        <div className="absolute top-64 right-32 w-72 h-72 bg-purple-600/30 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-64 w-72 h-72 bg-green-500/30 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 px-4">
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-10">
          {/* Post Header */}
          <div className="bg-white/10 border border-white/20 p-8 rounded-3xl shadow-2xl backdrop-blur-lg flex items-center gap-6">
            <img
              src={user.profilePic}
              alt={user.name}
              className="w-20 h-20 rounded-full border-4 border-blue-500 object-cover shadow-lg"
            />
            <div className="flex-1">
              <h1 className="text-4xl font-extrabold text-white mb-2">
                {post.role === "sender"
                  ? (post as SenderPost).packageName
                  : (post as TravelerPost).tripTitle}
              </h1>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg font-medium text-blue-300">
                  {post.role === "sender"
                    ? "Package Delivery Request"
                    : "Trip Post"}
                </span>
                {user.isVerified && (
                  <CheckCircle className="h-5 w-5 text-green-400 ml-2 animate-pulse" />
                )}
              </div>
              <p className="text-gray-400 text-sm">
                Posted{" "}
                <span className="font-semibold text-white">
                  {new Date(post.createdAt).toLocaleDateString()}
                </span>
              </p>
            </div>
          </div>

          {/* Route Information & Map */}
          <div className="bg-white/10 border border-white/20 p-8 rounded-3xl shadow-2xl backdrop-blur-lg">
            <div className="flex flex-col md:flex-row gap-8 mb-8">
              <div className="flex items-center gap-3">
                <MapPin className="h-6 w-6 text-red-400" />
                <span className="text-lg text-white font-bold">From:</span>
                <span className="text-lg text-blue-200">{post.origin}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-6 w-6 text-green-400" />
                <span className="text-lg text-white font-bold">To:</span>
                <span className="text-lg text-green-200">
                  {post.destination}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-6 w-6 text-yellow-400" />
                <span className="text-lg text-white font-bold">Date:</span>
                <span className="text-lg text-yellow-200">
                  {post.role === "sender"
                    ? (post as SenderPost).deliveryDeadline
                    : `${(post as TravelerPost).departureDate} - ${
                        (post as TravelerPost).arrivalDate
                      }`}
                </span>
              </div>
            </div>
            {/* Map Placeholder */}
            <div className="w-full h-64 bg-gradient-to-br from-blue-900/40 via-black/60 to-blue-700/30 rounded-2xl flex items-center justify-center text-blue-200 text-lg font-semibold shadow-inner">
              <span className="text-center animate-pulse">
                Map Preview Coming Soon
              </span>
            </div>
          </div>

          {/* Conditional Details Block */}
          <ConditionalDetails />

          {/* Image Gallery */}
          <ImageGallery />

          {/* Description */}
          <div className="bg-white/10 border border-white/20 p-8 rounded-3xl shadow-2xl backdrop-blur-lg">
            <h3 className="text-2xl font-bold text-white mb-4">Description</h3>
            <p className="text-blue-100 leading-relaxed text-lg">
              {post.description}
            </p>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="lg:col-span-1 space-y-10">
          {/* Action Button */}
          <div className="bg-gradient-to-br from-blue-600/40 to-blue-900/30 border border-blue-500/30 p-8 rounded-3xl shadow-2xl backdrop-blur-lg flex flex-col items-center">
            <button className="w-full flex items-center justify-center py-4 px-8 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold text-xl transition-transform transform hover:scale-105 hover:from-blue-600 hover:to-purple-700 shadow-xl mb-4">
              {post.role === "sender" ? (
                <MessageCircle className="mr-2" />
              ) : (
                <Smartphone className="mr-2" />
              )}
              {post.role === "sender" ? "Contact Sender" : "Contact Traveler"}
            </button>
            <span className="text-sm text-blue-200">
              Secure messaging & quick response
            </span>
          </div>
          {/* Status & Dates */}
          <div className="bg-white/10 border border-white/20 p-8 rounded-3xl shadow-2xl backdrop-blur-lg">
            <h3 className="text-xl font-bold text-white mb-4">Post Status</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-lg text-white font-semibold capitalize">
                  {post.status}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-6 w-6 text-gray-400" />
                <span className="text-blue-200 text-lg">
                  Created: {new Date(post.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetailsPage;
