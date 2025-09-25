import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

const firebaseConfig = {
  // Replace with your Firebase config
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export interface ScamReport {
  userId: string;
  description: string;
  type: 'voice' | 'text';
  audioUrl?: string;
  status: 'pending' | 'reviewing' | 'resolved';
  notifyFamily: boolean;
  familyEmail?: string;
  requestFollowup: boolean;
  followupDate?: Date;
  createdAt: Date;
}

export async function submitScamReport(report: Omit<ScamReport, 'createdAt'>) {
  try {
    const docRef = await addDoc(collection(db, 'scam_reports'), {
      ...report,
      createdAt: serverTimestamp(),
    });
    
    // If family notifications are enabled, send email
    if (report.notifyFamily && report.familyEmail) {
      // In production, you would implement email sending here
      console.log('Notifying family member:', report.familyEmail);
    }

    // If follow-up requested, create support request
    if (report.requestFollowup && report.followupDate) {
      await addDoc(collection(db, 'support_requests'), {
        userId: report.userId,
        type: 'scam_followup',
        scheduledFor: report.followupDate,
        status: 'pending',
        createdAt: serverTimestamp(),
      });
    }

    return docRef.id;
  } catch (error) {
    console.error('Error submitting scam report:', error);
    throw error;
  }
}

export interface SupportRequest {
  userId: string;
  type: 'call' | 'video' | 'scam_followup';
  scheduledFor: Date;
  preferences: {
    reminder: boolean;
    extraTime: boolean;
  };
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: Date;
}

export async function submitSupportRequest(request: Omit<SupportRequest, 'createdAt'>) {
  try {
    const docRef = await addDoc(collection(db, 'support_requests'), {
      ...request,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error submitting support request:', error);
    throw error;
  }
}