// Mock Backend System for Hand2Hand Demo - TypeScript version
// This simulates all backend functionality using localStorage

import { 
  User, 
  Trip, 
  Package, 
  Request, 
  Transaction, 
  Notification, 
  DashboardData, 
  AuthResponse, 
  ApiResponse,
  KYCDocuments,
  SearchFilters,
  ActivityEvent,
  TimelineEvent
} from '@/types';

class MockBackend {
  constructor() {
    // Only initialize data on client side
    if (typeof window !== 'undefined') {
      this.initializeData();
    }
  }

  // Initialize default data if not exists
  initializeData(): void {
    if (typeof window === 'undefined') return; // Skip on server side

    if (!localStorage.getItem('h2h_users')) {
      const defaultUsers: User[] = [
        {
          id: '1',
          email: 'john@example.com',
          password: 'password123',
          firstName: 'John',
          lastName: 'Doe',
          phone: '+1234567890',
          role: 'sender',
          isVerified: true,
          kycStatus: 'completed',
          rating: 4.8,
          totalTransactions: 23,
          joinDate: '2024-01-15',
          profilePicture: '/api/placeholder/150/150',
          wallet: { balance: 1250.0 },
          documents: {
            idCard: { verified: true, url: '/docs/id.jpg' },
            license: { verified: true, url: '/docs/license.jpg' },
          },
        },
        {
          id: '2',
          email: 'jane@example.com',
          password: 'password123',
          firstName: 'Jane',
          lastName: 'Smith',
          phone: '+1234567891',
          role: 'traveler',
          isVerified: true,
          kycStatus: 'completed',
          rating: 4.9,
          totalTransactions: 45,
          joinDate: '2023-12-10',
          profilePicture: '/api/placeholder/150/150',
          wallet: { balance: 2100.0 },
          documents: {
            idCard: { verified: true, url: '/docs/id2.jpg' },
            license: { verified: true, url: '/docs/license2.jpg' },
          },
        },
        {
          id: '3',
          email: 'demo@sender.com',
          password: 'demo123',
          firstName: 'Demo',
          lastName: 'Sender',
          phone: '+1234567892',
          role: 'sender',
          isVerified: true,
          kycStatus: 'completed',
          rating: 4.7,
          totalTransactions: 12,
          joinDate: '2024-09-01',
          profilePicture: '/api/placeholder/150/150',
          wallet: { balance: 500.0 },
          documents: {
            idCard: { verified: true, url: '/docs/id3.jpg' },
            license: { verified: false, url: '' },
          },
        },
        {
          id: '4',
          email: 'demo@traveler.com',
          password: 'demo123',
          firstName: 'Demo',
          lastName: 'Traveler',
          phone: '+1234567893',
          role: 'traveler',
          isVerified: true,
          kycStatus: 'completed',
          rating: 4.6,
          totalTransactions: 18,
          joinDate: '2024-08-15',
          profilePicture: '/api/placeholder/150/150',
          wallet: { balance: 750.0 },
          documents: {
            idCard: { verified: true, url: '/docs/id4.jpg' },
            license: { verified: true, url: '/docs/license4.jpg' },
          },
        },
        {
          id: '5',
          email: 'admin@h2h.com',
          password: 'admin123',
          firstName: 'Admin',
          lastName: 'User',
          phone: '+1234567894',
          role: 'sender',
          isVerified: true,
          kycStatus: 'completed',
          rating: 5.0,
          totalTransactions: 100,
          joinDate: '2023-01-01',
          profilePicture: '/api/placeholder/150/150',
          wallet: { balance: 5000.0 },
          documents: {
            idCard: { verified: true, url: '/docs/admin_id.jpg' },
            license: { verified: true, url: '/docs/admin_license.jpg' },
          },
        },
      ];
      localStorage.setItem('h2h_users', JSON.stringify(defaultUsers));
    }

    if (!localStorage.getItem('h2h_trips')) {
      const defaultTrips: Trip[] = [
        {
          id: 'trip_1',
          travelerId: '2',
          travelerName: 'Jane Smith',
          travelerRating: 4.9,
          title: 'NYC to Boston - Business Trip',
          description: 'Regular business trip, can carry packages up to 20kg',
          fromLocation: 'New York, NY',
          toLocation: 'Boston, MA',
          departureDate: '2024-12-25',
          arrivalDate: '2024-12-25',
          transportMethod: 'car',
          flexibility: 'exact',
          maxWeight: 20,
          pricePerKg: 5.0,
          availableSpace: 15,
          status: 'active',
          createdAt: '2024-12-20T10:00:00Z',
          requests: [],
        },
        {
          id: 'trip_2',
          travelerId: '2',
          travelerName: 'Jane Smith',
          travelerRating: 4.9,
          title: 'Boston to Philadelphia - Van Trip',
          description: 'Large van with plenty of space for multiple packages',
          fromLocation: 'Boston, MA',
          toLocation: 'Philadelphia, PA',
          departureDate: '2024-12-26',
          arrivalDate: '2024-12-26',
          transportMethod: 'car',
          flexibility: 'flexible',
          maxWeight: 50,
          pricePerKg: 3.5,
          availableSpace: 45,
          status: 'active',
          createdAt: '2024-12-20T11:00:00Z',
          requests: [],
        },
      ];
      localStorage.setItem('h2h_trips', JSON.stringify(defaultTrips));
    }

    if (!localStorage.getItem('h2h_packages')) {
      const defaultPackages: Package[] = [
        {
          id: 'pkg_1',
          senderId: '1',
          senderName: 'John Doe',
          senderRating: 4.8,
          title: 'Business Documents Delivery',
          description: 'Important business documents that need to be delivered urgently',
          fromLocation: 'New York, NY',
          toLocation: 'Boston, MA',
          pickupLocation: 'New York, NY',
          deliveryLocation: 'Boston, MA',
          weight: 2,
          dimensions: '30x20x5cm',
          value: 100,
          deliveryDate: '2024-12-25',
          deadline: '2024-12-25',
          reward: 25.0,
          budget: 25.0,
          category: 'documents',
          urgency: 'urgent',
          insurance: true,
          insuranceValue: 100,
          status: 'active',
          createdAt: '2024-12-20T09:00:00Z',
          requests: [],
        },
        {
          id: 'pkg_2',
          senderId: '1',
          senderName: 'John Doe',
          senderRating: 4.8,
          title: 'Electronics Gift Package',
          description: 'Birthday gift for my brother - brand new headphones',
          fromLocation: 'Boston, MA',
          toLocation: 'Philadelphia, PA',
          pickupLocation: 'Boston, MA',
          deliveryLocation: 'Philadelphia, PA',
          weight: 1.5,
          dimensions: '25x25x10cm',
          value: 200,
          deliveryDate: '2024-12-26',
          deadline: '2024-12-26',
          reward: 30.0,
          budget: 30.0,
          category: 'electronics',
          urgency: 'normal',
          specialInstructions: 'Handle with care - fragile electronics',
          insurance: true,
          insuranceValue: 200,
          status: 'active',
          createdAt: '2024-12-20T10:30:00Z',
          requests: [],
        },
        {
          id: 'pkg_3',
          senderId: '2',
          senderName: 'Jane Smith',
          senderRating: 4.9,
          title: 'Medical Supplies',
          description: 'Urgent medical supplies for elderly care',
          fromLocation: 'Philadelphia, PA',
          toLocation: 'Washington, DC',
          pickupLocation: 'Philadelphia, PA',
          deliveryLocation: 'Washington, DC',
          weight: 3.0,
          dimensions: '40x30x15cm',
          value: 150,
          deliveryDate: '2024-12-24',
          deadline: '2024-12-24',
          reward: 50.0,
          budget: 50.0,
          category: 'medical',
          urgency: 'urgent',
          specialInstructions: 'Temperature sensitive - keep cool and dry',
          insurance: true,
          insuranceValue: 150,
          status: 'active',
          createdAt: '2024-12-20T08:00:00Z',
          requests: [],
        },
        {
          id: 'pkg_4',
          senderId: '1',
          senderName: 'John Doe',
          senderRating: 4.8,
          title: 'Home-baked Cookies',
          description: 'Fresh home-baked cookies for family gathering',
          fromLocation: 'Washington, DC',
          toLocation: 'Baltimore, MD',
          pickupLocation: 'Washington, DC',
          deliveryLocation: 'Baltimore, MD',
          weight: 0.8,
          dimensions: '20x20x8cm',
          value: 25,
          deliveryDate: '2024-12-27',
          deadline: '2024-12-27',
          reward: 15.0,
          budget: 15.0,
          category: 'food',
          urgency: 'flexible',
          specialInstructions: 'Deliver same day to maintain freshness',
          insurance: false,
          status: 'active',
          createdAt: '2024-12-20T12:00:00Z',
          requests: [],
        }
      ];
      localStorage.setItem('h2h_packages', JSON.stringify(defaultPackages));
    }

    if (!localStorage.getItem('h2h_transactions')) {
      const defaultTransactions: Transaction[] = [
        {
          id: 'txn_1',
          senderId: '1',
          travelerId: '2',
          packageId: 'pkg_3',
          tripId: 'trip_3',
          status: 'in_progress',
          amount: 25.0,
          pickup: {
            address: '123 Main St, New York, NY',
            scheduledTime: '2024-12-25T10:00:00Z',
            otp: '1234',
            completed: true,
            completedAt: '2024-12-25T10:15:00Z',
          },
          delivery: {
            address: '456 Oak Ave, Boston, MA',
            scheduledTime: '2024-12-25T16:00:00Z',
            otp: '5678',
            completed: false,
          },
          createdAt: '2024-12-20T15:00:00Z',
          timeline: [
            {
              status: 'created',
              timestamp: '2024-12-20T15:00:00Z',
              message: 'Transaction created successfully',
            },
            {
              status: 'accepted',
              timestamp: '2024-12-20T15:30:00Z',
              message: 'Traveler accepted the delivery request',
            },
            {
              status: 'picked_up',
              timestamp: '2024-12-25T10:15:00Z',
              message: 'Package has been picked up from sender',
            },
          ],
        },
      ];
      localStorage.setItem('h2h_transactions', JSON.stringify(defaultTransactions));
    }

    if (!localStorage.getItem('h2h_notifications')) {
      const defaultNotifications: Notification[] = [
        {
          id: 'notif_1',
          userId: '1',
          type: 'request_accepted',
          title: 'Request Accepted!',
          message: 'Jane Smith accepted your package delivery request',
          read: false,
          createdAt: '2024-12-20T15:30:00Z',
          actionUrl: '/transactions/txn_1',
        },
        {
          id: 'notif_2',
          userId: '1',
          type: 'pickup_reminder',
          title: 'Pickup Reminder',
          message: 'Your package pickup is scheduled for tomorrow at 10:00 AM',
          read: false,
          createdAt: '2024-12-24T18:00:00Z',
          actionUrl: '/transactions/txn_1',
        },
        {
          id: 'notif_3',
          userId: '2',
          type: 'new_request',
          title: 'New Package Request',
          message: 'John Doe wants to send a package on your route',
          read: true,
          createdAt: '2024-12-20T14:00:00Z',
          actionUrl: '/trips/trip_1',
        },
      ];
      localStorage.setItem('h2h_notifications', JSON.stringify(defaultNotifications));
    }

    if (!localStorage.getItem('h2h_requests')) {
      localStorage.setItem('h2h_requests', JSON.stringify([]));
    }
  }

  // Authentication Methods
  async login(email: string, password: string): Promise<AuthResponse> {
    await this.delay(1000);

    const users: User[] = JSON.parse(localStorage.getItem('h2h_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      localStorage.setItem('h2h_currentUser', JSON.stringify(userWithoutPassword));
      return { success: true, user: userWithoutPassword };
    } else {
      return { success: false, message: 'Invalid email or password' };
    }
  }

  async signup(userData: Partial<User>): Promise<AuthResponse> {
    await this.delay(1500);

    const users: User[] = JSON.parse(localStorage.getItem('h2h_users') || '[]');
    const existingUser = users.find(u => u.email === userData.email);

    if (existingUser) {
      return { success: false, message: 'Email already exists' };
    }

    const newUser: User = {
      id: `user_${Date.now()}`,
      email: userData.email!,
      password: userData.password!,
      firstName: userData.firstName!,
      lastName: userData.lastName!,
      phone: userData.phone!,
      role: userData.role!,
      isVerified: false,
      kycStatus: 'pending',
      rating: 0,
      totalTransactions: 0,
      joinDate: new Date().toISOString().split('T')[0],
      wallet: { balance: 0 },
      documents: {},
    };

    users.push(newUser);
    localStorage.setItem('h2h_users', JSON.stringify(users));

    const { password: _, ...userWithoutPassword } = newUser;
    localStorage.setItem('h2h_currentUser', JSON.stringify(userWithoutPassword));

    return { success: true, user: userWithoutPassword };
  }

  async logout(): Promise<ApiResponse> {
    await this.delay(500);
    localStorage.removeItem('h2h_currentUser');
    return { success: true };
  }

  getCurrentUser(): User | null {
    const user = localStorage.getItem('h2h_currentUser');
    return user ? JSON.parse(user) : null;
  }

  // Trip Management
  async createTrip(tripData: Partial<Trip>): Promise<ApiResponse<Trip>> {
    await this.delay(1000);

    const currentUser = this.getCurrentUser();
    if (!currentUser) return { success: false, message: 'Not authenticated' };

    const trips: Trip[] = JSON.parse(localStorage.getItem('h2h_trips') || '[]');

    const newTrip: Trip = {
      id: `trip_${Date.now()}`,
      travelerId: currentUser.id,
      travelerName: `${currentUser.firstName} ${currentUser.lastName}`,
      travelerRating: 4.5,
      title: tripData.title!,
      description: tripData.description!,
      fromLocation: tripData.fromLocation!,
      toLocation: tripData.toLocation!,
      departureDate: tripData.departureDate!,
      arrivalDate: tripData.arrivalDate!,
      transportMethod: tripData.transportMethod!,
      flexibility: tripData.flexibility!,
      maxWeight: tripData.maxWeight!,
      pricePerKg: tripData.pricePerKg!,
      availableSpace: tripData.maxWeight!,
      status: 'active',
      specialOffers: tripData.specialOffers,
      contactInfo: tripData.contactInfo,
      createdAt: new Date().toISOString(),
      requests: [],
    };

    trips.push(newTrip);
    localStorage.setItem('h2h_trips', JSON.stringify(trips));

    return { success: true, data: newTrip };
  }

  async getTrips(filters: SearchFilters = {}): Promise<ApiResponse<Trip[]>> {
    await this.delay(800);

    let trips: Trip[] = JSON.parse(localStorage.getItem('h2h_trips') || '[]');

    // Apply filters
    if (filters.from) {
      trips = trips.filter(trip =>
        trip.fromLocation.toLowerCase().includes(filters.from!.toLowerCase())
      );
    }
    if (filters.to) {
      trips = trips.filter(trip =>
        trip.toLocation.toLowerCase().includes(filters.to!.toLowerCase())
      );
    }
    if (filters.date) {
      trips = trips.filter(trip => trip.departureDate === filters.date);
    }
    if (filters.maxPrice) {
      trips = trips.filter(trip => trip.pricePerKg <= filters.maxPrice!);
    }

    return { success: true, data: trips };
  }

  async getTripById(tripId: string): Promise<ApiResponse<Trip>> {
    await this.delay(500);

    const trips: Trip[] = JSON.parse(localStorage.getItem('h2h_trips') || '[]');
    const trip = trips.find(t => t.id === tripId);

    if (trip) {
      return { success: true, data: trip };
    } else {
      return { success: false, message: 'Trip not found' };
    }
  }

  // Package Management
  async createPackage(packageData: Partial<Package>): Promise<ApiResponse<Package>> {
    await this.delay(1000);

    const currentUser = this.getCurrentUser();
    if (!currentUser) return { success: false, message: 'Not authenticated' };

    const packages: Package[] = JSON.parse(localStorage.getItem('h2h_packages') || '[]');

    const newPackage: Package = {
      id: `pkg_${Date.now()}`,
      senderId: currentUser.id,
      senderName: `${currentUser.firstName} ${currentUser.lastName}`,
      senderRating: 4.5,
      title: packageData.title!,
      description: packageData.description!,
      fromLocation: packageData.fromLocation!,
      toLocation: packageData.toLocation!,
      pickupLocation: packageData.fromLocation!,
      deliveryLocation: packageData.toLocation!,
      weight: packageData.weight!,
      dimensions: packageData.dimensions,
      value: packageData.value,
      deliveryDate: packageData.deliveryDate!,
      deadline: packageData.deliveryDate!,
      reward: packageData.reward!,
      budget: packageData.reward!,
      category: packageData.category!,
      urgency: packageData.urgency!,
      specialInstructions: packageData.specialInstructions,
      insurance: packageData.value ? packageData.value > 100 : false,
      insuranceValue: packageData.value,
      status: 'active',
      createdAt: new Date().toISOString(),
      requests: [],
    };

    packages.push(newPackage);
    localStorage.setItem('h2h_packages', JSON.stringify(packages));

    return { success: true, data: newPackage };
  }

  async getPackages(filters: SearchFilters = {}): Promise<ApiResponse<Package[]>> {
    await this.delay(800);

    let packages: Package[] = JSON.parse(localStorage.getItem('h2h_packages') || '[]');

    // Apply filters
    if (filters.from) {
      packages = packages.filter(pkg =>
        pkg.fromLocation.toLowerCase().includes(filters.from!.toLowerCase())
      );
    }
    if (filters.to) {
      packages = packages.filter(pkg =>
        pkg.toLocation.toLowerCase().includes(filters.to!.toLowerCase())
      );
    }
    if (filters.category) {
      packages = packages.filter(pkg => pkg.category === filters.category);
    }
    if (filters.urgency) {
      packages = packages.filter(pkg => pkg.urgency === filters.urgency);
    }
    if (filters.maxWeight) {
      packages = packages.filter(pkg => pkg.weight <= filters.maxWeight!);
    }

    return { success: true, data: packages };
  }

  async getPackageById(packageId: string): Promise<ApiResponse<Package>> {
    await this.delay(500);

    const packages: Package[] = JSON.parse(localStorage.getItem('h2h_packages') || '[]');
    const pkg = packages.find(p => p.id === packageId);

    if (pkg) {
      return { success: true, data: pkg };
    } else {
      return { success: false, message: 'Package not found' };
    }
  }

  // Request Management
  async sendRequest(type: 'package_to_trip' | 'trip_to_package', fromId: string, toId: string, details: any): Promise<ApiResponse<Request>> {
    await this.delay(1000);

    const currentUser = this.getCurrentUser();
    if (!currentUser) return { success: false, message: 'Not authenticated' };

    const requests: Request[] = JSON.parse(localStorage.getItem('h2h_requests') || '[]');

    const newRequest: Request = {
      id: `req_${Date.now()}`,
      type,
      fromId,
      toId,
      requesterId: currentUser.id,
      requesterName: `${currentUser.firstName} ${currentUser.lastName}`,
      status: 'pending',
      details,
      createdAt: new Date().toISOString(),
    };

    requests.push(newRequest);
    localStorage.setItem('h2h_requests', JSON.stringify(requests));

    // Add notification to the recipient
    const recipientId = type === 'package_to_trip' 
      ? await this.getTripOwner(toId) 
      : await this.getPackageOwner(toId);
    
    if (recipientId) {
      this.addNotification(
        recipientId,
        'new_request',
        'New Request',
        `${currentUser.firstName} ${currentUser.lastName} sent you a delivery request`,
        `/requests/${newRequest.id}`
      );
    }

    return { success: true, data: newRequest };
  }

  async getRequests(userId?: string): Promise<ApiResponse<Request[]>> {
    await this.delay(500);

    let requests: Request[] = JSON.parse(localStorage.getItem('h2h_requests') || '[]');

    if (userId) {
      const userRequests = [];
      for (const request of requests) {
        if (request.requesterId === userId) {
          userRequests.push(request);
        } else if (request.type === 'package_to_trip') {
          const tripOwner = await this.getTripOwner(request.toId);
          if (tripOwner === userId) {
            userRequests.push(request);
          }
        } else if (request.type === 'trip_to_package') {
          const packageOwner = await this.getPackageOwner(request.fromId);
          if (packageOwner === userId) {
            userRequests.push(request);
          }
        }
      }
      requests = userRequests;
    }

    return { success: true, data: requests };
  }

  async respondToRequest(requestId: string, response: 'accepted' | 'rejected', counterOffer?: any): Promise<ApiResponse<Request>> {
    await this.delay(1000);

    const requests: Request[] = JSON.parse(localStorage.getItem('h2h_requests') || '[]');
    const requestIndex = requests.findIndex(r => r.id === requestId);

    if (requestIndex === -1) {
      return { success: false, message: 'Request not found' };
    }

    requests[requestIndex].status = response;
    requests[requestIndex].respondedAt = new Date().toISOString();

    if (counterOffer) {
      requests[requestIndex].counterOffer = counterOffer;
    }

    localStorage.setItem('h2h_requests', JSON.stringify(requests));

    // Create transaction if accepted
    if (response === 'accepted') {
      const request = requests[requestIndex];
      await this.createTransaction(request);
    }

    // Add notification to requester
    this.addNotification(
      requests[requestIndex].requesterId,
      response === 'accepted' ? 'request_accepted' : 'request_rejected',
      response === 'accepted' ? 'Request Accepted!' : 'Request Declined',
      `Your delivery request was ${response}`,
      response === 'accepted' ? '/transactions' : '/requests'
    );

    return { success: true, data: requests[requestIndex] };
  }

  // Transaction Management
  async createTransaction(request: Request): Promise<Transaction> {
    const transactions: Transaction[] = JSON.parse(localStorage.getItem('h2h_transactions') || '[]');

    let senderId: string;
    let travelerId: string;

    if (request.type === 'package_to_trip') {
      senderId = request.requesterId;
      travelerId = (await this.getTripOwner(request.toId)) || 'unknown';
    } else {
      senderId = (await this.getPackageOwner(request.fromId)) || 'unknown';
      travelerId = request.requesterId;
    }

    const newTransaction: Transaction = {
      id: `txn_${Date.now()}`,
      senderId,
      travelerId,
      packageId: request.type === 'package_to_trip' ? request.fromId : request.toId,
      tripId: request.type === 'package_to_trip' ? request.toId : request.fromId,
      status: 'confirmed',
      amount: request.details.offeredPrice || 25.0,
      pickup: {
        address: request.details.pickupAddress || 'TBD',
        scheduledTime: request.details.pickupTime || new Date().toISOString(),
        otp: this.generateOTP(),
        completed: false,
      },
      delivery: {
        address: request.details.deliveryAddress || 'TBD',
        scheduledTime: request.details.deliveryTime || new Date().toISOString(),
        otp: this.generateOTP(),
        completed: false,
      },
      createdAt: new Date().toISOString(),
      timeline: [
        {
          status: 'created',
          timestamp: new Date().toISOString(),
          message: 'Transaction created successfully',
        },
      ],
    };

    transactions.push(newTransaction);
    localStorage.setItem('h2h_transactions', JSON.stringify(transactions));

    return newTransaction;
  }

  async getTransactions(userId?: string): Promise<ApiResponse<Transaction[]>> {
    await this.delay(800);

    let transactions: Transaction[] = JSON.parse(localStorage.getItem('h2h_transactions') || '[]');

    if (userId) {
      transactions = transactions.filter(t => t.senderId === userId || t.travelerId === userId);
    }

    return { success: true, data: transactions };
  }

  async updateTransactionStatus(transactionId: string, status: string, otpCode?: string): Promise<ApiResponse<Transaction>> {
    await this.delay(1000);

    const transactions: Transaction[] = JSON.parse(localStorage.getItem('h2h_transactions') || '[]');
    const transactionIndex = transactions.findIndex(t => t.id === transactionId);

    if (transactionIndex === -1) {
      return { success: false, message: 'Transaction not found' };
    }

    const transaction = transactions[transactionIndex];

    // Validate OTP for pickup/delivery
    if (status === 'picked_up' && otpCode !== transaction.pickup.otp) {
      return { success: false, message: 'Invalid pickup OTP' };
    }
    if (status === 'delivered' && otpCode !== transaction.delivery.otp) {
      return { success: false, message: 'Invalid delivery OTP' };
    }

    // Update status
    transaction.status = status as any;

    if (status === 'picked_up') {
      transaction.pickup.completed = true;
      transaction.pickup.completedAt = new Date().toISOString();
    }
    if (status === 'delivered') {
      transaction.delivery.completed = true;
      transaction.delivery.completedAt = new Date().toISOString();
    }

    // Add to timeline
    transaction.timeline.push({
      status,
      timestamp: new Date().toISOString(),
      message: this.getStatusMessage(status),
    });

    transactions[transactionIndex] = transaction;
    localStorage.setItem('h2h_transactions', JSON.stringify(transactions));

    // Send notifications
    const notificationMessage = this.getStatusMessage(status);
    this.addNotification(
      transaction.senderId,
      'status_update',
      'Status Update',
      notificationMessage,
      `/transactions/${transactionId}`
    );
    this.addNotification(
      transaction.travelerId,
      'status_update',
      'Status Update',
      notificationMessage,
      `/transactions/${transactionId}`
    );

    return { success: true, data: transaction };
  }

  // Notification Management
  addNotification(userId: string, type: Notification['type'], title: string, message: string, actionUrl?: string): void {
    const notifications: Notification[] = JSON.parse(localStorage.getItem('h2h_notifications') || '[]');

    const notification: Notification = {
      id: `notif_${Date.now()}`,
      userId,
      type,
      title,
      message,
      read: false,
      createdAt: new Date().toISOString(),
      actionUrl,
    };

    notifications.push(notification);
    localStorage.setItem('h2h_notifications', JSON.stringify(notifications));
  }

  async getNotifications(userId: string): Promise<ApiResponse<Notification[]>> {
    await this.delay(500);

    const notifications: Notification[] = JSON.parse(localStorage.getItem('h2h_notifications') || '[]');
    const userNotifications = notifications.filter(n => n.userId === userId);

    return { success: true, data: userNotifications };
  }

  async markNotificationAsRead(notificationId: string): Promise<ApiResponse> {
    const notifications: Notification[] = JSON.parse(localStorage.getItem('h2h_notifications') || '[]');
    const notificationIndex = notifications.findIndex(n => n.id === notificationId);

    if (notificationIndex !== -1) {
      notifications[notificationIndex].read = true;
      localStorage.setItem('h2h_notifications', JSON.stringify(notifications));
    }

    return { success: true };
  }

  // KYC Management
  async submitKYC(documents: KYCDocuments): Promise<ApiResponse> {
    await this.delay(2000);

    const currentUser = this.getCurrentUser();
    if (!currentUser) return { success: false, message: 'Not authenticated' };

    // Update user KYC status
    const users: User[] = JSON.parse(localStorage.getItem('h2h_users') || '[]');
    const userIndex = users.findIndex(u => u.id === currentUser.id);

    if (userIndex !== -1) {
      users[userIndex].kycStatus = 'under_review';
      users[userIndex].documents = documents as any;
      localStorage.setItem('h2h_users', JSON.stringify(users));

      // Update current user
      currentUser.kycStatus = 'under_review';
      localStorage.setItem('h2h_currentUser', JSON.stringify(currentUser));
    }

    // Simulate approval after 5 seconds (for demo)
    setTimeout(() => {
      const updatedUsers: User[] = JSON.parse(localStorage.getItem('h2h_users') || '[]');
      const updatedUserIndex = updatedUsers.findIndex(u => u.id === currentUser.id);
      if (updatedUserIndex !== -1) {
        updatedUsers[updatedUserIndex].kycStatus = 'completed';
        updatedUsers[updatedUserIndex].isVerified = true;
        localStorage.setItem('h2h_users', JSON.stringify(updatedUsers));

        // Update current user
        const updatedCurrentUser = JSON.parse(localStorage.getItem('h2h_currentUser')!);
        updatedCurrentUser.kycStatus = 'completed';
        updatedCurrentUser.isVerified = true;
        localStorage.setItem('h2h_currentUser', JSON.stringify(updatedCurrentUser));

        // Add notification
        this.addNotification(
          currentUser.id,
          'kyc_approved',
          'KYC Approved!',
          'Your identity verification has been completed successfully',
          '/profile'
        );
      }
    }, 5000);

    return { success: true, message: 'KYC documents submitted for review' };
  }

  // Dashboard Data
  async getDashboardData(userId: string): Promise<ApiResponse<DashboardData>> {
    await this.delay(1000);

    const transactions: Transaction[] = JSON.parse(localStorage.getItem('h2h_transactions') || '[]');
    const userTransactions = transactions.filter(t => t.senderId === userId || t.travelerId === userId);

    const trips: Trip[] = JSON.parse(localStorage.getItem('h2h_trips') || '[]');
    const userTrips = trips.filter(t => t.travelerId === userId);

    const packages: Package[] = JSON.parse(localStorage.getItem('h2h_packages') || '[]');
    const userPackages = packages.filter(p => p.senderId === userId);

    const currentUser = this.getCurrentUser();
    const isTravel = currentUser?.role === 'traveler';

    const stats = isTravel ? {
      activeTrips: userTrips.filter(t => t.status === 'active').length,
      completedTrips: userTrips.filter(t => t.status === 'completed').length,
      totalEarned: userTransactions.reduce((sum, t) => sum + t.amount, 0),
      packagesCarried: userTransactions.filter(t => t.status === 'completed').length,
    } : {
      activePackages: userPackages.filter(p => p.status === 'active').length,
      completedDeliveries: userTransactions.filter(t => t.status === 'completed').length,
      totalSpent: userTransactions.reduce((sum, t) => sum + t.amount, 0),
      activeRequests: userTransactions.filter(t => ['confirmed', 'in_progress'].includes(t.status)).length,
    };

    const recentActivity: ActivityEvent[] = [
      ...userPackages.slice(-3).map(pkg => ({
        type: 'package_created' as const,
        title: 'Package Posted',
        description: `Posted "${pkg.title}"`,
        timestamp: pkg.createdAt,
      })),
      ...userTrips.slice(-3).map(trip => ({
        type: 'trip_posted' as const,
        title: 'Trip Posted',
        description: `Posted "${trip.title}"`,
        timestamp: trip.createdAt,
      })),
    ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    return {
      success: true,
      data: {
        stats,
        recentActivity,
      },
    };
  }

  // Utility Methods
  private async delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private generateOTP(): string {
    return Math.floor(1000 + Math.random() * 9000).toString();
  }

  private getStatusMessage(status: string): string {
    const messages: Record<string, string> = {
      confirmed: 'Transaction confirmed',
      in_progress: 'Package is in transit',
      picked_up: 'Package has been picked up',
      delivered: 'Package has been delivered',
      completed: 'Transaction completed successfully',
      cancelled: 'Transaction was cancelled',
    };
    return messages[status] || 'Status updated';
  }

  private async getTripOwner(tripId: string): Promise<string | null> {
    const trips: Trip[] = JSON.parse(localStorage.getItem('h2h_trips') || '[]');
    const trip = trips.find(t => t.id === tripId);
    return trip ? trip.travelerId : null;
  }

  private async getPackageOwner(packageId: string): Promise<string | null> {
    const packages: Package[] = JSON.parse(localStorage.getItem('h2h_packages') || '[]');
    const pkg = packages.find(p => p.id === packageId);
    return pkg ? pkg.senderId : null;
  }
}

// Export singleton instance
const mockBackend = new MockBackend();
export default mockBackend;