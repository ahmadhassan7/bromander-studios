'use client';

import { motion } from 'framer-motion';
import { Cookie, Info, Settings, Shield, Globe, Clock, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';

export default function CookiePolicy() {
  const [cookiePreferences, setCookiePreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
    preferences: false
  });

  const cookieTypes = [
    {
      id: 'necessary',
      icon: Shield,
      title: 'Necessary Cookies',
      description: 'Essential for website functionality and security',
      examples: ['Session management', 'Security tokens', 'User authentication', 'Load balancing'],
      required: true,
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 'analytics',
      icon: Globe,
      title: 'Analytics Cookies',
      description: 'Help us understand how visitors interact with our website',
      examples: ['Google Analytics', 'User behavior tracking', 'Performance monitoring', 'Traffic sources'],
      required: false,
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 'marketing',
      icon: Settings,
      title: 'Marketing Cookies',
      description: 'Used to deliver relevant advertisements and track campaigns',
      examples: ['Retargeting pixels', 'Social media tracking', 'Ad performance', 'Conversion tracking'],
      required: false,
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 'preferences',
      icon: Info,
      title: 'Preference Cookies',
      description: 'Remember your preferences and personalization choices',
      examples: ['Language settings', 'Display preferences', 'Timezone', 'Accessibility options'],
      required: false,
      color: 'from-orange-500 to-red-500'
    }
  ];

  const handleToggle = (cookieId: string) => {
    if (cookieId !== 'necessary') {
      setCookiePreferences(prev => ({
        ...prev,
        [cookieId]: !prev[cookieId as keyof typeof prev]
      }));
    }
  };

  return (
    <>
      <SmoothScroll />
      <Navbar />
      
      {/* Hero Section - Extended */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-orange-900 to-slate-900">
        {/* Animated Background */}
        <div className="absolute inset-0">
          {/* Floating Cookies Animation */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-6xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [-20, 20, -20],
                rotate: [0, 360],
              }}
              transition={{
                duration: 10 + i * 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              🍪
            </motion.div>
          ))}
          
          <div className="absolute inset-0 bg-black/50" />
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
              <Cookie className="w-4 h-4 text-orange-400" />
              <span className="text-sm font-medium text-orange-300">Transparency First</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="block text-white mb-2">Cookie</span>
              <span className="block bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent">
                Policy
              </span>
            </h1>

            <p className="text-xl text-gray-300 mb-8">
              We use cookies to enhance your experience. Here's everything you need to know 
              about how we use cookies and similar technologies.
            </p>

            <p className="text-sm text-gray-400">
              Last Updated: August 1, 2025
            </p>
          </motion.div>
        </div>
      </section>

      {/* Cookie Manager Variants */}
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
              <Settings className="w-4 h-4 text-orange-400" />
              <span className="text-sm font-medium text-orange-300">Cookie Control Center</span>
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-white">Manage Your</span>{' '}
              <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                Cookie Preferences
              </span>
            </h2>
            <p className="text-gray-400 max-w-3xl mx-auto text-lg">
              Take control of your privacy. Choose which cookies enhance your experience 
              while maintaining essential website functionality.
            </p>
          </motion.div>

          {/* Premium Dark Cookie Cards */}
          <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {cookieTypes.map((cookie, i) => (
              <motion.div
                key={cookie.id}
                  initial={{ opacity: 0, rotateX: -10 }}
                  whileInView={{ opacity: 1, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group perspective-1000"
                >
                  <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-gray-700 transition-all duration-300">
                    {/* Animated gradient overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${cookie.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                    
                    {/* Content */}
                    <div className="relative p-8">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex items-start gap-4">
                          <div className={`relative w-14 h-14 bg-gradient-to-br ${cookie.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                            <cookie.icon className="w-7 h-7 text-white" />
                            {cookie.required && (
                              <div className="absolute -top-2 -right-2 w-5 h-5 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xs">✓</span>
                              </div>
                            )}
                          </div>
                          <div>
                            <h4 className="text-xl font-bold text-white mb-2">{cookie.title}</h4>
                            <p className="text-gray-400 text-sm leading-relaxed">{cookie.description}</p>
                          </div>
                        </div>
                      </div>

                      {/* Examples in a grid */}
                      <div className="grid grid-cols-2 gap-2 mb-6">
                        {cookie.examples.map((example, j) => (
                          <div key={j} className="flex items-center gap-2 text-xs text-gray-500">
                            <div className="w-1 h-1 bg-gray-600 rounded-full" />
                            <span>{example}</span>
                          </div>
                        ))}
                      </div>

                      {/* Toggle Button */}
                      <div className="flex items-center justify-between pt-6 border-t border-gray-800">
                        <span className="text-sm text-gray-500">
                          {cookie.required ? 'Always Active' : 'Your Choice'}
                        </span>
                        <button
                          onClick={() => handleToggle(cookie.id)}
                          disabled={cookie.required}
                          className={`relative w-20 h-10 rounded-full transition-all ${
                            cookiePreferences[cookie.id as keyof typeof cookiePreferences]
                              ? 'bg-gradient-to-r from-orange-600 to-red-600'
                              : 'bg-gray-800 border border-gray-700'
                          } ${cookie.required ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:shadow-lg'}`}
                        >
                          <motion.div
                            animate={{ 
                              x: cookiePreferences[cookie.id as keyof typeof cookiePreferences] ? 42 : 6,
                              scale: cookiePreferences[cookie.id as keyof typeof cookiePreferences] ? 1.1 : 1
                            }}
                            className="absolute top-2 w-6 h-6 bg-white rounded-full shadow-md"
                          />
                          <span className={`absolute inset-0 flex items-center ${
                            cookiePreferences[cookie.id as keyof typeof cookiePreferences] 
                              ? 'justify-start pl-3' 
                              : 'justify-end pr-3'
                          }`}>
                            <span className="text-xs text-white font-medium">
                              {cookiePreferences[cookie.id as keyof typeof cookiePreferences] ? 'ON' : 'OFF'}
                            </span>
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
          </div>

          {/* Save Preferences Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16 pt-8"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all"
            >
              Save Cookie Preferences
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Additional Information */}
      <section className="py-2 bg-black">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-white">Important</span>{' '}
              <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                Cookie Information
              </span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Understanding how cookies work and your rights regarding their usage helps you make informed decisions about your privacy.
            </p>
          </motion.div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 p-6 rounded-2xl border border-gray-800"
            >
              <Clock className="w-8 h-8 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Cookie Duration</h3>
              <p className="text-gray-400 text-sm">
                Most of our cookies expire within 30 days. Session cookies are deleted when you close your browser.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 p-6 rounded-2xl border border-gray-800"
            >
              <XCircle className="w-8 h-8 text-red-500 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Disabling Cookies</h3>
              <p className="text-gray-400 text-sm">
                You can disable cookies in your browser settings, but this may affect the functionality of our website.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 p-6 rounded-2xl border border-gray-800"
            >
              <CheckCircle className="w-8 h-8 text-green-500 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Your Rights</h3>
              <p className="text-gray-400 text-sm">
                Under GDPR, you have the right to access, rectify, or delete any personal data we collect through cookies.
              </p>
            </motion.div>
          </div>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mt-16"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Questions About Cookies?</h2>
            <p className="text-gray-400 mb-8">
              If you have any questions about our use of cookies or this policy, we're here to help.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all"
              >
                Contact Our Team
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}