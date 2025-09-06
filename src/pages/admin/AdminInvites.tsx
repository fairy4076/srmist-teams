import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { Mail, ArrowLeft, Plus, Copy, Clock, CheckCircle, XCircle } from 'lucide-react';

export default function AdminInvites() {
  const { profile } = useAuth();

  // Mock data - replace with actual queries
  const invites = [
    {
      id: 1,
      code: 'TEACH-2024-ABC123',
      email: 'new.teacher@srmist.edu.in',
      createdAt: '2024-01-14T10:00:00Z',
      expiresAt: '2024-01-21T10:00:00Z',
      status: 'pending',
      usedBy: null,
      usedAt: null
    },
    {
      id: 2,
      code: 'TEACH-2024-DEF456',
      email: 'prof.wilson@srmist.edu.in',
      createdAt: '2024-01-12T14:30:00Z',
      expiresAt: '2024-01-19T14:30:00Z',
      status: 'used',
      usedBy: 'Prof. Sarah Wilson',
      usedAt: '2024-01-13T09:15:00Z'
    },
    {
      id: 3,
      code: 'TEACH-2024-GHI789',
      email: 'dr.martinez@srmist.edu.in',
      createdAt: '2024-01-10T16:45:00Z',
      expiresAt: '2024-01-17T16:45:00Z',
      status: 'expired',
      usedBy: null,
      usedAt: null
    },
    {
      id: 4,
      code: 'TEACH-2024-JKL012',
      email: 'teach.candidate@srmist.edu.in',
      createdAt: '2024-01-15T11:20:00Z',
      expiresAt: '2024-01-22T11:20:00Z',
      status: 'pending',
      usedBy: null,
      usedAt: null
    },
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Kolkata'
    });
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'pending': return 'secondary';
      case 'used': return 'default';
      case 'expired': return 'destructive';
      default: return 'outline';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'used': return <CheckCircle className="w-4 h-4" />;
      case 'expired': return <XCircle className="w-4 h-4" />;
      default: return <Mail className="w-4 h-4" />;
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  const inviteStats = {
    total: invites.length,
    pending: invites.filter(i => i.status === 'pending').length,
    used: invites.filter(i => i.status === 'used').length,
    expired: invites.filter(i => i.status === 'expired').length,
  };

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-white border-b shadow-soft">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/dashboard" className="flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Dashboard
                </Link>
              </Button>
              <div className="h-6 w-px bg-border" />
              <div>
                <h1 className="text-xl font-bold">Teacher Invites</h1>
                <p className="text-sm text-muted-foreground">Manage teacher invitation codes</p>
              </div>
            </div>
            <Button disabled>
              <Plus className="w-4 h-4 mr-2" />
              Generate Invite
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-0 shadow-soft">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold">{inviteStats.total}</p>
                <p className="text-sm text-muted-foreground">Total Invites</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="border-0 shadow-soft">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-yellow-600">{inviteStats.pending}</p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="border-0 shadow-soft">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-green-600">{inviteStats.used}</p>
                <p className="text-sm text-muted-foreground">Used</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="border-0 shadow-soft">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-red-600">{inviteStats.expired}</p>
                <p className="text-sm text-muted-foreground">Expired</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Invites List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="border-0 shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                All Invites ({invites.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {invites.map((invite) => (
                  <div
                    key={invite.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        {getStatusIcon(invite.status)}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{invite.email}</h4>
                          <Badge variant={getStatusBadgeVariant(invite.status)} className="text-xs">
                            {invite.status}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs bg-muted px-2 py-1 rounded">
                              {invite.code}
                            </span>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-6 w-6 p-0"
                              onClick={() => copyToClipboard(invite.code)}
                            >
                              <Copy className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span>Created: {formatDate(invite.createdAt)}</span>
                          <span>Expires: {formatDate(invite.expiresAt)}</span>
                          {invite.usedAt && (
                            <span>Used: {formatDate(invite.usedAt)} by {invite.usedBy}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {invite.status === 'pending' && (
                        <Button size="sm" variant="outline" disabled>
                          Revoke
                        </Button>
                      )}
                      {invite.status === 'expired' && (
                        <Button size="sm" variant="outline" disabled>
                          Regenerate
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {invites.length === 0 && (
                <div className="text-center py-8">
                  <Mail className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    No teacher invites have been created yet.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8"
        >
          <Card className="border-0 shadow-soft bg-blue-50 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-blue-900 mb-2">
                    How Teacher Invites Work
                  </h4>
                  <p className="text-sm text-blue-700 mb-3">
                    Teacher invite codes allow you to grant teacher access to specific individuals:
                  </p>
                  <ul className="text-sm text-blue-700 space-y-1 mb-4">
                    <li>• Generate invite codes for specific email addresses</li>
                    <li>• Share the code with the intended teacher</li>
                    <li>• They can use the code during signup to get teacher privileges</li>
                    <li>• Codes expire after 7 days for security</li>
                    <li>• Each code can only be used once</li>
                  </ul>
                  <p className="text-xs text-blue-600">
                    Full invite management functionality is coming soon!
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}