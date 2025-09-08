import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Lock, Eye, EyeOff, RefreshCw, Mail, ArrowLeft } from 'lucide-react';

const resetSchema = z.object({
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const emailSchema = z.object({
  email: z.string().email('Please enter a valid email address').refine(
    (email) => email.endsWith('@srmist.edu.in'),
    'Please use your @srmist.edu.in email address'
  ),
});

type ResetForm = z.infer<typeof resetSchema>;
type EmailForm = z.infer<typeof emailSchema>;

export default function AuthReset() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState<'request' | 'recovery'>('request');
  const [isExchangingCode, setIsExchangingCode] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const { updatePassword, sendPasswordReset, user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const passwordForm = useForm<ResetForm>({
    resolver: zodResolver(resetSchema),
  });

  const emailForm = useForm<EmailForm>({
    resolver: zodResolver(emailSchema),
  });

  // Check for recovery code on mount
  useEffect(() => {
    const handleRecoveryCode = async () => {
      const code = searchParams.get('code');
      const type = searchParams.get('type');
      
      if (code && type === 'recovery') {
        setIsExchangingCode(true);
        try {
          const { error } = await supabase.auth.exchangeCodeForSession(code);
          if (error) {
            toast({
              title: 'Invalid or expired link',
              description: 'This password reset link is no longer valid. Please request a new one.',
              variant: 'destructive',
            });
            setMode('request');
          } else {
            setMode('recovery');
            toast({
              title: 'Ready to set new password',
              description: 'You can now enter your new password below.',
            });
          }
        } catch (error) {
          console.error('Recovery code exchange error:', error);
          toast({
            title: 'Error',
            description: 'Failed to process the reset link. Please request a new one.',
            variant: 'destructive',
          });
          setMode('request');
        } finally {
          setIsExchangingCode(false);
        }
      } else if (user) {
        // User is already authenticated, allow password update
        setMode('recovery');
      } else {
        setMode('request');
      }
    };

    handleRecoveryCode();
  }, [searchParams, user, toast]);

  const onPasswordSubmit = async (data: ResetForm) => {
    setIsLoading(true);
    try {
      await updatePassword(data.password);
      toast({
        title: 'Password updated successfully!',
        description: 'Your password has been changed. You can now use it to sign in.',
      });
      navigate('/dashboard');
    } catch (error: any) {
      console.error('Password reset error:', error);
      toast({
        title: 'Failed to update password',
        description: error.message || 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const onEmailSubmit = async (data: EmailForm) => {
    setIsLoading(true);
    try {
      await sendPasswordReset(data.email);
      setEmailSent(true);
      toast({
        title: 'Password reset email sent!',
        description: 'Check your email for instructions to reset your password.',
      });
    } catch (error: any) {
      console.error('Password reset request error:', error);
      toast({
        title: 'Failed to send reset email',
        description: error.message || 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isExchangingCode) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
        <Card className="max-w-md w-full text-center shadow-medium border-0">
          <CardHeader className="pb-6">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <RefreshCw className="w-8 h-8 text-primary animate-spin" />
            </div>
            <CardTitle className="text-2xl font-bold">Processing Reset Link</CardTitle>
            <p className="text-muted-foreground">
              Please wait while we verify your password reset link...
            </p>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-medium border-0">
          <CardHeader className="text-center pb-6">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              {mode === 'request' ? (
                <Mail className="w-8 h-8 text-primary" />
              ) : (
                <Lock className="w-8 h-8 text-primary" />
              )}
            </div>
            <CardTitle className="text-2xl font-bold">
              {mode === 'request' ? 'Reset Your Password' : 'Set New Password'}
            </CardTitle>
            <p className="text-muted-foreground">
              {mode === 'request' 
                ? 'Enter your email address to receive a password reset link'
                : 'Enter your new password to complete the reset process'
              }
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {mode === 'request' ? (
              <>
                {emailSent ? (
                  <div className="text-center space-y-4">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h4 className="font-medium text-green-900 mb-2">Email Sent!</h4>
                      <p className="text-sm text-green-700">
                        We've sent a password reset link to your email address. 
                        Click the link in the email to continue.
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <Button
                        onClick={() => setEmailSent(false)}
                        variant="outline"
                        className="w-full"
                      >
                        Send Another Email
                      </Button>
                      <Button
                        onClick={() => navigate('/')}
                        variant="ghost"
                        className="w-full"
                      >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Home
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={emailForm.handleSubmit(onEmailSubmit)} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your @srmist.edu.in email"
                        {...emailForm.register('email')}
                        className={emailForm.formState.errors.email ? 'border-destructive' : ''}
                      />
                      {emailForm.formState.errors.email && (
                        <p className="text-sm text-destructive">
                          {emailForm.formState.errors.email.message}
                        </p>
                      )}
                    </div>

                    <Button type="submit" className="w-full shadow-medium" disabled={isLoading}>
                      {isLoading && <RefreshCw className="w-4 h-4 mr-2 animate-spin" />}
                      Send Reset Link
                    </Button>
                    
                    <div className="text-center">
                      <Button
                        type="button"
                        onClick={() => navigate('/')}
                        variant="ghost"
                        className="text-sm"
                      >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Home
                      </Button>
                    </div>
                  </form>
                )}
              </>
            ) : (
              <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="password">New Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your new password"
                      {...passwordForm.register('password')}
                      className={passwordForm.formState.errors.password ? 'border-destructive pr-10' : 'pr-10'}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                  {passwordForm.formState.errors.password && (
                    <p className="text-sm text-destructive">
                      {passwordForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm your new password"
                      {...passwordForm.register('confirmPassword')}
                      className={passwordForm.formState.errors.confirmPassword ? 'border-destructive pr-10' : 'pr-10'}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                  {passwordForm.formState.errors.confirmPassword && (
                    <p className="text-sm text-destructive">
                      {passwordForm.formState.errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                <Button type="submit" className="w-full shadow-medium" disabled={isLoading}>
                  {isLoading && <RefreshCw className="w-4 h-4 mr-2 animate-spin" />}
                  Update Password
                </Button>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-1">Password Requirements:</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• At least 6 characters long</li>
                    <li>• Use a combination of letters and numbers</li>
                    <li>• Avoid common passwords</li>
                  </ul>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}