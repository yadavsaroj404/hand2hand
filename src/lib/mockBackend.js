// Mock Backend System for Hand2Hand Demo
// This simulates all backend functionality using localStorage

class MockBackend {
  constructor() {
    // Only initialize data on client side
    if (typeof window !== "undefined") {
      this.initializeData();
    }
  }

  // Initialize default data if not exists
  initializeData() {
    if (typeof window === "undefined") return; // Skip on server side

    if (!localStorage.getItem("h2h_users")) {
      localStorage.setItem(
        "h2h_users",
        JSON.stringify([
          {
            id: "1",
            email: "john@example.com",
            password: "password123",
            firstName: "John",
            lastName: "Doe",
            phone: "+1234567890",
            role: "sender",
            isVerified: true,
            kycStatus: "completed",
            rating: 4.8,
            totalTransactions: 23,
            joinDate: "2024-01-15",
            profilePicture: "/api/placeholder/150/150",
            wallet: { balance: 1250.0 },
            documents: {
              idCard: { verified: true, url: "/docs/id.jpg" },
              license: { verified: true, url: "/docs/license.jpg" },
            },
          },
          {
            id: "2",
            email: "jane@example.com",
            password: "password123",
            firstName: "Jane",
            lastName: "Smith",
            phone: "+1234567891",
            role: "traveler",
            isVerified: true,
            kycStatus: "completed",
            rating: 4.9,
            totalTransactions: 45,
            joinDate: "2023-12-10",
            profilePicture: "/api/placeholder/150/150",
            wallet: { balance: 2100.0 },
            documents: {
              idCard: { verified: true, url: "/docs/id2.jpg" },
              license: { verified: true, url: "/docs/license2.jpg" },
            },
          },
        ])
      );
    }

    if (!localStorage.getItem("h2h_trips")) {
      localStorage.setItem(
        "h2h_trips",
        JSON.stringify([
          {
            id: "trip_1",
            travelerId: "2",
            travelerName: "Jane Smith",
            travelerRating: 4.9,
            from: "New York",
            to: "Boston",
            departureDate: "2024-12-25",
            arrivalDate: "2024-12-25",
            vehicleType: "Car",
            maxWeight: 20,
            maxSize: "Medium",
            pricePerKg: 5.0,
            description: "Regular trip, can carry packages up to 20kg",
            status: "active",
            availableSpace: 15,
            createdAt: "2024-12-20T10:00:00Z",
            requests: [],
          },
          {
            id: "trip_2",
            travelerId: "2",
            travelerName: "Jane Smith",
            travelerRating: 4.9,
            from: "Boston",
            to: "Philadelphia",
            departureDate: "2024-12-26",
            arrivalDate: "2024-12-26",
            vehicleType: "Van",
            maxWeight: 50,
            maxSize: "Large",
            pricePerKg: 3.5,
            description: "Large van with plenty of space",
            status: "active",
            availableSpace: 45,
            createdAt: "2024-12-20T11:00:00Z",
            requests: [],
          },
        ])
      );
    }

    if (!localStorage.getItem("h2h_packages")) {
      localStorage.setItem(
        "h2h_packages",
        JSON.stringify([
          {
            id: "pkg_1",
            senderId: "1",
            senderName: "John Doe",
            senderRating: 4.8,
            from: "New York",
            to: "Boston",
            pickupDate: "2024-12-25",
            deliveryDate: "2024-12-25",
            weight: 5,
            size: "Small",
            category: "Documents",
            description: "Important business documents",
            value: 100,
            paymentOffered: 25.0,
            status: "active",
            urgent: false,
            createdAt: "2024-12-20T09:00:00Z",
            requests: [],
          },
          {
            id: "pkg_2",
            senderId: "1",
            senderName: "John Doe",
            senderRating: 4.8,
            from: "Boston",
            to: "Philadelphia",
            pickupDate: "2024-12-26",
            deliveryDate: "2024-12-27",
            weight: 3,
            size: "Small",
            category: "Electronics",
            description: "Laptop for repair",
            value: 800,
            paymentOffered: 35.0,
            status: "active",
            urgent: true,
            createdAt: "2024-12-20T12:00:00Z",
            requests: [],
          },
        ])
      );
    }

    if (!localStorage.getItem("h2h_transactions")) {
      localStorage.setItem(
        "h2h_transactions",
        JSON.stringify([
          {
            id: "txn_1",
            senderId: "1",
            travelerId: "2",
            packageId: "pkg_1",
            tripId: "trip_1",
            status: "in_progress",
            amount: 25.0,
            pickup: {
              address: "123 Main St, New York",
              scheduledTime: "2024-12-25T10:00:00Z",
              otp: "1234",
              completed: false,
            },
            delivery: {
              address: "456 Oak Ave, Boston",
              scheduledTime: "2024-12-25T16:00:00Z",
              otp: "5678",
              completed: false,
            },
            createdAt: "2024-12-20T15:00:00Z",
            timeline: [
              {
                status: "created",
                timestamp: "2024-12-20T15:00:00Z",
                message: "Transaction created",
              },
              {
                status: "accepted",
                timestamp: "2024-12-20T15:30:00Z",
                message: "Traveler accepted the request",
              },
            ],
          },
        ])
      );
    }

    if (!localStorage.getItem("h2h_notifications")) {
      localStorage.setItem(
        "h2h_notifications",
        JSON.stringify([
          {
            id: "notif_1",
            userId: "1",
            type: "request_accepted",
            title: "Request Accepted!",
            message: "Jane Smith accepted your package delivery request",
            read: false,
            createdAt: "2024-12-20T15:30:00Z",
            actionUrl: "/transactions/txn_1",
          },
          {
            id: "notif_2",
            userId: "1",
            type: "pickup_reminder",
            title: "Pickup Reminder",
            message:
              "Your package pickup is scheduled for tomorrow at 10:00 AM",
            read: false,
            createdAt: "2024-12-24T18:00:00Z",
            actionUrl: "/transactions/txn_1",
          },
          {
            id: "notif_3",
            userId: "2",
            type: "new_request",
            title: "New Package Request",
            message: "John Doe wants to send a package on your route",
            read: true,
            createdAt: "2024-12-20T14:00:00Z",
            actionUrl: "/trips/trip_1",
          },
        ])
      );
    }

    if (!localStorage.getItem("h2h_currentUser")) {
      localStorage.setItem(
        "h2h_currentUser",
        JSON.stringify({
          id: "1",
          email: "john@example.com",
          firstName: "John",
          lastName: "Doe",
          role: "sender",
        })
      );
    }

    if (!localStorage.getItem("h2h_requests")) {
      localStorage.setItem("h2h_requests", JSON.stringify([]));
    }
  }

  // Authentication Methods
  async login(email, password) {
    await this.delay(1000); // Simulate network delay

    const users = JSON.parse(localStorage.getItem("h2h_users") || "[]");
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      const currentUser = {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        isVerified: user.isVerified,
        kycStatus: user.kycStatus,
      };
      localStorage.setItem("h2h_currentUser", JSON.stringify(currentUser));
      return { success: true, user: currentUser };
    } else {
      return { success: false, message: "Invalid credentials" };
    }
  }

  async signup(userData) {
    await this.delay(1500);

    const users = JSON.parse(localStorage.getItem("h2h_users") || "[]");
    const existingUser = users.find((u) => u.email === userData.email);

    if (existingUser) {
      return { success: false, message: "Email already exists" };
    }

    const newUser = {
      id: `user_${Date.now()}`,
      ...userData,
      isVerified: false,
      kycStatus: "pending",
      rating: 0,
      totalTransactions: 0,
      joinDate: new Date().toISOString().split("T")[0],
      wallet: { balance: 0 },
      documents: {},
    };

    users.push(newUser);
    localStorage.setItem("h2h_users", JSON.stringify(users));

    const currentUser = {
      id: newUser.id,
      email: newUser.email,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      role: newUser.role,
      isVerified: newUser.isVerified,
      kycStatus: newUser.kycStatus,
    };
    localStorage.setItem("h2h_currentUser", JSON.stringify(currentUser));

    return { success: true, user: currentUser };
  }

  async logout() {
    await this.delay(500);
    localStorage.removeItem("h2h_currentUser");
    return { success: true };
  }

  getCurrentUser() {
    const user = localStorage.getItem("h2h_currentUser");
    return user ? JSON.parse(user) : null;
  }

  // Trip Management
  async createTrip(tripData) {
    await this.delay(1000);

    const currentUser = this.getCurrentUser();
    if (!currentUser) return { success: false, message: "Not authenticated" };

    const trips = JSON.parse(localStorage.getItem("h2h_trips") || "[]");

    const newTrip = {
      id: `trip_${Date.now()}`,
      travelerId: currentUser.id,
      travelerName: `${currentUser.firstName} ${currentUser.lastName}`,
      travelerRating: 4.5, // Default rating
      ...tripData,
      status: "active",
      availableSpace: tripData.maxWeight,
      createdAt: new Date().toISOString(),
      requests: [],
    };

    trips.push(newTrip);
    localStorage.setItem("h2h_trips", JSON.stringify(trips));

    return { success: true, trip: newTrip };
  }

  async getTrips(filters = {}) {
    await this.delay(800);

    let trips = JSON.parse(localStorage.getItem("h2h_trips") || "[]");

    // Apply filters
    if (filters.from) {
      trips = trips.filter((trip) =>
        trip.from.toLowerCase().includes(filters.from.toLowerCase())
      );
    }
    if (filters.to) {
      trips = trips.filter((trip) =>
        trip.to.toLowerCase().includes(filters.to.toLowerCase())
      );
    }
    if (filters.date) {
      trips = trips.filter((trip) => trip.departureDate === filters.date);
    }
    if (filters.travelerId) {
      trips = trips.filter((trip) => trip.travelerId === filters.travelerId);
    }

    return { success: true, trips };
  }

  // Package Management
  async createPackage(packageData) {
    await this.delay(1000);

    const currentUser = this.getCurrentUser();
    if (!currentUser) return { success: false, message: "Not authenticated" };

    const packages = JSON.parse(localStorage.getItem("h2h_packages") || "[]");

    const newPackage = {
      id: `pkg_${Date.now()}`,
      senderId: currentUser.id,
      senderName: `${currentUser.firstName} ${currentUser.lastName}`,
      senderRating: 4.5,
      ...packageData,
      status: "active",
      createdAt: new Date().toISOString(),
      requests: [],
    };

    packages.push(newPackage);
    localStorage.setItem("h2h_packages", JSON.stringify(packages));

    return { success: true, package: newPackage };
  }

  async getPackages(filters = {}) {
    await this.delay(800);

    let packages = JSON.parse(localStorage.getItem("h2h_packages") || "[]");

    // Apply filters
    if (filters.from) {
      packages = packages.filter((pkg) =>
        pkg.from.toLowerCase().includes(filters.from.toLowerCase())
      );
    }
    if (filters.to) {
      packages = packages.filter((pkg) =>
        pkg.to.toLowerCase().includes(filters.to.toLowerCase())
      );
    }
    if (filters.senderId) {
      packages = packages.filter((pkg) => pkg.senderId === filters.senderId);
    }

    return { success: true, packages };
  }

  // Request Management
  async sendRequest(type, fromId, toId, details) {
    await this.delay(1000);

    const currentUser = this.getCurrentUser();
    if (!currentUser) return { success: false, message: "Not authenticated" };

    const requests = JSON.parse(localStorage.getItem("h2h_requests") || "[]");

    const newRequest = {
      id: `req_${Date.now()}`,
      type, // 'package_to_trip' or 'trip_to_package'
      fromId,
      toId,
      requesterId: currentUser.id,
      requesterName: `${currentUser.firstName} ${currentUser.lastName}`,
      status: "pending",
      details,
      createdAt: new Date().toISOString(),
    };

    requests.push(newRequest);
    localStorage.setItem("h2h_requests", JSON.stringify(requests));

    // Add notification to the recipient
    this.addNotification(
      type === "package_to_trip"
        ? this.getTripOwner(toId)
        : this.getPackageOwner(toId),
      "new_request",
      "New Request",
      `${currentUser.firstName} ${currentUser.lastName} sent you a request`,
      `/requests/${newRequest.id}`
    );

    return { success: true, request: newRequest };
  }

  async respondToRequest(requestId, response, counterOffer = null) {
    await this.delay(1000);

    const requests = JSON.parse(localStorage.getItem("h2h_requests") || "[]");
    const requestIndex = requests.findIndex((r) => r.id === requestId);

    if (requestIndex === -1) {
      return { success: false, message: "Request not found" };
    }

    requests[requestIndex].status = response; // 'accepted', 'rejected'
    requests[requestIndex].respondedAt = new Date().toISOString();

    if (counterOffer) {
      requests[requestIndex].counterOffer = counterOffer;
    }

    localStorage.setItem("h2h_requests", JSON.stringify(requests));

    // Create transaction if accepted
    if (response === "accepted") {
      const request = requests[requestIndex];
      await this.createTransaction(request);
    }

    // Add notification to requester
    this.addNotification(
      requests[requestIndex].requesterId,
      `request_${response}`,
      response === "accepted" ? "Request Accepted!" : "Request Declined",
      `Your request was ${response}`,
      response === "accepted" ? "/transactions" : "/requests"
    );

    return { success: true, request: requests[requestIndex] };
  }

  // Transaction Management
  async createTransaction(request) {
    const transactions = JSON.parse(
      localStorage.getItem("h2h_transactions") || "[]"
    );

    const newTransaction = {
      id: `txn_${Date.now()}`,
      senderId:
        request.type === "package_to_trip"
          ? request.requesterId
          : this.getPackageOwner(request.fromId),
      travelerId:
        request.type === "package_to_trip"
          ? this.getTripOwner(request.toId)
          : request.requesterId,
      packageId:
        request.type === "package_to_trip" ? request.fromId : request.toId,
      tripId:
        request.type === "package_to_trip" ? request.toId : request.fromId,
      status: "confirmed",
      amount: request.details.offeredPrice || 25.0,
      pickup: {
        address: request.details.pickupAddress || "TBD",
        scheduledTime: request.details.pickupTime || new Date().toISOString(),
        otp: this.generateOTP(),
        completed: false,
      },
      delivery: {
        address: request.details.deliveryAddress || "TBD",
        scheduledTime: request.details.deliveryTime || new Date().toISOString(),
        otp: this.generateOTP(),
        completed: false,
      },
      createdAt: new Date().toISOString(),
      timeline: [
        {
          status: "created",
          timestamp: new Date().toISOString(),
          message: "Transaction created",
        },
      ],
    };

    transactions.push(newTransaction);
    localStorage.setItem("h2h_transactions", JSON.stringify(transactions));

    return newTransaction;
  }

  async updateTransactionStatus(transactionId, status, otpCode = null) {
    await this.delay(1000);

    const transactions = JSON.parse(
      localStorage.getItem("h2h_transactions") || "[]"
    );
    const transactionIndex = transactions.findIndex(
      (t) => t.id === transactionId
    );

    if (transactionIndex === -1) {
      return { success: false, message: "Transaction not found" };
    }

    const transaction = transactions[transactionIndex];

    // Validate OTP for pickup/delivery
    if (status === "picked_up" && otpCode !== transaction.pickup.otp) {
      return { success: false, message: "Invalid pickup OTP" };
    }
    if (status === "delivered" && otpCode !== transaction.delivery.otp) {
      return { success: false, message: "Invalid delivery OTP" };
    }

    // Update status
    transaction.status = status;

    if (status === "picked_up") {
      transaction.pickup.completed = true;
      transaction.pickup.completedAt = new Date().toISOString();
    }
    if (status === "delivered") {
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
    localStorage.setItem("h2h_transactions", JSON.stringify(transactions));

    // Send notifications
    const notificationMessage = this.getStatusMessage(status);
    this.addNotification(
      transaction.senderId,
      "status_update",
      "Status Update",
      notificationMessage,
      `/transactions/${transactionId}`
    );
    this.addNotification(
      transaction.travelerId,
      "status_update",
      "Status Update",
      notificationMessage,
      `/transactions/${transactionId}`
    );

    return { success: true, transaction };
  }

  async getTransactions(userId = null) {
    await this.delay(800);

    let transactions = JSON.parse(
      localStorage.getItem("h2h_transactions") || "[]"
    );

    if (userId) {
      transactions = transactions.filter(
        (t) => t.senderId === userId || t.travelerId === userId
      );
    }

    return { success: true, transactions };
  }

  // Notification Management
  addNotification(userId, type, title, message, actionUrl = null) {
    const notifications = JSON.parse(
      localStorage.getItem("h2h_notifications") || "[]"
    );

    const notification = {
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
    localStorage.setItem("h2h_notifications", JSON.stringify(notifications));
  }

  async getNotifications(userId) {
    await this.delay(500);

    const notifications = JSON.parse(
      localStorage.getItem("h2h_notifications") || "[]"
    );
    const userNotifications = notifications.filter((n) => n.userId === userId);

    return { success: true, notifications: userNotifications };
  }

  async markNotificationAsRead(notificationId) {
    const notifications = JSON.parse(
      localStorage.getItem("h2h_notifications") || "[]"
    );
    const notificationIndex = notifications.findIndex(
      (n) => n.id === notificationId
    );

    if (notificationIndex !== -1) {
      notifications[notificationIndex].read = true;
      localStorage.setItem("h2h_notifications", JSON.stringify(notifications));
    }

    return { success: true };
  }

  // Utility Methods
  async delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  generateOTP() {
    return Math.floor(1000 + Math.random() * 9000).toString();
  }

  getStatusMessage(status) {
    const messages = {
      confirmed: "Transaction confirmed",
      in_progress: "Package is in transit",
      picked_up: "Package has been picked up",
      delivered: "Package has been delivered",
      completed: "Transaction completed successfully",
      cancelled: "Transaction was cancelled",
    };
    return messages[status] || "Status updated";
  }

  getTripOwner(tripId) {
    const trips = JSON.parse(localStorage.getItem("h2h_trips") || "[]");
    const trip = trips.find((t) => t.id === tripId);
    return trip ? trip.travelerId : null;
  }

  getPackageOwner(packageId) {
    const packages = JSON.parse(localStorage.getItem("h2h_packages") || "[]");
    const pkg = packages.find((p) => p.id === packageId);
    return pkg ? pkg.senderId : null;
  }

  // KYC Management
  async submitKYC(documents) {
    await this.delay(2000);

    const currentUser = this.getCurrentUser();
    if (!currentUser) return { success: false, message: "Not authenticated" };

    // Update user KYC status
    const users = JSON.parse(localStorage.getItem("h2h_users") || "[]");
    const userIndex = users.findIndex((u) => u.id === currentUser.id);

    if (userIndex !== -1) {
      users[userIndex].kycStatus = "under_review";
      users[userIndex].documents = documents;
      localStorage.setItem("h2h_users", JSON.stringify(users));

      // Update current user
      currentUser.kycStatus = "under_review";
      localStorage.setItem("h2h_currentUser", JSON.stringify(currentUser));
    }

    // Simulate approval after 5 seconds (for demo)
    setTimeout(() => {
      const updatedUsers = JSON.parse(
        localStorage.getItem("h2h_users") || "[]"
      );
      const updatedUserIndex = updatedUsers.findIndex(
        (u) => u.id === currentUser.id
      );
      if (updatedUserIndex !== -1) {
        updatedUsers[updatedUserIndex].kycStatus = "completed";
        updatedUsers[updatedUserIndex].isVerified = true;
        localStorage.setItem("h2h_users", JSON.stringify(updatedUsers));

        // Update current user
        const updatedCurrentUser = JSON.parse(
          localStorage.getItem("h2h_currentUser")
        );
        updatedCurrentUser.kycStatus = "completed";
        updatedCurrentUser.isVerified = true;
        localStorage.setItem(
          "h2h_currentUser",
          JSON.stringify(updatedCurrentUser)
        );

        // Add notification
        this.addNotification(
          currentUser.id,
          "kyc_approved",
          "KYC Approved!",
          "Your identity verification has been completed successfully",
          "/settings"
        );
      }
    }, 5000);

    return { success: true, status: "under_review" };
  }

  // Dashboard Data
  async getDashboardData(userId) {
    await this.delay(1000);

    const transactions = JSON.parse(
      localStorage.getItem("h2h_transactions") || "[]"
    );
    const userTransactions = transactions.filter(
      (t) => t.senderId === userId || t.travelerId === userId
    );

    const trips = JSON.parse(localStorage.getItem("h2h_trips") || "[]");
    const userTrips = trips.filter((t) => t.travelerId === userId);

    const packages = JSON.parse(localStorage.getItem("h2h_packages") || "[]");
    const userPackages = packages.filter((p) => p.senderId === userId);

    const notifications = JSON.parse(
      localStorage.getItem("h2h_notifications") || "[]"
    );
    const unreadNotifications = notifications.filter(
      (n) => n.userId === userId && !n.read
    ).length;

    return {
      success: true,
      data: {
        totalTransactions: userTransactions.length,
        activeTransactions: userTransactions.filter((t) =>
          ["confirmed", "in_progress", "picked_up"].includes(t.status)
        ).length,
        completedTransactions: userTransactions.filter(
          (t) => t.status === "completed"
        ).length,
        totalEarnings: userTransactions.reduce((sum, t) => sum + t.amount, 0),
        activeTrips: userTrips.filter((t) => t.status === "active").length,
        activePackages: userPackages.filter((p) => p.status === "active")
          .length,
        unreadNotifications,
        recentTransactions: userTransactions.slice(-5),
        recentTrips: userTrips.slice(-3),
        recentPackages: userPackages.slice(-3),
      },
    };
  }
}

// Export singleton instance
const mockBackend = new MockBackend();
export default mockBackend;
