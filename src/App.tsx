import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Courses from "./pages/Courses";
import Teachers from "./pages/Teachers";
import Formats from "./pages/Formats";
import Calculator from "./pages/Calculator";
import Checklists from "./pages/Checklists";
import Events from "./pages/Events";
import Gift from "./pages/Gift";
import NotFound from "./pages/NotFound";
import Certificates from "@/pages/Certificates.tsx";
import ScrollToTop from "@/components/ScrollToTop.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          {/*<Route path="/courses" element={<Courses />} />*/}
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/formats" element={<Formats />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/checklists" element={<Checklists />} />
          <Route path="/events" element={<Events />} />
          <Route path="/gift" element={<Gift />} />
          <Route path="/certificates" element={<Certificates />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
