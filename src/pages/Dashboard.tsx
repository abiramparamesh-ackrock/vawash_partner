import { useEffect,useState } from "react";
import { Droplets, Zap, IndianRupee, CheckCircle2 } from "lucide-react";
import PartnerBottomNav from "@/components/PartnerBottomNav";
// import OrderNotification from "@/components/OrderNotification";
import { MapPin, CheckCircle } from "lucide-react";




const openDirection = (ride) => {
  // ✅ If coords available → exact navigation
  if (ride.lat && ride.lng) {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${ride.lat},${ride.lng}`;
    window.open(url, "_blank");
    return;
  }

  // fallback → text location
  if (ride.location) {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ride.location)}`;
    window.open(url, "_blank");
  }
};



const Dashboard = () => {
            const [isOnline, setIsOnline] = useState(true);
  // const [showOrder, setShowOrder] = useState(true);
  const [rides, setRides] = useState([]);



   useEffect(() => {
  if (!navigator.geolocation) return;

  const interval = setInterval(() => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;

      // send to backend
      await fetch("https://vawashbackend.onrender.com/partner-location", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          lat: latitude,
          lng: longitude,
        }),
      });
    });
  }, 5000); // every 5 seconds

  return () => clearInterval(interval);
}, []);


useEffect(() => {
  const fetchRides = async () => {
    const res = await fetch("https://vawashbackend.onrender.com/rides");
    const data = await res.json();
    setRides(data);
  };

  fetchRides();

  const interval = setInterval(fetchRides, 3000); // every 3 sec

  return () => clearInterval(interval);
}, []);

const acceptRide = async (id) => {
await fetch(`https://vawashbackend.onrender.com/accept/${id}`, {    method: "POST",
  });

  const res = await fetch("https://vawashbackend.onrender.com/rides");
  const data = await res.json();
  setRides(data);
};

  // const mockOrder = {
  //   id: "ORD-1042",
  //   customerName: "Rahul Sharma",
  //   package: "Premium Wash",
  //   price: 399,
  //   distance: "2.3 km",
  //   address: "HSR Layout, Sector 2, Bengaluru",
  //   bikeModel: "Royal Enfield Classic 350",
  // };
// showOrder ? (
//   <OrderNotification ... />
// )

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="gradient-primary px-6 pt-12 pb-8 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-primary-foreground/70 text-sm font-body">Welcome back 👋</p>
            <h1 className="text-2xl font-display font-bold text-primary-foreground">
              Partner Dashboard
            </h1>
          </div>
          <button
            onClick={() => setIsOnline(!isOnline)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              isOnline
                ? "bg-success text-success-foreground"
                : "bg-primary-foreground/20 text-primary-foreground"
            }`}
          >
            {isOnline ? "● Online" : "○ Offline"}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 -mt-4">
        <div className="glass-card rounded-2xl p-4 flex items-center justify-around shadow-lg">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-primary font-display font-bold text-lg">
              <CheckCircle2 className="w-4 h-4" />
              12
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">Today</p>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-primary font-display font-bold text-lg">
              <IndianRupee className="w-4 h-4" />
              4,280
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">Earnings</p>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="text-center">
            <p className="text-primary font-display font-bold text-lg">4.8★</p>
            <p className="text-xs text-muted-foreground mt-0.5">Rating</p>
          </div>
        </div>
      </div>
                
                {/* Status */}
      <div className="px-6 mt-8">

       {isOnline ? (
  rides.length > 0 ? (
    rides
  .filter((ride) => ride.status !== "completed")
  .sort((a, b) => {
    if (a.status === "pending" && b.status !== "pending") return -1;
    if (a.status !== "pending" && b.status === "pending") return 1;
    return b.id - a.id;
  })
  .map((ride) => (
      <div key={ride.id} className="bg-card p-4 rounded-xl mb-3 shadow">
        <p><b>Package:</b> {ride.packageName}</p>
        <p><b>Price:</b> ₹{ride.price}</p>
        <p><b>Status:</b> {ride.status}</p>
        <p><b>Location:</b> {ride.location}</p>

        {/* ✅ PENDING → Accept only */}
{ride.status === "pending" && (
  <button
    onClick={() => acceptRide(ride.id)}
    className="mt-2 px-4 py-2 bg-green-500 text-white rounded"
  >
    Accept
  </button>
)}

{/* ✅ ACCEPTED → Direction + Complete */}


{ride.status === "accepted" && (
  <div className="mt-2 flex gap-3">

    {/* Direction Button */}
    <button
      onClick={() => openDirection(ride)}
      className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 leading-none"
    >
      <MapPin size={18} className="flex-shrink-0" />
      <span className="flex items-center">Direction</span>
    </button>

    {/* Complete Button */}
    <button
      onClick={async () => {
await fetch(`https://vawashbackend.onrender.com/complete/${ride.id}`, {          method: "POST"
        });

        alert("Job Completed ✅");
const res = await fetch("https://vawashbackend.onrender.com/rides");
const data = await res.json();
setRides(data);
}}
      className="flex items-center gap-2 px-4 py-2 text-white rounded 
                 bg-orange-600 hover:to-cyan-700 leading-none"
    >
      <CheckCircle size={18} className="flex-shrink-0" />
      <span className="flex items-center">Mark as Completed</span>
    </button>

  </div>
)}
      </div>
    ))
  ) : (
    <div className="flex flex-col items-center gap-4 py-12">
      <Zap className="w-10 h-10 text-primary" />
      <h3>No Orders Yet</h3>
      <p className="text-sm text-muted-foreground">
        Waiting for customer bookings...
      </p>
    </div>
  )
) : (
  <div className="flex flex-col items-center gap-4 py-12">
    <Droplets className="w-10 h-10 text-muted-foreground" />
    <h3>You're Offline</h3>
    <p className="text-sm text-muted-foreground">
      Go online to receive wash orders
    </p>
  </div>
)}
       
       
    
      </div>

      <PartnerBottomNav />
    </div>
  );
};

export default Dashboard;
