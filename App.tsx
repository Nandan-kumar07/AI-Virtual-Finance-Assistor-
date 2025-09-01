import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import NotFound from "./pages/NotFound";
import { DashboardLayout } from "./components/dashboard-layout";
import Transactions from "./pages/transactions";
import Goals from "./pages/goals";
import Assistant from "./pages/assistant";
import IncomePlanner from "./pages/income-planner";
import Help from "./pages/help";
import Settings from "./pages/settings";
import { UserProvider } from "./context/UserContext";
import { ChallengeProvider } from "./context/ChallengeContext";
import Index from "./pages/Index";
import InvestmentsPage from "./pages/investments";
import RetirementPlanner from "./pages/retirement";
import NetWorthTracker from "./pages/net-worth";
import TCAnalyzer from "./pages/tc-analyzer";
import EMITracker from "./pages/emi-tracker";
import CreditScore from "./pages/credit-score";
import TimeTravelPage from "./pages/time-travel";
import Challenges from "./pages/challenges";
import FinancialHealthPage from "./pages/financial-health";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <UserProvider>
      <ChallengeProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/login" element={<Login />} />
              
              {/* Dashboard layout with nested routes */}
              <Route path="/" element={<DashboardLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/transactions" element={<Transactions />} />
                <Route path="/goals" element={<Goals />} />
                <Route path="/assistant" element={<Assistant />} />
                <Route path="/income-planner" element={<IncomePlanner />} />
                <Route path="/help" element={<Help />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/investments" element={<InvestmentsPage />} />
                <Route path="/retirement" element={<RetirementPlanner />} />
                <Route path="/net-worth" element={<NetWorthTracker />} />
                <Route path="/tc-analyzer" element={<TCAnalyzer />} />
                <Route path="/emi-tracker" element={<EMITracker />} />
                <Route path="/credit-score" element={<CreditScore />} />
                <Route path="/time-travel" element={<TimeTravelPage />} />
                <Route path="/challenges" element={<Challenges />} />
                <Route path="/financial-health" element={<FinancialHealthPage />} />
              </Route>
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </ChallengeProvider>
    </UserProvider>
  </QueryClientProvider>
);

export default App;
