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
import Students from "@/pages/clients";
import Programs from "@/pages/projects";
import Analytics from "@/pages/analytics";
import Reports from "@/pages/reports";
import KnowledgeBase from "@/pages/knowledge-base";
import TimeTracking from "@/pages/time-tracking";

function Router() {
  return (
    <Switch>
      <ProtectedRoute path="/" component={Dashboard} />
      <ProtectedRoute path="/clients" component={Students} />
      <ProtectedRoute path="/projects" component={Programs} />
      <ProtectedRoute path="/time-tracking" component={TimeTracking} />
      <ProtectedRoute path="/analytics" component={Analytics} />
      <ProtectedRoute path="/reports" component={Reports} />
      <ProtectedRoute path="/knowledge-base" component={KnowledgeBase} />
      <Route path="/auth" component={AuthPage} />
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
