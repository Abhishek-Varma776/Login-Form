import { MapPin, Phone, Sparkles, Mail, Clock, Heart } from "lucide-react";

import { env } from "../../lib/env";

export const Footer = () => (
  <footer id="contact" className="bg-gradient-to-br from-purple-900 via-purple-800 to-pink-900 text-white">
    <div className="section-shell py-12">
      <div className="grid gap-8 md:grid-cols-3">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Sparkles className="h-6 w-6 text-yellow-300" />
              <div className="absolute -inset-1 bg-yellow-300/30 rounded-full blur-lg" />
            </div>
            <h2 className="font-display text-2xl font-bold bg-gradient-to-r from-white to-yellow-200 bg-clip-text text-transparent">
              Glow Herbal
            </h2>
          </div>
          <p className="text-white/80 leading-relaxed">
            Premium home beauty services with verified bookings and elegant customer experience. Bringing salon luxury to your doorstep.
          </p>
          <div className="flex items-center gap-2 pt-2">
            <Heart className="h-4 w-4 text-pink-400 fill-pink-400" />
            <span className="text-sm text-white/70">Made with love for your beauty</span>
          </div>
        </div>
        
        <div className="space-y-4">
          <h3 className="font-semibold text-lg text-yellow-300">Contact & Service Area</h3>
          <div className="space-y-3 text-white/80">
            <p className="flex items-center gap-3 group">
              <div className="bg-white/10 rounded-full p-2 group-hover:bg-white/20 transition-colors">
                <MapPin className="h-4 w-4 text-yellow-300" />
              </div>
              <span>Home service: {env.homeServiceCity} ({env.homeServiceRadiusKm} km radius)</span>
            </p>
            <p className="flex items-center gap-3 group">
              <div className="bg-white/10 rounded-full p-2 group-hover:bg-white/20 transition-colors">
                <Phone className="h-4 w-4 text-yellow-300" />
              </div>
              <span>+91 90000 00000</span>
            </p>
            <p className="flex items-center gap-3 group">
              <div className="bg-white/10 rounded-full p-2 group-hover:bg-white/20 transition-colors">
                <Mail className="h-4 w-4 text-yellow-300" />
              </div>
              <span>hello@glowherbal.com</span>
            </p>
          </div>
        </div>
        
        <div className="space-y-4">
          <h3 className="font-semibold text-lg text-yellow-300">Business Hours</h3>
          <div className="space-y-3 text-white/80">
            <p className="flex items-center gap-3">
              <div className="bg-white/10 rounded-full p-2">
                <Clock className="h-4 w-4 text-yellow-300" />
              </div>
              <div>
                <p className="font-medium">Daily Service</p>
                <p className="text-sm">10:00 AM - 8:00 PM</p>
              </div>
            </p>
            <p className="text-sm text-white/70 pt-2">
              By appointment only<br />
              24/7 customer support
            </p>
          </div>
        </div>
      </div>
      
      <div className="border-t border-white/20 mt-8 pt-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/60">
            Copyright {new Date().getFullYear()} Glow Herbal Beauty Parlour. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-white/60">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
            <span>•</span>
            <span>Refund Policy</span>
          </div>
        </div>
      </div>
    </div>
  </footer>
);
