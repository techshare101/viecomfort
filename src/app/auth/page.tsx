"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useVoice } from '@/context/VoiceContext';
import { motion } from 'framer-motion';
import {
  signInWithEmail,
  signUpWithEmail,
  signInWithGoogle,
} from '@/lib/firebase/auth';

// Type for the authentication step
type AuthStep = 'main' | 'phone' | 'otp';

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<AuthStep>('main');
  const [error, setError] = useState('');
  const [verificationId, setVerificationId] = useState('');

  const router = useRouter();
  const { user } = useAuth();
  const { speak } = useVoice();

  useEffect(() => {
    // Redirect if already authenticated
    if (user) {
      router.replace('/dashboard');
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      if (mode === 'login') {
        await signInWithEmail(email, password);
        speak('Login successful! Taking you to your dashboard...');
      } else {
        await signUpWithEmail(email, password);
        speak('Account created! Taking you to your dashboard...');
      }
      router.push('/dashboard');
    } catch (err) {
      const message = err instanceof Error 
        ? err.message
        : 'There was a problem signing you in. Please try again.';
      setError(message);
      speak(`Error: ${message}`);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle();
      speak('Google sign-in successful! Taking you to your dashboard...');
      router.push('/dashboard');
    } catch (err) {
      const message = err instanceof Error
        ? err.message 
        : 'There was a problem signing in with Google. Please try again.';
      setError(message);
      speak(`Error: ${message}`);
    }
  };

  const handleEmailLogin = async () => {
    try {
      await signInWithEmail(email, password);
      speak('Login successful!');
      router.push('/dashboard');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed';
      setError(message);
      speak(message, 'high');
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();
      speak('Google login successful!');
      router.push('/dashboard');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Google login failed';
      setError(message);
      speak(message, 'high');
    }
  };

  const sendPhoneCode = async () => {
    try {
      // Initialize reCAPTCHA verifier
      const verifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        size: 'invisible',
      });
      
      const confirmationResult = await signInWithPhoneNumber(auth, phone, verifier);
      setVerificationId(confirmationResult.verificationId);
      setStep('otp');
      speak('Verification code sent to your phone');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to send code';
      setError(message);
      speak(message, 'high');
    }
  };

  const verifyPhoneCode = async () => {
    try {
      await signInWithPhoneNumber(auth, phone, otp);
      speak('Phone verification successful!');
      router.push('/dashboard');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Invalid code';
      setError(message);
      speak(message, 'high');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center p-4 bg-gray-50"
      role="main"
      aria-label="Login page"
    >
      {step === 'main' ? (
        <div className="max-w-xl w-full space-y-6 bg-white p-8 rounded-2xl shadow-xl">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-gray-900">Welcome to VieComfort</h1>
            <p className="text-2xl text-gray-600">Choose how you'd like to sign in:</p>
          </div>

          {/* Email Login Button */}
          <button
            onClick={() => setStep('email')}
            className="w-full p-6 text-2xl font-medium text-left bg-white border-2 border-gray-200 rounded-2xl hover:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition flex items-center space-x-4"
          >
            <span className="text-4xl" aria-hidden="true">📧</span>
            <span>Sign in with Email</span>
          </button>

          {/* Google Login Button */}
          <button
            onClick={handleGoogleLogin}
            className="w-full p-6 text-2xl font-medium text-left bg-white border-2 border-gray-200 rounded-2xl hover:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition flex items-center space-x-4"
          >
            <span className="text-4xl" aria-hidden="true">🟦</span>
            <span>Sign in with Google</span>
          </button>

          {/* Phone Login Button */}
          <button
            onClick={() => setStep('phone')}
            className="w-full p-6 text-2xl font-medium text-left bg-white border-2 border-gray-200 rounded-2xl hover:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition flex items-center space-x-4"
          >
            <span className="text-4xl" aria-hidden="true">📱</span>
            <span>Sign in with Phone</span>
          </button>
        </div>
      ) : step === 'email' ? (
        <div className="max-w-lg w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">
            {mode === 'login' ? 'Welcome Back!' : 'Create Account'}
          </h1>
          <p className="text-xl text-gray-600">
            {mode === 'login'
              ? 'Sign in to get personalized tech support'
              : 'Join us for friendly tech guidance'}
          </p>
        </div>

        {error && (
          <div 
            role="alert" 
            className="bg-red-50 text-red-700 p-6 rounded-xl text-lg"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label 
              htmlFor="email" 
              className="block text-xl font-medium"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-6 py-4 text-xl border-2 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="space-y-2">
            <label 
              htmlFor="password" 
              className="block text-xl font-medium"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-6 py-4 text-xl border-2 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
              placeholder={mode === 'login' ? 'Enter your password' : 'Choose a password'}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-5 text-2xl font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition"
          >
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center">
            <span className="px-4 text-lg bg-white text-gray-500">
              or continue with
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="w-full py-5 text-2xl font-medium text-gray-700 bg-white border-2 rounded-xl shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition flex items-center justify-center space-x-4"
        >
          <svg className="w-8 h-8" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="currentColor"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="currentColor"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="currentColor"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        <div className="text-center space-y-4">
          <button
            onClick={() => {
              setMode(mode === 'login' ? 'signup' : 'login');
              setError('');
              speak(mode === 'login' ? 'Switch to create account' : 'Switch to login');
            }}
            className="text-xl text-blue-600 hover:text-blue-700 underline focus:outline-none focus:ring-4 focus:ring-blue-500/50 rounded-lg px-4 py-2"
          >
            {mode === 'login' ? 'Create a new account' : 'Already have an account?'}
          </button>

          <p className="text-xl text-gray-600">
            Need help?{' '}
            <a
              href="tel:+1-800-COMFORT"
              className="text-blue-600 hover:text-blue-700 underline"
            >
              Call us at 1-800-COMFORT
            </a>
          </p>
        </div>
      </div>
    </motion.div>
  ) : step === 'phone' ? (
    <div className="max-w-lg w-full space-y-6 bg-white p-8 rounded-2xl shadow-xl">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">Enter Your Phone Number</h2>
        <p className="text-xl text-gray-600">We'll send you a verification code</p>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="phone" className="block text-xl font-medium mb-2">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (555) 123-4567"
            className="w-full px-6 py-4 text-xl border-2 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
            required
          />
        </div>

        <div id="recaptcha-container" /> {/* reCAPTCHA container */}

        <button
          onClick={sendPhoneCode}
          className="w-full py-5 text-2xl font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition"
        >
          Send Verification Code
        </button>

        <button
          onClick={() => setStep('main')}
          className="w-full py-4 text-xl font-medium text-blue-600 hover:text-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/50 rounded-lg"
        >
          ← Back to Login Options
        </button>
      </div>
    </div>
  ) : (
    <div className="max-w-lg w-full space-y-6 bg-white p-8 rounded-2xl shadow-xl">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">Enter Verification Code</h2>
        <p className="text-xl text-gray-600">We sent a code to {phone}</p>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="otp" className="block text-xl font-medium mb-2">
            Verification Code
          </label>
          <input
            id="otp"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="123456"
            className="w-full px-6 py-4 text-xl border-2 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 tracking-widest text-center"
            required
          />
        </div>

        <button
          onClick={verifyPhoneCode}
          className="w-full py-5 text-2xl font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition"
        >
          Verify and Sign In
        </button>

        <button
          onClick={() => setStep('phone')}
          className="w-full py-4 text-xl font-medium text-blue-600 hover:text-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/50 rounded-lg"
        >
          ← Back to Phone Number
        </button>
      </div>
    </div>
  );
}
}