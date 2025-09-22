"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Shield,
  CheckCircle,
  Package,
  Plane,
  UserPlus,
  AlertCircle,
  Phone,
} from "lucide-react";

// Define types for the signup form state
interface SignupFormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}

const SignupPage: React.FC = () => {
  const router = useRouter();
  const { signup } = useAuth();
  
  const [formState, setFormState] = useState<SignupFormState>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
  const [passwordStrength, setPasswordStrength] = useState<string>("");
  const [passwordsMatch, setPasswordsMatch] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  // Function to check password strength and update state
  const checkPasswordStrength = (password: string) => {
    let strength = "";
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) strength = "Weak";
    else if (score === 3) strength = "Fair";
    else if (score === 4) strength = "Good";
    else strength = "Strong";

    setPasswordStrength(strength);
  };

  const getPasswordRequirements = (password: string) => {
    return [
      { text: "At least 8 characters", met: password.length >= 8 },
      { text: "One uppercase letter", met: /[A-Z]/.test(password) },
      { text: "One lowercase letter", met: /[a-z]/.test(password) },
      { text: "One number", met: /[0-9]/.test(password) },
      { text: "One special character", met: /[^A-Za-z0-9]/.test(password) },
    ];
  };

  const getPasswordStrengthColor = () => {
    switch (passwordStrength) {
      case "Weak":
        return "text-red-400";
      case "Fair":
        return "text-orange-400";
      case "Good":
        return "text-yellow-400";
      case "Strong":
        return "text-green-400";
      default:
        return "text-gray-400";
    }
  };

  const getPasswordStrengthWidth = () => {
    switch (passwordStrength) {
      case "Weak":
        return "w-1/5";
      case "Fair":
        return "w-2/5";
      case "Good":
        return "w-3/5";
      case "Strong":
        return "w-full";
      default:
        return "w-0";
    }
  };

  // Placeholder function for handling form submission
  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    
    // Validation checks
    if (formState.password !== formState.confirmPassword) {
      setPasswordsMatch(false);
      setError("Passwords do not match");
      return;
    }
    
    if (!formState.agreeToTerms) {
      setError("Please agree to the terms and conditions");
      return;
    }
    
    if (passwordStrength === "Weak") {
      setError("Please choose a stronger password");
      return;
    }
    
    setPasswordsMatch(true);
    setIsLoading(true);

    try {
      const userData = {
        firstName: formState.firstName,
        lastName: formState.lastName,
        email: formState.email,
        phone: formState.phone,
        password: formState.password,
        role: 'sender' as const, // Default role - users can switch later in settings
      };

      const response = await signup(userData);
      
      if (response.success) {
        // Redirect to dashboard on successful signup
        router.push('/dashboard');
      } else {
        setError(response.message || 'Signup failed');
      }
    } catch (error) {
      setError('An unexpected error occurred');
      console.error('Signup error:', error);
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

    if (name === "password") {
      checkPasswordStrength(value);
      if (formState.confirmPassword.length > 0) {
        setPasswordsMatch(value === formState.confirmPassword);
      }
    }

    if (name === "confirmPassword") {
      setPasswordsMatch(value === formState.password);
    }
  };

  // Placeholder for social login (e.g., Google)
  const handleSocialSignup = (provider: string) => {
    console.log(`Signing up with ${provider}...`);
    // In a real app, this would trigger a social sign-in flow
  };

  return (
    <div className="relative bg-gradient-to-br from-blue-950/60 via-black/90 to-blue-800/40 pt-19">
      {/* Left Side - Branding & Features */}
      <div className="h-screen hidden lg:flex lg:w-1/2 fixed z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20"></div>
        <div className="relative z-10 flex flex-col justify-center px-8 text-white h-full">
          <div className="mb-6">
            <h1 className="text-3xl font-extrabold tracking-wider text-blue-400 mb-2">
              H2H
            </h1>
            <p className="text-lg font-light text-gray-300">Hand2Hand</p>
            <p className="text-sm text-gray-400 mt-1">
              Peer-to-peer parcel delivery platform
            </p>
          </div>

          {/* Welcome Message for Signup */}
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30">
            <h2 className="text-xl font-bold text-blue-300 mb-2">
              🎉 Join Our Community!
            </h2>
            <p className="text-sm text-gray-300">
              Create your account and choose your mode - send packages or deliver them.
              You can switch between sender and traveler roles anytime from settings.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 group hover:scale-105 transition-transform duration-200">
              <div className="p-2 rounded-full bg-blue-600/20 border border-blue-500 group-hover:bg-blue-500/30 transition-colors">
                <Package size={20} className="text-blue-400" />
              </div>
              <div>
                <h3 className="text-base font-bold">Send Packages</h3>
                <p className="text-sm text-gray-300">
                  Send your parcels with trusted travelers
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 group hover:scale-105 transition-transform duration-200">
              <div className="p-2 rounded-full bg-purple-600/20 border border-purple-500 group-hover:bg-purple-500/30 transition-colors">
                <Plane size={20} className="text-purple-400" />
              </div>
              <div>
                <h3 className="text-base font-bold">Travel & Earn</h3>
                <p className="text-sm text-gray-300">
                  Earn money by delivering packages on your trips
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 group hover:scale-105 transition-transform duration-200">
              <div className="p-2 rounded-full bg-green-600/20 border border-green-500 group-hover:bg-green-500/30 transition-colors">
                <Shield size={20} className="text-green-400" />
              </div>
              <div>
                <h3 className="text-base font-bold">100% Secure</h3>
                <p className="text-sm text-gray-300">
                  KYC verified users and escrow protection
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="text-center p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="text-xl font-bold text-blue-400">10K+</div>
              <div className="text-xs text-gray-400">Packages Delivered</div>
            </div>
            <div className="text-center p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="text-xl font-bold text-purple-400">5K+</div>
              <div className="text-xs text-gray-400">Active Users</div>
            </div>
            <div className="text-center p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="text-xl font-bold text-green-400">99.9%</div>
              <div className="text-xs text-gray-400">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
      {/* Right Side - Signup Form */}
      <div className="relative flex justify-end ">
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
          <div className="max-w-md w-full space-y-6">
            {/* Mobile Logo */}
            <div className="lg:hidden text-center mb-6">
              <h1 className="text-3xl font-extrabold tracking-wider text-blue-400 mb-2">
                H2H
              </h1>
              <p className="text-base text-gray-400">Hand2Hand</p>
            </div>

            {/* Signup Card */}
            <div className="bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm shadow-2xl p-6 relative overflow-hidden">
              {/* Animated background elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-xl"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-green-500/10 to-blue-500/10 rounded-full blur-xl"></div>

              <div className="relative z-10">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl mb-4 border border-blue-400/30">
                    <UserPlus className="w-8 h-8 text-blue-400" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-white mb-2">
                    Join Hand2Hand
                  </h2>
                  <p className="text-sm text-gray-300">
                    Create your account to start your journey
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-2 text-xs text-gray-400">
                    <Shield size={14} className="text-green-400" />
                    <span>Secure registration process</span>
                  </div>
                </div>

                <form className="space-y-4" onSubmit={handleSignup}>
                  {/* Error Message */}
                  {error && (
                    <div className="flex items-center gap-3 p-3 bg-red-900/20 border border-red-500/30 rounded-xl text-red-300">
                      <AlertCircle size={20} />
                      <span className="text-sm">{error}</span>
                    </div>
                  )}

                  {/* Name Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="group">
                      <label
                        htmlFor="firstName"
                        className="block text-sm font-medium text-gray-300 mb-2 group-focus-within:text-blue-400 transition-colors"
                      >
                        First Name
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <User className="h-5 w-5 text-blue-400 group-focus-within:text-blue-300 transition-colors" />
                        </div>
                        <input
                          id="firstName"
                          name="firstName"
                          type="text"
                          autoComplete="given-name"
                          required
                          className="block w-full pl-10 pr-3 py-2.5 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-blue-800/30 transition-all duration-200 hover:border-blue-600/50"
                          placeholder="First name"
                          value={formState.firstName}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>

                    <div className="group">
                      <label
                        htmlFor="lastName"
                        className="block text-sm font-medium text-gray-300 mb-2 group-focus-within:text-blue-400 transition-colors"
                      >
                        Last Name
                      </label>
                      <div className="relative">
                        <input
                          id="lastName"
                          name="lastName"
                          type="text"
                          autoComplete="family-name"
                          required
                          className="block w-full px-3 py-2.5 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-blue-800/30 transition-all duration-200 hover:border-blue-600/50"
                          placeholder="Last name"
                          value={formState.lastName}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email Input */}
                  <div className="group">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-300 mb-2 group-focus-within:text-blue-400 transition-colors"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-blue-400 group-focus-within:text-blue-300 transition-colors" />
                      </div>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        className="block w-full pl-10 pr-3 py-2.5 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-blue-800/30 transition-all duration-200 hover:border-blue-600/50"
                        placeholder="Enter your email"
                        value={formState.email}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  {/* Phone Input */}
                  <div className="group">
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-300 mb-2 group-focus-within:text-blue-400 transition-colors"
                    >
                      Phone Number
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Phone className="h-5 w-5 text-blue-400 group-focus-within:text-blue-300 transition-colors" />
                      </div>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        className="block w-full pl-10 pr-3 py-2.5 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-blue-800/30 transition-all duration-200 hover:border-blue-600/50"
                        placeholder="Enter your phone number"
                        value={formState.phone}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  {/* Password Input */}
                  <div className="group">
                    <label
                      htmlFor="password"
                      className="block text-sm font-medium text-gray-300 mb-2 group-focus-within:text-blue-400 transition-colors"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-blue-400 group-focus-within:text-blue-300 transition-colors" />
                      </div>
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        required
                        className="block w-full pl-10 pr-12 py-2.5 border border-blue-700/30 rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-blue-800/30 transition-all duration-200 hover:border-blue-600/50"
                        placeholder="Create a password"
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

                    {/* Password Strength Indicator */}
                    {formState.password && (
                      <div className="mt-3 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-gray-400">
                            Password Strength
                          </span>
                          <span
                            className={`text-xs font-bold ${getPasswordStrengthColor()}`}
                          >
                            {passwordStrength}
                          </span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-1.5">
                          <div
                            className={`bg-gradient-to-r from-blue-500 to-green-500 h-1.5 rounded-full transition-all duration-300 ${getPasswordStrengthWidth()}`}
                          ></div>
                        </div>

                        {/* Password Requirements */}
                        <div className="grid grid-cols-1 gap-1 mt-2">
                          {getPasswordRequirements(formState.password).map(
                            (req, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-2 text-xs"
                              >
                                <div
                                  className={`w-3 h-3 rounded-full flex items-center justify-center ${
                                    req.met ? "bg-green-500" : "bg-gray-600"
                                  }`}
                                >
                                  {req.met && (
                                    <CheckCircle
                                      size={8}
                                      className="text-white"
                                    />
                                  )}
                                </div>
                                <span
                                  className={
                                    req.met ? "text-green-400" : "text-gray-400"
                                  }
                                >
                                  {req.text}
                                </span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Confirm Password Input */}
                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      Confirm Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-blue-400" />
                      </div>
                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        required
                        className={`block w-full pl-10 pr-12 py-2.5 border rounded-xl bg-blue-900/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 ${
                          formState.confirmPassword && !passwordsMatch
                            ? "border-red-500/50 focus:ring-red-500"
                            : formState.confirmPassword && passwordsMatch
                            ? "border-green-500/50 focus:ring-green-500"
                            : "border-blue-700/30 focus:ring-blue-500"
                        }`}
                        placeholder="Confirm your password"
                        value={formState.confirmPassword}
                        onChange={handleInputChange}
                      />
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3 gap-2">
                        {formState.confirmPassword && (
                          <div
                            className={`w-4 h-4 rounded-full flex items-center justify-center ${
                              passwordsMatch ? "bg-green-500" : "bg-red-500"
                            }`}
                          >
                            {passwordsMatch ? (
                              <CheckCircle size={12} className="text-white" />
                            ) : (
                              <div className="w-2 h-2 bg-white rounded-full"></div>
                            )}
                          </div>
                        )}
                        <button
                          type="button"
                          className="cursor-pointer"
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
                    {formState.confirmPassword && (
                      <div
                        className={`mt-2 text-xs font-semibold flex items-center gap-2 ${
                          passwordsMatch ? "text-green-400" : "text-red-400"
                        }`}
                      >
                        {passwordsMatch ? (
                          <>
                            <CheckCircle size={14} />
                            Passwords match
                          </>
                        ) : (
                          <>
                            <div className="w-3.5 h-3.5 rounded-full border-2 border-red-400 flex items-center justify-center">
                              <div className="w-1 h-1 bg-red-400 rounded-full"></div>
                            </div>
                            Passwords do not match
                          </>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Terms and Conditions */}
                  <div className="flex items-start gap-3">
                    <input
                      id="agreeToTerms"
                      name="agreeToTerms"
                      type="checkbox"
                      checked={formState.agreeToTerms}
                      onChange={(e) => setFormState({...formState, agreeToTerms: e.target.checked})}
                      className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-600 rounded bg-gray-700"
                    />
                    <label
                      htmlFor="agreeToTerms"
                      className="text-sm text-gray-300"
                    >
                      I agree to the{" "}
                      <Link href="/terms" className="text-blue-400 hover:text-blue-300 underline">
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link href="/privacy" className="text-blue-400 hover:text-blue-300 underline">
                        Privacy Policy
                      </Link>
                    </label>
                  </div>

                  {/* Signup Button */}
                  <button
                    type="submit"
                    disabled={
                      isLoading ||
                      !passwordsMatch ||
                      formState.password.length === 0 ||
                      passwordStrength === "Weak" ||
                      !formState.agreeToTerms
                    }
                    className={`group relative w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl text-white font-bold text-sm transition-all duration-300 transform overflow-hidden cursor-pointer disabled:cursor-not-allowed ${
                      isLoading ||
                      !passwordsMatch ||
                      formState.password.length === 0 ||
                      passwordStrength === "Weak" ||
                      !formState.agreeToTerms
                        ? "bg-gray-600/50 cursor-not-allowed text-gray-400"
                        : "bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 hover:from-blue-700 hover:via-blue-800 hover:to-purple-700 hover:scale-[1.02] shadow-lg hover:shadow-xl hover:shadow-blue-500/25 active:scale-[0.98]"
                    }`}
                  >
                    {/* Button background animation */}
                    {!isLoading &&
                      passwordsMatch &&
                      formState.password.length > 0 &&
                      passwordStrength !== "Weak" && (
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                      )}

                    <div className="relative z-10 flex items-center gap-2">
                      {isLoading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Creating account...</span>
                        </>
                      ) : (
                        <>
                          <UserPlus className="h-5 w-5 group-hover:rotate-12 transition-transform duration-200" />
                          <span>Create Account</span>
                        </>
                      )}
                    </div>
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
                    onClick={() => handleSocialSignup("Google")}
                    className="group w-full inline-flex justify-center py-2.5 px-4 border border-gray-600 rounded-xl bg-white/5 text-white hover:bg-white/10 hover:border-gray-500 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
                  >
                    <svg
                      className="w-5 h-5 group-hover:scale-110 transition-transform duration-200"
                      viewBox="0 0 24 24"
                    >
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
                    <span className="ml-2 group-hover:text-gray-200 transition-colors">
                      Google
                    </span>
                  </button>

                  <button
                    onClick={() => handleSocialSignup("Apple")}
                    className="group w-full inline-flex justify-center py-2.5 px-4 border border-gray-600 rounded-xl bg-white/5 text-white hover:bg-white/10 hover:border-gray-500 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
                  >
                    <svg
                      className="w-5 h-5 group-hover:scale-110 transition-transform duration-200"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" />
                    </svg>
                    <span className="ml-2 group-hover:text-gray-200 transition-colors">
                      Apple
                    </span>
                  </button>
                </div>

                {/* Login Link */}
                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-400">
                    Already have an account?{" "}
                    <Link
                      href="/login"
                      className="font-medium text-blue-400 hover:text-blue-300 transition-colors relative group"
                    >
                      <span className="relative z-10">Sign in now</span>
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            {/* Enhanced Trust Indicators */}
            <div className="flex justify-center items-center gap-4 mt-4 text-xs text-gray-500">
              <div className="flex items-center gap-1 hover:text-green-400 transition-colors group cursor-pointer">
                <CheckCircle
                  size={16}
                  className="text-green-400 group-hover:scale-110 transition-transform"
                />
                <span>SSL Secured</span>
              </div>
              <div className="flex items-center gap-1 hover:text-blue-400 transition-colors group cursor-pointer">
                <Shield
                  size={16}
                  className="text-blue-400 group-hover:scale-110 transition-transform"
                />
                <span>Privacy Protected</span>
              </div>
              <div className="flex items-center gap-1 hover:text-purple-400 transition-colors group cursor-pointer">
                <CheckCircle
                  size={16}
                  className="text-purple-400 group-hover:scale-110 transition-transform"
                />
                <span>KYC Verified</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
