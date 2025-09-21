"use client";
import React, { useState } from "react";
import {
  User,
  Settings,
  Shield,
  CreditCard,
  Bell,
  Eye,
  EyeOff,
  Camera,
  Edit,
  Save,
  X,
  Check,
  Star,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Award,
  Lock,
  Key,
  Smartphone,
  Globe,
  HelpCircle,
  LogOut,
  Trash2,
  Download,
  Upload,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  Car,
} from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<"profile" | "security" | "notifications" | "payments" | "privacy">("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const dummyAvatarUrl = "https://placehold.co/150x150/1e40af/ffffff?text=Avatar";

  // Profile data
  const [profile, setProfile] = useState({
    name: "Rahul Sharma",
    email: "rahul.sharma@email.com",
    phone: "+91 98765 43210",
    dateOfBirth: "1990-05-15",
    gender: "male",
    address: "123 MG Road, Bangalore, Karnataka 560001",
    bio: "Experienced traveler and reliable package courier. 5+ years helping people send packages across India.",
    avatar: dummyAvatarUrl,
    languages: ["English", "Hindi", "Kannada"],
    emergencyContact: {
      name: "Priya Sharma",
      phone: "+91 98765 43211",
      relation: "Spouse"
    }
  });

  // Verification status
  const [verifications, setVerifications] = useState({
    email: true,
    phone: true,
    identity: true,
    address: false,
    driving: true,
  });

  // Security settings
  const [security, setSecurity] = useState({
    twoFactorAuth: true,
    loginAlerts: true,
    sessionTimeout: "30min",
  });

  // Notification settings
  const [notifications, setNotifications] = useState({
    email: {
      requests: true,
      payments: true,
      marketing: false,
      security: true,
    },
    push: {
      requests: true,
      payments: true,
      marketing: false,
      security: true,
    },
    sms: {
      requests: false,
      payments: true,
      marketing: false,
      security: true,
    }
  });

  // Privacy settings
  const [privacy, setPrivacy] = useState({
    profileVisibility: "public",
    showRatings: true,
    showTripHistory: false,
    allowMessages: "verified",
    dataSharing: false,
  });

  // Statistics
  const stats = {
    totalTrips: 45,
    packagesDelivered: 127,
    rating: 4.8,
    totalRatings: 89,
    joinDate: "March 2019",
    verified: true,
    responseTime: "2 hours",
    completionRate: "98%",
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "security", label: "Security", icon: Shield },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "payments", label: "Payments", icon: CreditCard },
    { id: "privacy", label: "Privacy", icon: Lock },
  ];

  const verificationItems = [
    { key: "email", label: "Email Address", icon: Mail, status: verifications.email },
    { key: "phone", label: "Phone Number", icon: Phone, status: verifications.phone },
    { key: "identity", label: "Government ID", icon: Award, status: verifications.identity },
    { key: "address", label: "Address Proof", icon: MapPin, status: verifications.address },
    { key: "driving", label: "Driving License", icon: Car, status: verifications.driving },
  ];

  const handleSaveProfile = () => {
    setIsEditing(false);
    // Save profile logic here
    console.log("Profile saved:", profile);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setProfile(prev => ({ ...prev, avatar: reader.result as string }));
      };
      reader.readAsDataURL(file);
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

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
            Account Settings
          </h1>
          <p className="text-gray-300">Manage your profile, security, and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Profile Summary */}
            <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-lg mb-6">
              <div className="text-center">
                <div className="relative inline-block mb-4">
                  <img
                    src={profile.avatar}
                    alt="Profile"
                    className="w-20 h-20 rounded-full border-4 border-white/20"
                  />
                  {stats.verified && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-bold text-white">{profile.name}</h3>
                <div className="flex items-center justify-center gap-1 mt-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-yellow-300 font-semibold">{stats.rating}</span>
                  <span className="text-gray-400 text-sm">({stats.totalRatings})</span>
                </div>
                <p className="text-gray-400 text-sm mt-2">Member since {stats.joinDate}</p>
              </div>
            </div>

            {/* Navigation */}
            <div className="bg-white/10 border border-white/20 rounded-2xl p-4 backdrop-blur-lg">
              <div className="space-y-2">
                {tabs.map((tab) => {
                  const IconComponent = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                        activeTab === tab.id
                          ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white"
                          : "text-gray-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === "profile" && (
              <div className="space-y-6">
                {/* Profile Header */}
                <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-lg">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-white">Profile Information</h2>
                    <button
                      onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                      className={`flex items-center gap-2 px-6 py-3 font-semibold rounded-xl transition-all duration-200 ${
                        isEditing 
                          ? "bg-green-600 hover:bg-green-700 text-white"
                          : "bg-blue-600 hover:bg-blue-700 text-white"
                      }`}
                    >
                      {isEditing ? (
                        <>
                          <Save className="w-4 h-4" />
                          Save Changes
                        </>
                      ) : (
                        <>
                          <Edit className="w-4 h-4" />
                          Edit Profile
                        </>
                      )}
                    </button>
                  </div>

                  {/* Avatar */}
                  <div className="flex items-center gap-6 mb-8">
                    <div className="relative">
                      <img
                        src={profile.avatar}
                        alt="Profile"
                        className="w-24 h-24 rounded-full border-4 border-white/20"
                      />
                      {isEditing && (
                        <label className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full cursor-pointer hover:bg-black/70 transition-colors duration-200">
                          <Camera className="w-6 h-6 text-white" />
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleAvatarChange}
                            className="hidden"
                          />
                        </label>
                      )}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{profile.name}</h3>
                      <p className="text-gray-400">{profile.email}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-yellow-300 font-semibold">{stats.rating}</span>
                        </div>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-300">{stats.totalTrips} trips</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-300">{stats.packagesDelivered} deliveries</span>
                      </div>
                    </div>
                  </div>

                  {/* Form Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Full Name</label>
                      <input
                        type="text"
                        value={profile.name}
                        onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                        disabled={!isEditing}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Email</label>
                      <input
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                        disabled={!isEditing}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Phone</label>
                      <input
                        type="tel"
                        value={profile.phone}
                        onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
                        disabled={!isEditing}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Date of Birth</label>
                      <input
                        type="date"
                        value={profile.dateOfBirth}
                        onChange={(e) => setProfile(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                        disabled={!isEditing}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <label className="block text-gray-300 font-semibold mb-2">Address</label>
                    <textarea
                      value={profile.address}
                      onChange={(e) => setProfile(prev => ({ ...prev, address: e.target.value }))}
                      disabled={!isEditing}
                      rows={3}
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 resize-none"
                    />
                  </div>

                  <div className="mt-6">
                    <label className="block text-gray-300 font-semibold mb-2">Bio</label>
                    <textarea
                      value={profile.bio}
                      onChange={(e) => setProfile(prev => ({ ...prev, bio: e.target.value }))}
                      disabled={!isEditing}
                      rows={4}
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 resize-none"
                    />
                  </div>
                </div>

                {/* Verification Status */}
                <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-lg">
                  <h3 className="text-xl font-bold text-white mb-6">Verification Status</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {verificationItems.map((item) => {
                      const IconComponent = item.icon;
                      return (
                        <div
                          key={item.key}
                          className={`flex items-center gap-4 p-4 rounded-xl border ${
                            item.status 
                              ? "bg-green-500/10 border-green-500/30 text-green-300"
                              : "bg-yellow-500/10 border-yellow-500/30 text-yellow-300"
                          }`}
                        >
                          <IconComponent className="w-5 h-5" />
                          <div className="flex-1">
                            <p className="font-semibold">{item.label}</p>
                            <p className="text-sm opacity-75">
                              {item.status ? "Verified" : "Pending"}
                            </p>
                          </div>
                          {item.status ? (
                            <CheckCircle className="w-6 h-6 text-green-400" />
                          ) : (
                            <Clock className="w-6 h-6 text-yellow-400" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div className="space-y-6">
                {/* Password */}
                <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-lg">
                  <h3 className="text-xl font-bold text-white mb-6">Password & Security</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Current Password</label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter current password"
                          className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-12"
                        />
                        <button
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">New Password</label>
                      <input
                        type="password"
                        placeholder="Enter new password"
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 font-semibold mb-2">Confirm New Password</label>
                      <input
                        type="password"
                        placeholder="Confirm new password"
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors duration-200">
                      Update Password
                    </button>
                  </div>
                </div>

                {/* Two-Factor Auth */}
                <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-lg">
                  <h3 className="text-xl font-bold text-white mb-6">Two-Factor Authentication</h3>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-4">
                      <Shield className="w-6 h-6 text-green-400" />
                      <div>
                        <p className="text-white font-semibold">Two-Factor Authentication</p>
                        <p className="text-gray-400 text-sm">Add an extra layer of security</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSecurity(prev => ({ ...prev, twoFactorAuth: !prev.twoFactorAuth }))}
                      className={`w-12 h-6 rounded-full transition-colors duration-200 ${
                        security.twoFactorAuth ? "bg-green-500" : "bg-gray-600"
                      }`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full transition-transform duration-200 ${
                        security.twoFactorAuth ? "translate-x-7" : "translate-x-1"
                      }`} />
                    </button>
                  </div>
                </div>

                {/* Login Sessions */}
                <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-lg">
                  <h3 className="text-xl font-bold text-white mb-6">Active Sessions</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                      <div className="flex items-center gap-4">
                        <Smartphone className="w-6 h-6 text-blue-400" />
                        <div>
                          <p className="text-white font-semibold">Current Session</p>
                          <p className="text-gray-400 text-sm">Chrome on Windows • Mumbai, India</p>
                        </div>
                      </div>
                      <div className="text-green-400 text-sm">Active now</div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                      <div className="flex items-center gap-4">
                        <Smartphone className="w-6 h-6 text-gray-400" />
                        <div>
                          <p className="text-white font-semibold">Mobile App</p>
                          <p className="text-gray-400 text-sm">Android App • 2 hours ago</p>
                        </div>
                      </div>
                      <button className="text-red-400 hover:text-red-300 text-sm">End Session</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-lg">
                <h3 className="text-xl font-bold text-white mb-6">Notification Preferences</h3>
                <div className="space-y-8">
                  {Object.entries(notifications).map(([channel, settings]) => (
                    <div key={channel}>
                      <h4 className="text-lg font-semibold text-white mb-4 capitalize">
                        {channel} Notifications
                      </h4>
                      <div className="space-y-4">
                        {Object.entries(settings).map(([type, enabled]) => (
                          <div key={type} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                            <div>
                              <p className="text-white font-semibold capitalize">{type}</p>
                              <p className="text-gray-400 text-sm">
                                {type === "requests" && "New package requests and updates"}
                                {type === "payments" && "Payment confirmations and receipts"}
                                {type === "marketing" && "Promotional offers and updates"}
                                {type === "security" && "Login alerts and security notifications"}
                              </p>
                            </div>
                            <button
                              onClick={() => setNotifications(prev => ({
                                ...prev,
                                [channel]: { ...prev[channel as keyof typeof prev], [type]: !enabled }
                              }))}
                              className={`w-12 h-6 rounded-full transition-colors duration-200 ${
                                enabled ? "bg-blue-500" : "bg-gray-600"
                              }`}
                            >
                              <div className={`w-4 h-4 bg-white rounded-full transition-transform duration-200 ${
                                enabled ? "translate-x-7" : "translate-x-1"
                              }`} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "payments" && (
              <div className="space-y-6">
                {/* Payment Methods */}
                <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-lg">
                  <h3 className="text-xl font-bold text-white mb-6">Payment Methods</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-blue-500/30">
                      <div className="flex items-center gap-4">
                        <CreditCard className="w-6 h-6 text-blue-400" />
                        <div>
                          <p className="text-white font-semibold">•••• •••• •••• 1234</p>
                          <p className="text-gray-400 text-sm">Expires 12/26 • Primary</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="text-blue-400 hover:text-blue-300 text-sm">Edit</button>
                        <button className="text-red-400 hover:text-red-300 text-sm">Remove</button>
                      </div>
                    </div>
                    <button className="w-full p-4 border-2 border-dashed border-white/20 rounded-xl text-gray-400 hover:border-white/40 hover:text-white transition-colors duration-200">
                      + Add New Payment Method
                    </button>
                  </div>
                </div>

                {/* Bank Account */}
                <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-lg">
                  <h3 className="text-xl font-bold text-white mb-6">Bank Account</h3>
                  <div className="p-4 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-green-400" />
                      </div>
                      <div>
                        <p className="text-white font-semibold">HDFC Bank</p>
                        <p className="text-gray-400 text-sm">Account ****1234 • Verified</p>
                      </div>
                    </div>
                    <button className="text-blue-400 hover:text-blue-300 text-sm">Change Bank Account</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "privacy" && (
              <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-lg">
                <h3 className="text-xl font-bold text-white mb-6">Privacy Settings</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-gray-300 font-semibold mb-2">Profile Visibility</label>
                    <select
                      value={privacy.profileVisibility}
                      onChange={(e) => setPrivacy(prev => ({ ...prev, profileVisibility: e.target.value }))}
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="public" className="bg-gray-900">Public</option>
                      <option value="verified" className="bg-gray-900">Verified Users Only</option>
                      <option value="private" className="bg-gray-900">Private</option>
                    </select>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { key: "showRatings", label: "Show my ratings publicly", desc: "Others can see your ratings and reviews" },
                      { key: "showTripHistory", label: "Show trip history", desc: "Display your completed trips on profile" },
                      { key: "dataSharing", label: "Allow data sharing for analytics", desc: "Help improve our service with anonymous data" },
                    ].map((item) => (
                      <div key={item.key} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                        <div>
                          <p className="text-white font-semibold">{item.label}</p>
                          <p className="text-gray-400 text-sm">{item.desc}</p>
                        </div>
                        <button
                          onClick={() => setPrivacy(prev => ({ ...prev, [item.key]: !prev[item.key as keyof typeof prev] }))}
                          className={`w-12 h-6 rounded-full transition-colors duration-200 ${
                            privacy[item.key as keyof typeof privacy] ? "bg-blue-500" : "bg-gray-600"
                          }`}
                        >
                          <div className={`w-4 h-4 bg-white rounded-full transition-transform duration-200 ${
                            privacy[item.key as keyof typeof privacy] ? "translate-x-7" : "translate-x-1"
                          }`} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-white/10 pt-6">
                    <h4 className="text-lg font-semibold text-white mb-4">Account Actions</h4>
                    <div className="space-y-3">
                      <button className="w-full flex items-center gap-3 px-4 py-3 text-blue-400 hover:bg-blue-500/10 rounded-xl transition-colors duration-200">
                        <Download className="w-5 h-5" />
                        Download My Data
                      </button>
                      <button className="w-full flex items-center gap-3 px-4 py-3 text-yellow-400 hover:bg-yellow-500/10 rounded-xl transition-colors duration-200">
                        <Lock className="w-5 h-5" />
                        Deactivate Account
                      </button>
                      <button className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors duration-200">
                        <Trash2 className="w-5 h-5" />
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}