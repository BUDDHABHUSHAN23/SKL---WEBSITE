import { GlassCard } from "@/components/GlassCard";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="container mx-auto px-6 md:px-12 py-12">
      <div className="max-w-4xl mx-auto text-center mb-20">
        <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
          We built FreightFlow because India's roads move the world's goods.
        </h1>
        <p className="text-xl text-white/60 leading-relaxed">
          ...and the trucks that carry them deserved better than phone calls and paperwork. We are rebuilding intercity logistics from the ground up — replacing fragmentation with precision, and uncertainty with visibility.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative h-[500px]"
        >
          <img src="/about-truck.png" alt="Truck at dusk" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        </motion.div>

        <div className="space-y-8">
          <GlassCard heavy className="p-8">
            <h3 className="text-xl font-bold mb-4">A Note from the Founder</h3>
            <p className="text-white/70 leading-relaxed italic">
              "When we looked at the logistics sector, we didn't see an industry that needed disruption. We saw an industry that needed better tools. The drivers, the fleet owners, the shippers — they are already working incredibly hard. We just built the software to make that hard work count for more."
            </p>
            <div className="mt-6 font-semibold text-blue-400">— Sarah Chen, CEO</div>
          </GlassCard>
        </div>
      </div>

      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Our Network</h2>
        <p className="text-white/60">The scale of our operations today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: "Operations", value: "800+", desc: "Cities connected across the subcontinent." },
          { title: "Fleet", value: "50k", desc: "Verified trucks on the platform." },
          { title: "Speed", value: "4hr", desc: "Average time to match load to carrier." }
        ].map((item, i) => (
          <GlassCard key={i} heavy hoverLift className="p-8 text-center">
            <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-indigo-400 mb-2">{item.value}</div>
            <div className="text-xl font-semibold mb-4">{item.title}</div>
            <div className="text-white/50">{item.desc}</div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
