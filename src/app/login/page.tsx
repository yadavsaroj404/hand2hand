"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";
import {
  Mail,
  Lock,
  LogIn,
  Eye,
  EyeOff,
  Package,
  Plane,
  Shield,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

// Define types for the login form state
interface LoginFormState {
  email: string;
  password: string;
}

const LoginPage: React.FC = () => {
  const router = useRouter();
  const { login } = useAuth();
  
  const [formState, setFormState] = useState<LoginFormState>({
    email: "",
    password: "",
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  // Handle form submission with actual authentication
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await login(formState.email, formState.password);
      
      if (response.success) {
        // Redirect to dashboard on successful login
        router.push('/dashboard');
      } else {
        setError(response.message || 'Login failed');
      }
    } catch (error) {
      setError('An unexpected error occurred');
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  // Placeholder for social login (e.g., Google)
  const handleSocialLogin = (provider: string) => {
    console.log(`Logging in with ${provider}...`);
    // In a real app, this would trigger a social sign-in flow
  };

  return (
    <div className="h-screen bg-gradient-to-br from-blue-950/60 via-black/90 to-blue-800/40 flex pt-19">
      {/* Left Side - Branding & Features */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20"></div>
        <div className="relative z-10 flex flex-col justify-center px-12 text-white">
          {/* Logo */}
          <div className="mb-12">
            <h1 className="text-5xl font-extrabold tracking-wider text-blue-400 mb-4">
              H2H
            </h1>
            <p className="text-2xl font-light text-gray-300">Hand2Hand</p>
            <p className="text-lg text-gray-400 mt-2">
              Peer-to-peer parcel delivery platform
            </p>
          </div>

          {/* Features */}
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-blue-600/20 border border-blue-500">
                <Package size={32} className="text-blue-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Send Packages</h3>
                <p className="text-gray-300">
                  Send your parcels with trusted travelers
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-purple-600/20 border border-purple-500">
                <Plane size={32} className="text-purple-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Travel & Earn</h3>
                <p className="text-gray-300">
                  Earn money by delivering packages on your trips
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-green-600/20 border border-green-500">
                <Shield size={32} className="text-green-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold">100% Secure</h3>
                <p className="text-gray-300">
                  KYC verified users and escrow protection
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400">10K+</div>
              <div className="text-sm text-gray-400">Packages Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400">5K+</div>
              <div className="text-sm text-gray-400">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">99.9%</div>
              <div className="text-sm text-gray-400">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
        <div className="max-w-md w-full space-y-6">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-6">
            <h1 className="text-3xl font-extrabold tracking-wider text-blue-400 mb-2">
              H2H
            </h1>
            <p className="text-base text-gray-400">Hand2Hand</p>
          </div>

          {/* Login Card */}
          <div className="bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm shadow-2xl p-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-extrabold text-white mb-2">
                Welcome Back!
              </h2>
              <p className="text-sm text-gray-300">
                Sign in to continue your journey
              </p>
            </div>

            <form className="space-y-4" onSubmit={handleLogin}>
              {/* Error Message */}
              {error && (
                <div className="flex items-center gap-3 p-3 bg-red-900/20 border border-red-500/30 rounded-xl text-red-300">
                  <AlertCircle size={20} />
                  <span className="text-sm">{error}</span>
                </div>
              )}

              {/* Email Input */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-blue-400" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="block w-full pl-10 pr-3 py-2.5 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="Enter your email"
                    value={formState.email}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-blue-400" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    className="block w-full pl-10 pr-12 py-2.5 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="Enter your password"
                    value={formState.password}
                    onChange={handleInputChange}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <Eye className="h-5 w-5 text-gray-400 hover:text-blue-400 transition-colors" />
                    ) : (
                      <EyeOff className="h-5 w-5 text-gray-400 hover:text-blue-400 transition-colors" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-600 rounded bg-gray-700"
                  />
                  <label
                    htmlFor="remember-me"
                    className="ml-2 block text-sm text-gray-300"
                  >
                    Remember me
                  </label>
                </div>
                <div className="text-sm">
                  <a
                    href="#"
                    className="font-medium text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Forgot password?
                  </a>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-xl text-white font-bold text-sm transition-all duration-200 transform ${
                  isLoading
                    ? "bg-blue-600/50 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 hover:scale-[1.02] shadow-lg hover:shadow-xl"
                }`}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Signing in...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <LogIn className="h-5 w-5" />
                    Sign In
                  </div>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="mt-4">
              <div className="flex items-center">
                <div className="flex-grow border-t border-gray-600"></div>
                <span className="flex-shrink-0 px-4 text-sm text-gray-400">
                  Or continue with
                </span>
                <div className="flex-grow border-t border-gray-600"></div>
              </div>
            </div>

            {/* Social Login */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                onClick={() => handleSocialLogin("Google")}
                className="w-full inline-flex justify-center py-2.5 px-4 border border-gray-600 rounded-xl bg-white/5 text-white hover:bg-white/10 transition-all duration-200 hover:scale-[1.02]"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span className="ml-2">Google</span>
              </button>

              <button
                onClick={() => handleSocialLogin("Apple")}
                className="w-full inline-flex justify-center py-2.5 px-4 border border-gray-600 rounded-xl bg-white/5 text-white hover:bg-white/10 transition-all duration-200 hover:scale-[1.02]"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" />
                </svg>
                <span className="ml-2">Apple</span>
              </button>
            </div>

            {/* Sign Up Link */}
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-400">
                Don't have an account?{" "}
                <Link
                  href="/signup"
                  className="font-medium text-blue-400 hover:text-blue-300 transition-colors"
                >
                  Create one now
                </Link>
              </p>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="flex justify-center items-center gap-4 mt-4 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <CheckCircle size={16} className="text-green-400" />
              <span>SSL Secured</span>
            </div>
            <div className="flex items-center gap-1">
              <Shield size={16} className="text-blue-400" />
              <span>Privacy Protected</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle size={16} className="text-purple-400" />
              <span>KYC Verified</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
