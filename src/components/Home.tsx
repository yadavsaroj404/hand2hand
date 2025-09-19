"use client";

import {
  Hand,
  Package,
  Plane,
  ShieldCheck,
  Star,
  Sparkles,
} from "lucide-react";

export default function HomePage() {
  const handleCtaClick = (userType: "sender" | "traveler") => {
    alert(`Redirecting you to the ${userType} registration page!`);
    console.log(`${userType} CTA clicked.`);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <main className="container mx-auto p-4 md:p-8">
        {/* Hero Section */}
        <section className="text-center py-16 md:py-24">
          <h1 className="text-4xl md:text-6xl font-extrabold text-blue-600 leading-tight">
            Deliver Anything, Anytime. On Your Next Trip.
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Connect with travelers who have spare space to send your parcels
            securely and affordably.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => handleCtaClick("sender")}
              className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-blue-700 transition duration-300"
            >
              Send a Parcel
            </button>
            <button
              onClick={() => handleCtaClick("traveler")}
              className="bg-gray-200 text-blue-600 px-8 py-3 rounded-full font-semibold shadow-md hover:bg-gray-300 transition duration-300"
            >
              Post a Trip
            </button>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16 md:py-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-lg transform hover:scale-105 transition duration-300">
              <div className="p-4 bg-blue-100 rounded-full text-blue-600 mb-4">
                <Package size={48} />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                1. Post Your Request
              </h3>
              <p className="text-gray-600">
                Senders post details of their parcel; travelers post their trip
                plans and available space.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-lg transform hover:scale-105 transition duration-300">
              <div className="p-4 bg-blue-100 rounded-full text-blue-600 mb-4">
                <Hand size={48} />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                2. Get Matched & Connect
              </h3>
              <p className="text-gray-600">
                Our system matches senders with travelers, and you connect to
                finalize the handover.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-lg transform hover:scale-105 transition duration-300">
              <div className="p-4 bg-blue-100 rounded-full text-blue-600 mb-4">
                <ShieldCheck size={48} />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                3. Secure Handover & Delivery
              </h3>
              <p className="text-gray-600">
                Use our unique OTP verification to ensure a safe and trusted
                exchange every time.
              </p>
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section className="py-16 md:py-20 bg-blue-50 rounded-xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Why Choose Hand2Hand?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
            <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
              <ShieldCheck size={28} className="text-blue-600 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Verified Community
                </h3>
                <p className="text-gray-600">
                  Every user is verified through a simple KYC process, building
                  a community you can trust.
                </p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
              <Star size={28} className="text-yellow-500 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Ratings & Reviews
                </h3>
                <p className="text-gray-600">
                  Choose your delivery partner based on their track record and
                  reputation.
                </p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
              <Sparkles size={28} className="text-purple-600 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Simulated Escrow</h3>
                <p className="text-gray-600">
                  Your payment is securely held and released only upon confirmed
                  delivery.
                </p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md flex items-start space-x-4">
              <Plane size={28} className="text-teal-600 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Low Cost, High Speed
                </h3>
                <p className="text-gray-600">
                  Leverage existing travel routes to get your parcels delivered
                  faster and more affordably.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof Section */}
        <section className="py-16 md:py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            What Our Users Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <p className="text-gray-600 italic">
                "I used Hand2Hand to send an urgent document to a friend. It was
                delivered the same day for a fraction of the cost!"
              </p>
              <p className="mt-4 font-semibold text-gray-800">
                - A B.Tech Student
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <p className="text-gray-600 italic">
                "This app is a game-changer! I made some extra money on a trip I
                was already taking. Highly recommended!"
              </p>
              <p className="mt-4 font-semibold text-gray-800">
                - A Frequent Traveler
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <p className="text-gray-600 italic">
                "The OTP verification system made me feel completely secure. The
                process was seamless from start to finish."
              </p>
              <p className="mt-4 font-semibold text-gray-800">
                - A First-Time Sender
              </p>
            </div>
          </div>
        </section>

        {/* Secondary CTA */}
        <section className="py-16 md:py-20 text-center bg-blue-600 text-white rounded-xl shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Simplify Your Deliveries?
          </h2>
          <p className="text-lg md:text-xl mb-8">
            Join the Hand2Hand community today.
          </p>
          <button
            onClick={() => handleCtaClick("sender")}
            className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-gray-200 transition duration-300"
          >
            Join Hand2Hand Today
          </button>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 text-center">
        <div className="container mx-auto">
          <p>&copy; 2024 Hand2Hand. All rights reserved.</p>
          <div className="mt-4 space-x-4">
            <a href="#" className="hover:underline">
              About Us
            </a>
            <a href="#" className="hover:underline">
              Contact
            </a>
            <a href="#" className="hover:underline">
              Privacy Policy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
