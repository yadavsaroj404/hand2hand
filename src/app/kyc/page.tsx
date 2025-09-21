"use client";
import React, { useState } from "react";
import {
  ShieldCheck,
  IdCard,
  Camera,
  CheckCircle,
  XCircle,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Upload,
  Eye,
  Lock,
  Star,
  Zap,
  Shield,
  Users,
} from "lucide-react";

/**
 * @file KYCPage.jsx
 * @description A single-page, multi-step KYC verification component.
 */

const KYCPage = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [kycStatus, setKycStatus] = useState("not_started"); // States: not_started, in_review, verified, rejected
  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    document: null as File | null,
    selfie: null as File | boolean | null,
  });
  const [submissionMessage, setSubmissionMessage] = useState("");

  const steps = [
    { title: "Welcome", icon: <ShieldCheck className="w-6 h-6" />, description: "Security Introduction" },
    { title: "Identity", icon: <IdCard className="w-6 h-6" />, description: "Document Upload" },
    { title: "Verification", icon: <Camera className="w-6 h-6" />, description: "Live Photo" },
    { title: "Complete", icon: <CheckCircle className="w-6 h-6" />, description: "Final Review" },
  ];

  const handleNext = () => {
    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, [field]: e.target.files[0] });
    }
  };

  const handleSubmit = () => {
    // Simulate API call to submit documents
    setKycStatus("in_review");
    setSubmissionMessage(
      "Your documents have been submitted and are now in review. We will notify you once the verification is complete."
    );
    setTimeout(() => {
      // In a real app, this would be determined by the backend
      setKycStatus("verified");
      setSubmissionMessage(
        "Congratulations! Your identity has been successfully verified. You can now send and receive parcels."
      );
    }, 5000); // Simulate 5-second review time
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="text-center space-y-8 animate-fade-in">
            {/* Hero Section */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-blue-500/30 p-8 rounded-3xl backdrop-blur-sm">
                <Shield className="w-20 h-20 text-blue-400 mx-auto mb-4 animate-pulse" />
                <h2 className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Secure Identity Verification
                </h2>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                  Join our trusted community with bank-level security. Quick verification unlocks premium features and builds trust with other users.
                </p>
              </div>
            </div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-gradient-to-br from-green-900/40 to-green-700/20 border border-green-700/30 p-6 rounded-2xl backdrop-blur-sm">
                <Zap className="w-8 h-8 text-green-400 mb-3 mx-auto" />
                <h3 className="text-lg font-bold text-white mb-2">Lightning Fast</h3>
                <p className="text-green-200 text-sm">Complete verification in under 3 minutes</p>
              </div>
              <div className="bg-gradient-to-br from-blue-900/40 to-blue-700/20 border border-blue-700/30 p-6 rounded-2xl backdrop-blur-sm">
                <Lock className="w-8 h-8 text-blue-400 mb-3 mx-auto" />
                <h3 className="text-lg font-bold text-white mb-2">Bank-Level Security</h3>
                <p className="text-blue-200 text-sm">256-bit encryption protects your data</p>
              </div>
              <div className="bg-gradient-to-br from-purple-900/40 to-purple-700/20 border border-purple-700/30 p-6 rounded-2xl backdrop-blur-sm">
                <Users className="w-8 h-8 text-purple-400 mb-3 mx-auto" />
                <h3 className="text-lg font-bold text-white mb-2">Trusted Network</h3>
                <p className="text-purple-200 text-sm">Join 50K+ verified members worldwide</p>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center space-x-6 mt-8 text-gray-400">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <span className="text-sm">99.9% Success Rate</span>
              </div>
              <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-green-400" />
                <span className="text-sm">GDPR Compliant</span>
              </div>
              <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
              <div className="flex items-center space-x-2">
                <Eye className="w-5 h-5 text-blue-400" />
                <span className="text-sm">Privacy First</span>
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-8 animate-slide-in-right">
            <div className="text-center mb-8">
              <IdCard className="w-16 h-16 text-blue-400 mx-auto mb-4 animate-bounce" />
              <h2 className="text-3xl font-bold text-white mb-2">
                Identity Documentation
              </h2>
              <p className="text-gray-400">
                Please provide your details and upload a clear photo of your government-issued ID
              </p>
            </div>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-gray-300 font-semibold">Full Legal Name</label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    className="w-full px-4 py-4 rounded-xl bg-white/5 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="Enter your full name as shown on ID"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-gray-300 font-semibold">Date of Birth</label>
                  <input
                    type="date"
                    value={formData.dob}
                    onChange={(e) =>
                      setFormData({ ...formData, dob: e.target.value })
                    }
                    className="w-full px-4 py-4 rounded-xl bg-white/5 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>
              
              <div className="space-y-4">
                <label className="block text-gray-300 font-semibold">Government-Issued ID</label>
                <div className="relative group">
                  <input
                    id="id-upload"
                    type="file"
                    accept="image/*,.pdf"
                    className="hidden"
                    onChange={(e) => handleFileChange(e, "document")}
                  />
                  <label
                    htmlFor="id-upload"
                    className="flex flex-col items-center justify-center w-full h-48 border-2 border-white/20 border-dashed rounded-2xl cursor-pointer bg-gradient-to-br from-blue-900/20 to-purple-900/20 hover:from-blue-800/30 hover:to-purple-800/30 transition-all duration-300 group-hover:border-blue-400/50"
                  >
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-12 h-12 mb-4 text-blue-400 group-hover:scale-110 transition-transform duration-200" />
                      <p className="mb-2 text-lg font-semibold text-white">
                        {formData.document ? "Document Uploaded!" : "Upload ID Document"}
                      </p>
                      <p className="text-sm text-gray-400">
                        Driver's License, Passport, or National ID
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        PNG, JPG, or PDF (Max 10MB)
                      </p>
                    </div>
                  </label>
                </div>
                {formData.document && (
                  <div className="flex items-center justify-center p-4 bg-green-900/20 border border-green-700/30 rounded-xl">
                    <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
                    <p className="text-green-300 font-medium">
                      {formData.document.name} uploaded successfully
                    </p>
                  </div>
                )}
              </div>
              
              {/* Security Notice */}
              <div className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 border border-yellow-700/30 p-4 rounded-xl">
                <div className="flex items-start space-x-3">
                  <Lock className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-yellow-300 font-semibold text-sm">Secure & Private</h4>
                    <p className="text-yellow-200/80 text-xs mt-1">
                      Your documents are encrypted and processed securely. We never store or share your personal information.
                    </p>
                  </div>
                </div>
              </div>
            </form>
          </div>
        );
      case 2:
        return (
          <div className="space-y-8 text-center animate-slide-in-left">
            <div className="mb-8">
              <Camera className="w-16 h-16 text-purple-400 mx-auto mb-4 animate-pulse" />
              <h2 className="text-3xl font-bold text-white mb-2">Live Photo Verification</h2>
              <p className="text-gray-400 max-w-xl mx-auto">
                Take a quick selfie to confirm your identity matches your ID. This prevents fraud and secures your account.
              </p>
            </div>
            
            <div className="flex flex-col items-center space-y-6">
              {/* Camera Preview Area */}
              <div className="relative group">
                <div className="w-80 h-80 bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-full border-4 border-dashed border-purple-500/50 flex items-center justify-center text-gray-400 group-hover:border-purple-400 transition-all duration-300 overflow-hidden">
                  {formData.selfie ? (
                    <div className="text-center">
                      <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-4 animate-bounce" />
                      <p className="text-green-400 font-semibold">Photo Captured!</p>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Camera className="w-20 h-20 mb-4 group-hover:scale-110 transition-transform duration-200" />
                      <p className="text-gray-500">Camera Preview</p>
                    </div>
                  )}
                </div>
                
                {/* Animated Ring */}
                <div className="absolute inset-0 rounded-full border-2 border-purple-400/30 animate-ping"></div>
              </div>
              
              {/* Instructions */}
              <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border border-purple-700/30 p-6 rounded-2xl max-w-md">
                <h3 className="text-purple-300 font-semibold mb-3">Photo Guidelines:</h3>
                <ul className="text-purple-200/80 text-sm space-y-2 text-left">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span>Look directly at the camera</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span>Ensure good lighting on your face</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span>Remove glasses or hats if possible</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span>Show your full face clearly</span>
                  </li>
                </ul>
              </div>
              
              {/* Capture Button */}
              <button
                onClick={() => setFormData({ ...formData, selfie: true })}
                disabled={!!formData.selfie}
                className={`flex items-center justify-center px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform ${
                  formData.selfie
                    ? 'bg-green-600 text-white cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:scale-105 hover:from-purple-700 hover:to-blue-700 shadow-xl'
                }`}
              >
                <Camera className="w-6 h-6 mr-3" />
                {formData.selfie ? 'Photo Captured!' : 'Take Selfie'}
              </button>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center mb-8">
              <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4 animate-bounce" />
              <h2 className="text-3xl font-bold text-white mb-2">
                Review & Submit
              </h2>
              <p className="text-gray-400">
                Please review your information carefully before final submission
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Personal Information */}
              <div className="bg-gradient-to-br from-blue-900/30 to-blue-700/20 border border-blue-700/30 p-6 rounded-2xl backdrop-blur-sm">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <IdCard className="w-6 h-6 mr-2 text-blue-400" />
                  Personal Information
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-blue-700/20">
                    <span className="text-gray-300">Full Name:</span>
                    <span className="text-white font-semibold">{formData.fullName || "Not provided"}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-blue-700/20">
                    <span className="text-gray-300">Date of Birth:</span>
                    <span className="text-white font-semibold">{formData.dob || "Not provided"}</span>
                  </div>
                </div>
              </div>
              
              {/* Document Status */}
              <div className="bg-gradient-to-br from-green-900/30 to-green-700/20 border border-green-700/30 p-6 rounded-2xl backdrop-blur-sm">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Upload className="w-6 h-6 mr-2 text-green-400" />
                  Documents
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-2 border-b border-green-700/20">
                    <span className="text-gray-300">ID Document:</span>
                    <div className="flex items-center space-x-2">
                      {formData.document ? (
                        <>
                          <CheckCircle className="w-5 h-5 text-green-400" />
                          <span className="text-green-300 font-semibold">Uploaded</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5 text-red-400" />
                          <span className="text-red-300 font-semibold">Missing</span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-green-700/20">
                    <span className="text-gray-300">Live Photo:</span>
                    <div className="flex items-center space-x-2">
                      {formData.selfie ? (
                        <>
                          <CheckCircle className="w-5 h-5 text-green-400" />
                          <span className="text-green-300 font-semibold">Captured</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5 text-red-400" />
                          <span className="text-red-300 font-semibold">Missing</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Completion Status */}
            <div className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 border border-purple-700/30 p-6 rounded-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {formData.fullName && formData.dob && formData.document && formData.selfie ? '100' : '75'}%
                    </span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Verification Progress</h4>
                    <p className="text-gray-400 text-sm">
                      {formData.fullName && formData.dob && formData.document && formData.selfie 
                        ? 'All requirements completed!' 
                        : 'Please complete all steps above'}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-purple-300 font-semibold">Ready to Submit</p>
                  <p className="text-gray-400 text-xs">Processing takes 1-2 minutes</p>
                </div>
              </div>
            </div>
            
            {/* Terms Agreement */}
            <div className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 border border-yellow-700/30 p-4 rounded-xl">
              <div className="flex items-start space-x-3">
                <Lock className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-yellow-300 font-semibold text-sm">Data Protection & Privacy</h4>
                  <p className="text-yellow-200/80 text-xs mt-1">
                    By submitting, you agree to our Terms of Service and Privacy Policy. Your data is encrypted, secured, and never shared with third parties.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const getStatusIcon = () => {
    switch (kycStatus) {
      case "in_review":
        return <AlertCircle className="text-yellow-400" size={80} />;
      case "verified":
        return <CheckCircle className="text-green-500" size={80} />;
      case "rejected":
        return <XCircle className="text-red-500" size={80} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950/80 via-black/90 to-purple-800/60 p-6 md:p-12 text-white relative overflow-hidden mt-16">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-40 w-96 h-96 bg-green-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Shield className="w-10 h-10 text-blue-400" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Hand2Hand Verification
            </h1>
          </div>
          <p className="text-gray-400 text-lg">Secure your account with our advanced verification system</p>
        </div>

        <div className="bg-white/5 border border-white/20 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden">
          {/* Enhanced Progress Indicator */}
          <div className="p-8 bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-b border-white/10">
            <div className="flex justify-between items-center relative">
              {/* Progress Line */}
              <div className="absolute top-6 left-0 right-0 h-1 bg-gray-700 rounded-full">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                ></div>
              </div>
              
              {steps.map((step, index) => (
                <div key={index} className="flex flex-col items-center relative z-10">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold transition-all duration-300 mb-3 ${
                      index <= currentStep
                        ? "bg-gradient-to-r from-blue-500 to-purple-500 ring-4 ring-blue-500/20 scale-110"
                        : "bg-gray-700/80 backdrop-blur-sm"
                    }`}
                  >
                    {index < currentStep ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      step.icon
                    )}
                  </div>
                  <div className="text-center">
                    <p className={`font-semibold text-sm ${index <= currentStep ? "text-white" : "text-gray-400"}`}>
                      {step.title}
                    </p>
                    <p className={`text-xs ${index <= currentStep ? "text-gray-300" : "text-gray-500"}`}>
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="p-8 md:p-12">
            {kycStatus === "not_started" ? (
              <div className="min-h-[500px] flex flex-col justify-center">
                {renderStep()}
              </div>
            ) : (
              <div className="text-center space-y-8 min-h-[500px] flex flex-col justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full blur-3xl"></div>
                  <div className="relative flex justify-center">{getStatusIcon()}</div>
                </div>
                <div>
                  <h2 className="text-4xl font-bold text-white capitalize mb-4">
                    {kycStatus.replace("_", " ")}
                  </h2>
                  <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                    {submissionMessage}
                  </p>
                </div>
                {kycStatus === "verified" && (
                  <div className="bg-gradient-to-r from-green-900/30 to-green-700/20 border border-green-700/30 p-6 rounded-2xl max-w-md mx-auto">
                    <div className="flex items-center justify-center space-x-3">
                      <Star className="w-6 h-6 text-yellow-400 fill-current" />
                      <span className="text-green-300 font-semibold">Welcome to the verified community!</span>
                    </div>
                  </div>
                )}
                {kycStatus === "rejected" && (
                  <button
                    onClick={() => {
                      setKycStatus("not_started");
                      setCurrentStep(0);
                    }}
                    className="mx-auto flex items-center px-8 py-4 rounded-full bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Try Again
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Enhanced Navigation */}
          {kycStatus === "not_started" && (
            <div className="flex justify-between items-center p-8 bg-gradient-to-r from-gray-900/50 to-gray-800/50 border-t border-white/10">
              <button
                onClick={handleBack}
                disabled={currentStep === 0}
                className={`flex items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  currentStep === 0
                    ? "bg-gray-700/50 text-gray-500 cursor-not-allowed"
                    : "bg-white/10 text-white hover:bg-white/20 hover:scale-105"
                }`}
              >
                <ArrowLeft className="w-5 h-5 mr-2" /> Previous
              </button>
              
              <div className="text-center">
                <p className="text-gray-400 text-sm">
                  Step {currentStep + 1} of {steps.length}
                </p>
              </div>
              
              <button
                onClick={currentStep === steps.length - 1 ? handleSubmit : handleNext}
                disabled={
                  (currentStep === 1 && (!formData.fullName || !formData.dob || !formData.document)) ||
                  (currentStep === 2 && !formData.selfie)
                }
                className={`flex items-center px-8 py-3 rounded-full font-semibold transition-all duration-300 transform ${
                  (currentStep === 1 && (!formData.fullName || !formData.dob || !formData.document)) ||
                  (currentStep === 2 && !formData.selfie)
                    ? "bg-gray-700/50 text-gray-500 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:scale-105 hover:from-blue-700 hover:to-purple-700 shadow-lg"
                }`}
              >
                {currentStep === steps.length - 1 ? "Submit Verification" : "Continue"}
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default KYCPage;
