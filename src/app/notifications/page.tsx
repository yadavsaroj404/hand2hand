"use client";
import React, { useState } from "react";
import {
  Bell,
  Package,
  User,
  DollarSign,
  CheckCircle,
  X,
  Clock,
  MapPin,
  Star,
  MessageSquare,
  AlertTriangle,
  Gift,
  Settings,
  Filter,
  MoreVertical,
  Eye,
  Trash2,
  MailOpen,
  BellRing,
  BellOff,
  Zap,
  Heart,
  TrendingUp,
} from "lucide-react";

interface Notification {
  id: number;
  type: "request" | "payment" | "review" | "system" | "message" | "promotion";
  title: string;
  message: string;
  time: string;
  read: boolean;
  priority: "high" | "medium" | "low";
  actionRequired?: boolean;
  relatedId?: string;
  avatar?: string;
  amount?: string;
  rating?: number;
}

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState<"all" | "unread" | "requests" | "payments">("all");
  const [selectedNotifications, setSelectedNotifications] = useState<number[]>([]);
  const [notificationSettings, setNotificationSettings] = useState({
    requests: true,
    payments: true,
    reviews: true,
    promotions: false,
    system: true,
    messages: true,
  });

  const dummyAvatarUrl = "https://placehold.co/100x100/1e40af/ffffff?text=User";

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: "request",
      title: "New Package Request",
      message: "Ravi wants to send a 5kg package from Mumbai to Delhi on your Jan 20 trip",
      time: "2 min ago",
      read: false,
      priority: "high",
      actionRequired: true,
      relatedId: "req-001",
      avatar: dummyAvatarUrl,
    },
    {
      id: 2,
      type: "payment",
      title: "Payment Received",
      message: "You received ₹750 for package delivery to Priya Sharma",
      time: "1 hour ago",
      read: false,
      priority: "medium",
      amount: "₹750",
      avatar: dummyAvatarUrl,
    },
    {
      id: 3,
      type: "review",
      title: "New Review Received",
      message: "Amit gave you a 5-star review: 'Excellent service, package delivered safely!'",
      time: "3 hours ago",
      read: true,
      priority: "low",
      rating: 5,
      avatar: dummyAvatarUrl,
    },
    {
      id: 4,
      type: "message",
      title: "Message from Sender",
      message: "Neha: 'Could you please confirm the pickup time for tomorrow?'",
      time: "5 hours ago",
      read: false,
      priority: "medium",
      actionRequired: true,
      avatar: dummyAvatarUrl,
    },
    {
      id: 5,
      type: "system",
      title: "Trip Reminder",
      message: "Your trip to Delhi starts in 2 hours. Don't forget to check confirmed packages.",
      time: "6 hours ago",
      read: true,
      priority: "high",
    },
    {
      id: 6,
      type: "promotion",
      title: "Earn More with Premium",
      message: "Upgrade to Premium and earn 20% more on every delivery. Limited time offer!",
      time: "1 day ago",
      read: false,
      priority: "low",
    },
    {
      id: 7,
      type: "request",
      title: "Package Request Cancelled",
      message: "Sarah cancelled her package request for the Goa trip due to change in plans",
      time: "2 days ago",
      read: true,
      priority: "low",
      avatar: dummyAvatarUrl,
    },
    {
      id: 8,
      type: "payment",
      title: "Payout Processed",
      message: "₹2,450 has been transferred to your bank account ending in ****1234",
      time: "3 days ago",
      read: true,
      priority: "medium",
      amount: "₹2,450",
    },
  ]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "request": return Package;
      case "payment": return DollarSign;
      case "review": return Star;
      case "message": return MessageSquare;
      case "system": return Bell;
      case "promotion": return Gift;
      default: return Bell;
    }
  };

  const getNotificationColor = (type: string, priority: string) => {
    if (priority === "high") return "border-l-red-500 bg-red-500/5";
    switch (type) {
      case "request": return "border-l-blue-500 bg-blue-500/5";
      case "payment": return "border-l-green-500 bg-green-500/5";
      case "review": return "border-l-yellow-500 bg-yellow-500/5";
      case "message": return "border-l-purple-500 bg-purple-500/5";
      case "system": return "border-l-gray-500 bg-gray-500/5";
      case "promotion": return "border-l-pink-500 bg-pink-500/5";
      default: return "border-l-gray-500 bg-gray-500/5";
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high": return <AlertTriangle className="w-4 h-4 text-red-400" />;
      case "medium": return <Clock className="w-4 h-4 text-yellow-400" />;
      case "low": return <CheckCircle className="w-4 h-4 text-green-400" />;
      default: return null;
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    switch (activeTab) {
      case "unread": return !notification.read;
      case "requests": return notification.type === "request";
      case "payments": return notification.type === "payment";
      default: return true;
    }
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: number) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const deleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  const toggleSelect = (id: number) => {
    setSelectedNotifications(prev => 
      prev.includes(id) 
        ? prev.filter(notifId => notifId !== id)
        : [...prev, id]
    );
  };

  const deleteSelected = () => {
    setNotifications(prev => 
      prev.filter(notification => !selectedNotifications.includes(notification.id))
    );
    setSelectedNotifications([]);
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
              Notifications
            </h1>
            <p className="text-gray-300">Stay updated with your delivery activities</p>
          </div>
          <div className="flex items-center gap-4">
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200"
              >
                <MailOpen className="w-4 h-4" />
                Mark All Read
              </button>
            )}
            <div className="relative">
              <Bell className="w-8 h-8 text-blue-400" />
              {unreadCount > 0 && (
                <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {unreadCount}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Tab Navigation */}
            <div className="bg-white/10 border border-white/20 rounded-2xl p-4 backdrop-blur-lg mb-6">
              <h3 className="text-lg font-bold text-white mb-4">Filter</h3>
              <div className="space-y-2">
                {[
                  { id: "all", label: "All Notifications", count: notifications.length },
                  { id: "unread", label: "Unread", count: unreadCount },
                  { id: "requests", label: "Package Requests", count: notifications.filter(n => n.type === "request").length },
                  { id: "payments", label: "Payments", count: notifications.filter(n => n.type === "payment").length },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                      activeTab === tab.id
                        ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white"
                        : "text-gray-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      activeTab === tab.id ? "bg-white/20" : "bg-white/10"
                    }`}>
                      {tab.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Notification Settings */}
            <div className="bg-white/10 border border-white/20 rounded-2xl p-4 backdrop-blur-lg">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Settings
              </h3>
              <div className="space-y-3">
                {Object.entries(notificationSettings).map(([key, enabled]) => (
                  <div key={key} className="flex items-center justify-between">
                    <span className="text-gray-300 text-sm capitalize">{key}</span>
                    <button
                      onClick={() => setNotificationSettings(prev => ({ ...prev, [key]: !enabled }))}
                      className={`w-10 h-6 rounded-full transition-colors duration-200 ${
                        enabled ? "bg-blue-500" : "bg-gray-600"
                      }`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full transition-transform duration-200 ${
                        enabled ? "translate-x-5" : "translate-x-1"
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Bulk Actions */}
            {selectedNotifications.length > 0 && (
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mb-6 flex items-center justify-between">
                <span className="text-yellow-300">
                  {selectedNotifications.length} notification(s) selected
                </span>
                <button
                  onClick={deleteSelected}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors duration-200"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Selected
                </button>
              </div>
            )}

            {/* Notifications List */}
            <div className="space-y-4">
              {filteredNotifications.length === 0 ? (
                <div className="bg-white/10 border border-white/20 rounded-2xl p-12 backdrop-blur-lg text-center">
                  <Bell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">No Notifications</h3>
                  <p className="text-gray-400">You're all caught up! No new notifications to show.</p>
                </div>
              ) : (
                filteredNotifications.map((notification, index) => {
                  const IconComponent = getNotificationIcon(notification.type);
                  return (
                    <div
                      key={notification.id}
                      className={`group relative bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl border-l-4 ${getNotificationColor(notification.type, notification.priority)} ${
                        !notification.read ? "bg-blue-500/5 border-white/30" : ""
                      }`}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-start gap-4">
                        {/* Selection Checkbox */}
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            checked={selectedNotifications.includes(notification.id)}
                            onChange={() => toggleSelect(notification.id)}
                            className="w-4 h-4 text-blue-600 bg-white/10 border-white/30 rounded focus:ring-blue-500"
                          />
                        </div>

                        {/* Icon */}
                        <div className={`p-3 rounded-full ${
                          notification.type === "request" ? "bg-blue-500/20 text-blue-400" :
                          notification.type === "payment" ? "bg-green-500/20 text-green-400" :
                          notification.type === "review" ? "bg-yellow-500/20 text-yellow-400" :
                          notification.type === "message" ? "bg-purple-500/20 text-purple-400" :
                          notification.type === "system" ? "bg-gray-500/20 text-gray-400" :
                          "bg-pink-500/20 text-pink-400"
                        }`}>
                          <IconComponent className="w-6 h-6" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <h3 className={`font-bold ${!notification.read ? "text-white" : "text-gray-300"}`}>
                                {notification.title}
                              </h3>
                              {getPriorityIcon(notification.priority)}
                              {!notification.read && (
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-gray-500 text-sm">{notification.time}</span>
                              <div className="relative">
                                <button className="p-1 hover:bg-white/10 rounded-lg transition-colors duration-200">
                                  <MoreVertical className="w-4 h-4 text-gray-400" />
                                </button>
                              </div>
                            </div>
                          </div>

                          <p className={`mb-3 ${!notification.read ? "text-gray-300" : "text-gray-400"}`}>
                            {notification.message}
                          </p>

                          {/* Additional Info */}
                          <div className="flex items-center gap-4 mb-4">
                            {notification.avatar && (
                              <img
                                src={notification.avatar}
                                alt="User"
                                className="w-8 h-8 rounded-full border-2 border-white/20"
                              />
                            )}
                            {notification.amount && (
                              <div className="flex items-center gap-1 px-3 py-1 bg-green-500/20 rounded-full">
                                <DollarSign className="w-4 h-4 text-green-400" />
                                <span className="text-green-400 font-bold text-sm">{notification.amount}</span>
                              </div>
                            )}
                            {notification.rating && (
                              <div className="flex items-center gap-1">
                                {[...Array(notification.rating)].map((_, i) => (
                                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Actions */}
                          <div className="flex items-center gap-3">
                            {notification.actionRequired && (
                              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 text-sm">
                                Take Action
                              </button>
                            )}
                            {!notification.read && (
                              <button
                                onClick={() => markAsRead(notification.id)}
                                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-colors duration-200 text-sm"
                              >
                                Mark as Read
                              </button>
                            )}
                            <button
                              onClick={() => deleteNotification(notification.id)}
                              className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors duration-200"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Hover Glow Effect */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-600/0 to-purple-600/0 group-hover:from-blue-600/5 group-hover:to-purple-600/5 transition-all duration-300 pointer-events-none"></div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Load More */}
            {filteredNotifications.length > 0 && (
              <div className="text-center mt-8">
                <button className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 transition-all duration-200">
                  Load More Notifications
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}