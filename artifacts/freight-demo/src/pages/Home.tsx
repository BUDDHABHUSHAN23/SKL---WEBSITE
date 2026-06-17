import { GlassCard } from "@/components/GlassCard";
import { motion } from "framer-motion";
import { ArrowRight, Package, Zap, MapPin, Search, ThermometerSnowflake, Clock, Building2 } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"shipper" | "carrier">("shipper");

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="container mx-auto px-6 md:px-12 pt-12 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium tracking-wide text-white/80 uppercase">System Online</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Move More. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">Waste Less.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/60 mb-10 leading-relaxed max-w-xl">
            India's fastest full-truckload marketplace — 50,000 trucks, 800 cities, 4-hour average match time.
          </p>

          <div className="flex items-center gap-4 mb-8">
            <div className="flex bg-white/5 p-1 rounded-full border border-white/10 backdrop-blur-xl">
              <button 
                onClick={() => setActiveTab("shipper")}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeTab === "shipper" ? "bg-white/10 text-white shadow-sm" : "text-white/50 hover:text-white/80"}`}
              >
                I am a Shipper
              </button>
              <button 
                onClick={() => setActiveTab("carrier")}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeTab === "carrier" ? "bg-white/10 text-white shadow-sm" : "text-white/50 hover:text-white/80"}`}
              >
                I am a Carrier
              </button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <GlassCard heavy className="p-8 border-t-white/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Instant Quote</h2>
              <Zap className="w-5 h-5 text-blue-400" />
            </div>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-1">
                <label className="text-xs text-white/50 uppercase tracking-wider font-semibold pl-1">Origin</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input type="text" placeholder="e.g. Mumbai, MH" className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50 transition-colors" />
                </div>
              </div>
              
              <div className="space-y-1">
                <label className="text-xs text-white/50 uppercase tracking-wider font-semibold pl-1">Destination</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input type="text" placeholder="e.g. Delhi, DL" className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50 transition-colors" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-white/50 uppercase tracking-wider font-semibold pl-1">Load Type</label>
                <select className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-blue-500/50 transition-colors appearance-none">
                  <option value="ftl">Full Truckload (FTL)</option>
                  <option value="ptl">Part Truckload (PTL)</option>
                  <option value="cold">Cold Chain</option>
                  <option value="express">Express Delivery</option>
                </select>
              </div>

              <button className="w-full mt-4 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-lg shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] transition-all flex items-center justify-center gap-2 group">
                Get Instant Quote
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </GlassCard>
        </motion.div>
      </section>

      {/* Stats Strip */}
      <section className="border-y border-white/5 bg-white/[0.02] backdrop-blur-md py-8">
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "50,000+", label: "Trucks on Platform" },
            { value: "800", label: "Cities Covered" },
            { value: "2M+", label: "Tons Moved" },
            { value: "4hr", label: "Avg Match Time" },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-white/50 tracking-wide uppercase">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="container mx-auto px-6 md:px-12 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-white/50 max-w-2xl mx-auto">Seamless execution from origin to destination. Our platform handles the complexity so you don't have to.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-1/2 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent -z-10" />

          {[
            { icon: Package, title: "Post Your Load", desc: "Enter your requirements and get instant market pricing." },
            { icon: Zap, title: "Get Matched Instantly", desc: "Our algorithm finds the perfect carrier within hours, not days." },
            { icon: MapPin, title: "Track to Delivery", desc: "Real-time GPS tracking and automated digital PODs." }
          ].map((step, i) => (
            <GlassCard key={i} hoverLift className="p-8 text-center" heavy>
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 flex items-center justify-center mb-6 border border-white/10">
                <step.icon className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Service Tiles */}
      <section className="container mx-auto px-6 md:px-12 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Solutions for Every Load</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Building2, title: "FTL", desc: "Full Truckload for dedicated routes and maximum capacity." },
            { icon: Package, title: "PTL", desc: "Part Truckload for smaller shipments optimized for cost." },
            { icon: ThermometerSnowflake, title: "Cold Chain", desc: "Temperature-controlled logistics for sensitive cargo." },
            { icon: Clock, title: "Express", desc: "Time-critical deliveries with team drivers." }
          ].map((service, i) => (
            <GlassCard key={i} hoverLift className="p-6 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                <service.icon className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1">{service.title}</h3>
                <p className="text-white/50 text-sm">{service.desc}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Client Logos Strip */}
      <section className="border-y border-white/5 bg-black/20 py-12 overflow-hidden flex flex-col items-center">
        <p className="text-white/40 text-sm uppercase tracking-widest font-semibold mb-8">Trusted by India's Largest Enterprises</p>
        <div className="flex gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500 px-6">
          {["TATA STEEL", "RELIANCE", "MAHINDRA", "ASIAN PAINTS", "ITC", "DABUR"].map((logo, i) => (
            <div key={i} className="text-xl md:text-2xl font-bold tracking-tighter shrink-0">{logo}</div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 md:px-12 py-24">
        <GlassCard heavy className="p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/20 blur-[100px] rounded-full pointer-events-none" />
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 relative z-10">Ready to ship smarter?</h2>
          <p className="text-xl text-white/60 mb-10 max-w-2xl mx-auto relative z-10">Join thousands of businesses that trust FreightFlow to move their goods across the country.</p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <Link href="/quote" className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-full shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all text-center">
              Post a Load
            </Link>
            <Link href="/contact" className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-full shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all text-center">
              Become a Carrier
            </Link>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
