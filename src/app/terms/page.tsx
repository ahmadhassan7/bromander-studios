'use client';

import { motion } from 'framer-motion';
import { FileText, Scale, AlertCircle, CheckCircle, Ban, Clock, Globe, Briefcase, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';

export default function TermsOfService() {
  const sections = [
    {
      icon: CheckCircle,
      title: 'Acceptance of Terms',
      content: [
        'By accessing our services, you agree to be bound by these Terms',
        'You must be at least 18 years old to use our services',
        'You are responsible for maintaining the confidentiality of your account',
        'These terms are governed by Swedish law'
      ]
    },
    {
      icon: Briefcase,
      title: 'Services & Deliverables',
      content: [
        'We provide digital development and consulting services',
        'All deliverables are subject to agreed project specifications',
        'Timelines are estimates and may vary based on project complexity',
        'Client feedback and revisions are handled per project agreement'
      ]
    },
    {
      icon: Scale,
      title: 'Intellectual Property',
      content: [
        'All custom work created becomes client property upon full payment',
        'We retain the right to showcase work in our portfolio',
        'Third-party licenses remain with their respective owners',
        'Open source components are subject to their individual licenses'
      ]
    },
    {
      icon: Ban,
      title: 'Prohibited Uses',
      content: [
        'Using our services for illegal or unauthorized purposes',
        'Attempting to breach or test our security systems',
        'Copying or redistributing our proprietary content',
        'Misrepresenting your identity or affiliation'
      ]
    },
    {
      icon: AlertCircle,
      title: 'Limitation of Liability',
      content: [
        'Services are provided "as is" without warranties',
        'We are not liable for indirect or consequential damages',
        'Our liability is limited to the amount paid for services',
        'Force majeure events exempt us from liability'
      ]
    },
    {
      icon: Clock,
      title: 'Termination',
      content: [
        'Either party may terminate with 30 days written notice',
        'Immediate termination for breach of terms',
        'Upon termination, all payments become due',
        'Confidentiality obligations survive termination'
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
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0"
          >
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500 rounded-full blur-[150px] opacity-30" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500 rounded-full blur-[150px] opacity-30" />
          </motion.div>
          
          {/* Animated Lines */}
          <div className="absolute inset-0 opacity-10">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-px bg-gradient-to-r from-transparent via-orange-400 to-transparent w-full"
                style={{ top: `${20 + i * 20}%` }}
                animate={{ x: [-1000, 1000] }}
                transition={{ duration: 10 + i * 2, repeat: Infinity, ease: "linear" }}
              />
            ))}
          </div>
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
              <FileText className="w-4 h-4 text-orange-400" />
              <span className="text-sm font-medium text-orange-300">Legal Agreement</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="block text-white mb-2">Terms of</span>
              <span className="block bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent">
                Service
              </span>
            </h1>

            <p className="text-xl text-gray-300 mb-8">
              Please read these terms carefully before using our services. 
              Your use of our services constitutes acceptance of these terms.
            </p>

            <p className="text-sm text-gray-400">
              Last Updated: August 1, 2025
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
          {/* Animated Marquee */}
          <div className="mb-16 overflow-hidden">
            <motion.div
              animate={{ x: [0, -2000] }}
              transition={{ 
                duration: 30,
                repeat: Infinity,
                ease: "linear"
              }}
              className="flex items-center space-x-12 whitespace-nowrap"
            >
              <span className="text-xl font-semibold text-orange-600">Professional Services</span>
              <span className="text-xl font-semibold text-red-600">Swedish Law</span>
              <span className="text-xl font-semibold text-orange-600">Client Satisfaction</span>
              <span className="text-xl font-semibold text-red-600">Data Protection</span>
              <span className="text-xl font-semibold text-orange-600">Quality Assurance</span>
              <span className="text-xl font-semibold text-red-600">Transparent Terms</span>
              
              {/* Duplicate for seamless loop */}
              <span className="text-xl font-semibold text-orange-600">Professional Services</span>
              <span className="text-xl font-semibold text-red-600">Swedish Law</span>
              <span className="text-xl font-semibold text-orange-600">Client Satisfaction</span>
              <span className="text-xl font-semibold text-red-600">Data Protection</span>
              <span className="text-xl font-semibold text-orange-600">Quality Assurance</span>
              <span className="text-xl font-semibold text-red-600">Transparent Terms</span>
            </motion.div>
          </div>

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
              <FileText className="w-4 h-4 text-orange-400" />
              <span className="text-sm font-medium text-orange-300">Legal Framework</span>
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-white">Clear & Transparent</span>{' '}
              <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                Terms of Service
              </span>
            </h2>
            <p className="text-gray-400 max-w-3xl mx-auto text-lg">
              Our terms are designed to be fair, transparent, and easy to understand, 
              establishing a clear framework for our professional relationship.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {sections.map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, rotateX: -10 }}
                whileInView={{ opacity: 1, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group perspective-1000"
              >
                <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-gray-700 transition-all duration-300 h-full">
                  {/* Animated gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-500 opacity-10 group-hover:opacity-20 transition-opacity" />
                  
                  {/* Content */}
                  <div className="relative p-6 h-full flex flex-col">
                    {/* Header */}
                    <div className="flex items-start gap-3 mb-5">
                      <div className="relative w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0">
                        <section.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white mb-1">{section.title}</h3>
                        <p className="text-xs text-gray-400">
                          {section.title === 'Acceptance of Terms' && 'Agreement conditions'}
                          {section.title === 'Services & Deliverables' && 'What we provide'}
                          {section.title === 'Intellectual Property' && 'Ownership rights'}
                          {section.title === 'Prohibited Uses' && 'Usage restrictions'}
                          {section.title === 'Limitation of Liability' && 'Legal boundaries'}
                          {section.title === 'Termination' && 'Contract ending'}
                        </p>
                      </div>
                    </div>

                    {/* Content List */}
                    <div className="space-y-2 flex-1">
                      {section.content.map((item, j) => (
                        <div key={j} className="flex items-start gap-2 text-sm">
                          <div className="w-1 h-1 bg-orange-400 rounded-full mt-1.5 flex-shrink-0" />
                          <span className="text-gray-300 leading-relaxed text-xs">{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Bottom Badge */}
                    <div className="pt-4 mt-4 border-t border-gray-800">
                      <span className="text-xs text-gray-500">Section {i + 1} of {sections.length}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Agreement Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Work Together?</h2>
            <p className="text-gray-400 mb-8">
              By proceeding with our services, you acknowledge that you have read, understood, 
              and agree to be bound by these terms of service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/estimate">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all"
                >
                  Get Started
                </motion.button>
              </Link>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gray-800 text-white rounded-xl font-semibold border border-gray-700 hover:bg-gray-700 transition-all"
                >
                  Contact Us
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}