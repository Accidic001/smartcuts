"use client";
import { motion } from 'framer-motion';
import { Users, Award, Heart, Target } from 'lucide-react';

export default function About(){
  const stats = [
    { number: '8+', label: 'Years Experience', icon: Award },
    { number: '5K+', label: 'Happy Clients', icon: Users },
    { number: '99%', label: 'Client Satisfaction', icon: Heart },
    { number: '15+', label: 'Services', icon: Target }
  ];

  return (
    <section className="py-20 px-6 md:px-20 text-white bg-gradient-to-b from-black to-gray-900 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-6">Our Story</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From a small neighborhood barber to a premium grooming destination, 
            we've stayed true to our roots while embracing excellence.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold">Crafting Confidence Since 2015</h2>
            <p className="text-gray-300 text-lg">
              What started as a passion for the art of barbering has evolved into 
              Smart Cuts - a sanctuary where style meets precision. We believe every 
              cut tells a story, and we're here to help you write yours.
            </p>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-brand">Our Mission</h3>
              <p className="text-gray-300">
                To provide exceptional grooming experiences that boost confidence 
                and leave every client looking and feeling their absolute best.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6">
              {['Professional Team', 'Premium Products', 'Clean Environment', 'Customer First'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-brand rounded-full" />
                  <span className="text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&q=80&auto=format&fit=crop" 
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              alt="Our barbershop interior"
            />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand rounded-2xl -z-10" />
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-brand/30 rounded-2xl -z-10" />
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-brand/30 transition-all"
            >
              <stat.icon className="mx-auto mb-4 text-brand" size={32} />
              <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-white/5 rounded-2xl p-12 border border-white/10 text-center"
        >
          <h2 className="text-3xl font-bold mb-8">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Quality', desc: 'Uncompromising standards in every service' },
              { title: 'Respect', desc: 'For our craft, our space, and every client' },
              { title: 'Innovation', desc: 'Always learning, always improving' }
            ].map((value, i) => (
              <div key={i} className="p-6">
                <div className="w-16 h-16 bg-brand/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-8 h-8 bg-brand rounded-full" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-300">{value.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}