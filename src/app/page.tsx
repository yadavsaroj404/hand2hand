import heroBanner from "@/assets/images/landing page/hero.png";
import Image from "next/image";
import {
  Clock,
  DollarSign,
  Globe,
  Handshake,
  Link as LinkIcon,
  Package,
  UserCircle,
  MapPin,
  Star,
} from "lucide-react";
import FreshRecommendations from "@/components/FreshRecommendations";

export default function Home() {
  return (
    <>
      <section className="relative flex items-center justify-center min-h-screen text-center overflow-hidden px-4 md:px-0 pt-20 md:pt-0">
        {/* Background Gradient Effect */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent"></div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between space-y-12 lg:space-y-0 lg:space-x-12">
            {/* Text and CTA content */}
            <div className="flex-1 lg:text-left text-center">
              {/* Headline */}
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight text-white mb-4">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-blue-600">
                  Deliver Anything, Anytime.
                </span>
                On Your Next Trip.
              </h1>
              {/* Sub-headline */}
              <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0">
                Connect with travelers who have spare space to send your parcels
                securely and affordably.
              </p>
              {/* CTA Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <button className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white font-bold rounded-full shadow-lg hover:bg-blue-700 transition duration-300 cursor-pointer transform hover:-translate-y-1">
                  Send a Parcel
                </button>
                <button className="w-full sm:w-auto px-8 py-3 border border-gray-600 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition duration-300 cursor-pointer transform hover:-translate-y-1">
                  Post a Trip
                </button>
              </div>
            </div>
            <div className="flex-1 max-w-full lg:max-w-xl">
              <div className="relative w-full h-auto rounded-3xl overflow-hidden shadow-2xl backdrop-blur-sm bg-white/5 border border-white/20">
                <Image
                  src={heroBanner}
                  width={1200}
                  height={800}
                  alt="Two people exchanging a package, illustrating the Hand2Hand concept."
                  className="w-full h-auto object-cover rounded-3xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent opacity-50"></div>
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-12">
            The Problem
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
            {/* Card 1: Cost */}
            <div className="flex flex-col items-center p-8 rounded-2xl bg-gradient-to-br from-blue-900/30 via-black/60 to-blue-800/20 border border-blue-700 shadow-xl backdrop-blur-sm transition-all duration-300 hover:bg-blue-900/20 hover:scale-105">
              <DollarSign size={64} className="text-blue-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-4">Cost</h3>
              <p className="text-gray-200 text-center text-lg">
                Tired of expensive courier fees?
              </p>
            </div>
            {/* Card 2: Speed */}
            <div className="flex flex-col items-center p-8 rounded-2xl bg-gradient-to-br from-blue-900/30 via-black/60 to-blue-800/20 border border-blue-700 shadow-xl backdrop-blur-sm transition-all duration-300 hover:bg-blue-900/20 hover:scale-105">
              <Clock size={64} className="text-blue-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-4">Speed</h3>
              <p className="text-gray-200 text-center text-lg">
                Need to get something delivered quickly?
              </p>
            </div>
            {/* Card 3: Accessibility */}
            <div className="flex flex-col items-center p-8 rounded-2xl bg-gradient-to-br from-blue-900/30 via-black/60 to-blue-800/20 border border-blue-700 shadow-xl backdrop-blur-sm transition-all duration-300 hover:bg-blue-900/20 hover:scale-105">
              <Globe size={64} className="text-blue-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-4">
                Accessibility
              </h3>
              <p className="text-gray-200 text-center text-lg">
                Can't find a service for your specific needs?
              </p>
            </div>
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-8">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-blue-600">
              Introducing Hand2Hand:
            </span>{" "}
            The Smart Way to Deliver.
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Hand2Hand connects you with a global network of trusted travelers
            who have space in their luggage. Our peer-to-peer platform makes
            sending parcels <b>affordable, fast, and reliable</b>. Forget
            traditional couriers and join a community built on trust and
            convenience.
          </p>
        </div>
      </section>

      {/* how it works */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Card 1: Post Your Request */}
            <div className="flex flex-col items-center p-8 rounded-2xl bg-gradient-to-br from-blue-900/30 via-black/60 to-blue-800/20 border border-blue-700 shadow-xl backdrop-blur-sm transition-all duration-300 hover:bg-blue-900/20 hover:scale-105">
              <Package size={64} className="text-blue-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-4">
                1: Post Your Request
              </h3>
              <div className="flex flex-col gap-3 w-full">
                <div className="flex items-center gap-2 bg-blue-600/20 rounded-lg px-3 py-2">
                  <UserCircle size={22} className="text-blue-400" />
                  <span className="inline-block text-xs font-bold uppercase tracking-wide bg-blue-600 text-white rounded px-2 py-1 mr-2 shadow">
                    Sender
                  </span>
                  <span className="text-gray-200">
                    Post the details of your parcel and its destination.
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-[var(--secondary-color)]/20 rounded-lg px-3 py-2">
                  <MapPin size={22} className="text-[var(--secondary-color)]" />
                  <span className="inline-block text-xs font-bold uppercase tracking-wide bg-[var(--secondary-color)] text-white rounded px-2 py-1 mr-2 shadow">
                    Traveler
                  </span>
                  <span className="text-gray-200">
                    Post the details of your trip and your available space.
                  </span>
                </div>
              </div>
            </div>
            {/* Card 2: Get Matched & Connect */}
            <div className="flex flex-col items-center p-8 rounded-2xl bg-gradient-to-br from-blue-900/30 via-black/60 to-blue-800/20 border border-blue-700 shadow-xl backdrop-blur-sm transition-all duration-300 hover:bg-blue-900/20 hover:scale-105">
              <LinkIcon size={64} className="text-blue-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-4">
                2: Get Matched & Connect
              </h3>
              <div className="flex flex-col gap-3 w-full">
                <div className="flex items-center gap-2 bg-blue-600/20 rounded-lg px-3 py-2">
                  <UserCircle size={22} className="text-blue-400" />
                  <span className="inline-block text-xs font-bold uppercase tracking-wide bg-blue-600 text-white rounded px-2 py-1 mr-2 shadow">
                    Sender
                  </span>
                  <span className="text-gray-200">
                    Find a traveler on your route and send them a request.
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-[var(--secondary-color)]/20 rounded-lg px-3 py-2">
                  <MapPin size={22} className="text-[var(--secondary-color)]" />
                  <span className="inline-block text-xs font-bold uppercase tracking-wide bg-[var(--secondary-color)] text-white rounded px-2 py-1 mr-2 shadow">
                    Traveler
                  </span>
                  <span className="text-gray-200">
                    Receive requests from senders and choose which ones to
                    accept.
                  </span>
                </div>
              </div>
            </div>
            {/* Card 3: Secure Handover & Delivery */}
            <div className="flex flex-col items-center p-8 rounded-2xl bg-gradient-to-br from-blue-900/30 via-black/60 to-blue-800/20 border border-blue-700 shadow-xl backdrop-blur-sm transition-all duration-300 hover:bg-blue-900/20 hover:scale-105">
              <Handshake size={64} className="text-blue-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-4">
                3: Secure Handover & Delivery
              </h3>
              <div className="flex flex-col gap-3 w-full">
                <div className="flex items-center gap-2 bg-blue-600/20 rounded-lg px-3 py-2">
                  <UserCircle size={22} className="text-blue-400" />
                  <span className="inline-block text-xs font-bold uppercase tracking-wide bg-blue-600 text-white rounded px-2 py-1 mr-2 shadow">
                    Sender
                  </span>
                  <span className="text-gray-200">
                    Safely hand over the parcel using our unique OTP
                    verification.
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-[var(--secondary-color)]/20 rounded-lg px-3 py-2">
                  <MapPin size={22} className="text-[var(--secondary-color)]" />
                  <span className="inline-block text-xs font-bold uppercase tracking-wide bg-[var(--secondary-color)] text-white rounded px-2 py-1 mr-2 shadow">
                    Traveler
                  </span>
                  <span className="text-gray-200">
                    Deliver the parcel and rate your experience.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FreshRecommendations />
      {/* Section 4: Key Features & Benefits */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-12">
            Key Features & Benefits
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Simulated Escrow */}
            <div className="flex flex-col items-center p-8 rounded-2xl bg-gradient-to-br from-blue-900/30 via-black/60 to-blue-800/20 border border-blue-700 shadow-xl backdrop-blur-sm transition-all duration-300 hover:bg-blue-900/20 hover:scale-105">
              <DollarSign size={48} className="text-blue-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">
                Simulated Escrow
              </h3>
              <p className="text-gray-200 text-center text-base">
                Your payment is held securely until the delivery is confirmed.
              </p>
            </div>
            {/* KYC Verification */}
            <div className="flex flex-col items-center p-8 rounded-2xl bg-gradient-to-br from-blue-900/30 via-black/60 to-blue-800/20 border border-blue-700 shadow-xl backdrop-blur-sm transition-all duration-300 hover:bg-blue-900/20 hover:scale-105">
              <UserCircle size={48} className="text-blue-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">
                KYC Verification
              </h3>
              <p className="text-gray-200 text-center text-base">
                We verify every user with a simple ID and selfie check to ensure
                a trustworthy community.
              </p>
            </div>
            {/* Ratings and Reviews */}
            <div className="flex flex-col items-center p-8 rounded-2xl bg-gradient-to-br from-blue-900/30 via-black/60 to-blue-800/20 border border-blue-700 shadow-xl backdrop-blur-sm transition-all duration-300 hover:bg-blue-900/20 hover:scale-105">
              <Star size={48} className="text-blue-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">
                Ratings & Reviews
              </h3>
              <p className="text-gray-200 text-center text-base">
                Build your reputation and choose trusted users based on their
                ratings.
              </p>
            </div>
            {/* Low-Cost & Flexible */}
            <div className="flex flex-col items-center p-8 rounded-2xl bg-gradient-to-br from-blue-900/30 via-black/60 to-blue-800/20 border border-blue-700 shadow-xl backdrop-blur-sm transition-all duration-300 hover:bg-blue-900/20 hover:scale-105">
              <Package size={48} className="text-blue-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">
                Low-Cost & Flexible
              </h3>
              <p className="text-gray-200 text-center text-base">
                Use our platform to deliver small items for a fraction of the
                cost of traditional couriers.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Section 6: Secondary Call-to-Action */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-900/40 via-black/80 to-blue-800/30">
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-8">
            Ready to Simplify Your Deliveries?
          </h2>
          <button className="mt-4 px-10 py-5 text-xl font-bold rounded-full bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white shadow-xl border border-blue-700 hover:from-blue-600 hover:to-blue-800 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-blue-400/40">
            Join Hand2Hand Today
          </button>
        </div>
      </section>
      {/* Section 7: Footer */}
      <footer className="bg-gradient-to-br from-blue-950 via-black to-blue-900 text-white pt-12 pb-6 px-4 border-t border-blue-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Links */}
          <div className="flex flex-col md:flex-row items-center gap-6 text-base font-medium">
            <a
              href="#about"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              About Us
            </a>
            <a
              href="#contact"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              Contact
            </a>
            <a
              href="#privacy"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              Terms of Service
            </a>
          </div>
          {/* Social Icons */}
          <div className="flex items-center gap-5 mt-6 md:mt-0">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener"
              aria-label="Twitter"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              <svg
                width="28"
                height="28"
                fill="currentColor"
                viewBox="0 0 24 24"
                className=""
              >
                <path d="M24 4.557a9.93 9.93 0 01-2.828.775 4.932 4.932 0 002.165-2.724c-.951.564-2.005.974-3.127 1.195A4.92 4.92 0 0016.616 3c-2.72 0-4.924 2.206-4.924 4.924 0 .386.044.762.127 1.124C7.728 8.816 4.1 6.884 1.671 3.965c-.423.724-.666 1.562-.666 2.475 0 1.708.87 3.216 2.188 4.099a4.904 4.904 0 01-2.229-.616c-.054 2.385 1.693 4.623 4.188 5.115a4.936 4.936 0 01-2.224.084c.627 1.956 2.444 3.377 4.6 3.417A9.867 9.867 0 010 21.543a13.94 13.94 0 007.548 2.212c9.058 0 14.009-7.513 14.009-14.009 0-.213-.005-.425-.014-.636A10.025 10.025 0 0024 4.557z" />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener"
              aria-label="Facebook"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              <svg
                width="28"
                height="28"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M22.675 0h-21.35C.595 0 0 .592 0 1.326v21.348C0 23.408.595 24 1.326 24h11.495v-9.294H9.691v-3.622h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.325-.592 1.325-1.326V1.326C24 .592 23.405 0 22.675 0" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              <svg
                width="28"
                height="28"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.975.974 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.974.975-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.975-.974-1.246-2.242-1.308-3.608C2.175 15.647 2.163 15.267 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.974-.974 2.242-1.246 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.771.131 4.659.363 3.678 1.344c-.98.98-1.213 2.092-1.272 3.374C2.013 8.332 2 8.741 2 12c0 3.259.013 3.668.072 4.948.059 1.282.292 2.394 1.272 3.374.98.98 2.092 1.213 3.374 1.272C8.332 23.987 8.741 24 12 24c3.259 0 3.668-.013 4.948-.072 1.282-.059 2.394-.292 3.374-1.272.98-.98 1.213-2.092 1.272-3.374.059-1.28.072-1.689.072-4.948 0-3.259-.013-3.668-.072-4.948-.059-1.282-.292-2.394-1.272-3.374-.98-.98-2.092-1.213-3.374-1.272C15.668.013 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a3.999 3.999 0 110-7.998 3.999 3.999 0 010 7.998zm6.406-11.845a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener"
              aria-label="LinkedIn"
              className="hover:text-blue-400 transition-colors duration-200"
            >
              <svg
                width="28"
                height="28"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11.75 20h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.25 11.268h-3v-5.604c0-1.337-.026-3.063-1.868-3.063-1.868 0-2.156 1.459-2.156 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 1.379-1.563 2.838-1.563 3.036 0 3.6 2.001 3.6 4.601v5.595z" />
              </svg>
            </a>
          </div>
        </div>
        <div className="mt-8 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Hand2Hand. All rights reserved.
        </div>
      </footer>
    </>
  );
}
