import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import PartnerLogin from "./pages/PartnerLogin.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import MapView from "./pages/MapView.tsx";
import Payment from "./pages/Payment.tsx";
import Rating from "./pages/Rating.tsx";
import PartnerEarnings from "./pages/PartnerEarnings.tsx";
import PartnerProfile from "./pages/PartnerProfile.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PartnerLogin />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/map" element={<MapView />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/rating" element={<Rating />} />
          <Route path="/earnings" element={<PartnerEarnings />} />
          <Route path="/profile" element={<PartnerProfile />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
