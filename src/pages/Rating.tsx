import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Star, MessageSquare } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const Rating = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const order = location.state?.order;
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const { toast } = useToast();

  const handleSubmit = () => {
    if (rating === 0) {
      toast({
        title: "Rating Required",
        description: "Please rate the customer before submitting.",
      });
      return;
    }
    toast({
      title: "Order Completed! 🎉",
      description: `Order ${order?.id || "ORD-1042"} finished. ₹${order?.price || 399} earned.`,
    });
    navigate("/dashboard");
  };

  const ratingLabels = ["", "Poor", "Fair", "Good", "Great", "Excellent"];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="gradient-primary px-6 pt-12 pb-8 rounded-b-3xl text-center">
        <h1 className="text-2xl font-display font-bold text-primary-foreground">
          Rate Customer
        </h1>
        <p className="text-primary-foreground/70 text-sm mt-1">
          How was your experience with {order?.customerName || "the customer"}?
        </p>
      </div>

      <div className="px-6 flex-1">
        {/* Order Summary */}
        <div className="glass-card rounded-2xl p-4 -mt-4 shadow-lg mb-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-display font-semibold text-foreground">
                {order?.customerName || "Rahul Sharma"}
              </p>
              <p className="text-xs text-muted-foreground">
                {order?.package || "Premium Wash"} • {order?.id || "ORD-1042"}
              </p>
            </div>
            <p className="font-display font-bold text-primary text-lg">
              ₹{order?.price || 399}
            </p>
          </div>
        </div>

        {/* Stars */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-3 mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="transition-transform hover:scale-110 active:scale-95"
              >
                <Star
                  className={`w-10 h-10 transition-colors ${
                    star <= (hoveredRating || rating)
                      ? "text-warning fill-warning"
                      : "text-border"
                  }`}
                />
              </button>
            ))}
          </div>
          {(hoveredRating || rating) > 0 && (
            <p className="text-sm font-display font-semibold text-foreground animate-fade-in">
              {ratingLabels[hoveredRating || rating]}
            </p>
          )}
        </div>

        {/* Feedback */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-muted-foreground" />
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Feedback (Optional)
            </label>
          </div>
          <Textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Any notes about this customer or order..."
            className="bg-secondary border-border focus:border-primary rounded-xl resize-none h-24"
          />
        </div>
      </div>

      {/* Submit */}
      <div className="px-6 py-6">
        <Button
          onClick={handleSubmit}
          className="w-full gradient-primary text-primary-foreground font-display font-semibold h-14 rounded-2xl text-base shadow-lg hover:opacity-90 transition-opacity"
        >
          Submit & Complete Order
        </Button>
      </div>
    </div>
  );
};

export default Rating;
