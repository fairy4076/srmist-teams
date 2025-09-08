import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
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
import { BookOpen, Eye, EyeOff, ArrowLeft, RefreshCw, Shield } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email('Invalid email address').refine(
    (email) => email.endsWith('@srmist.edu.in'),
    'Please use your SRMIST email address'
  ),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function TeacherLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const [currentEmail, setCurrentEmail] = useState('');
  const { signIn, resendEmail, profile } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setIsLoading(true);
    try {
      await signIn(data.email, data.password);
      
      // Profile should now be loaded after signIn completes
      // Get fresh profile data to check role
      const { data: freshProfile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', (await supabase.auth.getUser()).data.user?.id)
        .single();
      
      // Check if user has teacher/admin role
      if (!freshProfile || (freshProfile.role !== 'teacher' && freshProfile.role !== 'admin')) {
        toast({
          title: 'Access Denied',
          description: 'This portal is for teacher and admin accounts only. Please contact an administrator if you need teacher access.',
          variant: 'destructive',
        });
        return;
      }
      
      toast({
        title: 'Welcome back!',
        description: `Successfully signed in to teacher portal as ${freshProfile.role}.`,
      });
      navigate('/dashboard');
    } catch (error: any) {
      console.error('Login error:', error);
      
      if (error.message?.includes('email_not_confirmed') || error.message?.includes('user_repeated_signup')) {
        setNeedsConfirmation(true);
        setCurrentEmail(data.email);
        toast({
          title: 'Email confirmation required',
          description: 'Please check your email and confirm your account.',
          variant: 'destructive',
        });
      } else {
        toast({
          title: 'Login failed',
          description: error.message || 'Invalid email or password. Please try again.',
          variant: 'destructive',
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendConfirmation = async () => {
    if (!currentEmail) return;
    
    setIsLoading(true);
    try {
      await resendEmail(currentEmail);
      toast({
        title: 'Confirmation email sent',
        description: 'Please check your email inbox.',
      });
    } catch (error: any) {
      toast({
        title: 'Failed to send email',
        description: error.message || 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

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
            <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-accent" />
            </div>
            <CardTitle className="text-2xl font-bold">Teacher Login</CardTitle>
            <p className="text-muted-foreground">
              Access your classes and manage teams
            </p>
            <div className="flex items-center justify-center gap-2 mt-2 text-sm text-primary">
              <Shield className="w-4 h-4" />
              <span>Teacher Portal</span>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {needsConfirmation ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-4"
              >
                <p className="text-muted-foreground">
                  Please confirm your email address to continue.
                </p>
                <Button
                  onClick={handleResendConfirmation}
                  disabled={isLoading}
                  className="w-full"
                >
                  {isLoading && <RefreshCw className="w-4 h-4 mr-2 animate-spin" />}
                  Resend Confirmation Email
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => setNeedsConfirmation(false)}
                  className="w-full"
                >
                  Back to Login
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">SRMIST Teacher Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="teachername@srmist.edu.in"
                    {...register('email')}
                    className={errors.email ? 'border-destructive' : ''}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      {...register('password')}
                      className={errors.password ? 'border-destructive pr-10' : 'pr-10'}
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
                  {errors.password && (
                    <p className="text-sm text-destructive">{errors.password.message}</p>
                  )}
                </div>

                <Button type="submit" className="w-full shadow-medium" disabled={isLoading}>
                  {isLoading && <RefreshCw className="w-4 h-4 mr-2 animate-spin" />}
                  Sign In to Teacher Portal
                </Button>
              </form>
            )}

            <div className="space-y-4">
              <div className="text-center">
                <Link
                  to="/auth/reset"
                  className="text-sm text-primary hover:underline"
                >
                  Forgot your password?
                </Link>
              </div>

              <div className="text-center text-sm text-muted-foreground">
                Don't have a teacher account?{' '}
                <Link to="/signup/teacher" className="text-primary hover:underline">
                  Request access here
                </Link>
              </div>

              <div className="text-center">
                <Link
                  to="/login/student"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  Are you a student?
                </Link>
              </div>
            </div>

            <div className="pt-4 border-t">
              <Button variant="ghost" asChild className="w-full">
                <Link to="/" className="flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Home
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}