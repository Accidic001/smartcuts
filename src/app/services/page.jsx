'use client'
import { Scissors, Clock, Smile, Sparkles, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const services = [
  { 
    title: 'Classic Haircut', 
    desc: 'Precision cut with clipper work, scissor finishing, and style', 
    icon: Scissors, 
    price: '₦2,500',
    features: ['Hair wash', 'Style consultation', 'Premium products'],
    duration: '30 min'
  },
  { 
    title: 'Beard Grooming', 
    desc: 'Shape, line-up, trim and hot towel treatment', 
    icon: Clock, 
    price: '₦1,200',
    features: ['Shape & line-up', 'Hot towel', 'Beard oil'],
    duration: '20 min'
  },
  { 
    title: 'Royal Shave', 
    desc: 'Traditional straight razor shave with premium aftershave', 
    icon: Smile, 
    price: '₦1,500',
    features: ['Hot towel', 'Straight razor', 'Aftershave care'],
    duration: '25 min'
  }
];

export default function Services() {
  return (
    <section className="py-20 px-6 md:px-20 text-white min-h-screen bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Premium grooming services tailored to give you the perfect look
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white/5 rounded-2xl p-8 border border-white/10 hover:border-brand/30 transition-all group backdrop-blur-sm"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 bg-brand/20 rounded-xl">
                  <service.icon className="text-brand" size={32} />
                </div>
                <span className="text-sm text-gray-400 bg-white/5 px-3 py-1 rounded-full">
                  {service.duration}
                </span>
              </div>

              <h3 className="text-2xl font-semibold mb-3 group-hover:text-brand transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-300 mb-6">{service.desc}</p>

              <div className="space-y-3 mb-6">
                {service.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-gray-400">
                    <CheckCircle size={16} className="text-brand" />
                    {feature}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-brand">{service.price}</span>
                <Link href="/booking">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-brand text-black rounded-full font-semibold hover:shadow-lg hover:shadow-brand/25 transition-all"
                  >
                    Book Now
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-20 text-center bg-gradient-to-r from-brand/10 to-brand/5 rounded-2xl p-12 border border-brand/20"
        >
          <Sparkles className="mx-auto mb-4 text-brand" size={48} />
          <h2 className="text-3xl font-bold mb-4">Ready for a Transformation?</h2>
          <p className="text-gray-300 mb-8 text-lg">
            Book your appointment today and experience the Smart Cuts difference
          </p>
          <Link href="/booking">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand text-black px-8 py-4 rounded-full font-semibold text-lg shadow-lg shadow-brand/25"
            >
              Book Your Appointment
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}