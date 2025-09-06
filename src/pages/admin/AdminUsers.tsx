import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { Users, ArrowLeft, Search, UserCheck, UserX, Settings, Shield } from 'lucide-react';

export default function AdminUsers() {
  const { profile } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data - replace with actual queries
  const allUsers = [
    {
      id: 1,
      fullName: 'Dr. John Smith',
      email: 'john.smith@srmist.edu.in',
      role: 'teacher',
      status: 'active',
      joinedAt: '2024-01-10T08:00:00Z',
      lastLogin: '2024-01-15T14:30:00Z'
    },
    {
      id: 2,
      fullName: 'Sarah Johnson',
      email: 'sarah.johnson@srmist.edu.in',
      role: 'student',
      status: 'active',
      joinedAt: '2024-01-12T10:15:00Z',
      lastLogin: '2024-01-15T16:45:00Z'
    },
    {
      id: 3,
      fullName: 'Prof. Michael Davis',
      email: 'michael.davis@srmist.edu.in',
      role: 'teacher',
      status: 'active',
      joinedAt: '2024-01-08T09:20:00Z',
      lastLogin: '2024-01-15T11:20:00Z'
    },
    {
      id: 4,
      fullName: 'Admin User',
      email: 'admin@srmist.edu.in',
      role: 'admin',
      status: 'active',
      joinedAt: '2024-01-01T00:00:00Z',
      lastLogin: '2024-01-15T17:00:00Z'
    },
    {
      id: 5,
      fullName: 'Alice Wilson',
      email: 'alice.wilson@srmist.edu.in',
      role: 'student',
      status: 'pending',
      joinedAt: '2024-01-14T13:45:00Z',
      lastLogin: null
    },
    {
      id: 6,
      fullName: 'Bob Anderson',
      email: 'bob.anderson@srmist.edu.in',
      role: 'student',
      status: 'suspended',
      joinedAt: '2024-01-11T15:30:00Z',
      lastLogin: '2024-01-13T10:15:00Z'
    },
  ];

  const filteredUsers = allUsers.filter(user =>
    user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Kolkata'
    });
  };

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case 'admin': return 'destructive';
      case 'teacher': return 'default';
      case 'student': return 'secondary';
      default: return 'outline';
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'active': return 'default';
      case 'pending': return 'secondary';
      case 'suspended': return 'destructive';
      default: return 'outline';
    }
  };

  const userStats = {
    total: allUsers.length,
    active: allUsers.filter(u => u.status === 'active').length,
    pending: allUsers.filter(u => u.status === 'pending').length,
    suspended: allUsers.filter(u => u.status === 'suspended').length,
    teachers: allUsers.filter(u => u.role === 'teacher').length,
    students: allUsers.filter(u => u.role === 'student').length,
    admins: allUsers.filter(u => u.role === 'admin').length,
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
                <h1 className="text-xl font-bold">User Management</h1>
                <p className="text-sm text-muted-foreground">Manage all users in the system</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-0 shadow-soft">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold">{userStats.total}</p>
                <p className="text-sm text-muted-foreground">Total Users</p>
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
                <p className="text-2xl font-bold text-green-600">{userStats.active}</p>
                <p className="text-sm text-muted-foreground">Active</p>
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
                <p className="text-2xl font-bold text-yellow-600">{userStats.pending}</p>
                <p className="text-sm text-muted-foreground">Pending</p>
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
                <p className="text-2xl font-bold text-red-600">{userStats.suspended}</p>
                <p className="text-sm text-muted-foreground">Suspended</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="border-0 shadow-soft">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-red-600">{userStats.admins}</p>
                <p className="text-sm text-muted-foreground">Admins</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Card className="border-0 shadow-soft">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-blue-600">{userStats.teachers}</p>
                <p className="text-sm text-muted-foreground">Teachers</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Card className="border-0 shadow-soft">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-primary">{userStats.students}</p>
                <p className="text-sm text-muted-foreground">Students</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mb-6"
        >
          <Card className="border-0 shadow-soft">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search users by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Users Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Card className="border-0 shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                All Users ({filteredUsers.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredUsers.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        {user.role === 'admin' ? (
                          <Shield className="w-6 h-6 text-red-600" />
                        ) : (
                          <span className="text-sm font-medium text-primary">
                            {user.fullName.split(' ').map(n => n[0]).join('')}
                          </span>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{user.fullName}</h4>
                          <Badge variant={getRoleBadgeVariant(user.role)} className="text-xs">
                            {user.role}
                          </Badge>
                          <Badge variant={getStatusBadgeVariant(user.status)} className="text-xs">
                            {user.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                        <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                          <span>Joined: {formatDate(user.joinedAt)}</span>
                          <span>Last login: {formatDate(user.lastLogin)}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {user.status === 'active' && (
                        <Button size="sm" variant="outline" disabled>
                          <UserX className="w-4 h-4" />
                        </Button>
                      )}
                      {user.status === 'suspended' && (
                        <Button size="sm" variant="outline" disabled>
                          <UserCheck className="w-4 h-4" />
                        </Button>
                      )}
                      <Button size="sm" variant="ghost" disabled>
                        <Settings className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              {filteredUsers.length === 0 && (
                <div className="text-center py-8">
                  <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    No users found matching your search.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Feature Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="mt-8"
        >
          <Card className="border-0 shadow-soft bg-blue-50 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Settings className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-blue-900 mb-2">
                    User Management Features
                  </h4>
                  <p className="text-sm text-blue-700 mb-3">
                    Advanced user management features are coming soon:
                  </p>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Activate/deactivate user accounts</li>
                    <li>• Change user roles and permissions</li>
                    <li>• Send password reset emails</li>
                    <li>• Export user data and reports</li>
                    <li>• Bulk user operations</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}