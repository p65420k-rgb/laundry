import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "./hooks/useAuth";
import { PasskeyModal } from "./components/ui/PasskeyModal";
import { Sidebar } from "./hooks/Sidebar";
import { Header } from "./components/ui/Header";
import { Dashboard } from "./pages/Dashboard";
import { Customers } from "./pages/Customers";
import { Machines } from "./pages/Machines";
import { Orders } from "./pages/Orders";
import { Billing } from "./pages/Billing";
import { BillHistory } from "./pages/BillHistory";
import { Settings } from "./pages/Settings";

function AppContent() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <PasskeyModal />;
  }

  return (
    <div className="min-h-screen stars data-grid">
      <Sidebar />
      <main className="ml-64 min-h-screen">
        <Header />
        <Switch>
          <Route path="/" component={Dashboard} />
          <Route path="/customers" component={Customers} />
          <Route path="/machines" component={Machines} />
          <Route path="/orders" component={Orders} />
          <Route path="/billing" component={Billing} />
          <Route path="/history" component={BillHistory} />
          <Route path="/settings" component={Settings} />
          <Route component={Dashboard} />
        </Switch>
        
        {/* Footer */}
        <footer className="p-6 text-center border-t border-border bg-card/30 backdrop-blur-xl">
          <p className="text-sm text-muted-foreground glow-text">
            Powered by Futuristic Technology • Secure Billing System v2.0
          </p>
        </footer>
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
