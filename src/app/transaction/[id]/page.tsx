"use client";
import React, { useState } from "react";
import {
  Package,
  MapPin,
  Clock,
  Star,
  User,
  Phone,
  Shield,
  CheckCircle,
  AlertCircle,
  Camera,
  MessageCircle,
  Navigation,
  Calendar,
  Weight,
  DollarSign,
  ArrowRight,
  ArrowLeft,
  QrCode,
  Key,
  Upload,
  Truck,
  Home,
  FileText,
  AlertTriangle,
} from "lucide-react";

export default function TransactionDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [currentStep, setCurrentStep] = useState(2); // 0: Created, 1: Confirmed, 2: Pickup, 3: In Transit, 4: Delivered
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpValue, setOtpValue] = useState("");
  const [uploadedPhoto, setUploadedPhoto] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<"sender" | "traveler">("sender");

  const dummyAvatarUrl = "https://placehold.co/100x100/1e40af/ffffff?text=User";

//   const { id: transactionId } = await params;
  // Mock transaction data
  const transaction = {
    id: "abc",
    packageTitle: "Important Business Documents",
    packageDescription:
      "Confidential legal papers for court proceedings. Handle with extreme care.",
    origin: {
      city: "Mumbai",
      address: "Bandra West, Mumbai, Maharashtra 400050",
      landmark: "Near Linking Road",
    },
    destination: {
      city: "Delhi",
      address: "Connaught Place, New Delhi, Delhi 110001",
      landmark: "Central Business District",
    },
    sender: {
      name: "Amit Sharma",
      avatar: dummyAvatarUrl,
      rating: 4.8,
      phone: "+91 98765 43210",
      verified: true,
    },
    traveler: {
      name: "Rahul Singh",
      avatar: dummyAvatarUrl,
      rating: 4.9,
      phone: "+91 87654 32109",
      verified: true,
      vehicle: "Car",
      vehicleNumber: "MH 01 AB 1234",
    },
    receiver: {
      name: "Priya Sharma",
      phone: "+91 76543 21098",
    },
    package: {
      weight: "0.5kg",
      value: "₹50,000",
      category: "Documents",
      size: "A4 Envelope",
      priority: "urgent",
      images: ["/package-image.jpg"],
    },
    pricing: {
      basePrice: "₹2,000",
      platformFee: "₹300",
      insurance: "₹200",
      total: "₹2,500",
    },
    timeline: {
      created: "2024-01-15 10:30 AM",
      confirmed: "2024-01-15 11:45 AM",
      pickup: "2024-01-16 09:00 AM",
      departure: "2024-01-16 10:30 AM",
      expectedDelivery: "2024-01-16 08:00 PM",
      delivered: null,
    },
    status: "pickup_pending",
    otp: {
      pickup: "123456",
      delivery: "789012",
    },
  };

  const steps = [
    { id: 0, title: "Request Created", desc: "Package request posted" },
    { id: 1, title: "Confirmed", desc: "Traveler accepted request" },
    { id: 2, title: "Pickup", desc: "Package pickup in progress" },
    { id: 3, title: "In Transit", desc: "Package on the way" },
    { id: 4, title: "Delivered", desc: "Package delivered successfully" },
  ];

  const handleOtpSubmit = () => {
    if (otpValue === transaction.otp.pickup) {
      setCurrentStep(3);
      setShowOtpModal(false);
      setOtpValue("");
    } else {
      alert("Invalid OTP. Please try again.");
    }
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedPhoto(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const getStepColor = (stepId: number) => {
    if (stepId < currentStep) return "bg-green-500 border-green-500 text-white";
    if (stepId === currentStep)
      return "bg-blue-500 border-blue-500 text-white animate-pulse";
    return "bg-gray-700 border-gray-600 text-gray-400";
  };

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950/80 via-black/90 to-blue-800/60 pt-20 pb-12">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-40 w-96 h-96 bg-green-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors duration-200 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
            Transaction Details
          </h1>
          <p className="text-gray-300">Track your package delivery progress</p>
        </div>

        {/* Progress Timeline */}
        <div className="mb-8 bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-6 backdrop-blur-lg">
          <h2 className="text-xl font-bold text-white mb-6">
            Delivery Progress
          </h2>
          <div className="relative">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div
                  key={step.id}
                  className="flex flex-col items-center relative z-10"
                >
                  <div
                    className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold text-sm transition-all duration-300 ${getStepColor(
                      step.id
                    )}`}
                  >
                    {step.id < currentStep ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      step.id + 1
                    )}
                  </div>
                  <div className="mt-2 text-center">
                    <p className="text-white font-semibold text-sm">
                      {step.title}
                    </p>
                    <p className="text-gray-400 text-xs">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            {/* Progress Line */}
            <div className="absolute top-6 left-6 right-6 h-0.5 bg-gray-700">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-1000"
                style={{
                  width: `${(currentStep / (steps.length - 1)) * 100}%`,
                }}
              ></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Package Details */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-6 backdrop-blur-lg">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Package className="w-5 h-5 text-blue-400" />
                Package Information
              </h2>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {transaction.packageTitle}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {transaction.packageDescription}
                  </p>
                  <div
                    className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold border ${getPriorityColor(
                      transaction.package.priority
                    )}`}
                  >
                    {transaction.package.priority.toUpperCase()} PRIORITY
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <Weight className="w-5 h-5 text-blue-400 mx-auto mb-1" />
                    <p className="text-white font-semibold">
                      {transaction.package.weight}
                    </p>
                    <p className="text-gray-400 text-xs">Weight</p>
                  </div>
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <DollarSign className="w-5 h-5 text-green-400 mx-auto mb-1" />
                    <p className="text-white font-semibold">
                      {transaction.package.value}
                    </p>
                    <p className="text-gray-400 text-xs">Value</p>
                  </div>
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <FileText className="w-5 h-5 text-purple-400 mx-auto mb-1" />
                    <p className="text-white font-semibold">
                      {transaction.package.category}
                    </p>
                    <p className="text-gray-400 text-xs">Category</p>
                  </div>
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <Package className="w-5 h-5 text-orange-400 mx-auto mb-1" />
                    <p className="text-white font-semibold">
                      {transaction.package.size}
                    </p>
                    <p className="text-gray-400 text-xs">Size</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Route Information */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-6 backdrop-blur-lg">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Navigation className="w-5 h-5 text-green-400" />
                Route Information
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold">Pickup Location</h3>
                    <p className="text-gray-300">
                      {transaction.origin.address}
                    </p>
                    <p className="text-gray-400 text-sm">
                      {transaction.origin.landmark}
                    </p>
                  </div>
                </div>

                <div className="border-l-2 border-dashed border-gray-600 ml-1.5 h-8"></div>

                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-green-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold">Delivery Location</h3>
                    <p className="text-gray-300">
                      {transaction.destination.address}
                    </p>
                    <p className="text-gray-400 text-sm">
                      {transaction.destination.landmark}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-600/20 border border-blue-500/30 rounded-xl">
                <div className="flex items-center gap-2 text-blue-300 mb-2">
                  <Clock className="w-4 h-4" />
                  <span className="font-semibold">Expected Delivery</span>
                </div>
                <p className="text-white font-bold">
                  {transaction.timeline.expectedDelivery}
                </p>
              </div>
            </div>

            {/* Action Center */}
            {currentStep === 2 && (
              <div className="bg-gradient-to-br from-orange-600/20 to-orange-500/10 border border-orange-500/30 rounded-3xl p-6 backdrop-blur-lg">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                  Action Required
                </h2>

                {userRole === "sender" ? (
                  <div className="space-y-4">
                    <p className="text-orange-200">
                      Your package is ready for pickup. Please meet the traveler
                      at the specified location and provide the OTP to confirm
                      pickup.
                    </p>
                    <div className="p-4 bg-orange-900/30 rounded-xl">
                      <h3 className="text-white font-bold mb-2">Pickup OTP</h3>
                      <div className="text-2xl font-mono font-bold text-orange-300 tracking-widest">
                        {transaction.otp.pickup}
                      </div>
                      <p className="text-orange-200 text-sm mt-2">
                        Share this OTP with the traveler to confirm pickup
                      </p>
                    </div>
                    <button className="w-full px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl transition-colors duration-200">
                      Contact Traveler
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-orange-200">
                      Please collect the package from the sender and confirm
                      pickup by entering the OTP and uploading a photo.
                    </p>
                    <button
                      onClick={() => setShowOtpModal(true)}
                      className="w-full px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl transition-colors duration-200"
                    >
                      Confirm Pickup
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Information */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-6 backdrop-blur-lg">
              <h3 className="text-white font-bold text-lg mb-4">
                Contact Information
              </h3>

              <div className="space-y-4">
                {/* Sender */}
                <div className="p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-3 mb-2">
                    <img
                      src={transaction.sender.avatar}
                      alt="Sender"
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <h4 className="text-white font-semibold">Sender</h4>
                      <p className="text-gray-400 text-sm">
                        {transaction.sender.name}
                      </p>
                    </div>
                    {transaction.sender.verified && (
                      <CheckCircle className="w-4 h-4 text-green-400" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span>{transaction.sender.rating}</span>
                  </div>
                  <button className="mt-2 w-full px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm transition-colors duration-200 flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4" />
                    Call Sender
                  </button>
                </div>

                {/* Traveler */}
                <div className="p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-3 mb-2">
                    <img
                      src={transaction.traveler.avatar}
                      alt="Traveler"
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <h4 className="text-white font-semibold">Traveler</h4>
                      <p className="text-gray-400 text-sm">
                        {transaction.traveler.name}
                      </p>
                    </div>
                    {transaction.traveler.verified && (
                      <CheckCircle className="w-4 h-4 text-green-400" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-gray-300 mb-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span>{transaction.traveler.rating}</span>
                  </div>
                  <div className="text-gray-300 text-sm mb-2">
                    <p>
                      {transaction.traveler.vehicle} -{" "}
                      {transaction.traveler.vehicleNumber}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg text-sm transition-colors duration-200 flex items-center justify-center gap-2">
                      <Phone className="w-4 h-4" />
                      Call
                    </button>
                    <button className="flex-1 px-3 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg text-sm transition-colors duration-200 flex items-center justify-center gap-2">
                      <MessageCircle className="w-4 h-4" />
                      Chat
                    </button>
                  </div>
                </div>

                {/* Receiver */}
                <div className="p-4 bg-white/5 rounded-xl">
                  <h4 className="text-white font-semibold mb-2">Receiver</h4>
                  <p className="text-gray-400 text-sm">
                    {transaction.receiver.name}
                  </p>
                  <p className="text-gray-400 text-sm">
                    {transaction.receiver.phone}
                  </p>
                </div>
              </div>
            </div>

            {/* Pricing Breakdown */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-6 backdrop-blur-lg">
              <h3 className="text-white font-bold text-lg mb-4">
                Pricing Breakdown
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between text-gray-300">
                  <span>Base Price</span>
                  <span>{transaction.pricing.basePrice}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Platform Fee</span>
                  <span>{transaction.pricing.platformFee}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Insurance</span>
                  <span>{transaction.pricing.insurance}</span>
                </div>
                <hr className="border-gray-600" />
                <div className="flex justify-between text-white font-bold text-lg">
                  <span>Total</span>
                  <span>{transaction.pricing.total}</span>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-6 backdrop-blur-lg">
              <h3 className="text-white font-bold text-lg mb-4">Timeline</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <div>
                    <p className="text-white text-sm font-semibold">
                      Request Created
                    </p>
                    <p className="text-gray-400 text-xs">
                      {transaction.timeline.created}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <div>
                    <p className="text-white text-sm font-semibold">
                      Request Confirmed
                    </p>
                    <p className="text-gray-400 text-xs">
                      {transaction.timeline.confirmed}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <div>
                    <p className="text-white text-sm font-semibold">
                      Pickup Scheduled
                    </p>
                    <p className="text-gray-400 text-xs">
                      {transaction.timeline.pickup}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* OTP Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-white/20 to-white/10 border border-white/30 rounded-3xl p-8 max-w-md w-full backdrop-blur-xl">
            <h3 className="text-2xl font-bold text-white mb-4 text-center">
              Confirm Pickup
            </h3>

            <div className="space-y-6">
              <div>
                <label className="block text-gray-300 font-semibold mb-2">
                  Enter OTP from Sender
                </label>
                <input
                  type="text"
                  value={otpValue}
                  onChange={(e) => setOtpValue(e.target.value)}
                  placeholder="Enter 6-digit OTP"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white text-center text-lg font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500"
                  maxLength={6}
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-2">
                  Upload Pickup Photo
                </label>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                    id="pickup-photo"
                  />
                  <label
                    htmlFor="pickup-photo"
                    className="w-full h-32 border-2 border-dashed border-white/30 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-white/50 transition-colors duration-200"
                  >
                    {uploadedPhoto ? (
                      <img
                        src={uploadedPhoto}
                        alt="Pickup"
                        className="w-full h-full object-cover rounded-xl"
                      />
                    ) : (
                      <>
                        <Camera className="w-8 h-8 text-gray-400 mb-2" />
                        <span className="text-gray-400">
                          Click to upload photo
                        </span>
                      </>
                    )}
                  </label>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowOtpModal(false)}
                  className="flex-1 px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded-xl transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleOtpSubmit}
                  disabled={!otpValue || !uploadedPhoto}
                  className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-colors duration-200"
                >
                  Confirm Pickup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
