"use client";
import React, { useState } from "react";
import {
  HelpCircle,
  MessageCircle,
  Phone,
  Mail,
  Search,
  ChevronDown,
  ChevronUp,
  FileText,
  AlertTriangle,
  CheckCircle,
  Clock,
  User,
  Package,
  CreditCard,
  Shield,
  Truck,
  Star,
  Book,
  Send,
  Paperclip,
  X,
  ThumbsUp,
  ThumbsDown,
  ExternalLink,
  MessageSquare,
  Video,
  Globe,
  Users,
} from "lucide-react";

interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: string;
  helpful: number;
  notHelpful: number;
}

interface SupportTicket {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: "low" | "medium" | "high" | "urgent";
  status: "open" | "in-progress" | "resolved" | "closed";
  createdAt: string;
  updatedAt: string;
  responses: number;
}

export default function SupportPage() {
  const [activeTab, setActiveTab] = useState<"help" | "contact" | "tickets" | "live-chat">("help");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: "support", message: "Hi! How can I help you today?", time: "10:30 AM" }
  ]);
  const [newMessage, setNewMessage] = useState("");

  // Support form state
  const [supportForm, setSupportForm] = useState({
    category: "",
    priority: "medium",
    subject: "",
    description: "",
    attachments: [] as File[],
  });

  const categories = [
    { id: "all", name: "All Categories", icon: Book },
    { id: "account", name: "Account & Profile", icon: User },
    { id: "packages", name: "Package Delivery", icon: Package },
    { id: "payments", name: "Payments & Billing", icon: CreditCard },
    { id: "safety", name: "Safety & Security", icon: Shield },
    { id: "trips", name: "Trip Management", icon: Truck },
    { id: "ratings", name: "Ratings & Reviews", icon: Star },
  ];

  const faqs: FAQ[] = [
    {
      id: 1,
      question: "How do I create my first package delivery request?",
      answer: "To create a package delivery request: 1) Go to the 'Send Package' section, 2) Enter pickup and delivery locations, 3) Provide package details (weight, dimensions, type), 4) Set your budget and preferred timeline, 5) Review and submit your request. You'll receive notifications when travelers respond to your request.",
      category: "packages",
      helpful: 45,
      notHelpful: 2,
    },
    {
      id: 2,
      question: "How do I become a verified traveler?",
      answer: "To become a verified traveler: 1) Complete your profile with accurate information, 2) Upload government ID for identity verification, 3) Provide address proof, 4) Add your driving license (if traveling by car), 5) Complete a background check process. Verification typically takes 2-3 business days.",
      category: "account",
      helpful: 38,
      notHelpful: 1,
    },
    {
      id: 3,
      question: "What payment methods are accepted?",
      answer: "We accept various payment methods including credit/debit cards (Visa, MasterCard, American Express), UPI payments, digital wallets (PayTM, PhonePe, Google Pay), and net banking from major Indian banks. All transactions are processed securely through our encrypted payment gateway.",
      category: "payments",
      helpful: 52,
      notHelpful: 3,
    },
    {
      id: 4,
      question: "What items are prohibited for delivery?",
      answer: "Prohibited items include: Illegal substances, weapons, explosives, flammable liquids, perishable food items (unless properly packaged), valuable items over ₹50,000 (unless insured), live animals, and fragile items without proper packaging. For a complete list, refer to our Terms of Service.",
      category: "safety",
      helpful: 41,
      notHelpful: 5,
    },
    {
      id: 5,
      question: "How is my package tracked during delivery?",
      answer: "Package tracking includes: Real-time GPS location updates, pickup confirmation with photos, delivery status notifications, traveler contact information, estimated arrival times, and delivery confirmation with recipient verification. You'll receive SMS and app notifications at each stage.",
      category: "packages",
      helpful: 47,
      notHelpful: 1,
    },
    {
      id: 6,
      question: "What if my package gets damaged or lost?",
      answer: "We provide comprehensive insurance coverage. If your package is damaged or lost: 1) Report the issue within 24 hours, 2) Provide photos and documentation, 3) Our support team will investigate, 4) Claims are processed within 3-5 business days, 5) Full compensation based on declared value (up to policy limits).",
      category: "safety",
      helpful: 33,
      notHelpful: 8,
    },
  ];

  const supportTickets: SupportTicket[] = [
    {
      id: "TKT-001",
      title: "Payment not processed for delivery",
      description: "My payment for package delivery was deducted but status shows pending",
      category: "payments",
      priority: "high",
      status: "in-progress",
      createdAt: "2024-01-18",
      updatedAt: "2024-01-19",
      responses: 3,
    },
    {
      id: "TKT-002",
      title: "Unable to verify phone number",
      description: "Not receiving OTP for phone verification",
      category: "account",
      priority: "medium",
      status: "resolved",
      createdAt: "2024-01-15",
      updatedAt: "2024-01-16",
      responses: 2,
    },
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Support ticket submitted:", supportForm);
    // Reset form
    setSupportForm({
      category: "",
      priority: "medium",
      subject: "",
      description: "",
      attachments: [],
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setSupportForm(prev => ({
      ...prev,
      attachments: [...prev.attachments, ...files]
    }));
  };

  const sendChatMessage = () => {
    if (newMessage.trim()) {
      setChatMessages(prev => [...prev, {
        id: prev.length + 1,
        sender: "user",
        message: newMessage,
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
      }]);
      setNewMessage("");
      
      // Simulate support response
      setTimeout(() => {
        setChatMessages(prev => [...prev, {
          id: prev.length + 1,
          sender: "support",
          message: "Thanks for your message! I'm looking into this for you.",
          time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
        }]);
      }, 2000);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent": return "bg-red-500/20 text-red-300 border-red-500/30";
      case "high": return "bg-orange-500/20 text-orange-300 border-orange-500/30";
      case "medium": return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
      case "low": return "bg-green-500/20 text-green-300 border-green-500/30";
      default: return "bg-gray-500/20 text-gray-300 border-gray-500/30";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open": return "bg-blue-500/20 text-blue-300 border-blue-500/30";
      case "in-progress": return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
      case "resolved": return "bg-green-500/20 text-green-300 border-green-500/30";
      case "closed": return "bg-gray-500/20 text-gray-300 border-gray-500/30";
      default: return "bg-gray-500/20 text-gray-300 border-gray-500/30";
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
            Help & Support
          </h1>
          <p className="text-gray-300">Get help with your account, packages, and more</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-r from-blue-600/20 to-blue-500/20 border border-blue-500/30 rounded-2xl p-6 backdrop-blur-lg cursor-pointer hover:scale-105 transition-all duration-300">
            <MessageCircle className="w-8 h-8 text-blue-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Live Chat</h3>
            <p className="text-gray-300 text-sm">Get instant help from our support team</p>
            <div className="flex items-center gap-2 mt-3">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-green-400 text-sm">Online now</span>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-600/20 to-green-500/20 border border-green-500/30 rounded-2xl p-6 backdrop-blur-lg cursor-pointer hover:scale-105 transition-all duration-300">
            <Phone className="w-8 h-8 text-green-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Call Support</h3>
            <p className="text-gray-300 text-sm">Speak directly with our support team</p>
            <p className="text-green-400 font-semibold mt-2">+91 80000 12345</p>
          </div>
          
          <div className="bg-gradient-to-r from-purple-600/20 to-purple-500/20 border border-purple-500/30 rounded-2xl p-6 backdrop-blur-lg cursor-pointer hover:scale-105 transition-all duration-300">
            <Mail className="w-8 h-8 text-purple-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Email Support</h3>
            <p className="text-gray-300 text-sm">Send us a detailed message</p>
            <p className="text-purple-400 font-semibold mt-2">support@hand2hand.com</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-8 p-1 bg-white/10 rounded-full backdrop-blur-sm border border-white/20 w-fit">
          {[
            { id: "help", label: "Help Center", icon: HelpCircle },
            { id: "contact", label: "Contact Support", icon: MessageCircle },
            { id: "tickets", label: "My Tickets", icon: FileText },
            { id: "live-chat", label: "Live Chat", icon: MessageSquare },
          ].map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg"
                    : "text-blue-300 hover:bg-blue-600/20 hover:text-white"
                }`}
              >
                <IconComponent className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === "help" && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Search */}
              <div className="bg-white/10 border border-white/20 rounded-2xl p-4 backdrop-blur-lg mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search help articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="bg-white/10 border border-white/20 rounded-2xl p-4 backdrop-blur-lg">
                <h3 className="text-lg font-bold text-white mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => {
                    const IconComponent = category.icon;
                    return (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                          selectedCategory === category.id
                            ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white"
                            : "text-gray-300 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <IconComponent className="w-5 h-5" />
                        {category.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* FAQ Content */}
            <div className="lg:col-span-3">
              <div className="space-y-4">
                {filteredFAQs.length === 0 ? (
                  <div className="bg-white/10 border border-white/20 rounded-2xl p-12 backdrop-blur-lg text-center">
                    <HelpCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">No Results Found</h3>
                    <p className="text-gray-400">Try adjusting your search or browse different categories.</p>
                  </div>
                ) : (
                  filteredFAQs.map((faq, index) => (
                    <div
                      key={faq.id}
                      className="bg-white/10 border border-white/20 rounded-2xl backdrop-blur-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <button
                        onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                        className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors duration-200"
                      >
                        <h3 className="text-lg font-semibold text-white pr-4">{faq.question}</h3>
                        {expandedFAQ === faq.id ? (
                          <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                        )}
                      </button>
                      
                      {expandedFAQ === faq.id && (
                        <div className="px-6 pb-6">
                          <div className="bg-white/5 rounded-xl p-4 mb-4">
                            <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <span className="text-gray-400 text-sm">Was this helpful?</span>
                              <div className="flex gap-2">
                                <button className="flex items-center gap-1 px-3 py-1 bg-green-500/20 hover:bg-green-500/30 text-green-400 rounded-lg transition-colors duration-200">
                                  <ThumbsUp className="w-4 h-4" />
                                  <span className="text-sm">{faq.helpful}</span>
                                </button>
                                <button className="flex items-center gap-1 px-3 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors duration-200">
                                  <ThumbsDown className="w-4 h-4" />
                                  <span className="text-sm">{faq.notHelpful}</span>
                                </button>
                              </div>
                            </div>
                            <button className="text-blue-400 hover:text-blue-300 text-sm flex items-center gap-1">
                              <ExternalLink className="w-4 h-4" />
                              View Details
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "contact" && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/10 border border-white/20 rounded-2xl p-8 backdrop-blur-lg">
              <h2 className="text-2xl font-bold text-white mb-6">Contact Support</h2>
              
              <form onSubmit={handleSupportSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-300 font-semibold mb-2">Category</label>
                    <select
                      value={supportForm.category}
                      onChange={(e) => setSupportForm(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="" className="bg-gray-900">Select a category</option>
                      {categories.slice(1).map((cat) => (
                        <option key={cat.id} value={cat.id} className="bg-gray-900">{cat.name}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 font-semibold mb-2">Priority</label>
                    <select
                      value={supportForm.priority}
                      onChange={(e) => setSupportForm(prev => ({ ...prev, priority: e.target.value }))}
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="low" className="bg-gray-900">Low</option>
                      <option value="medium" className="bg-gray-900">Medium</option>
                      <option value="high" className="bg-gray-900">High</option>
                      <option value="urgent" className="bg-gray-900">Urgent</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 font-semibold mb-2">Subject</label>
                  <input
                    type="text"
                    value={supportForm.subject}
                    onChange={(e) => setSupportForm(prev => ({ ...prev, subject: e.target.value }))}
                    placeholder="Brief description of your issue"
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-semibold mb-2">Description</label>
                  <textarea
                    value={supportForm.description}
                    onChange={(e) => setSupportForm(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Please provide detailed information about your issue..."
                    rows={6}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-semibold mb-2">Attachments (Optional)</label>
                  <div className="border-2 border-dashed border-white/20 rounded-xl p-6 text-center hover:border-white/40 transition-colors duration-200">
                    <input
                      type="file"
                      multiple
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                    />
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <Paperclip className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-400">Click to upload files or drag and drop</p>
                      <p className="text-gray-500 text-sm mt-1">PNG, JPG, PDF up to 10MB each</p>
                    </label>
                  </div>
                  
                  {supportForm.attachments.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {supportForm.attachments.map((file, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                          <Paperclip className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-300 text-sm flex-1">{file.name}</span>
                          <button
                            type="button"
                            onClick={() => setSupportForm(prev => ({
                              ...prev,
                              attachments: prev.attachments.filter((_, i) => i !== index)
                            }))}
                            className="text-red-400 hover:text-red-300"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Submit Support Request
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === "tickets" && (
          <div className="max-w-5xl mx-auto">
            <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-lg">
              <h2 className="text-2xl font-bold text-white mb-6">My Support Tickets</h2>
              
              {supportTickets.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">No Support Tickets</h3>
                  <p className="text-gray-400 mb-6">You haven't submitted any support tickets yet.</p>
                  <button
                    onClick={() => setActiveTab("contact")}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors duration-200"
                  >
                    Create New Ticket
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {supportTickets.map((ticket, index) => (
                    <div
                      key={ticket.id}
                      className="bg-white/5 border border-white/20 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-bold text-white">{ticket.title}</h3>
                            <span className="text-gray-400 text-sm">#{ticket.id}</span>
                          </div>
                          <p className="text-gray-300 mb-3">{ticket.description}</p>
                          <div className="flex items-center gap-4">
                            <div className={`px-3 py-1 rounded-full text-xs font-bold border ${getPriorityColor(ticket.priority)}`}>
                              {ticket.priority.toUpperCase()}
                            </div>
                            <div className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(ticket.status)}`}>
                              {ticket.status.toUpperCase().replace("-", " ")}
                            </div>
                          </div>
                        </div>
                        <button className="text-blue-400 hover:text-blue-300 font-semibold">
                          View Details
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm text-gray-400 border-t border-white/10 pt-4">
                        <span>Created: {ticket.createdAt}</span>
                        <span>Updated: {ticket.updatedAt}</span>
                        <span>{ticket.responses} responses</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "live-chat" && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/10 border border-white/20 rounded-2xl backdrop-blur-lg overflow-hidden">
              {/* Chat Header */}
              <div className="p-6 border-b border-white/20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Support Chat</h3>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-green-400 text-sm">Support agent online</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="h-96 overflow-y-auto p-6 space-y-4">
                {chatMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-sm px-4 py-3 rounded-2xl ${
                        message.sender === "user"
                          ? "bg-blue-600 text-white"
                          : "bg-white/10 text-gray-300"
                      }`}
                    >
                      <p className="mb-1">{message.message}</p>
                      <p className="text-xs opacity-70">{message.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              <div className="p-6 border-t border-white/20">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onKeyPress={(e) => e.key === "Enter" && sendChatMessage()}
                  />
                  <button
                    onClick={sendChatMessage}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors duration-200"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}