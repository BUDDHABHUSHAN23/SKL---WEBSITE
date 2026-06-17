import { Link } from "wouter";
import { Truck, Twitter, Linkedin, Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-black/20 backdrop-blur-xl relative z-10 pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <Truck className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                FreightFlow
              </span>
            </Link>
            <p className="text-white/50 max-w-sm mb-6">
              India's fastest full-truckload marketplace. Moving more, wasting less. Built for the modern supply chain.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Product</h3>
            <ul className="space-y-3">
              <li><Link href="/services" className="text-white/50 hover:text-white text-sm transition-colors">Services</Link></li>
              <li><Link href="/track" className="text-white/50 hover:text-white text-sm transition-colors">Track Shipment</Link></li>
              <li><Link href="/quote" className="text-white/50 hover:text-white text-sm transition-colors">Get a Quote</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-white text-sm transition-colors">Carrier Portal</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-white/50 hover:text-white text-sm transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-white/50 hover:text-white text-sm transition-colors">Contact</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-white text-sm transition-colors">Careers</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-white text-sm transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
          <p className="text-white/40 text-sm mb-4 md:mb-0">
            © 2024 FreightFlow Logistics. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-white/40 text-sm">Made with precision.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
