import { motion } from 'framer-motion';
import { useSearchParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { XCircle, ArrowLeft, RefreshCw } from 'lucide-react';

export default function AuthError() {
  const [searchParams] = useSearchParams();
  const error = searchParams.get('error') || 'Unknown error';
  const errorDescription = searchParams.get('error_description') || 'An unexpected error occurred during authentication.';

  const getErrorMessage = (error: string) => {
    switch (error.toLowerCase()) {
      case 'access_denied':
        return 'Access was denied. You may have cancelled the authentication process.';
      case 'invalid_request':
        return 'The authentication request was invalid. Please try again.';
      case 'unauthorized_client':
        return 'The authentication client is not authorized.';
      case 'unsupported_response_type':
        return 'The response type is not supported.';
      case 'invalid_scope':
        return 'The requested scope is invalid.';
      case 'server_error':
        return 'A server error occurred. Please try again later.';
      case 'temporarily_unavailable':
        return 'The service is temporarily unavailable. Please try again later.';
      default:
        return errorDescription;
    }
  };

  const getSolution = (error: string) => {
    switch (error.toLowerCase()) {
      case 'access_denied':
        return 'Try logging in again and make sure to complete the authentication process.';
      case 'invalid_request':
        return 'Clear your browser cache and try again, or use a different browser.';
      case 'server_error':
      case 'temporarily_unavailable':
        return 'Please wait a few minutes and try again. If the problem persists, contact support.';
      default:
        return 'Try logging in again. If the problem continues, please contact support.';
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-medium border-0 text-center">
          <CardHeader className="pb-6">
            <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <XCircle className="w-8 h-8 text-red-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-red-600">
              Authentication Error
            </CardTitle>
            <p className="text-muted-foreground">
              We encountered an issue during the authentication process.
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-left">
              <h4 className="font-medium text-red-900 mb-2">What happened:</h4>
              <p className="text-sm text-red-700 mb-3">
                {getErrorMessage(error)}
              </p>
              <h4 className="font-medium text-red-900 mb-2">What you can do:</h4>
              <p className="text-sm text-red-700">
                {getSolution(error)}
              </p>
            </div>
            
            <div className="space-y-2">
              <Button asChild className="w-full">
                <Link to="/login/student">
                  Try Student Login
                </Link>
              </Button>
              
              <Button variant="outline" asChild className="w-full">
                <Link to="/login/teacher">
                  Try Teacher Login
                </Link>
              </Button>
              
              <Button
                variant="ghost"
                onClick={() => window.location.reload()}
                className="w-full flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh Page
              </Button>
            </div>
            
            <div className="pt-4 border-t">
              <Button variant="ghost" asChild className="w-full">
                <Link to="/" className="flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Home
                </Link>
              </Button>
            </div>
            
            {process.env.NODE_ENV === 'development' && (
              <details className="text-left">
                <summary className="text-sm text-muted-foreground cursor-pointer">
                  Debug Information
                </summary>
                <div className="mt-2 p-3 bg-muted rounded text-xs font-mono">
                  <p><strong>Error:</strong> {error}</p>
                  <p><strong>Description:</strong> {errorDescription}</p>
                  <p><strong>URL:</strong> {window.location.href}</p>
                </div>
              </details>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}