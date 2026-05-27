import { motion } from "framer-motion";
import { ArrowRight, Home, Images, MailCheck, Star, Sparkles, Phone, Clock, CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { GalleryScroller } from "../components/gallery/GalleryScroller";
import { ServiceCard } from "../components/services/ServiceCard";
import { useAuth } from "../context/AuthContext";
import { fetchActiveServices, fetchGalleryItems } from "../lib/queries";
import { customerReviews, fallbackGallery } from "../lib/seed";
import type { GalleryItem, Service } from "../types/domain";

export const LandingPage = () => {
  const { profile } = useAuth();
  const [services, setServices] = useState<Service[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [serviceRows, galleryRows] = await Promise.all([fetchActiveServices(), fetchGalleryItems()]);
        setServices(serviceRows.slice(0, 6));
        setGallery(galleryRows.length > 0 ? galleryRows : fallbackGallery);
      } catch {
        setGallery(fallbackGallery);
      }
    };

    void load();
  }, []);

  return (
    <div className="space-y-14 pb-10">
      <section className="relative overflow-hidden bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700 pb-20 pt-10 text-white">
        <div className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-yellow-300/20 blur-3xl" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />

        <div className="section-shell grid items-center gap-8 pt-8 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="space-y-6">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-yellow-300" />
              <p className="badge bg-white/20 text-white backdrop-blur-sm">PREMIUM HOME BEAUTY SERVICES</p>
            </div>
            <h1 className="font-display text-5xl leading-tight sm:text-6xl lg:text-7xl">
              Glow Herbal
              <span className="block text-3xl sm:text-4xl lg:text-5xl text-yellow-300">Beauty at Your Doorstep</span>
            </h1>
            <p className="max-w-xl text-lg text-white/90 leading-relaxed">
              Transform your beauty routine with our professional home services. From bridal makeup to skincare, we bring the salon experience to you.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link className="btn-primary bg-white text-purple-700 hover:bg-yellow-300 hover:text-purple-900 shadow-lg transform hover:scale-105 transition-all duration-200" to={profile ? (profile.role === "admin" ? "/admin" : "/dashboard") : "/auth"}>
                Book Home Service <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <a className="btn-secondary border-white/40 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm" href="#services">
                Explore Services
              </a>
            </div>
            
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-300" />
                <span className="text-sm">Verified Professionals</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-300" />
                <span className="text-sm">100% Hygienic</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-300" />
                <span className="text-sm">Premium Products</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute -left-4 -top-4 h-12 w-12 rounded-full bg-yellow-300/40 blur-lg animate-pulse" />
            <div className="absolute -right-4 -bottom-4 h-16 w-16 rounded-full bg-pink-300/40 blur-lg animate-pulse" />
            <div className="relative">
              <img
                src="https://cdn.dribbble.com/userupload/30162463/file/original-483e34dac7e03485b6e2d37aa1baf8e6.png?resize=1200x900"
                alt="Beauty salon illustration"
                className="w-full rounded-3xl border-4 border-white/30 bg-white/5 p-2 shadow-2xl transform hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute -bottom-4 -right-4 bg-yellow-400 text-purple-900 rounded-full p-3 shadow-lg">
                <Home className="h-6 w-6" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="services" className="section-shell space-y-8">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="h-6 w-6 text-purple-600" />
            <h2 className="font-display text-4xl lg:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Our Premium Services</h2>
            <Sparkles className="h-6 w-6 text-pink-600" />
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Luxury beauty care delivered to your doorstep with professional expertise and premium products</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ServiceCard
                service={service}
                action={
                  <Link className="btn-primary w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg transform hover:scale-105 transition-all duration-200" to={profile ? `/book/${service.id}` : "/auth"}>
                    Book Now
                  </Link>
                }
              />
            </motion.div>
          ))}
        </div>
      </section>

      <section id="gallery" className="section-shell space-y-4">
        <div className="flex items-center gap-2">
          <Images className="h-5 w-5 text-brand-700" />
          <h2 className="font-display text-4xl text-brand-900">Gallery</h2>
        </div>
        <GalleryScroller items={gallery} />
      </section>

      <section className="section-shell grid gap-6 md:grid-cols-3">
        <motion.article 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="panel group hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-purple-200"
        >
          <div className="flex items-center justify-between">
            <Home className="h-8 w-8 text-purple-600 group-hover:scale-110 transition-transform" />
            <div className="bg-purple-100 text-purple-700 rounded-full px-3 py-1 text-xs font-semibold">CONVENIENT</div>
          </div>
          <h3 className="mt-4 font-display text-2xl text-gray-900">Home Service Only</h3>
          <p className="mt-2 text-gray-600 leading-relaxed">No travel stress. We bring salon-grade services, equipment, and premium products directly to your home.</p>
        </motion.article>
        <motion.article 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="panel group hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-pink-200"
        >
          <div className="flex items-center justify-between">
            <MailCheck className="h-8 w-8 text-pink-600 group-hover:scale-110 transition-transform" />
            <div className="bg-pink-100 text-pink-700 rounded-full px-3 py-1 text-xs font-semibold">SECURE</div>
          </div>
          <h3 className="mt-4 font-display text-2xl text-gray-900">Email Verified Booking</h3>
          <p className="mt-2 text-gray-600 leading-relaxed">Secure account access with email verification. Easy booking management and instant confirmations.</p>
        </motion.article>
        <motion.article 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="panel group hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-yellow-200"
        >
          <div className="flex items-center justify-between">
            <Star className="h-8 w-8 text-yellow-500 group-hover:scale-110 transition-transform" />
            <div className="bg-yellow-100 text-yellow-700 rounded-full px-3 py-1 text-xs font-semibold">PREMIUM</div>
          </div>
          <h3 className="mt-4 font-display text-2xl text-gray-900">Premium Experience</h3>
          <p className="mt-2 text-gray-600 leading-relaxed">Bridal makeup, advanced skincare, and professional hair styling with luxury products and expert techniques.</p>
        </motion.article>
      </section>

      <section className="section-shell space-y-8">
        <div className="text-center space-y-4">
          <h2 className="font-display text-4xl lg:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">What Our Clients Say</h2>
          <p className="text-lg text-gray-600">Real experiences from satisfied customers</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {customerReviews.map((review: { author: string; text: string }, index: number) => (
            <motion.article 
              key={review.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="panel group hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-purple-200 relative"
            >
              <div className="absolute top-4 right-4">
                <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
              </div>
              <p className="text-gray-700 italic leading-relaxed pt-8">"{review.text}"</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-bold">
                  {review.author.charAt(0)}
                </div>
                <p className="font-semibold text-gray-900">{review.author}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
      
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 py-16">
        <div className="section-shell text-center space-y-6">
          <h2 className="font-display text-4xl text-white">Ready to Glow at Home?</h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">Join hundreds of satisfied customers experiencing premium beauty services at their doorstep</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link className="btn-primary bg-white text-purple-700 hover:bg-yellow-300 hover:text-purple-900 shadow-lg transform hover:scale-105 transition-all duration-200" to={profile ? (profile.role === "admin" ? "/admin" : "/dashboard") : "/auth"}>
              Get Started Now
            </Link>
            <div className="flex items-center gap-6 text-white/80">
              <div className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span>Quick Booking</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
