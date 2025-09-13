import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { GraduationCap, Users, BookOpen, ArrowRight, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Top Navigation Header */}
      <header className="absolute top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-foreground">Class Team Space</span>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button
                asChild
                variant="outline"
                size="sm"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Link to="/login/student" className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Student Login
                </Link>
              </Button>
              <Button
                asChild
                size="sm"
                className="bg-primary hover:bg-primary-hover shadow-soft"
              >
                <Link to="/login/teacher" className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  Teacher Login
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-gradient text-white pt-24">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="inline-flex items-center justify-center p-2 bg-white/10 rounded-2xl mb-6">
                <GraduationCap className="w-8 h-8 text-accent" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Class Team Space
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
                Streamline team collaboration and submissions for SRMIST students and teachers
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button
                asChild
                size="lg"
                className="bg-white text-primary hover:bg-white/90 shadow-accent min-w-[200px]"
              >
                <Link to="/login/student" className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Student Login
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              
              <Button
                asChild
                size="lg"
                className="bg-white/10 text-white border border-white/30 hover:bg-white hover:text-primary transition-smooth backdrop-blur-sm min-w-[200px]"
              >
                <Link to="/login/teacher" className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Teacher Login
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Built for SRMIST Teams
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Secure, efficient, and designed specifically for academic team collaboration
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover-lift border-0 shadow-soft bg-gradient-card">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Shield className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Secure Access</h3>
                  <p className="text-muted-foreground">
                    SRMIST email authentication ensures only authorized students and teachers can access the platform
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover-lift border-0 shadow-soft bg-gradient-card">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Users className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Team Management</h3>
                  <p className="text-muted-foreground">
                    Teachers can create and manage teams, assign representatives, and track submissions effortlessly
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover-lift border-0 shadow-soft bg-gradient-card">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Zap className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Easy Submissions</h3>
                  <p className="text-muted-foreground">
                    Students can view their teams and representatives can upload submissions with just a few clicks
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join your classmates and teachers on the Class Team Space platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="shadow-medium hover-glow"
              >
                <Link to="/signup/student">
                  Create Student Account
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
              >
                <Link to="/signup/teacher">
                  Create Teacher Account
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-white/80">
            © 2024 Class Team Space. Built for SRMIST community.
          </p>
        </div>
      </footer>
    </div>
  );
}