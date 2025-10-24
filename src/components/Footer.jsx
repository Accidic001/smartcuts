"use client";
import { Facebook, Instagram, Twitter, MapPin, Phone, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer(){
  return (
    <footer className="bg-gradient-to-t from-black to-gray-900 py-12 px-6 md:px-20 text-gray-300 border-t border-brand/20">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="text-brand font-bold text-2xl">Smart Cuts</div>
            <p className="text-gray-400">Professional grooming services with precision and style.</p>
            <div className="flex items-center gap-2 text-sm">
              <MapPin size={16} className="text-brand" />
              <span>123 Barber Street, City</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <h3 className="font-semibold text-white">Quick Links</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <a href="/services" className="hover:text-brand transition-colors">Services</a>
              <a href="/about" className="hover:text-brand transition-colors">About</a>
              <a href="/booking" className="hover:text-brand transition-colors">Booking</a>
              <a href="/gallery" className="hover:text-brand transition-colors">Gallery</a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="font-semibold text-white">Connect</h3>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-brand hover:text-black transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-brand hover:text-black transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-brand hover:text-black transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>© {new Date().getFullYear()} Smart Cuts — Crafted with care</div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Clock size={14} />
            <span>Mon-Fri: 9am-7pm | Sat: 9am-6pm</span>
          </div>
        </div>
      </div>
    </footer>
  );
}