import { GlassCard } from "@/components/GlassCard";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container mx-auto px-6 md:px-12 py-12 max-w-6xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
        <p className="text-white/60 max-w-2xl mx-auto">Have questions about our platform, API integration, or enterprise pricing? Our team is ready to help.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <GlassCard heavy className="p-8 md:p-10">
          <h2 className="text-2xl font-bold mb-8">Send a Message</h2>
          
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form 
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit} 
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Full Name</label>
                  <input required type="text" className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Email Address</label>
                  <input required type="email" className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Message</label>
                  <textarea required rows={4} className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50 resize-none" />
                </div>

                <button type="submit" className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all flex justify-center items-center gap-2">
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </motion.form>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-12 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                <p className="text-white/60">We'll get back to you within 24 hours.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </GlassCard>

        <div className="space-y-8">
          <GlassCard className="p-8">
            <h2 className="text-2xl font-bold mb-6">Our Offices</h2>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <MapPin className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Mumbai HQ</h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    Tower B, One BKC, Bandra Kurla Complex<br />
                    Mumbai, Maharashtra 400051<br />
                    India
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <MapPin className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Bangalore Engineering</h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    3rd Floor, Prestige Tech Park, Koramangala<br />
                    Bengaluru, Karnataka 560034<br />
                    India
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10 grid grid-cols-2 gap-4">
              <div>
                <div className="text-white/40 text-sm mb-1 flex items-center gap-2"><Phone className="w-4 h-4" /> Sales</div>
                <div className="font-medium">+91 1800-FREIGHT</div>
              </div>
              <div>
                <div className="text-white/40 text-sm mb-1 flex items-center gap-2"><Mail className="w-4 h-4" /> Support</div>
                <div className="font-medium">help@freightflow.in</div>
              </div>
            </div>
          </GlassCard>

          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#0a1526] to-[#040810] relative overflow-hidden h-48 flex items-center justify-center">
            {/* Fake Map Grid */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDEwaDQwTTEwIDB2NDBNMCAyMGg0ME0yMCAwdjQwTTAgMzBoNDBNMzAgMHY0MCIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3N2Zz4=')] opacity-50" />
            <div className="absolute left-[30%] top-[40%] w-3 h-3 rounded-full bg-blue-500 border-2 border-white shadow-[0_0_10px_rgba(59,130,246,1)]" />
            <div className="absolute left-[70%] top-[60%] w-3 h-3 rounded-full bg-amber-500 border-2 border-white shadow-[0_0_10px_rgba(245,158,11,1)]" />
            <div className="relative z-10 px-4 py-2 bg-black/50 backdrop-blur-md rounded-lg text-sm border border-white/10">
              Coverage across 800+ cities
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
