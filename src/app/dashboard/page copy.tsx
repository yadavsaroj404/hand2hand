"use client";

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import mockBackend from '@/lib/mockBackend';
import { DashboardData, Transaction, Request } from '@/types';
import { 
  Package, 
  Plus, 
  Search, 
  Calendar, 
  DollarSign, 
  User, 
  Clock, 
  CheckCircle, 
  XCircle,
  Eye,
  Send,
  Filter,
  Star,
  MapPin,
  Activity,
  Bell,
  TrendingUp,
  Zap
} from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [requests, setRequests] = useState<Request[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      if (!user) return;
      
      setLoading(true);
      try {
        const [dashboardResponse, transactionsResponse, requestsResponse] = await Promise.all([
          mockBackend.getDashboardData(user.id),
          mockBackend.getTransactions(user.id),
          mockBackend.getRequests(user.id)
        ]);

        if (dashboardResponse.success && dashboardResponse.data) {
          setDashboardData(dashboardResponse.data);
        }
        
        if (transactionsResponse.success && transactionsResponse.data) {
          setTransactions(transactionsResponse.data);
        }
        
        if (requestsResponse.success && requestsResponse.data) {
          setRequests(requestsResponse.data);
        }
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Please log in to access the dashboard</h2>
          <a href="/login" className="text-blue-600 hover:text-blue-500">Go to Login</a>
        </div>
      </div>
    );
  }

  const StatCard = ({ title, value, icon: Icon, color, description }: {
    title: string;
    value: string | number;
    icon: any;
    color: string;
    description?: string;
  }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 border-l-4" style={{ borderColor: color }}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
          {description && (
            <p className="text-gray-500 text-xs mt-2">{description}</p>
          )}
        </div>
        <div className="p-3 rounded-full" style={{ backgroundColor: `${color}20` }}>
          <Icon size={24} style={{ color }} />
        </div>
      </div>
    </div>
  );

  const TransactionCard = ({ transaction }: { transaction: Transaction }) => (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-gray-900">Transaction #{transaction.id.slice(-8)}</h4>
          <p className="text-sm text-gray-600">
            {transaction.pickup.address} → {transaction.delivery.address}
          </p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          transaction.status === 'completed' 
            ? 'bg-green-100 text-green-800'
            : transaction.status === 'in_progress'
            ? 'bg-blue-100 text-blue-800'
            : 'bg-yellow-100 text-yellow-800'
        }`}>
          {transaction.status.replace('_', ' ')}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <DollarSign size={16} className="text-green-600" />
          <span className="font-medium text-green-600">${transaction.amount}</span>
        </div>
        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
          View Details
        </button>
      </div>
    </div>
  );

  const RequestCard = ({ request }: { request: Request }) => (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-gray-900">{request.type.replace('_', ' to ')}</h4>
          <p className="text-sm text-gray-600">From: {request.requesterName}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          request.status === 'pending' 
            ? 'bg-yellow-100 text-yellow-800'
            : request.status === 'accepted'
            ? 'bg-green-100 text-green-800'
            : 'bg-red-100 text-red-800'
        }`}>
          {request.status}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">
          {new Date(request.createdAt).toLocaleDateString()}
        </span>
        <div className="flex gap-2">
          {request.status === 'pending' && (
            <>
              <button className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700">
                Accept
              </button>
              <button className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700">
                Decline
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );

  const QuickActions = () => (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-4">
        {user?.role === 'sender' ? (
          <>
            <a 
              href="/post-package"
              className="flex flex-col items-center gap-2 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
            >
              <Plus size={24} className="text-blue-500" />
              <span className="text-sm font-medium">Post Package</span>
            </a>
            <button 
              onClick={() => setActiveTab('trips')}
              className="flex flex-col items-center gap-2 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all"
            >
              <Search size={24} className="text-purple-500" />
              <span className="text-sm font-medium">Find Traveler</span>
            </button>
          </>
        ) : (
          <>
            <a 
              href="/post-trip"
              className="flex flex-col items-center gap-2 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all"
            >
              <Plus size={24} className="text-purple-500" />
              <span className="text-sm font-medium">Post Trip</span>
            </a>
            <button 
              onClick={() => setActiveTab('packages')}
              className="flex flex-col items-center gap-2 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
            >
              <Search size={24} className="text-blue-500" />
              <span className="text-sm font-medium">Find Packages</span>
            </button>
          </>
        )}
      </div>
    </div>
  );

  const OverviewTab = () => {
    if (!dashboardData) return <div>Loading...</div>;

    const stats = user?.role === 'sender' 
      ? [
          { title: 'Active Packages', value: dashboardData.stats.activePackages || 0, icon: Package, color: '#3b82f6', description: 'Packages awaiting delivery' },
          { title: 'Completed Deliveries', value: dashboardData.stats.completedDeliveries || 0, icon: CheckCircle, color: '#10b981', description: 'Successfully delivered' },
          { title: 'Total Spent', value: `$${dashboardData.stats.totalSpent || 0}`, icon: DollarSign, color: '#f59e0b', description: 'Total delivery costs' },
          { title: 'Active Requests', value: dashboardData.stats.activeRequests || 0, icon: Send, color: '#8b5cf6', description: 'Pending responses' }
        ]
      : [
          { title: 'Active Trips', value: dashboardData.stats.activeTrips || 0, icon: MapPin, color: '#8b5cf6', description: 'Current trip postings' },
          { title: 'Completed Trips', value: dashboardData.stats.completedTrips || 0, icon: CheckCircle, color: '#10b981', description: 'Successfully completed' },
          { title: 'Total Earned', value: `$${dashboardData.stats.totalEarned || 0}`, icon: DollarSign, color: '#f59e0b', description: 'Total earnings' },
          { title: 'Packages Carried', value: dashboardData.stats.packagesCarried || 0, icon: Package, color: '#3b82f6', description: 'Total packages delivered' }
        ];

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {dashboardData.recentActivity.length > 0 ? (
                dashboardData.recentActivity.slice(0, 5).map((activity, index) => (
                  <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex-shrink-0">
                      {activity.type === 'package_created' && <Package size={20} className="text-blue-500" />}
                      {activity.type === 'trip_posted' && <MapPin size={20} className="text-purple-500" />}
                      {activity.type === 'request_received' && <Send size={20} className="text-green-500" />}
                      {activity.type === 'request_sent' && <Send size={20} className="text-orange-500" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                      <p className="text-xs text-gray-500">{activity.description}</p>
                    </div>
                    <div className="text-xs text-gray-400">
                      {new Date(activity.timestamp).toLocaleDateString()}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">No recent activity</p>
              )}
            </div>
          </div>
          <QuickActions />
        </div>
      </div>
    );
  };

  const TabButton = ({ id, label, icon: Icon, isActive, onClick }: {
    id: string;
    label: string;
    icon: any;
    isActive: boolean;
    onClick: (id: string) => void;
  }) => (
    <button
      onClick={() => onClick(id)}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
        isActive 
          ? 'bg-blue-600 text-white shadow-lg' 
          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
      }`}
    >
      <Icon size={20} />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.firstName}!
          </h1>
          <p className="text-gray-600 mt-2">
            {user?.role === 'sender' 
              ? 'Manage your packages and find reliable travelers'
              : 'Discover delivery opportunities and manage your trips'
            }
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4 p-4 bg-white rounded-xl shadow-lg">
            <TabButton
              id="overview"
              label="Overview"
              icon={Activity}
              isActive={activeTab === 'overview'}
              onClick={setActiveTab}
            />
            <TabButton
              id="transactions"
              label="Transactions"
              icon={DollarSign}
              isActive={activeTab === 'transactions'}
              onClick={setActiveTab}
            />
            <TabButton
              id="requests"
              label="Requests"
              icon={Send}
              isActive={activeTab === 'requests'}
              onClick={setActiveTab}
            />
            {user?.role === 'sender' ? (
              <TabButton
                id="packages"
                label="My Packages"
                icon={Package}
                isActive={activeTab === 'packages'}
                onClick={setActiveTab}
              />
            ) : (
              <TabButton
                id="trips"
                label="My Trips"
                icon={MapPin}
                isActive={activeTab === 'trips'}
                onClick={setActiveTab}
              />
            )}
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-96">
          {activeTab === 'overview' && <OverviewTab />}
          
          {activeTab === 'transactions' && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-6">Transaction History</h2>
              {transactions.length > 0 ? (
                <div className="grid gap-4">
                  {transactions.map(transaction => (
                    <TransactionCard key={transaction.id} transaction={transaction} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <DollarSign size={48} className="mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium mb-2">No transactions yet</p>
                  <p>Your transactions will appear here once you start using the platform</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'requests' && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-6">Requests</h2>
              {requests.length > 0 ? (
                <div className="grid gap-4">
                  {requests.map(request => (
                    <RequestCard key={request.id} request={request} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <Send size={48} className="mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium mb-2">No requests yet</p>
                  <p>Your sent and received requests will appear here</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'packages' && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">My Packages</h2>
                <a 
                  href="/post-package"
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus size={20} />
                  Post Package
                </a>
              </div>
              <div className="text-center py-12 text-gray-500">
                <Package size={48} className="mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">No packages posted yet</p>
                <p>Start by posting your first package for delivery</p>
              </div>
            </div>
          )}

          {activeTab === 'trips' && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">My Trips</h2>
                <a 
                  href="/post-trip"
                  className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  <Plus size={20} />
                  Post Trip
                </a>
              </div>
              <div className="text-center py-12 text-gray-500">
                <MapPin size={48} className="mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">No trips posted yet</p>
                <p>Start by posting your first trip to earn money</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}