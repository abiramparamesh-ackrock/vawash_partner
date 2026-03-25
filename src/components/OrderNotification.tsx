import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, Bike, Clock, IndianRupee, X, Check } from "lucide-react";

interface Order {
  id: string;
  customerName: string;
  package: string;
  price: number;
  distance: string;
  address: string;
  bikeModel: string;
}

interface OrderNotificationProps {
  order: Order;
  onAccept: () => void;
  onReject: () => void;
}

const OrderNotification = ({ order, onAccept, onReject }: OrderNotificationProps) => {
  const navigate = useNavigate();

  const handleAccept = () => {
    onAccept();
    navigate("/map", { state: { order } });
  };

  return (
    <div className="animate-bounce-in">
      <h2 className="text-lg font-display font-semibold text-foreground mb-4">
        🔔 New Order Request
      </h2>
      <div className="bg-card border border-border rounded-2xl p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-display font-semibold text-foreground">{order.customerName}</p>
            <p className="text-xs text-muted-foreground">{order.id}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-0.5 text-primary font-display font-bold text-xl">
              <IndianRupee className="w-4 h-4" />
              {order.price}
            </div>
            <p className="text-xs text-muted-foreground">{order.package}</p>
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center gap-3 text-sm">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Bike className="w-4 h-4 text-primary" />
            </div>
            <span className="text-foreground">{order.bikeModel}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary" />
            </div>
            <span className="text-foreground">{order.address}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Clock className="w-4 h-4 text-primary" />
            </div>
            <span className="text-foreground">{order.distance} away</span>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button
            onClick={onReject}
            variant="outline"
            className="flex-1 h-12 rounded-xl border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground font-semibold"
          >
            <X className="w-4 h-4 mr-1.5" />
            Reject
          </Button>
          <Button
            onClick={handleAccept}
            className="flex-1 h-12 rounded-xl gradient-primary text-primary-foreground font-semibold shadow-lg hover:opacity-90 transition-opacity"
          >
            <Check className="w-4 h-4 mr-1.5" />
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderNotification;
