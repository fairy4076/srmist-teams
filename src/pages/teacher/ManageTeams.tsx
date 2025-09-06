import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { Users, ArrowLeft, Plus, Settings, UserCheck, UserMinus } from 'lucide-react';

export default function ManageTeams() {
  const { profile } = useAuth();

  // Mock data - replace with actual queries
  const classes = [
    { id: 1, name: 'Computer Science 101', code: 'CS101' },
    { id: 2, name: 'Data Structures', code: 'CS201' },
    { id: 3, name: 'Web Development', code: 'IT302' },
  ];

  const teams = [
    {
      id: 1,
      name: 'Team Alpha',
      classId: 1,
      className: 'CS101',
      members: [
        { id: 1, name: 'John Doe', isRepresentative: true },
        { id: 2, name: 'Jane Smith', isRepresentative: false },
        { id: 3, name: 'Bob Wilson', isRepresentative: false },
      ]
    },
    {
      id: 2,
      name: 'Team Beta',
      classId: 1,
      className: 'CS101',
      members: [
        { id: 4, name: 'Alice Johnson', isRepresentative: true },
        { id: 5, name: 'Charlie Brown', isRepresentative: false },
      ]
    },
    {
      id: 3,
      name: 'Frontend Squad',
      classId: 3,
      className: 'IT302',
      members: [
        { id: 6, name: 'Sarah Davis', isRepresentative: true },
        { id: 7, name: 'Mike Miller', isRepresentative: false },
        { id: 8, name: 'Lisa Garcia', isRepresentative: false },
        { id: 9, name: 'Tom Anderson', isRepresentative: false },
      ]
    },
  ];

  const [selectedClass, setSelectedClass] = useState<number | null>(null);

  const filteredTeams = selectedClass 
    ? teams.filter(team => team.classId === selectedClass)
    : teams;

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
                <h1 className="text-xl font-bold">Manage Teams</h1>
                <p className="text-sm text-muted-foreground">Create and manage teams for your classes</p>
              </div>
            </div>
            <Button disabled>
              <Plus className="w-4 h-4 mr-2" />
              Create Team
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Class Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Card className="border-0 shadow-soft">
            <CardHeader>
              <CardTitle>Filter by Class</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Button
                  variant={selectedClass === null ? "default" : "outline"}
                  onClick={() => setSelectedClass(null)}
                  size="sm"
                >
                  All Classes
                </Button>
                {classes.map((classItem) => (
                  <Button
                    key={classItem.id}
                    variant={selectedClass === classItem.id ? "default" : "outline"}
                    onClick={() => setSelectedClass(classItem.id)}
                    size="sm"
                  >
                    {classItem.code}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Teams Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {filteredTeams.map((team, index) => (
            <motion.div
              key={team.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="border-0 shadow-soft hover-lift">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{team.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        Class: {team.className}
                      </p>
                    </div>
                    <Badge variant="secondary">
                      {team.members.length} members
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* Team Members */}
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-muted-foreground">Team Members</h4>
                    {team.members.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            <span className="text-xs font-medium text-primary">
                              {member.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-sm">{member.name}</p>
                            {member.isRepresentative && (
                              <Badge variant="default" className="text-xs mt-1">
                                Representative
                              </Badge>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-1">
                          <Button size="sm" variant="ghost" disabled>
                            {member.isRepresentative ? (
                              <UserMinus className="w-3 h-3" />
                            ) : (
                              <UserCheck className="w-3 h-3" />
                            )}
                          </Button>
                          <Button size="sm" variant="ghost" disabled>
                            <Settings className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2 border-t">
                    <Button size="sm" variant="outline" className="flex-1" disabled>
                      Add Member
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1" disabled>
                      View Submissions
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredTeams.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center py-12"
          >
            <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No teams found</h3>
            <p className="text-muted-foreground mb-6">
              {selectedClass 
                ? "No teams exist for the selected class yet."
                : "You haven't created any teams yet."
              }
            </p>
            <Button disabled>
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Team
            </Button>
          </motion.div>
        )}

        {/* Feature Notice */}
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
                  <Settings className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-blue-900 mb-2">
                    Team Management Features
                  </h4>
                  <p className="text-sm text-blue-700 mb-4">
                    Full team management functionality is coming soon. You'll be able to:
                  </p>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Create and delete teams</li>
                    <li>• Add and remove team members</li>
                    <li>• Assign team representatives</li>
                    <li>• View team submissions</li>
                    <li>• Export team reports</li>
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