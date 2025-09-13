import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { ThemeProvider } from "@/providers/ThemeProvider";

// Pages
import Landing from "./pages/Landing";
import StudentLogin from "./pages/auth/StudentLogin";
import TeacherLogin from "./pages/auth/TeacherLogin";
import StudentSignup from "./pages/auth/StudentSignup";
import TeacherSignup from "./pages/auth/TeacherSignup";
import AuthCallback from "./pages/auth/AuthCallback";
import AuthVerify from "./pages/auth/AuthVerify";
import AuthReset from "./pages/auth/AuthReset";
import AuthError from "./pages/auth/AuthError";
import Dashboard from "./pages/Dashboard";
import ManageTeams from "./pages/teacher/ManageTeams";
import Teams from "./pages/student/Teams";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminClasses from "./pages/admin/AdminClasses";
import AdminInvites from "./pages/admin/AdminInvites";
import AdminAuditLogs from "./pages/admin/AdminAuditLogs";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login/student" element={<StudentLogin />} />
            <Route path="/login/teacher" element={<TeacherLogin />} />
            <Route path="/signup/student" element={<StudentSignup />} />
            <Route path="/signup/teacher" element={<TeacherSignup />} />
            
            {/* Auth callback routes */}
            <Route path="/auth/callback" element={<AuthCallback />} />
            <Route path="/auth/verify" element={<AuthVerify />} />
            <Route path="/auth/reset" element={<AuthReset />} />
            <Route path="/auth/error" element={<AuthError />} />
            
            {/* Protected routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            
            {/* Teacher routes */}
            <Route path="/manage-teams" element={
              <ProtectedRoute requiredRole="teacher">
                <ManageTeams />
              </ProtectedRoute>
            } />
            
            {/* Student routes */}
            <Route path="/teams" element={
              <ProtectedRoute requiredRole="student">
                <Teams />
              </ProtectedRoute>
            } />
            
            {/* Admin routes */}
            <Route path="/admin/users" element={
              <ProtectedRoute requiredRole="admin">
                <AdminUsers />
              </ProtectedRoute>
            } />
            <Route path="/admin/classes" element={
              <ProtectedRoute requiredRole="admin">
                <AdminClasses />
              </ProtectedRoute>
            } />
            <Route path="/admin/invites" element={
              <ProtectedRoute requiredRole="admin">
                <AdminInvites />
              </ProtectedRoute>
            } />
            <Route path="/admin/audit-logs" element={
              <ProtectedRoute requiredRole="admin">
                <AdminAuditLogs />
              </ProtectedRoute>
            } />
            
            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
