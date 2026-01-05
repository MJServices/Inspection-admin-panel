'use client';

import { useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { useRouter } from 'next/navigation';

type LoginState = 'idle' | 'loading' | 'error';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [state, setState] = useState<LoginState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();

  const supabase = createClient();

  const handleSignIn = async () => {
    if (!email || !password) return;

    setState('loading');
    setErrorMessage('');

    const { data: { user }, error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      console.error('Error signing in:', signInError);
      setState('error');
      setErrorMessage(signInError.message);
      return;
    }

    if (user) {
      // 2. Super Admin Bypass (Requested by User)
      if (user.email === 'mjdev000@gmail.com') {
        router.push('/dashboard');
        return;
      }

      // 3. Check User Role in public.users table
      const { data: profile, error: profileError } = await supabase
        .from('users')
        .select('role')
        .eq('id', user.id)
        .single();


      if (profileError) {
        console.error('Error fetching profile:', profileError);
        await supabase.auth.signOut();
        setState('error');
        setErrorMessage('Failed to verify user permissions.');
        return;
      }

      if (profile?.role !== 'admin') {
        await supabase.auth.signOut();
        setState('error');
        setErrorMessage('Access denied. Admin privileges required.');
        return;
      }

      router.push('/dashboard');
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#101922] relative flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* Main Content Container */}
      <div className="flex flex-col items-center w-full max-w-md">
        {/* KEYPERION SCAN Logo */}
        <div className="mb-6 sm:mb-8">
          <span className="font-inter text-[24px] sm:text-[28px] font-semibold leading-[32px] sm:leading-[36px] tracking-[-0.02em] text-[#FCFCFC]">
            KEYPERION SCAN
          </span>
        </div>

        {/* Welcome Title */}
        <h1 className="font-inter text-[32px] sm:text-[40px] lg:text-[48px] font-semibold text-[#EEEEEE] text-center mb-3 sm:mb-4">
          Admin Portal
        </h1>

        {/* Subtitle */}
        <p className="font-inter text-[16px] sm:text-[20px] lg:text-[24px] font-medium text-[#8A8A91] text-center mb-8 sm:mb-12 max-w-[90%] sm:max-w-[600px] leading-relaxed px-4">
          Restricted access. Please sign in with admin credentials.
        </p>

        {/* Error Message */}
        {state === 'error' && (
          <div className="w-full max-w-[350px] sm:max-w-[400px] mb-4 p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-500 text-sm text-center">
            {errorMessage}
          </div>
        )}

        {/* Email Input */}
        <div className="w-full max-w-[350px] sm:max-w-[400px] mb-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-[45px] sm:h-[50px] bg-[#1B2734] rounded-[8px] px-3 sm:px-4 font-inter text-[14px] text-[#EEEEEE] placeholder-[#8A8A91] border-none outline-none focus:ring-1 focus:ring-[#1D61E7]"
            placeholder="Admin Email"
            onKeyDown={(e) => e.key === 'Enter' && handleSignIn()}
          />
        </div>

        {/* Password Input */}
        <div className="w-full max-w-[350px] sm:max-w-[400px] mb-6">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full h-[45px] sm:h-[50px] bg-[#1B2734] rounded-[8px] px-3 sm:px-4 font-inter text-[14px] text-[#EEEEEE] placeholder-[#8A8A91] border-none outline-none focus:ring-1 focus:ring-[#1D61E7]"
            placeholder="Password"
            onKeyDown={(e) => e.key === 'Enter' && handleSignIn()}
          />
        </div>

        {/* Sign In Button */}
        <button
          onClick={handleSignIn}
          disabled={state === 'loading' || !email || !password}
          className={`w-full max-w-[350px] sm:max-w-[400px] h-[45px] sm:h-[50px] rounded-[25px] font-inter text-[14px] sm:text-[16px] font-medium transition-colors
            ${state === 'loading' || !email || !password
              ? 'bg-[#EDF1F3] text-[#ACB5BB] cursor-not-allowed'
              : 'bg-[#1D61E7] text-[#FFFFFF] hover:bg-[#1557D6]'
            }`}
        >
          {state === 'loading' ? 'Verifying...' : 'Sign In'}
        </button>
      </div>
    </div>
  );
}