import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { BookOpen, ArrowLeft, Search, Plus, Users, Settings, UserCheck } from 'lucide-react';

export default function AdminClasses() {
  const { profile } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data - replace with actual queries
  const allClasses = [
    {
      id: 1,
      name: 'Computer Science 101',
      code: 'CS101',
      description: 'Introduction to Computer Science',
      createdBy: 'Dr. John Smith',
      createdAt: '2024-01-08T09:00:00Z',
      enrolledStudents: 45,
      assignedTeachers: ['Dr. John Smith', 'Prof. Alice Johnson'],
      status: 'active'
    },
    {
      id: 2,
      name: 'Data Structures and Algorithms',
      code: 'CS201',
      description: 'Advanced data structures and algorithm analysis',
      createdBy: 'Prof. Michael Davis',
      createdAt: '2024-01-10T10:30:00Z',
      enrolledStudents: 38,
      assignedTeachers: ['Prof. Michael Davis'],
      status: 'active'
    },
    {
      id: 3,
      name: 'Web Development',
      code: 'IT302',
      description: 'Full-stack web development with modern frameworks',
      createdBy: 'Dr. Sarah Wilson',
      createdAt: '2024-01-12T14:15:00Z',
      enrolledStudents: 52,
      assignedTeachers: ['Dr. Sarah Wilson', 'Prof. Tom Anderson'],
      status: 'active'
    },
    {
      id: 4,
      name: 'Database Management Systems',
      code: 'CS301',
      description: 'Database design, implementation, and management',
      createdBy: 'Prof. Lisa Garcia',
      createdAt: '2024-01-05T11:20:00Z',
      enrolledStudents: 41,
      assignedTeachers: ['Prof. Lisa Garcia'],
      status: 'active'
    },
    {
      id: 5,
      name: 'Machine Learning Basics',
      code: 'CS401',
      description: 'Introduction to machine learning concepts',
      createdBy: 'Dr. John Smith',
      createdAt: '2024-01-15T16:45:00Z',
      enrolledStudents: 0,
      assignedTeachers: ['Dr. John Smith'],
      status: 'draft'
    },
  ];

  const filteredClasses = allClasses.filter(cls =>
    cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cls.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cls.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      timeZone: 'Asia/Kolkata'
    });
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'active': return 'default';
      case 'draft': return 'secondary';
      case 'archived': return 'outline';
      default: return 'outline';
    }
  };

  const classStats = {
    total: allClasses.length,
    active: allClasses.filter(c => c.status === 'active').length,
    draft: allClasses.filter(c => c.status === 'draft').length,
    totalStudents: allClasses.reduce((sum, c) => sum + c.enrolledStudents, 0),
    totalTeachers: new Set(allClasses.flatMap(c => c.assignedTeachers)).size,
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
                <h1 className="text-xl font-bold">Class Management</h1>
                <p className="text-sm text-muted-foreground">Manage all classes and their assignments</p>
              </div>
            </div>
            <Button disabled>
              <Plus className="w-4 h-4 mr-2" />
              Create Class
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-5 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-0 shadow-soft">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold">{classStats.total}</p>
                <p className="text-sm text-muted-foreground">Total Classes</p>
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
                <p className="text-2xl font-bold text-green-600">{classStats.active}</p>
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
                <p className="text-2xl font-bold text-yellow-600">{classStats.draft}</p>
                <p className="text-sm text-muted-foreground">Draft</p>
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
                <p className="text-2xl font-bold text-blue-600">{classStats.totalStudents}</p>
                <p className="text-sm text-muted-foreground">Total Students</p>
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
                <p className="text-2xl font-bold text-accent">{classStats.totalTeachers}</p>
                <p className="text-sm text-muted-foreground">Assigned Teachers</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mb-6"
        >
          <Card className="border-0 shadow-soft">
            <CardContent className="p-6">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search classes by name, code, or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Classes Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {filteredClasses.map((classItem, index) => (
            <motion.div
              key={classItem.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <Card className="border-0 shadow-soft hover-lift h-full">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle className="text-lg">{classItem.name}</CardTitle>
                        <Badge variant={getStatusBadgeVariant(classItem.status)} className="text-xs">
                          {classItem.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="font-medium text-primary">{classItem.code}</span>
                        <span>Created {formatDate(classItem.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm">{classItem.description}</p>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4 text-blue-500" />
                        <span>{classItem.enrolledStudents} students</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <UserCheck className="w-4 h-4 text-green-500" />
                        <span>{classItem.assignedTeachers.length} teachers</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-medium text-sm mb-2">Assigned Teachers</h5>
                    <div className="flex flex-wrap gap-1">
                      {classItem.assignedTeachers.map((teacher, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {teacher}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t">
                    <Button size="sm" variant="outline" className="flex-1" disabled>
                      <Settings className="w-4 h-4 mr-2" />
                      Edit Class
                    </Button>
                    <Button size="sm" variant="outline" disabled>
                      <Users className="w-4 h-4 mr-2" />
                      Manage
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredClasses.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center py-12"
          >
            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No classes found</h3>
            <p className="text-muted-foreground mb-6">
              {searchTerm 
                ? "No classes match your search criteria."
                : "No classes have been created yet."
              }
            </p>
            <Button disabled>
              <Plus className="w-4 h-4 mr-2" />
              Create First Class
            </Button>
          </motion.div>
        )}

        {/* Feature Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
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
                    Class Management Features
                  </h4>
                  <p className="text-sm text-blue-700 mb-3">
                    Advanced class management features are coming soon:
                  </p>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Create and edit classes</li>
                    <li>• Assign and remove teachers</li>
                    <li>• Manage student enrollments</li>
                    <li>• Set class schedules and deadlines</li>
                    <li>• Export class reports and analytics</li>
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