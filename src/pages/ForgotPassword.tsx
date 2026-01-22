import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, Mail, Lock, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { getMembers, saveMember } from '@/lib/storage';

const ForgotPassword: React.FC = () => {
  const [step, setStep] = useState<'email' | 'reset'>('email');
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Check if email exists
      const members = getMembers();
      const member = members.find(m => m.email === email);

      if (!member) {
        toast({
          title: 'Email not found',
          description: 'No account exists with this email address.',
          variant: 'destructive',
        });
        setIsLoading(false);
        return;
      }

      // In production, you would send an email here
      toast({
        title: 'Email verified!',
        description: 'Please enter your new password.',
      });

      setStep('reset');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword.length < 6) {
      toast({
        title: 'Invalid Password',
        description: 'Password must be at least 6 characters long.',
        variant: 'destructive',
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      toast({
        title: 'Passwords do not match',
        description: 'Please make sure both passwords match.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);

    try {
      const members = getMembers();
      const memberIndex = members.findIndex(m => m.email === email);

      if (memberIndex !== -1) {
        members[memberIndex].password = newPassword;
        saveMember(members[memberIndex]);

        toast({
          title: 'Password Reset Successful!',
          description: 'Your password has been updated. Please login with your new password.',
        });

        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to reset password. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2075&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/85 via-background/80 to-background/85" />
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-glow" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8 animate-fade-in-up">
          <div className="inline-block mb-4">
            <svg width="220" height="80" viewBox="0 0 220 80" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="muscleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="hsl(142, 76%, 50%)" />
                  <stop offset="100%" stopColor="hsl(187, 92%, 55%)" />
                </linearGradient>
              </defs>

              {/* Arm / Muscle Icon */}
              <path d="M25 48
                       C15 35, 25 18, 45 22
                       C58 25, 62 40, 54 48
                       L67 53
                       C75 57, 79 65, 71 70
                       C58 74, 38 70, 30 61
                       Z"
                    fill="url(#muscleGrad)" />

              {/* Text */}
              <text x="85" y="50"
                    fontFamily="Poppins, Arial, sans-serif"
                    fontSize="32"
                    fontWeight="800"
                    fill="url(#muscleGrad)">
                FitPro
              </text>

              {/* Tagline */}
              <text x="87" y="68"
                    fontFamily="Poppins, Arial, sans-serif"
                    fontSize="11"
                    fill="#9CA3AF">
                Transform • Train • Triumph
              </text>
            </svg>
          </div>
          <p className="text-muted-foreground mt-2">Reset Your Password</p>
        </div>

        {/* Reset Password Card */}
        <div className="glass-card p-8 animate-fade-in-up stagger-1">
          <Link
            to="/login"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Login
          </Link>

          <h2 className="font-display font-bold text-2xl mb-2">
            {step === 'email' ? 'Forgot Password?' : 'Set New Password'}
          </h2>
          <p className="text-muted-foreground text-sm mb-6">
            {step === 'email'
              ? 'Enter your email address and we\'ll help you reset your password.'
              : 'Enter your new password below.'}
          </p>

          {step === 'email' ? (
            <form onSubmit={handleEmailSubmit} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-muted-foreground">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 input-dark h-12"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 btn-primary text-lg"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                ) : (
                  'Continue'
                )}
              </Button>
            </form>
          ) : (
            <form onSubmit={handlePasswordReset} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="newPassword" className="text-sm font-medium text-muted-foreground">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="newPassword"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="pl-10 input-dark h-12"
                    placeholder="Enter new password"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="confirmPassword" className="text-sm font-medium text-muted-foreground">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="pl-10 input-dark h-12"
                    placeholder="Confirm new password"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 btn-primary text-lg"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                ) : (
                  'Reset Password'
                )}
              </Button>
            </form>
          )}
        </div>

        <p className="text-center text-muted-foreground text-sm mt-6 animate-fade-in-up stagger-2">
          Powered by FitPro Management System
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
