import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AuthVerify() {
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
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-green-600">
              Email Verified!
            </CardTitle>
            <p className="text-muted-foreground">
              Your email has been successfully verified.
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <Mail className="w-5 h-5 text-green-600" />
                <span className="font-medium text-green-900">Welcome to Class Team Space!</span>
              </div>
              <p className="text-sm text-green-700">
                You can now access all features of the platform.
              </p>
            </div>
            
            <div className="space-y-2">
              <Button asChild className="w-full shadow-medium">
                <Link to="/dashboard">
                  Go to Dashboard
                </Link>
              </Button>
              
              <Button variant="outline" asChild className="w-full">
                <Link to="/">
                  Back to Home
                </Link>
              </Button>
            </div>
            
            <p className="text-xs text-muted-foreground">
              If you're having trouble, you can always{' '}
              <Link to="/login/student" className="text-primary hover:underline">
                try logging in again
              </Link>
              .
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}