'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  CheckCircle, 
  Clock, 
  DollarSign,
  Layers,
  Zap,
  Users,
  Globe,
  Smartphone,
  Database,
  Cloud,
  Lock,
  BarChart,
  Send,
  Sparkles
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';

const services = [
  { id: 'web', name: 'Web Development', icon: Globe },
  { id: 'mobile', name: 'Mobile Apps', icon: Smartphone },
  { id: 'ai', name: 'AI Solutions', icon: Sparkles },
  { id: 'cloud', name: 'Cloud Infrastructure', icon: Cloud },
  { id: 'blockchain', name: 'Blockchain', icon: Lock },
  { id: 'data', name: 'Data Analytics', icon: BarChart },
  { id: 'database', name: 'Database Design', icon: Database },
  { id: 'other', name: 'Other', icon: Layers }
];

const projectSizes = [
  { id: 'small', name: 'Small', description: '1-3 months', price: '$10k - $50k' },
  { id: 'medium', name: 'Medium', description: '3-6 months', price: '$50k - $150k' },
  { id: 'large', name: 'Large', description: '6-12 months', price: '$150k - $500k' },
  { id: 'enterprise', name: 'Enterprise', description: '12+ months', price: '$500k+' }
];

const timelines = [
  { id: 'asap', name: 'ASAP', icon: Zap },
  { id: '1month', name: 'Within 1 month', icon: Clock },
  { id: '3months', name: 'Within 3 months', icon: Clock },
  { id: 'flexible', name: 'Flexible', icon: Clock }
];

export default function EstimatePage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    services: [] as string[],
    projectSize: '',
    timeline: '',
    budget: '',
    description: ''
  });

  const handleServiceToggle = (serviceId: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(serviceId)
        ? prev.services.filter(id => id !== serviceId)
        : [...prev.services, serviceId]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <>
      <SmoothScroll />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-black via-gray-950 to-black overflow-hidden">
        {/* Animated Background */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-red-600/10 to-orange-600/10 rounded-full blur-3xl"
        />
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-block px-6 py-2 mb-6 text-sm font-bold tracking-wider text-orange-500 uppercase"
            >
              Project Estimate
            </motion.span>
            
            <h1 className="text-5xl md:text-7xl font-black mb-6">
              <span className="text-white">Get Your </span>
              <span className="gradient-text-red">Free Quote</span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-8">
              Tell us about your project and receive a detailed estimate within 24 hours
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="section-padding bg-black">
        <div className="container-custom max-w-5xl">
          <form onSubmit={handleSubmit} className="space-y-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-white mb-6">Contact Information</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-400 mb-2">Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-black border border-white/10 text-white focus:border-orange-500 transition-colors outline-none"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-400 mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-black border border-white/10 text-white focus:border-orange-500 transition-colors outline-none"
                    placeholder="john@company.com"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-gray-400 mb-2">Company</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-3 bg-black border border-white/10 text-white focus:border-orange-500 transition-colors outline-none"
                    placeholder="Your Company Name"
                  />
                </div>
              </div>
            </motion.div>

            {/* Services Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-white mb-6">What services do you need?</h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {services.map((service) => (
                  <motion.button
                    key={service.id}
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleServiceToggle(service.id)}
                    className={`p-4 border ${
                      formData.services.includes(service.id)
                        ? 'border-orange-500 bg-orange-500/10 text-orange-500'
                        : 'border-white/10 text-gray-400 hover:border-white/20'
                    } transition-all`}
                  >
                    <service.icon className="w-8 h-8 mx-auto mb-2" />
                    <p className="text-sm font-medium">{service.name}</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Project Size */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-white mb-6">Project Size</h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {projectSizes.map((size) => (
                  <motion.button
                    key={size.id}
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setFormData({ ...formData, projectSize: size.id })}
                    className={`p-6 border text-left ${
                      formData.projectSize === size.id
                        ? 'border-orange-500 bg-orange-500/10'
                        : 'border-white/10 hover:border-white/20'
                    } transition-all`}
                  >
                    <h3 className="text-white font-bold mb-1">{size.name}</h3>
                    <p className="text-gray-500 text-sm mb-2">{size.description}</p>
                    <p className="text-orange-500 font-bold">{size.price}</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-white mb-6">When do you need it?</h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {timelines.map((timeline) => (
                  <motion.button
                    key={timeline.id}
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setFormData({ ...formData, timeline: timeline.id })}
                    className={`p-4 border ${
                      formData.timeline === timeline.id
                        ? 'border-orange-500 bg-orange-500/10 text-orange-500'
                        : 'border-white/10 text-gray-400 hover:border-white/20'
                    } transition-all`}
                  >
                    <timeline.icon className="w-6 h-6 mx-auto mb-2" />
                    <p className="text-sm font-medium">{timeline.name}</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Budget Range */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-white mb-6">Budget Range</h2>
              
              <select
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="w-full px-4 py-3 bg-black border border-white/10 text-white focus:border-orange-500 transition-colors outline-none"
              >
                <option value="">Select your budget range</option>
                <option value="10-25k">$10,000 - $25,000</option>
                <option value="25-50k">$25,000 - $50,000</option>
                <option value="50-100k">$50,000 - $100,000</option>
                <option value="100-250k">$100,000 - $250,000</option>
                <option value="250-500k">$250,000 - $500,000</option>
                <option value="500k+">$500,000+</option>
              </select>
            </motion.div>

            {/* Project Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-white mb-6">Tell us about your project</h2>
              
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={6}
                className="w-full px-4 py-3 bg-black border border-white/10 text-white focus:border-orange-500 transition-colors outline-none resize-none"
                placeholder="Describe your project goals, requirements, and any specific features you need..."
              />
            </motion.div>

            {/* Submit Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="inline-flex items-center gap-3 px-12 py-5 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold uppercase tracking-wider hover:from-red-700 hover:to-orange-700 transition-all"
              >
                Get Your Estimate
                <Send className="w-5 h-5" />
              </motion.button>
              
              <p className="mt-6 text-gray-500 text-sm">
                We'll get back to you within 24 hours with a detailed estimate
              </p>
            </motion.div>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}