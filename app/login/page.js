'use client';
import { ADMIN_EMAIL } from '@/lib/firebase';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import SiteShell from '@/components/SiteShell';
import { useAuth } from '@/lib/AuthContext';
import { Heart, Flower2, Sparkles, Mail, Lock } from 'lucide-react';
import { generateOTP, storeOTP, verifyOTP, sendOTPEmail } from '@/lib/otp';

export default function LoginPage() {
  const { login, adminLogin } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState('email'); // 'email', 'otp', or 'password'
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [generatedOTP, setGeneratedOTP] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendOTP = async () => {
    setError('');
    setSuccess('');
    const email = identifier.trim();
    
    if (!email) {
      setError('Please enter your email address.');
      return;
    }
    
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    
    setLoading(true);
    
    try {
      // Generate OTP
      const newOTP = generateOTP();
      setGeneratedOTP(newOTP);
      
      // Store OTP in Firestore
      const storeResult = await storeOTP(email, newOTP);
      if (!storeResult.success) {
        throw new Error(storeResult.error);
      }
      
      // Send OTP email
      const sendResult = await sendOTPEmail(email, newOTP);
      
      if (sendResult.demo) {
        setSuccess(`OTP sent! (Demo mode: ${newOTP})`);
      } else {
        setSuccess('OTP sent to your email! Please check your inbox.');
      }
      
      setStep('otp');
    } catch (error) {
      console.error('Error sending OTP:', error);
      setError('Failed to send OTP. Please try again.');
    }
    
    setLoading(false);
  };

  const handleVerifyOTP = async () => {
    setError('');
    const email = identifier.trim();
    
    if (!otp || otp.length !== 6) {
      setError('Please enter the 6-digit OTP.');
      return;
    }
    
    setLoading(true);
    
    try {
      const result = await verifyOTP(email, otp);
      
      if (!result.success) {
        setError(result.error || 'Invalid OTP');
        setLoading(false);
        return;
      }
      
      // OTP verified, proceed to password
      setSuccess('OTP verified! ✓');
      setTimeout(() => {
        setStep('password');
      }, 500);
    } catch (error) {
      console.error('Error verifying OTP:', error);
      setError('Failed to verify OTP. Please try again.');
    }
    
    setLoading(false);
  };

  const handleLogin = async () => {
    setError('');
    setLoading(true);
    const id = identifier.trim();
    
    if (!password) {
      setError('Please enter your password.');
      setLoading(false);
      return;
    }
    
    try {
      console.log('Entered ID:', id);
      console.log('ADMIN_EMAIL:', ADMIN_EMAIL);
      console.log('Match:', id === ADMIN_EMAIL);
    
      if (id === ADMIN_EMAIL) {
        await adminLogin(id, password);
      } else {
        await login(id, password);
      }
    
      router.push('/');
    } catch (e) {
      console.log('LOGIN ERROR');
      console.log('Code:', e.code);
      console.log('Message:', e.message);
    
      const code = e?.code || '';
      if (code === 'auth/user-not-found') {
        setError('No account found. Please register first.');
      } else if (code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
        setError('Incorrect password. Please try again.');
      } else {
        setError('Login failed. Please try again.');
      }
    }
    
    setLoading(false);
  };

  const decorations = [
    { Icon: Heart, x: '10%', y: '15%', delay: 0, size: 30, color: '#ff6eb4' },
    { Icon: Flower2, x: '85%', y: '20%', delay: 0.5, size: 35, color: '#ffc0e0' },
    { Icon: Sparkles, x: '15%', y: '75%', delay: 1, size: 25, color: '#ff6eb4' },
    { Icon: Heart, x: '90%', y: '70%', delay: 1.5, size: 28, color: '#ffb6d9' },
    { Icon: Flower2, x: '5%', y: '50%', delay: 0.8, size: 32, color: '#ff8cc5' },
    { Icon: Heart, x: '50%', y: '10%', delay: 1.2, size: 26, color: '#ffd0e8' },
    { Icon: Sparkles, x: '80%', y: '45%', delay: 0.3, size: 30, color: '#ff9ed1' },
    { Icon: Flower2, x: '20%', y: '90%', delay: 1.8, size: 34, color: '#ffaad8' },
  ];

  return (
    <SiteShell>
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #fdf0f6 0%, #ffe4f0 50%, #ffd0e8 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', position: 'relative', overflow: 'hidden' }}>
        
        {decorations.map((deco, idx) => (
          <motion.div
            key={idx}
            style={{ position: 'absolute', left: deco.x, top: deco.y, opacity: 0.15, pointerEvents: 'none' }}
            initial={{ scale: 0, rotate: 0, opacity: 0 }}
            animate={{ 
              scale: [0, 1.2, 1],
              rotate: [0, 360],
              opacity: [0, 0.15, 0.15],
              y: [0, -20, 0]
            }}
            transition={{ 
              duration: 3,
              delay: deco.delay,
              repeat: Infinity,
              repeatDelay: 2
            }}
          >
            <deco.Icon size={deco.size} color={deco.color} fill={deco.color} />
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ width: '100%', maxWidth: 440, position: 'relative', zIndex: 10 }}
        >
          <div style={{ background: 'rgba(255, 255, 255, 0.95)', borderRadius: 20, padding: '40px 32px', boxShadow: '0 10px 40px rgba(255, 110, 180, 0.2)', border: '1px solid rgba(255, 110, 180, 0.2)', backdropFilter: 'blur(10px)' }}>
            
            {/* Step Indicator */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 24 }}>
              {['email', 'otp', 'password'].map((s, idx) => (
                <div 
                  key={s}
                  style={{ 
                    width: step === s ? 40 : 8, 
                    height: 8, 
                    borderRadius: 4, 
                    background: ['email', 'otp', 'password'].indexOf(step) >= idx ? '#ff6eb4' : '#e0e0e0',
                    transition: 'all 0.3s ease'
                  }} 
                />
              ))}
            </div>

            <h1 className="font-display" style={{ fontSize: 32, fontWeight: 600, color: '#1a1a1a', textAlign: 'center', marginBottom: 8 }}>Welcome Back</h1>
            <p className="font-body" style={{ fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 32 }}>Secure login with email verification</p>

            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  style={{ padding: 14, background: '#ffebee', color: '#c62828', borderRadius: 8, marginBottom: 20, fontSize: 13 }}
                >
                  {error}
                </motion.div>
              )}
              
              {success && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  style={{ padding: 14, background: '#e8f5e9', color: '#2e7d32', borderRadius: 8, marginBottom: 20, fontSize: 13 }}
                >
                  {success}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Step 1: Email */}
            {step === 'email' && (
              <motion.div
                key="email-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div style={{ marginBottom: 24 }}>
                  <label className="font-body" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, color: '#333', marginBottom: 8 }}>
                    <Mail size={16} color="#ff6eb4" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="your@email.com"
                    style={{ width: '100%', padding: '14px 16px', border: '2px solid #ffe4f0', borderRadius: 10, fontSize: 14, outline: 'none', transition: 'all 0.2s' }}
                    onFocus={(e) => e.target.style.borderColor = '#ff6eb4'}
                    onBlur={(e) => e.target.style.borderColor = '#ffe4f0'}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendOTP()}
                  />
                </div>

                <button
                  onClick={handleSendOTP}
                  disabled={loading}
                  className="font-body"
                  style={{ width: '100%', padding: '16px', background: loading ? '#ccc' : 'linear-gradient(135deg, #ff6eb4 0%, #c2185b 100%)', color: '#fff', border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', letterSpacing: '0.05em', textTransform: 'uppercase', transition: 'transform 0.2s' }}
                  onMouseEnter={(e) => !loading && (e.currentTarget.style.transform = 'translateY(-2px)')}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  {loading ? 'Sending...' : 'Send OTP'}
                </button>
              </motion.div>
            )}

            {/* Step 2: OTP */}
            {step === 'otp' && (
              <motion.div
                key="otp-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div style={{ marginBottom: 24 }}>
                  <label className="font-body" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, color: '#333', marginBottom: 8 }}>
                    <Mail size={16} color="#ff6eb4" />
                    Enter 6-Digit OTP
                  </label>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="000000"
                    maxLength={6}
                    style={{ width: '100%', padding: '14px 16px', border: '2px solid #ffe4f0', borderRadius: 10, fontSize: 24, outline: 'none', transition: 'all 0.2s', textAlign: 'center', letterSpacing: '0.5em' }}
                    onFocus={(e) => e.target.style.borderColor = '#ff6eb4'}
                    onBlur={(e) => e.target.style.borderColor = '#ffe4f0'}
                    onKeyPress={(e) => e.key === 'Enter' && handleVerifyOTP()}
                  />
                  <p className="font-body" style={{ fontSize: 12, color: '#999', marginTop: 8, textAlign: 'center' }}>Check your email for the OTP</p>
                </div>

                <button
                  onClick={handleVerifyOTP}
                  disabled={loading || otp.length !== 6}
                  className="font-body"
                  style={{ width: '100%', padding: '16px', background: (loading || otp.length !== 6) ? '#ccc' : 'linear-gradient(135deg, #ff6eb4 0%, #c2185b 100%)', color: '#fff', border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: (loading || otp.length !== 6) ? 'not-allowed' : 'pointer', letterSpacing: '0.05em', textTransform: 'uppercase', transition: 'transform 0.2s', marginBottom: 12 }}
                  onMouseEnter={(e) => (!loading && otp.length === 6) && (e.currentTarget.style.transform = 'translateY(-2px)')}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  {loading ? 'Verifying...' : 'Verify OTP'}
                </button>
                
                <button
                  onClick={() => { setStep('email'); setOtp(''); setError(''); setSuccess(''); }}
                  className="font-body"
                  style={{ width: '100%', padding: '12px', background: 'transparent', color: '#ff6eb4', border: '1px solid #ff6eb4', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}
                >
                  Change Email
                </button>
              </motion.div>
            )}

            {/* Step 3: Password */}
            {step === 'password' && (
              <motion.div
                key="password-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div style={{ marginBottom: 24 }}>
                  <label className="font-body" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 600, color: '#333', marginBottom: 8 }}>
                    <Lock size={16} color="#ff6eb4" />
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    style={{ width: '100%', padding: '14px 16px', border: '2px solid #ffe4f0', borderRadius: 10, fontSize: 14, outline: 'none', transition: 'all 0.2s' }}
                    onFocus={(e) => e.target.style.borderColor = '#ff6eb4'}
                    onBlur={(e) => e.target.style.borderColor = '#ffe4f0'}
                    onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  />
                </div>

                <button
                  onClick={handleLogin}
                  disabled={loading}
                  className="font-body"
                  style={{ width: '100%', padding: '16px', background: loading ? '#ccc' : 'linear-gradient(135deg, #ff6eb4 0%, #c2185b 100%)', color: '#fff', border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', letterSpacing: '0.05em', textTransform: 'uppercase', transition: 'transform 0.2s' }}
                  onMouseEnter={(e) => !loading && (e.currentTarget.style.transform = 'translateY(-2px)')}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  {loading ? 'Signing in...' : 'Sign In'}
                </button>
              </motion.div>
            )}

            <div style={{ marginTop: 20, textAlign: 'center' }}>
              <span className="font-body" style={{ fontSize: 13, color: '#666' }}>Don't have an account?{' '}</span>
              <Link href="/register" className="font-body" style={{ fontSize: 13, color: '#ff6eb4', fontWeight: 600, textDecoration: 'none' }}>Register Free</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </SiteShell>
  );
}
