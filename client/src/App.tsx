import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/use-auth";
import { ProtectedRoute } from "./lib/protected-route";
import NotFound from "@/pages/not-found";
import AuthPage from "@/pages/auth-page";
import Dashboard from "@/pages/dashboard";
import LandingPage from "@/pages/landing";
import DemoRequestPage from "@/pages/demo-request";
import NepalStudents from "@/pages/nepal-students";
import Students from "@/pages/students";
import Universities from "@/pages/universities";
import Applications from "@/pages/applications";
import Documents from "@/pages/documents";
import Visas from "@/pages/visas";
import Analytics from "@/pages/analytics";
import Reports from "@/pages/reports";
import KnowledgeBase from "@/pages/knowledge-base";
import TimeTracking from "@/pages/time-tracking";
import { AIAutomationPage } from "@/pages/ai-automation";
import { CommunicationPage } from "@/pages/communication";
import LeadsPage from "@/pages/leads";
import MobileDashboard from "@/pages/mobile-dashboard";
import WorkflowDashboard from "@/pages/workflow-dashboard";
import CounselingPage from "@/pages/counseling";
import CounseledStudents from "@/pages/counseled-students";

function Router() {
  return (
    <Switch>
      <ProtectedRoute path="/dashboard" component={Dashboard} />
      <ProtectedRoute path="/students" component={NepalStudents} />
      <ProtectedRoute path="/universities" component={Universities} />
      <ProtectedRoute path="/applications" component={Applications} />
      <ProtectedRoute path="/documents" component={Documents} />
      <ProtectedRoute path="/visas" component={Visas} />
      <ProtectedRoute path="/time-tracking" component={TimeTracking} />
      <ProtectedRoute path="/analytics" component={Analytics} />
      <ProtectedRoute path="/reports" component={Reports} />
      <ProtectedRoute path="/knowledge-base" component={KnowledgeBase} />
      <ProtectedRoute path="/ai-automation" component={AIAutomationPage} />
      <ProtectedRoute path="/communication" component={CommunicationPage} />
      <ProtectedRoute path="/leads" component={LeadsPage} />
      <ProtectedRoute path="/mobile-dashboard" component={MobileDashboard} />
      <ProtectedRoute path="/workflow" component={WorkflowDashboard} />
      <ProtectedRoute path="/counseling" component={CounselingPage} />
      <ProtectedRoute path="/counseled-students" component={CounseledStudents} />
      <Route path="/auth" component={AuthPage} />
      <Route path="/demo" component={DemoRequestPage} />
      <Route path="/" component={LandingPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
