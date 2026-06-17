import { GlassCard } from "@/components/GlassCard";
import { Link } from "wouter";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

export default function Services() {
  const services = [
    { 
      id: "ftl",
      title: "Full Truckload (FTL)", 
      desc: "Dedicated vehicles for your exclusive use. Maximum security and fastest transit times.",
      types: "32ft Container, 24ft Trailer, 20ft Open",
      routes: "Pan-India coverage",
      pricing: "Dynamic market pricing based on current lane demand."
    },
    { 
      id: "ptl",
      title: "Part Truckload (PTL)", 
      desc: "Pay only for the space you use. Consolidated shipments optimized for speed and cost.",
      types: "Hub-to-hub transfers via 32ft MXL",
      routes: "Major metro corridors & Tier 2 connections",
      pricing: "Per kg / Per CFT fixed matrix."
    },
    { 
      id: "cold",
      title: "Cold Chain", 
      desc: "Temperature-controlled logistics for perishables and pharmaceuticals. Real-time temp tracking.",
      types: "Refrigerated 14ft to 32ft (-20°C to +25°C)",
      routes: "Specialized food & pharma corridors",
      pricing: "Premium lane rates with temp-adherence SLA."
    },
    { 
      id: "express",
      title: "Express Delivery", 
      desc: "Time-critical shipments with team drivers for non-stop transit.",
      types: "Air suspension vehicles, Fast-track e-com vans",
      routes: "High-speed highway networks",
      pricing: "Premium fixed rate for guaranteed TAT."
    }
  ];

  return (
    <div className="container mx-auto px-6 md:px-12 py-12 max-w-4xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Built for Every Load Type</h1>
        <p className="text-white/60 max-w-2xl mx-auto">From single pallets to entire fleets, we have the network and capacity to move your goods efficiently.</p>
      </div>

      <Accordion.Root type="single" collapsible className="space-y-4 mb-24">
        {services.map((service) => (
          <Accordion.Item value={service.id} key={service.id} className="overflow-hidden rounded-3xl group">
            <Accordion.Header>
              <Accordion.Trigger className="w-full text-left">
                <GlassCard hoverLift={false} heavy className="p-6 md:p-8 flex justify-between items-center rounded-3xl">
                  <h2 className="text-2xl font-bold">{service.title}</h2>
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-data-[state=open]:rotate-180 transition-transform duration-300">
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </GlassCard>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <div className="p-6 md:p-8 bg-black/20 backdrop-blur-xl border border-white/5 rounded-b-3xl -mt-4 pt-8">
                <p className="text-white/70 mb-8 text-lg leading-relaxed">{service.desc}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <div className="text-white/40 text-sm mb-1 uppercase tracking-wider font-semibold">Vehicles</div>
                    <div className="text-white/90 font-medium">{service.types}</div>
                  </div>
                  <div>
                    <div className="text-white/40 text-sm mb-1 uppercase tracking-wider font-semibold">Routes</div>
                    <div className="text-white/90 font-medium">{service.routes}</div>
                  </div>
                  <div>
                    <div className="text-white/40 text-sm mb-1 uppercase tracking-wider font-semibold">Pricing Note</div>
                    <div className="text-white/90 font-medium">{service.pricing}</div>
                  </div>
                </div>
              </div>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>

      <div className="mt-12 rounded-3xl overflow-hidden relative min-h-[400px] flex items-center border border-white/20 shadow-2xl">
        <img src="/control-room.png" alt="Logistics Control Room" className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
        <div className="relative z-10 p-12 md:p-20 max-w-2xl">
          <h2 className="text-3xl font-bold mb-4 text-white">Mission Control</h2>
          <p className="text-white/70 text-lg leading-relaxed mb-8">Our centralized control tower monitors every shipment 24/7. Predictive analytics route trucks away from weather events and traffic bottlenecks before they happen.</p>
          <Link href="/contact" className="inline-block px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold rounded-full transition-all backdrop-blur-md">
            Talk to an Expert
          </Link>
        </div>
      </div>
    </div>
  );
}
