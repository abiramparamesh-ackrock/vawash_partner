import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation, Phone, MessageSquare, CheckCircle2 } from "lucide-react";

const MapView = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const order = location.state?.order;
  const [arrived, setArrived] = useState(false);

  const handleArrived = () => {
    setArrived(true);
  };

  const handleStartWash = () => {
    navigate("/payment", { state: { order } });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Map placeholder */}
      <div className="relative flex-1 bg-secondary min-h-[50vh]">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-3 animate-fade-in">
            <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto shadow-lg animate-pulse-glow">
              <Navigation className="w-10 h-10 text-primary-foreground" />
            </div>
            <p className="text-sm text-muted-foreground font-body">
              Navigating to customer...
            </p>
            <p className="text-xs text-muted-foreground">
              {order?.distance || "2.3 km"} away
            </p>
          </div>
        </div>

        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 p-4">
          <div className="glass-card rounded-2xl px-4 py-3 flex items-center gap-3 shadow-lg">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <MapPin className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-display font-semibold text-foreground">
                {order?.address || "HSR Layout, Sector 2"}
              </p>
              <p className="text-xs text-muted-foreground">
                {order?.customerName || "Customer"} • {order?.bikeModel || "Bike"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Panel */}
      <div className="bg-card border-t border-border rounded-t-3xl px-6 py-6 -mt-6 relative z-10 animate-slide-up">
        {!arrived ? (
          <>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display font-semibold text-foreground text-lg">
                  {order?.customerName || "Rahul Sharma"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {order?.package || "Premium Wash"} • ₹{order?.price || 399}
                </p>
              </div>
              <div className="flex gap-2">
                <button className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </button>
                <button className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-primary" />
                </button>
              </div>
            </div>
            <Button
              onClick={handleArrived}
              className="w-full gradient-primary text-primary-foreground font-display font-semibold h-14 rounded-2xl text-base shadow-lg hover:opacity-90 transition-opacity"
            >
              <CheckCircle2 className="w-5 h-5 mr-2" />
              I've Arrived
            </Button>
          </>
        ) : (
          <div className="text-center animate-bounce-in">
            <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-8 h-8 text-success" />
            </div>
            <h3 className="font-display font-semibold text-foreground text-lg mb-1">
              You've Arrived! 🎉
            </h3>
            <p className="text-sm text-muted-foreground mb-5">
              Customer has been notified. Start the wash now.
            </p>
            <Button
              onClick={handleStartWash}
              className="w-full gradient-primary text-primary-foreground font-display font-semibold h-14 rounded-2xl text-base shadow-lg hover:opacity-90 transition-opacity"
            >
              Start Wash & Complete
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MapView;
