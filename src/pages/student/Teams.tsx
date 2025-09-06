import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { Users, ArrowLeft, Upload, Download, Calendar, FileText } from 'lucide-react';

export default function Teams() {
  const { profile } = useAuth();

  // Mock data - replace with actual queries
  const myTeams = [
    {
      id: 1,
      name: 'Team Alpha',
      className: 'Computer Science 101',
      classCode: 'CS101',
      isRepresentative: true,
      members: [
        { id: 1, name: 'John Doe (You)', isRepresentative: true },
        { id: 2, name: 'Jane Smith', isRepresentative: false },
        { id: 3, name: 'Bob Wilson', isRepresentative: false },
      ],
      submissions: [
        { id: 1, fileName: 'project-phase1.pdf', uploadedAt: '2024-01-15T10:30:00Z', uploadedBy: 'John Doe' },
        { id: 2, fileName: 'presentation.pptx', uploadedAt: '2024-01-10T14:20:00Z', uploadedBy: 'John Doe' },
      ]
    },
    {
      id: 2,
      name: 'Frontend Squad',
      className: 'Web Development',
      classCode: 'IT302',
      isRepresentative: false,
      members: [
        { id: 4, name: 'Sarah Davis', isRepresentative: true },
        { id: 5, name: 'Mike Miller', isRepresentative: false },
        { id: 1, name: 'John Doe (You)', isRepresentative: false },
        { id: 6, name: 'Lisa Garcia', isRepresentative: false },
      ],
      submissions: [
        { id: 3, fileName: 'website-mockup.zip', uploadedAt: '2024-01-12T16:45:00Z', uploadedBy: 'Sarah Davis' },
      ]
    },
  ];

  const [selectedTeam, setSelectedTeam] = useState<number | null>(myTeams[0]?.id || null);
  const currentTeam = myTeams.find(team => team.id === selectedTeam);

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
                <h1 className="text-xl font-bold">My Teams</h1>
                <p className="text-sm text-muted-foreground">View your teams and manage submissions</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {myTeams.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center py-12"
          >
            <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No teams found</h3>
            <p className="text-muted-foreground mb-6">
              You're not part of any teams yet. Contact your teacher to be added to a team.
            </p>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Team Selection */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-1"
            >
              <Card className="border-0 shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    My Teams
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {myTeams.map((team) => (
                    <div
                      key={team.id}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                        selectedTeam === team.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                      onClick={() => setSelectedTeam(team.id)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium">{team.name}</h4>
                        {team.isRepresentative && (
                          <Badge variant="default" className="text-xs">
                            Rep
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {team.classCode} • {team.members.length} members
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Team Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-2 space-y-6"
            >
              {currentTeam && (
                <>
                  {/* Team Info */}
                  <Card className="border-0 shadow-soft">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle>{currentTeam.name}</CardTitle>
                          <p className="text-muted-foreground">
                            {currentTeam.className} ({currentTeam.classCode})
  </p>
                        </div>
                        <Badge variant={currentTeam.isRepresentative ? "default" : "secondary"}>
                          {currentTeam.isRepresentative ? "Team Representative" : "Team Member"}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <h4 className="font-medium mb-3">Team Members</h4>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {currentTeam.members.map((member) => (
                          <div
                            key={member.id}
                            className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg"
                          >
                            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                              <span className="text-xs font-medium text-primary">
                                {member.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-sm">{member.name}</p>
                              {member.isRepresentative && (
                                <p className="text-xs text-muted-foreground">Representative</p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Submissions */}
                  <Card className="border-0 shadow-soft">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="w-5 h-5" />
                        Team Submissions
                      </CardTitle>
                      {currentTeam.isRepresentative && (
                        <Button disabled>
                          <Upload className="w-4 h-4 mr-2" />
                          Upload File
                        </Button>
                      )}
                    </CardHeader>
                    <CardContent>
                      {currentTeam.submissions.length > 0 ? (
                        <div className="space-y-3">
                          {currentTeam.submissions.map((submission) => (
                            <div
                              key={submission.id}
                              className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                  <FileText className="w-5 h-5 text-blue-600" />
                                </div>
                                <div>
                                  <p className="font-medium">{submission.fileName}</p>
                                  <p className="text-sm text-muted-foreground">
                                    Uploaded by {submission.uploadedBy} • {formatDate(submission.uploadedAt)}
                                  </p>
                                </div>
                              </div>
                              <Button size="sm" variant="ghost" disabled>
                                <Download className="w-4 h-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                          <p className="text-muted-foreground">
                            No submissions yet.
                          </p>
                          {currentTeam.isRepresentative && (
                            <p className="text-sm text-muted-foreground mt-2">
                              As the team representative, you can upload files for your team.
                            </p>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Representative Notice */}
                  {currentTeam.isRepresentative && (
                    <Card className="border-0 shadow-soft bg-blue-50 border-blue-200">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                            <Upload className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-blue-900 mb-2">
                              Team Representative Privileges
                            </h4>
                            <p className="text-sm text-blue-700 mb-3">
                              As the team representative, you have special permissions:
                            </p>
                            <ul className="text-sm text-blue-700 space-y-1">
                              <li>• Upload submissions on behalf of your team</li>
                              <li>• Manage team files and documents</li>
                              <li>• Communicate with teachers about team matters</li>
                            </ul>
                            <p className="text-xs text-blue-600 mt-3">
                              File upload functionality is coming soon!
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}