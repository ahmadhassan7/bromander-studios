'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Mail, 
  Phone, 
  MapPin, 
  Send,
  MessageSquare,
  Globe,
  Clock,
  Sparkles,
  ChevronRight,
  CheckCircle,
  Zap,
  Shield,
  Users,
  Linkedin,
  Twitter,
  Github,
  Instagram
} from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';

// Dynamic import for Map to avoid SSR issues
const Map = dynamic(() => import('@/components/Map'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
      <div className="text-white">Loading map...</div>
    </div>
  )
});

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
    budget: '',
    timeline: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "hello@bromanderstudios.se",
      link: "mailto:hello@bromanderstudios.se",
      color: "from-red-500 to-orange-500"
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+46 70 123 45 67",
      link: "tel:+46701234567",
      color: "from-orange-500 to-yellow-500"
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Stockholm, Sweden",
      link: "#",
      color: "from-yellow-500 to-red-500"
    }
  ];

  const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Instagram, href: "#", label: "Instagram" }
  ];

  return (
    <>
      <SmoothScroll />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-black pt-24">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black" />
          
          {/* Animated Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ff333310_1px,transparent_1px),linear-gradient(to_bottom,#ff333310_1px,transparent_1px)] bg-[size:4rem_4rem]" />
          
          {/* Floating Orbs */}
          <motion.div
            animate={{ 
              y: [-20, 20, -20],
              x: [-10, 10, -10]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/20 rounded-full blur-[120px]"
          />
          <motion.div
            animate={{ 
              y: [20, -20, 20],
              x: [10, -10, 10]
            }}
            transition={{ 
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-600/20 rounded-full blur-[120px]"
          />
        </div>

        <div className="container-custom px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-black mb-6">
                <span className="block text-white mb-2">GET IN</span>
                <span className="block gradient-text-red">TOUCH</span>
              </h1>

              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                Ready to transform your ideas into reality? Let's discuss your project and build something extraordinary together.
              </p>

              {/* Quick Contact Methods */}
              <div className="space-y-4 mb-12">
                {contactMethods.map((method, i) => (
                  <motion.a
                    key={method.title}
                    href={method.link}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all group"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${method.color} rounded-lg flex items-center justify-center`}>
                      <method.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-500">{method.title}</p>
                      <p className="text-white font-medium">{method.value}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Right Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-orange-600/20 blur-3xl" />
              <div className="relative bg-black border border-white/10 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Send us a message</h2>
                
                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                          Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-orange-500 transition-colors outline-none"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-orange-500 transition-colors outline-none"
                          placeholder="john@company.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-orange-500 transition-colors outline-none"
                        placeholder="Your Company"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                          Budget Range
                        </label>
                        <select
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white focus:border-orange-500 transition-colors outline-none"
                        >
                          <option value="">Select budget</option>
                          <option value="10-25k">$10k - $25k</option>
                          <option value="25-50k">$25k - $50k</option>
                          <option value="50-100k">$50k - $100k</option>
                          <option value="100k+">$100k+</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                          Timeline
                        </label>
                        <select
                          name="timeline"
                          value={formData.timeline}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white focus:border-orange-500 transition-colors outline-none"
                        >
                          <option value="">Select timeline</option>
                          <option value="asap">ASAP</option>
                          <option value="1month">1 Month</option>
                          <option value="3months">3 Months</option>
                          <option value="6months">6+ Months</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Project Details *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-orange-500 transition-colors outline-none resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>

                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                      whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                      className="w-full py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold uppercase tracking-wider hover:from-red-700 hover:to-orange-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Send Message</span>
                        </>
                      )}
                    </motion.button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">Message Sent!</h3>
                    <p className="text-gray-400 mb-6">
                      We'll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          company: '',
                          subject: '',
                          message: '',
                          budget: '',
                          timeline: ''
                        });
                      }}
                      className="px-6 py-3 border border-white/20 text-white font-medium hover:bg-white/5 transition-colors"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="section-padding bg-black border-t border-white/10">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              <span className="text-white">MULTIPLE WAYS TO</span>
              <br />
              <span className="gradient-text-red">CONNECT</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Schedule Call */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group relative p-8 bg-gradient-to-br from-gray-950 to-black border border-white/10 hover:border-red-500/50 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 to-orange-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center mb-6">
                  <MessageSquare className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4">Schedule a Call</h3>
                <p className="text-gray-400 mb-6">
                  Book a 30-minute discovery call to discuss your project requirements and timeline.
                </p>
                
                <Link href="/schedule" className="inline-flex items-center gap-2 text-orange-500 font-medium hover:text-orange-400 transition-colors">
                  Book Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Start Project */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group relative p-8 bg-gradient-to-br from-gray-950 to-black border border-white/10 hover:border-orange-500/50 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-600/10 to-yellow-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-lg flex items-center justify-center mb-6">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4">Start a Project</h3>
                <p className="text-gray-400 mb-6">
                  Ready to begin? Get a detailed project estimate and timeline for your idea.
                </p>
                
                <Link href="/estimate" className="inline-flex items-center gap-2 text-orange-500 font-medium hover:text-orange-400 transition-colors">
                  Get Estimate
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Join Team */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="group relative p-8 bg-gradient-to-br from-gray-950 to-black border border-white/10 hover:border-yellow-500/50 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/10 to-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-red-500 rounded-lg flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4">Join Our Team</h3>
                <p className="text-gray-400 mb-6">
                  Passionate about technology? Explore career opportunities at Bromander Studios.
                </p>
                
                <Link href="/careers" className="inline-flex items-center gap-2 text-orange-500 font-medium hover:text-orange-400 transition-colors">
                  View Careers
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Office Location */}
      <section className="section-padding bg-gradient-to-b from-black via-gray-950 to-black">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              <span className="gradient-text-red">HEADQUARTERS</span>
            </h2>
            <p className="text-xl text-gray-400">Based in the heart of innovation</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="relative bg-gradient-to-br from-gray-950 to-black border border-white/10 rounded-2xl p-8 md:p-12">
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-orange-600/5 rounded-2xl" />
              
              <div className="relative grid md:grid-cols-2 gap-12">
                {/* Office Info */}
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2">Stockholm Office</h3>
                  <p className="text-orange-500 font-medium mb-8">Sweden, Europe</p>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-start gap-4">
                      <MapPin className="w-5 h-5 text-red-500 mt-1" />
                      <div>
                        <p className="text-white font-medium">Address</p>
                        <p className="text-gray-400">Kungsgatan 123<br />111 22 Stockholm<br />Sweden</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <Clock className="w-5 h-5 text-orange-500 mt-1" />
                      <div>
                        <p className="text-white font-medium">Business Hours</p>
                        <p className="text-gray-400">Mon-Fri: 9:00 - 18:00 CET<br />24/7 Emergency Support</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <Globe className="w-5 h-5 text-yellow-500 mt-1" />
                      <div>
                        <p className="text-white font-medium">Time Zone</p>
                        <p className="text-gray-400">Central European Time (CET)</p>
                      </div>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div>
                    <p className="text-white font-medium mb-4">Follow Us</p>
                    <div className="flex gap-3">
                      {socialLinks.map((social) => (
                        <a
                          key={social.label}
                          href={social.href}
                          className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-white/10 hover:border-orange-500/50 transition-all"
                          aria-label={social.label}
                        >
                          <social.icon className="w-5 h-5 text-white" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Map/Visual */}
                <div className="relative">
                  <div className="aspect-square border border-white/10 rounded-lg overflow-hidden">
                    <Map />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}