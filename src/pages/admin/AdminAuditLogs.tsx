import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/contexts/AuthContext';
import { Activity, ArrowLeft, Search, Filter, Download, User, Settings, Upload, Users, BookOpen } from 'lucide-react';

export default function AdminAuditLogs() {
  const { profile } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState('all');

  // Mock data - replace with actual queries
  const auditLogs = [
    {
      id: 1,
      actorId: 'user-123',
      actorName: 'Dr. John Smith',
      action: 'create_team',
      targetTable: 'teams',
      targetId: 'team-456',
      details: { teamName: 'Alpha Squad', className: 'CS101' },
      createdAt: '2024-01-15T14:30:00Z',
      ipAddress: '192.168.1.100'
    },
    {
      id: 2,
      actorId: 'user-789',
      actorName: 'Sarah Johnson',
      action: 'upload_submission',
      targetTable: 'team_submissions',
      targetId: 'submission-321',
      details: { fileName: 'project-report.pdf', teamName: 'Beta Team' },
      createdAt: '2024-01-15T13:45:00Z',
      ipAddress: '192.168.1.101'
    },
    {
      id: 3,
      actorId: 'admin-001',
      actorName: 'Admin User',
      action: 'update_user_role',
      targetTable: 'profiles',
      targetId: 'user-555',
      details: { oldRole: 'student', newRole: 'teacher', targetUser: 'Prof. Wilson' },
      createdAt: '2024-01-15T12:20:00Z',
      ipAddress: '192.168.1.50'
    },
    {
      id: 4,
      actorId: 'user-444',
      actorName: 'Prof. Michael Davis',
      action: 'toggle_representative',
      targetTable: 'team_members',
      targetId: 'member-777',
      details: { teamName: 'Gamma Squad', studentName: 'Alice Brown', isRepresentative: true },
      createdAt: '2024-01-15T11:15:00Z',
      ipAddress: '192.168.1.102'
    },
    {
      id: 5,
      actorId: 'admin-001',
      actorName: 'Admin User',
      action: 'create_class',
      targetTable: 'classes',
      targetId: 'class-888',
      details: { className: 'Advanced Algorithms', classCode: 'CS401' },
      createdAt: '2024-01-15T10:30:00Z',
      ipAddress: '192.168.1.50'
    },
    {
      id: 6,
      actorId: 'user-333',
      actorName: 'Lisa Garcia',
      action: 'add_team_member',
      targetTable: 'team_members',
      targetId: 'member-999',
      details: { teamName: 'Delta Force', studentName: 'Tom Wilson' },
      createdAt: '2024-01-15T09:45:00Z',
      ipAddress: '192.168.1.103'
    },
  ];

  const actionTypes = [
    { value: 'all', label: 'All Actions' },
    { value: 'create_team', label: 'Create Team' },
    { value: 'upload_submission', label: 'Upload Submission' },
    { value: 'update_user_role', label: 'Update User Role' },
    { value: 'toggle_representative', label: 'Toggle Representative' },
    { value: 'create_class', label: 'Create Class' },
    { value: 'add_team_member', label: 'Add Team Member' },
  ];

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = log.actorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         JSON.stringify(log.details).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = actionFilter === 'all' || log.action === actionFilter;
    return matchesSearch && matchesFilter;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZone: 'Asia/Kolkata'
    });
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'create_team': return <Users className="w-4 h-4" />;
      case 'upload_submission': return <Upload className="w-4 h-4" />;
      case 'update_user_role': return <User className="w-4 h-4" />;
      case 'toggle_representative': return <Settings className="w-4 h-4" />;
      case 'create_class': return <BookOpen className="w-4 h-4" />;
      case 'add_team_member': return <Users className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const getActionBadgeVariant = (action: string) => {
    switch (action) {
      case 'create_team':
      case 'create_class': return 'default';
      case 'upload_submission': return 'secondary';
      case 'update_user_role': return 'destructive';
      case 'toggle_representative':
      case 'add_team_member': return 'outline';
      default: return 'secondary';
    }
  };

  const formatActionName = (action: string) => {
    return action.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const logStats = {
    total: auditLogs.length,
    today: auditLogs.filter(log => {
      const today = new Date().toDateString();
      return new Date(log.createdAt).toDateString() === today;
    }).length,
    uniqueActors: new Set(auditLogs.map(log => log.actorId)).size,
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
                <h1 className="text-xl font-bold">Audit Logs</h1>
                <p className="text-sm text-muted-foreground">Track all system activities and changes</p>
              </div>
            </div>
            <Button variant="outline" disabled>
              <Download className="w-4 h-4 mr-2" />
              Export Logs
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-0 shadow-soft">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold">{logStats.total}</p>
                <p className="text-sm text-muted-foreground">Total Activities</p>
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
                <p className="text-2xl font-bold text-green-600">{logStats.today}</p>
                <p className="text-sm text-muted-foreground">Today's Activities</p>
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
                <p className="text-2xl font-bold text-blue-600">{logStats.uniqueActors}</p>
                <p className="text-sm text-muted-foreground">Active Users</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-6"
        >
          <Card className="border-0 shadow-soft">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search by user, action, or details..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={actionFilter} onValueChange={setActionFilter}>
                  <SelectTrigger className="w-full sm:w-[200px]">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {actionTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Audit Logs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="border-0 shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Activity Log ({filteredLogs.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-start gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mt-1">
                      {getActionIcon(log.action)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-sm">{log.actorName}</h4>
                        <Badge variant={getActionBadgeVariant(log.action)} className="text-xs">
                          {formatActionName(log.action)}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-2">
                        {JSON.stringify(log.details, null, 0).replace(/[{}\"]/g, '').replace(/,/g, ', ')}
                      </p>
                      
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>{formatDate(log.createdAt)}</span>
                        <span>IP: {log.ipAddress}</span>
                        <span>Target: {log.targetTable}#{log.targetId}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredLogs.length === 0 && (
                <div className="text-center py-8">
                  <Activity className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    {searchTerm || actionFilter !== 'all' 
                      ? "No activities match your search criteria."
                      : "No audit logs found."
                    }
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Information */}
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
                  <Activity className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-blue-900 mb-2">
                    Audit Log Information
                  </h4>
                  <p className="text-sm text-blue-700 mb-3">
                    The audit log tracks all significant activities in the system for security and compliance:
                  </p>
                  <ul className="text-sm text-blue-700 space-y-1 mb-4">
                    <li>• User authentication and authorization events</li>
                    <li>• Team and class management activities</li>
                    <li>• File uploads and submissions</li>
                    <li>• Role and permission changes</li>
                    <li>• Administrative actions</li>
                  </ul>
                  <p className="text-xs text-blue-600">
                    Logs are retained for 90 days and can be exported for compliance purposes.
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