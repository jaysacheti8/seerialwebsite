// OTP Management
import { collection, doc, setDoc, getDoc, deleteDoc } from 'firebase/firestore';
import { db } from './firebase';

// Generate 6-digit OTP
export function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Store OTP in Firestore (expires in 10 minutes)
export async function storeOTP(email, otp) {
  try {
    const otpRef = doc(db, 'otps', email.toLowerCase());
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
    
    await setDoc(otpRef, {
      otp,
      email: email.toLowerCase(),
      expiresAt,
      createdAt: new Date()
    });
    
    return { success: true };
  } catch (error) {
    console.error('Error storing OTP:', error);
    return { success: false, error: error.message };
  }
}

// Verify OTP
export async function verifyOTP(email, otp) {
  try {
    const otpRef = doc(db, 'otps', email.toLowerCase());
    const otpDoc = await getDoc(otpRef);
    
    if (!otpDoc.exists()) {
      return { success: false, error: 'OTP not found or expired' };
    }
    
    const data = otpDoc.data();
    const now = new Date();
    
    // Check if expired
    if (data.expiresAt.toDate() < now) {
      await deleteDoc(otpRef);
      return { success: false, error: 'OTP has expired' };
    }
    
    // Check if OTP matches
    if (data.otp !== otp) {
      return { success: false, error: 'Invalid OTP' };
    }
    
    // OTP is valid, delete it
    await deleteDoc(otpRef);
    return { success: true };
  } catch (error) {
    console.error('Error verifying OTP:', error);
    return { success: false, error: error.message };
  }
}

// Send OTP Email (uses client-side API call)
export async function sendOTPEmail(email, otp) {
  try {
    // For now, we'll just log it. In production, you'd call your email API
    console.log(`📧 OTP for ${email}: ${otp}`);
    
    // Call your backend API to send email
    const response = await fetch('/api/send-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp })
    });
    
    if (!response.ok) {
      throw new Error('Failed to send OTP email');
    }
    
    return { success: true };
  } catch (error) {
    console.error('Error sending OTP:', error);
    // For demo purposes, still return success so users can see the OTP in console
    console.log('⚠️ Email service not configured. OTP:', otp);
    return { success: true, demo: true };
  }
}
