import { IndianRupee, TrendingUp, Calendar, ArrowUpRight } from "lucide-react";
import PartnerBottomNav from "@/components/PartnerBottomNav";
import { useEffect, useState } from "react";


const PartnerEarnings = () => {
  const [data, setData] = useState({
  total: 0,
  jobs: 0,
  rides: [],
});
const [lastCount, setLastCount] = useState(0);
useEffect(() => {
  const fetchEarnings = async () => {
    try {
      const res = await fetch("https://vawashbackend.onrender.com/earnings");
      const result = await res.json();

      // 🔔 Detect new completed job
      if (result.jobs > lastCount && lastCount !== 0) {
        alert("🎉 New job completed! Earnings updated");
      }

      setLastCount(result.jobs);
      setData(result);

    } catch (err) {
      console.log("Backend not running");
    }
  };

  fetchEarnings();

  const interval = setInterval(fetchEarnings, 3000);

  return () => clearInterval(interval);
}, [lastCount]);


  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="gradient-primary px-6 pt-12 pb-8 rounded-b-3xl">
        <h1 className="text-2xl font-display font-bold text-primary-foreground mb-4">
          Earnings
        </h1>
        <div className="glass-card rounded-2xl p-4 bg-primary-foreground/10 border-primary-foreground/20">
          <p className="text-primary-foreground/70 text-sm">Today's Earnings</p>
          <div className="flex items-center gap-1 mt-1">
            <IndianRupee className="w-6 h-6 text-primary-foreground" />
            <span className="text-3xl font-display font-bold text-primary-foreground">{data.total}</span>
          </div>
          <div className="flex items-center gap-1 mt-2 text-primary-foreground/70 text-xs">
            <ArrowUpRight className="w-3 h-3" />
            <span>12% more than yesterday</span>
          </div>
        </div>
      </div>

      {/* Weekly Stats */}
      <div className="px-6 mt-6">
        <div className="flex gap-3">
          <div className="flex-1 bg-card border border-border rounded-2xl p-4 text-center">
            <TrendingUp className="w-5 h-5 text-primary mx-auto mb-1" />
            <p className="font-display font-bold text-foreground text-lg">₹28,400</p>
            <p className="text-xs text-muted-foreground">This Week</p>
          </div>
          <div className="flex-1 bg-card border border-border rounded-2xl p-4 text-center">
            <Calendar className="w-5 h-5 text-accent mx-auto mb-1" />
            <p className="font-display font-bold text-foreground text-lg">₹1,12,000</p>
            <p className="text-xs text-muted-foreground">This Month</p>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="px-6 mt-6">
        <h2 className="text-lg font-display font-semibold text-foreground mb-3">
          Recent Orders
        </h2>
        <div className="space-y-3">

          {data.rides
  .sort((a: any, b: any) => b.id - a.id) // 🔥 newest first
  .map((order: any) => (
  <div
    key={order.id}
    className="bg-card border border-border rounded-2xl p-4 flex items-center justify-between animate-fade-in"
  >
    <div>
      <p className="font-display font-semibold text-foreground text-sm">
        {order.packageName}
      </p>

      <p className="text-xs text-muted-foreground">
        {order.location} • {new Date(order.id).toLocaleTimeString()}
      </p>
    </div>

    <p className="font-display font-bold text-primary">
      ₹{order.price}
    </p>
  </div>
))}
        </div>
      </div>

      <PartnerBottomNav />
    </div>
  );
};

export default PartnerEarnings;