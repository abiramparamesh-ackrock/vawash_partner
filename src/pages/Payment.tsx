import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { IndianRupee, Smartphone, Banknote, CheckCircle2, Sparkles } from "lucide-react";

const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const order = location.state?.order;
  const [paymentMethod, setPaymentMethod] = useState<"gpay" | "cash" | null>(null);

  const handleCollect = () => {
    navigate("/rating", { state: { order, paymentMethod } });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="gradient-primary px-6 pt-12 pb-8 rounded-b-3xl">
        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 rounded-full bg-primary-foreground/20 flex items-center justify-center animate-bounce-in">
            <Sparkles className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-display font-bold text-primary-foreground">
            Wash Complete!
          </h1>
          <p className="text-primary-foreground/70 text-sm">Collect payment from customer</p>
        </div>
      </div>

      <div className="px-6 flex-1">
        {/* Amount */}
        <div className="glass-card rounded-2xl p-6 -mt-4 shadow-lg text-center mb-6">
          <p className="text-sm text-muted-foreground mb-1">Total Amount</p>
          <div className="flex items-center justify-center gap-1 text-foreground">
            <IndianRupee className="w-8 h-8" />
            <span className="text-5xl font-display font-bold">{order?.price || 399}</span>
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            {order?.package || "Premium Wash"} • {order?.customerName || "Rahul Sharma"}
          </p>
        </div>

        {/* Payment Methods */}
        <h3 className="font-display font-semibold text-foreground mb-3">
          Payment Method
        </h3>
        <div className="space-y-3">
          <button
            onClick={() => setPaymentMethod("gpay")}
            className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all ${
              paymentMethod === "gpay"
                ? "border-primary bg-primary/5 shadow-md"
                : "border-border bg-card hover:border-primary/40"
            }`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              paymentMethod === "gpay" ? "gradient-primary" : "bg-primary/10"
            }`}>
              <Smartphone className={`w-6 h-6 ${paymentMethod === "gpay" ? "text-primary-foreground" : "text-primary"}`} />
            </div>
            <div className="flex-1 text-left">
              <p className="font-display font-semibold text-foreground">Google Pay</p>
              <p className="text-xs text-muted-foreground">UPI Payment</p>
            </div>
            {paymentMethod === "gpay" && (
              <CheckCircle2 className="w-5 h-5 text-primary" />
            )}
          </button>

          <button
            onClick={() => setPaymentMethod("cash")}
            className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all ${
              paymentMethod === "cash"
                ? "border-primary bg-primary/5 shadow-md"
                : "border-border bg-card hover:border-primary/40"
            }`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              paymentMethod === "cash" ? "gradient-primary" : "bg-primary/10"
            }`}>
              <Banknote className={`w-6 h-6 ${paymentMethod === "cash" ? "text-primary-foreground" : "text-primary"}`} />
            </div>
            <div className="flex-1 text-left">
              <p className="font-display font-semibold text-foreground">Cash</p>
              <p className="text-xs text-muted-foreground">Collect cash from customer</p>
            </div>
            {paymentMethod === "cash" && (
              <CheckCircle2 className="w-5 h-5 text-primary" />
            )}
          </button>
        </div>
      </div>

      {/* Collect Button */}
      <div className="px-6 py-6">
        <Button
          onClick={handleCollect}
          disabled={!paymentMethod}
          className="w-full gradient-primary text-primary-foreground font-display font-semibold h-14 rounded-2xl text-base shadow-lg hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {paymentMethod ? "Payment Collected ✓" : "Select Payment Method"}
        </Button>
      </div>
    </div>
  );
};

export default Payment;
