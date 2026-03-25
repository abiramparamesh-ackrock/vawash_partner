import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { User, Phone, Mail, MapPin, Star, LogOut, ChevronRight, Shield } from "lucide-react";
import PartnerBottomNav from "@/components/PartnerBottomNav";

const PartnerProfile = () => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: User, label: "Edit Profile", desc: "Update your details" },
    { icon: Shield, label: "Documents", desc: "ID & verification" },
    { icon: MapPin, label: "Service Area", desc: "Set your working zone" },
    { icon: Star, label: "My Reviews", desc: "Customer feedback" },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="gradient-primary px-6 pt-12 pb-8 rounded-b-3xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary-foreground/20 flex items-center justify-center">
            <User className="w-8 h-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold text-primary-foreground">
              Suresh Kumar
            </h1>
            <p className="text-primary-foreground/70 text-sm">VaWash Partner</p>
            <div className="flex items-center gap-1 mt-1">
              <Star className="w-3 h-3 text-warning fill-warning" />
              <span className="text-xs text-primary-foreground/80">4.8 • 240 washes</span>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="px-6 -mt-4">
        <div className="glass-card rounded-2xl p-4 shadow-lg space-y-3">
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground">+91 98765 43210</span>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground">suresh@email.com</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground">HSR Layout, Bengaluru</span>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="px-6 mt-6 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className="w-full flex items-center gap-4 p-4 bg-card border border-border rounded-2xl hover:border-primary/40 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-display font-semibold text-foreground text-sm">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          );
        })}
      </div>

      {/* Logout */}
      <div className="px-6 mt-6">
        <Button
          onClick={() => navigate("/")}
          variant="outline"
          className="w-full h-12 rounded-xl border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground font-semibold"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>

      <PartnerBottomNav />
    </div>
  );
};

export default PartnerProfile;
