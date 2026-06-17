import { GlassCard } from "@/components/GlassCard";
import { useState } from "react";
import { Search, MapPin, Truck, CheckCircle2, Clock, Navigation } from "lucide-react";
import { motion } from "framer-motion";

export default function Track() {
  const [trackingId, setTrackingId] = useState("");
  const [isTracking, setIsTracking] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingId.trim()) {
      setIsTracking(true);
    }
  };

  const steps = [
    { label: "Booked", time: "10:30 AM, Oct 24", completed: true },
    { label: "Truck Assigned", time: "11:45 AM, Oct 24", completed: true },
    { label: "Picked Up", time: "02:15 PM, Oct 24", completed: true },
    { label: "In Transit", time: "Current Status", active: true },
    { label: "Delivered", time: "Est. Oct 26", completed: false }
  ];

  return (
    <div className="container mx-auto px-6 md:px-12 py-12 max-w-5xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Track Your Shipment</h1>
        <p className="text-white/60">Enter your tracking ID to see real-time status and location.</p>
      </div>

      <GlassCard heavy className="p-8 mb-8 max-w-2xl mx-auto">
        <form onSubmit={handleTrack} className="flex gap-4 flex-col sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input 
              type="text" 
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              placeholder="e.g. FLW-2024-001" 
              className="w-full bg-black/20 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-lg text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50 transition-colors uppercase"
            />
          </div>
          <button 
            type="submit"
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all whitespace-nowrap"
          >
            Track
          </button>
        </form>
      </GlassCard>

      {isTracking && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard className="p-8 md:p-12 mb-8">
            <div className="flex flex-col md:flex-row justify-between mb-12 gap-8">
              <div>
                <h3 className="text-white/50 text-sm font-semibold uppercase tracking-wider mb-1">Tracking ID</h3>
                <div className="text-2xl font-bold text-white">{trackingId.toUpperCase() || "FLW-2024-001"}</div>
              </div>
              <div className="flex items-center gap-6">
                <div>
                  <h3 className="text-white/50 text-sm font-semibold uppercase tracking-wider mb-1 text-right">Est. Delivery</h3>
                  <div className="text-xl font-bold text-blue-400 text-right">Oct 26, 2024</div>
                </div>
              </div>
            </div>

            {/* Stepper */}
            <div className="relative mb-16">
              {/* Connecting line */}
              <div className="absolute top-5 left-0 w-full h-[2px] bg-white/10" />
              <div className="absolute top-5 left-0 w-[70%] h-[2px] bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />

              <div className="relative flex justify-between">
                {steps.map((step, i) => (
                  <div key={i} className="flex flex-col items-center w-32 relative">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center z-10 mb-4 transition-all duration-500 ${
                      step.active ? "bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.6)] scale-110" : 
                      step.completed ? "bg-blue-600/50 border border-blue-400" : "bg-black/50 border border-white/20"
                    }`}>
                      {step.completed && !step.active ? <CheckCircle2 className="w-5 h-5 text-white" /> : 
                       step.active ? <Truck className="w-5 h-5 text-white" /> : 
                       <Clock className="w-5 h-5 text-white/30" />}
                    </div>
                    <div className={`text-sm font-semibold text-center mb-1 ${step.active ? "text-white" : step.completed ? "text-white/80" : "text-white/40"}`}>
                      {step.label}
                    </div>
                    <div className="text-xs text-white/40 text-center">{step.time}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Details & Map */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="p-4 bg-black/20 rounded-xl border border-white/5">
                  <div className="flex gap-4 mb-4 pb-4 border-b border-white/5">
                    <MapPin className="w-5 h-5 text-blue-400 shrink-0" />
                    <div>
                      <div className="text-sm text-white/50 mb-1">Origin</div>
                      <div className="font-medium text-white">Mumbai, Maharashtra</div>
                      <div className="text-sm text-white/60">Bhiwandi Warehouse</div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Navigation className="w-5 h-5 text-amber-400 shrink-0" />
                    <div>
                      <div className="text-sm text-white/50 mb-1">Destination</div>
                      <div className="font-medium text-white">Delhi, NCR</div>
                      <div className="text-sm text-white/60">Okhla Industrial Area</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-black/20 rounded-xl border border-white/5 flex items-center justify-between">
                  <div>
                    <div className="text-sm text-white/50 mb-1">Driver & Vehicle</div>
                    <div className="font-medium text-white">Rajesh Kumar</div>
                    <div className="text-sm text-white/60">MH 04 AB 1234 • 32ft Container</div>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-bold text-white border border-white/20">
                    RK
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="rounded-xl border border-white/10 bg-gradient-to-br from-[#0a1526] to-[#040810] relative overflow-hidden min-h-[300px] flex items-center justify-center">
                {/* Fake Map Grid */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDEwaDQwTTEwIDB2NDBNMCAyMGg0ME0yMCAwdjQwTTAgMzBoNDBNMzAgMHY0MCIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3N2Zz4=')] opacity-50" />
                
                {/* Fake Route */}
                <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                  <path d="M 100 250 Q 200 150 300 100 T 450 50" fill="none" stroke="rgba(59,130,246,0.5)" strokeWidth="4" strokeDasharray="8 8" className="animate-[dash_20s_linear_infinite]" />
                </svg>

                {/* Map Markers */}
                <div className="absolute left-[100px] top-[250px] w-4 h-4 rounded-full bg-blue-500 border-2 border-white shadow-[0_0_10px_rgba(59,130,246,1)] -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute left-[450px] top-[50px] w-4 h-4 rounded-full bg-amber-500 border-2 border-white shadow-[0_0_10px_rgba(245,158,11,1)] -translate-x-1/2 -translate-y-1/2" />
                
                <div className="absolute left-[280px] top-[120px] bg-white text-black text-xs font-bold px-2 py-1 rounded shadow-lg -translate-x-1/2 -translate-y-1/2 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  In Transit
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      )}
    </div>
  );
}
