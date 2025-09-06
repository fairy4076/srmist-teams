import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, RefreshCw } from 'lucide-react';

export default function AuthCallback() {
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('Verifying your account...');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirected = useRef(false);

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const code = searchParams.get('code');
        const type = searchParams.get('type');
        const error = searchParams.get('error');
        const errorDescription = searchParams.get('error_description');

        if (error) {
          setStatus('error');
          setMessage(errorDescription || 'Authentication failed');
          return;
        }

        if (code) {
          setMessage('Exchanging authentication code...');
          const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
          
          if (exchangeError) {
            setStatus('error');
            setMessage(exchangeError.message || 'Failed to authenticate');
            return;
          }
        }

        // Handle different callback types
        switch (type) {
          case 'signup':
            setStatus('success');
            setMessage('Email confirmed successfully! Welcome to Class Team Space.');
            break;
          case 'recovery':
            setStatus('success');
            setMessage('Password reset confirmed. You can now set a new password.');
            setTimeout(() => {
              if (!redirected.current) {
                redirected.current = true;
                navigate('/auth/reset', { replace: true });
              }
            }, 2000);
            return;
          case 'magiclink':
            setStatus('success');
            setMessage('Magic link authentication successful!');
            break;
          case 'email_change':
            setStatus('success');
            setMessage('Email change confirmed successfully!');
            break;
          default:
            setStatus('success');
            setMessage('Authentication successful!');
        }

        // Redirect to dashboard after 2 seconds for success cases
        setTimeout(() => {
          if (!redirected.current) {
            redirected.current = true;
            navigate('/dashboard', { replace: true });
          }
        }, 2000);

      } catch (error: any) {
        console.error('Auth callback error:', error);
        setStatus('error');
        setMessage(error.message || 'An unexpected error occurred');
      }
    };

    handleCallback();
  }, [searchParams, navigate]);

  const handleManualRedirect = () => {
    if (status === 'success') {
      navigate('/dashboard', { replace: true });
    } else {
      navigate('/', { replace: true });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <Card className="max-w-md w-full text-center shadow-medium border-0">
        <CardHeader className="pb-6">
          <div className={`mx-auto w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${
            status === 'loading' ? 'bg-primary/10' :
            status === 'success' ? 'bg-green-100' : 'bg-red-100'
          }`}>
            {status === 'loading' && <RefreshCw className="w-8 h-8 text-primary animate-spin" />}
            {status === 'success' && <CheckCircle className="w-8 h-8 text-green-600" />}
            {status === 'error' && <XCircle className="w-8 h-8 text-red-600" />}
          </div>
          
          <CardTitle className={`text-2xl font-bold ${
            status === 'success' ? 'text-green-600' :
            status === 'error' ? 'text-red-600' : 'text-foreground'
          }`}>
            {status === 'loading' && 'Verifying...'}
            {status === 'success' && 'Success!'}
            {status === 'error' && 'Error'}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <p className="text-muted-foreground">
            {message}
          </p>
          
          {status === 'loading' && (
            <div className="flex justify-center">
              <div className="animate-pulse flex space-x-1">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <div className="w-2 h-2 bg-primary rounded-full animation-delay-200"></div>
                <div className="w-2 h-2 bg-primary rounded-full animation-delay-400"></div>
              </div>
            </div>
          )}
          
          {status !== 'loading' && (
            <div className="space-y-2">
              <Button
                onClick={handleManualRedirect}
                className="w-full"
                variant={status === 'success' ? 'default' : 'outline'}
              >
                {status === 'success' ? 'Continue to Dashboard' : 'Go to Home'}
              </Button>
              
              {status === 'error' && (
                <Button
                  variant="ghost"
                  onClick={() => window.location.reload()}
                  className="w-full"
                >
                  Try Again
                </Button>
              )}
            </div>
          )}
          
          {status !== 'loading' && (
            <p className="text-xs text-muted-foreground">
              {status === 'success' 
                ? 'You will be redirected automatically in a few seconds.'
                : 'If you continue to experience issues, please contact support.'
              }
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}