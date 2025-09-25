"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useVoice } from "@/context/VoiceContext";
import { motion } from 'framer-motion';

export default function AccountPage() {
  const router = useRouter();
  const { user, logOut } = useAuth();
  const { speak } = useVoice();

  const handleLogout = async () => {
    try {
      await logOut();
      speak('Successfully logged out');
      router.push('/');
    } catch (error) {
      speak('Failed to log out. Please try again.', 'high');
      console.error('Logout error:', error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 max-w-4xl mx-auto"
    >
      <h1 className="text-3xl font-bold mb-2">Account Settings</h1>
      <p className="text-lg text-gray-600 mb-8">
        Manage your profile, security, and accessibility preferences.
      </p>

      {!user ? (
        <div className="bg-white p-8 rounded-xl shadow-lg text-center">
          <h2 className="text-2xl font-semibold mb-4">Sign In Required</h2>
          <p className="text-gray-600 mb-6">
            Please sign in to access your account settings and preferences.
          </p>
          <div className="space-x-4">
            <button
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              onClick={() => {
                speak('Navigating to login page');
                router.push("/auth");
              }}
            >
              Log In
            </button>
            <button
              className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              onClick={() => {
                speak('Navigating to sign up page');
                router.push("/auth");
              }}
            >
              Sign Up
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <h2 className="text-2xl font-semibold mb-6">Profile Information</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <p className="text-lg bg-gray-50 p-3 rounded-lg">{user.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Display Name</label>
                <p className="text-lg bg-gray-50 p-3 rounded-lg">{user.displayName || 'Not set'}</p>
              </div>
            </div>
            <button
              className="mt-6 px-4 py-2 text-blue-600 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg transition-colors"
              onClick={() => {
                speak('Opening profile editor');
                // Implement profile editing
              }}
            >
              Edit Profile
            </button>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <h2 className="text-2xl font-semibold mb-6">Security Settings</h2>
            <div className="space-y-4">
              <button
                onClick={() => {
                  speak('Opening password change form');
                  // Implement password change
                }}
                className="w-full md:w-auto px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                Change Password
              </button>
              <button
                onClick={() => {
                  speak('Opening two factor authentication settings');
                  // Implement 2FA settings
                }}
                className="w-full md:w-auto px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors md:ml-4"
              >
                Setup 2FA
              </button>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <h2 className="text-2xl font-semibold mb-6">Subscription</h2>
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <p className="text-lg font-medium">Current Plan: Free</p>
              <p className="text-gray-600">Access basic features and community support.</p>
            </div>
            <button
              onClick={() => {
                speak('Navigating to pricing page');
                router.push('/pricing');
              }}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Upgrade Plan
            </button>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <h2 className="text-2xl font-semibold text-red-600 mb-6">Danger Zone</h2>
            <div className="space-y-4">
              <button
                onClick={handleLogout}
                className="w-full md:w-auto px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Log Out
              </button>
              <button
                onClick={() => {
                  speak('Opening account deletion confirmation');
                  // Implement account deletion
                }}
                className="w-full md:w-auto px-6 py-3 border-2 border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition-colors md:ml-4"
              >
                Delete Account
              </button>
            </div>
          </motion.section>
        </div>
      )}
    </motion.div>
  );
}
