'use client';

import { motion } from 'framer-motion';
import { 
  Brain,
  Sparkles,
  Download,
  Flower2,
  Sun,
  Play,
  Apple
} from 'lucide-react';

// ===== HERO VARIANT 1: Original Calming Gradient =====
export function HeroVariant1() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="absolute inset-0">
        <motion.div
          animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-200/30 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-200/30 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-20 text-purple-300/20"
        >
          <Flower2 className="w-24 h-24" />
        </motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 left-20 text-pink-300/20"
        >
          <Sun className="w-20 h-20" />
        </motion.div>
      </div>

      <div className="container mx-auto max-w-7xl px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/60 backdrop-blur-sm border border-purple-200 rounded-full mb-8"
          >
            <Sparkles className="w-4 h-4 text-purple-500" />
            <span className="text-sm font-medium text-purple-700">Mindful Technology</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="block text-gray-800 mb-2">Find Your Balance</span>
            <span className="block bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              with AI
            </span>
          </h1>

          <p className="text-xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto">
            A gentle companion that helps you build a healthier relationship with AI. 
            Track, understand, and improve your digital wellness journey.
          </p>

          <HeroButtons />
        </motion.div>
      </div>
    </section>
  );
}

// ===== HERO VARIANT 2: Dark Glassmorphism =====
export function HeroVariant2() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-50">
          <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-purple-500 rounded-full blur-[200px] opacity-30" />
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-pink-500 rounded-full blur-[200px] opacity-30" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-500 rounded-full blur-[200px] opacity-20" />
        </div>
        
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
        
        <motion.div
          animate={{ y: [-30, 30, -30], rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-32 right-32"
        >
          <div className="w-20 h-20 border border-purple-500/30 rounded-lg backdrop-blur-xl" />
        </motion.div>
        <motion.div
          animate={{ y: [30, -30, 30], rotate: [360, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-32 left-32"
        >
          <div className="w-32 h-32 border border-pink-500/30 rounded-full backdrop-blur-xl" />
        </motion.div>
      </div>

      <div className="container mx-auto max-w-7xl px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full mb-8"
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-300">Mindful Technology</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="block text-white mb-2">Find Your Balance</span>
            <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              with AI
            </span>
          </h1>

          <p className="text-xl text-gray-300 mb-12 leading-relaxed max-w-3xl mx-auto">
            A gentle companion that helps you build a healthier relationship with AI. 
            Track, understand, and improve your digital wellness journey.
          </p>

          <HeroButtons />
        </motion.div>
      </div>
    </section>
  );
}

// ===== HERO VARIANT 3: Minimalist White =====
export function HeroVariant3() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px]">
          <svg viewBox="0 0 500 500" className="w-full h-full opacity-50">
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#EC4899" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <circle cx="250" cy="250" r="200" fill="url(#gradient1)" />
          </svg>
        </div>
        
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px]">
          <svg viewBox="0 0 400 400" className="w-full h-full opacity-30">
            <defs>
              <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <rect x="50" y="50" width="300" height="300" rx="50" fill="url(#gradient2)" transform="rotate(45 200 200)" />
          </svg>
        </div>
        
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]"
        >
          <div className="w-full h-full border-4 border-purple-100 rounded-full" />
        </motion.div>
      </div>

      <div className="container mx-auto max-w-7xl px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full mb-8 shadow-lg"
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Mindful Technology</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="block text-gray-900 mb-2">Find Your Balance</span>
            <span className="block bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              with AI
            </span>
          </h1>

          <p className="text-xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto">
            A gentle companion that helps you build a healthier relationship with AI. 
            Track, understand, and improve your digital wellness journey.
          </p>

          <HeroButtons />
        </motion.div>
      </div>
    </section>
  );
}

// Shared Hero Buttons Component
function HeroButtons() {
  return (
    <>
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
        <motion.a
          href="https://play.google.com/store"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-3 px-8 py-4 bg-black text-white rounded-2xl hover:bg-gray-900 transition-all shadow-xl"
        >
          <Play className="w-6 h-6" />
          <div className="text-left">
            <div className="text-xs opacity-80">Get it on</div>
            <div className="text-lg font-semibold">Google Play</div>
          </div>
        </motion.a>
        
        <motion.a
          href="https://apps.apple.com"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-3 px-8 py-4 bg-black text-white rounded-2xl hover:bg-gray-900 transition-all shadow-xl"
        >
          <Apple className="w-6 h-6" />
          <div className="text-left">
            <div className="text-xs opacity-80">Download on the</div>
            <div className="text-lg font-semibold">App Store</div>
          </div>
        </motion.a>
      </div>

      <p className="text-sm text-gray-500">Free to download • No ads • Privacy first</p>

      {/* Phone Mockup would go here - same for all variants */}
    </>
  );
}