"use client"
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Shield, Clock } from 'lucide-react';

const heroImg = 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1600&q=80&auto=format&fit=crop';

export default function Home() {
  const features = [
    { icon: Star, title: 'Premium Quality', desc: 'Expert barbers with years of experience' },
    { icon: Shield, title: 'Hygiene First', desc: 'Sterilized tools and clean environment' },
    { icon: Clock, title: 'On Time', desc: 'Respect for your busy schedule' }
  ];

  const galleryImages = [
    'https://images.unsplash.com/photo-1567894340315-735d7c361db0?w=400&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80'
  ];

  return (
    <section className="overflow-hidden">
      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url(${heroImg})` }}
        />
        <div className="absolute inset-0 bg-black/60" />
        
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative text-center text-white px-6 max-w-4xl mx-auto"
        >
          <motion.h1 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Precision <span className="text-brand">Cuts</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-200 mb-8"
          >
            Where style meets perfection. Experience the art of barbering.
          </motion.p>
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/booking">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 bg-brand text-black px-8 py-4 rounded-full font-semibold text-lg shadow-lg shadow-brand/25"
              >
                Book Your Session <ArrowRight size={20} />
              </motion.div>
            </Link>
            <Link href="/services">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-3 border-2 border-white/30 px-8 py-4 rounded-full text-lg backdrop-blur-sm hover:bg-white/10 transition-all"
              >
                Explore Services
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="animate-bounce">↓</div>
        </motion.div>
      </header>

      {/* Features Section */}
      <section className="py-20 px-6 md:px-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Why Choose Us</h2>
            <p className="text-gray-400 text-lg">Experience the difference of premium barbering</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="bg-white/5 rounded-2xl p-8 text-center backdrop-blur-sm border border-white/10 hover:border-brand/30 transition-all"
              >
                <div className="w-16 h-16 bg-brand/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="text-brand" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 px-6 md:px-20 bg-black">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Our Work</h2>
            <p className="text-gray-400">See the transformation we create every day</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="overflow-hidden rounded-xl group cursor-pointer"
              >
                <img 
                  src={src} 
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  alt={`Gallery image ${i + 1}`}
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}