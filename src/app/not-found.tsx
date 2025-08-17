'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { 
  Home,
  Terminal,
  Code2,
  AlertTriangle,
  ArrowLeft,
  Sparkles
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function NotFound() {
  const containerRef = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.glitch-text', {
        opacity: 0,
        y: 50,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Navbar />
      
      <section className="relative min-h-screen overflow-hidden bg-black flex items-center justify-center">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-red-950/20 to-black" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ff333310_1px,transparent_1px),linear-gradient(to_bottom,#ff333310_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        </div>

        {/* Floating Gradient Orbs */}
        <motion.div
          animate={{ 
            x: [0, 100, 0],
            y: [0, -100, 0]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ 
            x: [0, -100, 0],
            y: [0, 100, 0]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-600/20 rounded-full blur-[120px]"
        />

        {/* Animated Code Lines Background */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <motion.div
            animate={{ y: [-100, 100] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute left-10 font-mono text-xs text-red-500"
          >
            {'if (page === null) { return 404; }'}
          </motion.div>
          <motion.div
            animate={{ y: [100, -100] }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute right-10 font-mono text-xs text-orange-500"
          >
            {'console.error("Page not found");'}
          </motion.div>
          <motion.div
            animate={{ x: [-200, 200] }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/3 font-mono text-xs text-yellow-500"
          >
            {'<Error code={404} message="Not Found" />'}
          </motion.div>
        </div>

        <div ref={containerRef} className="relative z-10 container-custom px-6">
          <div className="max-w-4xl mx-auto text-center">
            {/* Animated 404 with Geometric Shapes */}
            <div className="relative mb-12">
              {/* Rotating Geometric Frames */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute w-64 h-64 border-2 border-red-500/20"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute w-48 h-48 border-2 border-orange-500/20 rotate-45"
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                  className="absolute w-32 h-32 border-2 border-yellow-500/20"
                />
              </div>

              {/* Large 404 Text */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ 
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 0.2
                }}
                className="relative"
              >
                <h1 className="text-[150px] md:text-[200px] font-black leading-none glitch-text">
                  <span className="gradient-text-red">4</span>
                  <motion.span
                    animate={{ 
                      rotateY: [0, 360],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="inline-block gradient-text-gold"
                  >
                    0
                  </motion.span>
                  <span className="gradient-text-red">4</span>
                </h1>
              </motion.div>

              {/* Floating Particles */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    y: [-20, 20],
                    x: [-10, 10],
                    opacity: [0, 0.6, 0]
                  }}
                  transition={{ 
                    duration: 3 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.3,
                    ease: "easeInOut"
                  }}
                  className="absolute"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`
                  }}
                >
                  <Sparkles className="w-4 h-4 text-red-500/60" />
                </motion.div>
              ))}
            </div>

            {/* Error Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-12"
            >
              <div className="inline-flex items-center gap-3 px-6 py-3 mb-6 border border-red-500/30 bg-red-500/10">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <span className="text-sm font-mono text-red-500 uppercase tracking-wider">
                  Error: Page Not Found
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl font-black mb-4">
                <span className="text-white">Lost in the </span>
                <span className="gradient-text-red">Digital Void</span>
              </h2>

              <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-8">
                The page you're looking for has vanished into the digital ether. 
                It might have been moved, deleted, or perhaps it never existed in this timeline.
              </p>

              {/* Terminal Style Error */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="max-w-lg mx-auto mb-12 text-left"
              >
                <div className="border border-white/10 bg-black/50 backdrop-blur-sm p-4 font-mono text-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <Terminal className="w-4 h-4 text-green-500" />
                    <span className="text-green-500">bromander@studios:~$</span>
                  </div>
                  <div className="space-y-1 text-gray-400">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ delay: 0.9, duration: 0.5 }}
                      className="overflow-hidden"
                    >
                      <span className="text-red-500">ERROR 404:</span> Page not found
                    </motion.div>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ delay: 1.1, duration: 0.5 }}
                      className="overflow-hidden"
                    >
                      <span className="text-yellow-500">PATH:</span> {typeof window !== 'undefined' ? window.location.pathname : '/unknown'}
                    </motion.div>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ delay: 1.3, duration: 0.5 }}
                      className="overflow-hidden"
                    >
                      <span className="text-cyan-500">SUGGESTION:</span> Return to homepage
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link 
                href="/" 
                className="group relative px-8 py-4 bg-white text-black font-bold uppercase tracking-wider overflow-hidden hover:text-white transition-colors"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                <span className="relative z-10 flex items-center gap-2">
                  <Home className="w-5 h-5" />
                  Back to Home
                </span>
              </Link>
              
              <Link 
                href="/contact" 
                className="px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-wider hover:bg-white/5 transition-colors flex items-center gap-2"
              >
                <Code2 className="w-5 h-5" />
                Contact Support
              </Link>
            </motion.div>

          </div>
        </div>

        {/* Bottom Gradient Line */}
        <motion.div
          animate={{ 
            scaleX: [0, 1, 0],
            opacity: [0, 1, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent"
        />
      </section>

      <Footer />
    </>
  );
}
