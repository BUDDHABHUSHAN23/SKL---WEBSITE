import { GlassCard } from "@/components/GlassCard";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Quote() {
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRefId(`FLW-2024-${Math.floor(1000 + Math.random() * 9000)}`);
    setSubmitted(true);
  };

  return (
    <div className="container mx-auto px-6 md:px-12 py-12 max-w-3xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Post a Load</h1>
        <p className="text-white/60">Fill out the details below to get instant quotes from our carrier network.</p>
      </div>

      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            <GlassCard heavy className="p-8 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Pickup Location</label>
                    <input required type="text" placeholder="City, State" className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Drop Location</label>
                    <input required type="text" placeholder="City, State" className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Load Type</label>
                    <select className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500/50 appearance-none">
                      <option value="ftl">Full Truckload (FTL)</option>
                      <option value="ptl">Part Truckload (PTL)</option>
                      <option value="cold">Cold Chain</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Weight (Tons)</label>
                    <input required type="number" placeholder="e.g. 15" className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50" />
                  </div>
                </div>

                <div className="border-t border-white/10 pt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Contact Name</label>
                    <input required type="text" placeholder="Your Name" className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Phone Number</label>
                    <input required type="tel" placeholder="+91" className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50" />
                  </div>
                </div>

                <button type="submit" className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all mt-8">
                  Get Instant Quotes
                </button>
              </form>
            </GlassCard>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <GlassCard heavy className="p-12 border-green-500/30">
              <div className="w-20 h-20 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-400" />
              </div>
              <h2 className="text-3xl font-bold mb-2">Load Posted Successfully!</h2>
              <p className="text-white/60 mb-8 max-w-md mx-auto">Your load has been broadcasted to our network of 50,000+ carriers. You will receive quotes shortly.</p>
              
              <div className="bg-black/30 rounded-xl p-6 mb-8 inline-block mx-auto min-w-[300px]">
                <div className="text-sm text-white/50 uppercase tracking-wider mb-1">Reference ID</div>
                <div className="text-2xl font-bold tracking-widest text-blue-400">{refId}</div>
              </div>

              <div className="flex justify-center gap-4">
                <Link href="/track" className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full transition-colors flex items-center gap-2">
                  Track Shipment
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
