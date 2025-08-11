'use client';

import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Database, Globe, Bell, UserCheck, Mail, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';

export default function PrivacyPolicy() {
  const sections = [
    {
      icon: Database,
      title: 'Information We Collect',
      content: [
        'Personal identification information (Name, email address, phone number)',
        'Usage data and analytics to improve our services',
        'Technical information including IP addresses and browser types',
        'Cookies and similar tracking technologies'
      ]
    },
    {
      icon: Shield,
      title: 'How We Protect Your Data',
      content: [
        'Industry-standard SSL encryption for all data transfers',
        'Regular security audits and penetration testing',
        'Limited access to personal information on a need-to-know basis',
        'Compliance with GDPR and Swedish data protection laws'
      ]
    },
    {
      icon: Globe,
      title: 'How We Use Information',
      content: [
        'To provide and maintain our services',
        'To notify you about changes to our services',
        'To provide customer support and respond to inquiries',
        'To analyze usage patterns and improve user experience'
      ]
    },
    {
      icon: UserCheck,
      title: 'Your Rights',
      content: [
        'Right to access your personal data',
        'Right to rectification of inaccurate data',
        'Right to erasure ("right to be forgotten")',
        'Right to data portability'
      ]
    }
  ];

  return (
    <>
      <SmoothScroll />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-orange-900 to-slate-900">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500 rounded-full blur-[150px]" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-500 rounded-full blur-[150px]" />
          </div>
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="container-custom px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full mb-8"
            >
              <Shield className="w-4 h-4 text-orange-400" />
              <span className="text-sm font-medium text-orange-300">Your Privacy Matters</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="block text-white mb-2">Privacy</span>
              <span className="block bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent">
                Policy
              </span>
            </h1>

            <p className="text-xl text-gray-300 mb-8">
              At Bromander Studios, we are committed to protecting your privacy and ensuring 
              the security of your personal information.
            </p>

            <p className="text-sm text-gray-400">
              Effective Date: August 1, 2025
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="section-padding bg-black relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 pattern-grid opacity-10" />
        
        {/* Gradient Orbs */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-[150px]" />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-600/20 to-red-600/20 border border-orange-500/30 rounded-full mb-8"
            >
              <Shield className="w-4 h-4 text-orange-400" />
              <span className="text-sm font-medium text-orange-300">Data Protection Standards</span>
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-white">Our Commitment to</span>{' '}
              <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                Your Privacy
              </span>
            </h2>
            <p className="text-gray-400 max-w-3xl mx-auto text-lg">
              We follow the highest standards of data protection and privacy, ensuring your information 
              is handled with care and transparency.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {sections.map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, rotateX: -10 }}
                whileInView={{ opacity: 1, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group perspective-1000"
              >
                <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-gray-700 transition-all duration-300">
                  {/* Animated gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-500 opacity-10 group-hover:opacity-20 transition-opacity" />
                  
                  {/* Content */}
                  <div className="relative p-8">
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-6">
                      <div className="relative w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <section.icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2">{section.title}</h3>
                        <p className="text-gray-400 text-sm">
                          {section.title === 'Information We Collect' && 'Data we gather to provide better services'}
                          {section.title === 'How We Protect Your Data' && 'Security measures to keep your data safe'}
                          {section.title === 'How We Use Information' && 'Transparent usage of collected data'}
                          {section.title === 'Your Rights' && 'Control over your personal information'}
                        </p>
                      </div>
                    </div>

                    {/* Content List */}
                    <div className="space-y-3">
                      {section.content.map((item, j) => (
                        <div key={j} className="flex items-start gap-3 text-sm">
                          <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-1.5 flex-shrink-0" />
                          <span className="text-gray-300 leading-relaxed">{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Bottom Action */}
                    <div className="pt-6 mt-6 border-t border-gray-800">
                      <span className="text-xs text-gray-500">Last reviewed: August 1, 2025</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mt-20 pt-16"
          >
            <h2 className="text-3xl font-bold text-white mb-6">Questions About Privacy?</h2>
            <p className="text-gray-400 mb-8">
              If you have any questions or concerns about our privacy practices, please don't hesitate to contact us.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all"
              >
                <Mail className="w-5 h-5" />
                Contact Us
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}