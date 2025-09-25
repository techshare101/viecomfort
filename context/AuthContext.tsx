"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { type User } from 'firebase/auth';
import {
  onAuthStateChange,
  getCurrentUserProfile,
  type UserProfile,
} from '@/lib/firebase/auth';
import { useVoice } from './VoiceContext';

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  error: Error | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const { speak } = useVoice();

  useEffect(() => {
    const unsubscribe = onAuthStateChange(async (user) => {
      setUser(user);
      setLoading(true);
      
      try {
        if (user) {
          const profile = await getCurrentUserProfile();
          setUserProfile(profile);
          speak(`Welcome back${profile?.displayName ? `, ${profile.displayName}` : ''}`, 'low');

          // Apply user preferences
          if (profile?.preferences) {
            document.documentElement.style.fontSize = `${profile.preferences.textSize * 100}%`;
            if (profile.preferences.highContrast) {
              document.documentElement.classList.add('high-contrast');
            }
          }
        } else {
          setUserProfile(null);
        }
      } catch (err) {
        setError(err as Error);
        speak('There was an error loading your profile', 'high');
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [speak]);

  return (
    <AuthContext.Provider
      value={{
        user,
        userProfile,
        loading,
        error,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}