
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import BlogPage from "./pages/Blog";
import BookingPage from "./pages/Booking";
import ServicesDetailPage from "./pages/ServicesDetail";
import TaxCompliancePage from "./pages/TaxCompliancePage";
import AccountingBookkeepingPage from "./pages/AccountingBookkeepingPage";
import TrainingWorkshopsPage from "./pages/TrainingWorkshopsPage";
import VirtualTaxTrainingPage from "./pages/VirtualTaxTrainingPage";
import AuditSupportPage from "./pages/AuditSupportPage";
import BusinessAdvisoryPage from "./pages/BusinessAdvisoryPage";
import CrossBorderPage from "./pages/CrossBorderPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/services" element={<ServicesDetailPage />} />
          <Route path="/services/tax-compliance" element={<TaxCompliancePage />} />
          <Route path="/services/accounting-bookkeeping" element={<AccountingBookkeepingPage />} />
          <Route path="/services/training-workshops" element={<TrainingWorkshopsPage />} />
          <Route path="/training/virtual-tax-training" element={<VirtualTaxTrainingPage />} />
          <Route path="/services/audit-support" element={<AuditSupportPage />} />
          <Route path="/services/business-advisory" element={<BusinessAdvisoryPage />} />
          <Route path="/services/cross-border" element={<CrossBorderPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
