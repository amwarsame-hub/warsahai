import ProtectedRoute from "@/components/protected-route";
import AdminGuard from "@/components/dashboard/admin-guard";
import { AuthProvider } from "@/hooks/use-auth";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Blog from "./pages/blog";
import BlogDetails from "./pages/blog/[slug]";
import Company from "./pages/company";
import Contact from "./pages/contact";
import FaqPage from "./pages/faq";
import ProfileSettings from "./pages/dashboard/profile";
import BlogDashboard from "./pages/dashboard/blog";
import BlogEditor from "./pages/dashboard/blog/editor";
import InquiryAssistant from "./pages/dashboard/inquiries";
import Academy from "./pages/academy";
import Features from "./pages/features";
import Home from "./pages/home";
import CookiePolicyPage from "./pages/legal/cookie-policy";
import PrivacyPolicyPage from "./pages/legal/privacy-&-policy";
import SecurityPage from "./pages/legal/security";
import TermsAndConditionPage from "./pages/legal/terms-&-condition";
import Login from "./pages/login";
import ForgotPassword from "./pages/forgot-password";
import NotFound from "./pages/not-found";
import Pricing from "./pages/pricing";
import Prompts from "./pages/prompts";
import Training from "./pages/training";
import Workflows from "./pages/workflows";
import Solutions from "./pages/solutions";
import EmailTriagePage from "./pages/solutions/email-triage";
import ClientOnboardingPage from "./pages/solutions/client-onboarding";
import KnowledgeAssistantPage from "./pages/solutions/knowledge-assistant";
import OperationsMonitoringPage from "./pages/solutions/operations-monitoring";
import ComplianceWorkflowPage from "./pages/solutions/compliance-workflow";
import ItAutomationPage from "./pages/solutions/it-automation";
import FinanceAutomationPage from "./pages/solutions/finance-automation";
import FrameworkPage from "./pages/framework";
import FounderPage from "./pages/founder";
import BrandPage from "./pages/brand";
import GovernancePage from "./pages/trust/governance";
import AiEthicsPage from "./pages/trust/ai-ethics";
import DataHandlingPage from "./pages/trust/data-handling";
import DiscoveryPage from "./pages/trust/discovery";
import ImplementationPage from "./pages/trust/implementation";
import SupportProcessPage from "./pages/trust/support";
import EnterprisePlan from "./pages/pricing/enterprise";
import ProPlan from "./pages/pricing/pro";
import StarterPlan from "./pages/pricing/starter";
import SignUp from "./pages/signup";
import ComingSoonPage from "./pages/utility/coming-soon";
import DownloadPage from "./pages/utility/download";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/solutions" element={<Solutions />} />
              <Route path="/solutions/email-triage" element={<EmailTriagePage />} />
              <Route path="/solutions/client-onboarding" element={<ClientOnboardingPage />} />
              <Route path="/solutions/knowledge-assistant" element={<KnowledgeAssistantPage />} />
              <Route path="/solutions/operations-monitoring" element={<OperationsMonitoringPage />} />
              <Route path="/solutions/compliance-workflow" element={<ComplianceWorkflowPage />} />
              <Route path="/solutions/it-automation" element={<ItAutomationPage />} />
              <Route path="/solutions/finance-automation" element={<FinanceAutomationPage />} />
              <Route path="/framework" element={<FrameworkPage />} />
              <Route path="/founder" element={<FounderPage />} />
              <Route path="/brand" element={<BrandPage />} />
              <Route path="/governance" element={<GovernancePage />} />
              <Route path="/ai-ethics" element={<AiEthicsPage />} />
              <Route path="/data-handling" element={<DataHandlingPage />} />
              <Route path="/discovery" element={<DiscoveryPage />} />
              <Route path="/implementation" element={<ImplementationPage />} />
              <Route path="/support" element={<SupportProcessPage />} />
              <Route path="/company" element={<Company />} />
              <Route path="/features" element={<Features />} />
              <Route path="/academy" element={<Academy />} />
              <Route path="/prompts" element={<Prompts />} />
              <Route path="/workflows" element={<Workflows />} />
              <Route path="/training" element={<Training />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/pricing/starter" element={<StarterPlan />} />
              <Route path="/pricing/pro" element={<ProPlan />} />
              <Route path="/pricing/enterprise" element={<EnterprisePlan />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogDetails />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/terms-&-condition" element={<TermsAndConditionPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/cookie-policy" element={<CookiePolicyPage />} />
              <Route path="/security" element={<SecurityPage />} />
              <Route path="/download" element={<DownloadPage />} />
              <Route path="/coming-soon" element={<ComingSoonPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/signup" element={<SignUp />} />
              <Route
                path="/dashboard/profile"
                element={
                  <ProtectedRoute>
                    <ProfileSettings />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/blog"
                element={
                  <AdminGuard>
                    <BlogDashboard />
                  </AdminGuard>
                }
              />
              <Route
                path="/dashboard/blog/new"
                element={
                  <AdminGuard>
                    <BlogEditor />
                  </AdminGuard>
                }
              />
              <Route
                path="/dashboard/blog/edit/:id"
                element={
                  <AdminGuard>
                    <BlogEditor />
                  </AdminGuard>
                }
              />
              <Route
                path="/dashboard/inquiries"
                element={
                  <AdminGuard>
                    <InquiryAssistant />
                  </AdminGuard>
                }
              />
              {/* Demo routes removed — this template ships without seeded sample content. */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
