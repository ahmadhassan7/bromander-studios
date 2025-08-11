'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import CountUp from 'react-countup';
import { 
  ArrowRight, 
  Sparkles, 
  Zap, 
  Shield,
  TrendingUp,
  Users,
  Award,
  ChevronRight,
  Star,
  CheckCircle,
  Globe,
  Cpu,
  Lock,
  BarChart3,
  Rocket,
  Heart,
  Calculator,
  Brain,
  Lightbulb,
  Palette,
  Code
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';

const stats = [
  { label: 'Active Users', value: 50000, suffix: '+' },
  { label: 'Transactions Processed', value: 2000000, suffix: '+' },
  { label: 'Client Satisfaction', value: 99, suffix: '%' },
  { label: 'Years of Excellence', value: 10, suffix: '+' },
];


const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO at TechCorp',
    content: 'Bromander Studios transformed our business operations. The Smart Bookkeeping app alone saved us 40% in accounting costs.',
    rating: 5,
    image: '/api/placeholder/64/64',
  },
  {
    name: 'Michael Chen',
    role: 'Founder at StartupX',
    content: 'The AI Reliance Tracker helped our team maintain healthy boundaries with AI tools. Productivity up 30%!',
    rating: 5,
    image: '/api/placeholder/64/64',
  },
  {
    name: 'Emily Rodriguez',
    role: 'CTO at InnovateCo',
    content: 'Exceptional quality and attention to detail. Bromander Studios delivers beyond expectations every time.',
    rating: 5,
    image: '/api/placeholder/64/64',
  },
];

export default function Home() {
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-title span', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <SmoothScroll />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden bg-black">
        {/* Dynamic Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-red-950/20 to-black" />
        </div>

        {/* Animated Text Background */}
        <div className="absolute inset-0 overflow-hidden opacity-5">
          <motion.div
            animate={{ x: [-1000, 1000] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute top-20 whitespace-nowrap text-[200px] font-black text-white"
          >
            CODE • BUILD • SCALE • INNOVATE • 
          </motion.div>
          <motion.div
            animate={{ x: [1000, -1000] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-20 whitespace-nowrap text-[200px] font-black text-white"
          >
            DESIGN • DEVELOP • DEPLOY • GROW • 
          </motion.div>
        </div>

        <div className="relative z-10 min-h-screen flex items-center">
          <div className="container-custom px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                {/* Animated Line */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100px" }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="h-1 bg-gradient-to-r from-red-600 to-orange-600 mb-8"
                />

                <h1 className="text-6xl lg:text-7xl font-black mb-6">
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="block text-white mb-2"
                  >
                    BROMANDER
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="block gradient-text-red"
                  >
                    STUDIOS
                  </motion.span>
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="text-xl text-gray-400 mb-8 leading-relaxed"
                >
                  We don't just build software. We craft digital experiences that revolutionize industries, disrupt markets, and define the future.
                </motion.p>

                {/* Feature List */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 }}
                  className="space-y-3 mb-8"
                >
                  {[
                    "AI-Powered Solutions",
                    "Scalable Architecture", 
                    "24/7 Support & Maintenance"
                  ].map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 + i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-red-600 to-orange-600" />
                      <span className="text-gray-500">{item}</span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3 }}
                  className="flex flex-wrap gap-4"
                >
                  <Link 
                    href="/estimate" 
                    className="group relative px-8 py-4 bg-white text-black font-bold uppercase tracking-wider overflow-hidden hover:text-white transition-colors"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                    <span className="relative z-10">Get Estimate</span>
                  </Link>
                  
                  <Link 
                    href="/contact" 
                    className="px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-wider hover:bg-white/5 transition-colors"
                  >
                    Contact Us
                  </Link>
                </motion.div>
              </motion.div>

              {/* Right Visual */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="relative hidden lg:block"
              >
                <div className="relative w-full h-[600px] flex items-center justify-center">
                  {/* 3D Cube Effect */}
                  <div className="relative w-80 h-80">
                    {/* Multiple Rotating Frames */}
                    <motion.div
                      animate={{ 
                        rotateY: 360,
                        rotateX: 360
                      }}
                      transition={{ 
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                      className="absolute inset-0"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <div className="absolute inset-0 border-2 border-red-500/30" />
                      <div className="absolute inset-0 border-2 border-orange-500/30 rotate-45" />
                      <div className="absolute inset-0 border-2 border-yellow-500/30 rotate-90" />
                    </motion.div>

                    {/* Second Layer Rotating Opposite Direction */}
                    <motion.div
                      animate={{ 
                        rotateY: -360,
                        rotateZ: 360
                      }}
                      transition={{ 
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                      className="absolute inset-8"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <div className="absolute inset-0 border border-red-500/20" />
                      <div className="absolute inset-0 border border-orange-500/20 rotate-45" />
                    </motion.div>

                    {/* Third Layer */}
                    <motion.div
                      animate={{ 
                        rotateX: 360,
                        rotateZ: -360
                      }}
                      transition={{ 
                        duration: 35,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                      className="absolute inset-16"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <div className="absolute inset-0 border border-yellow-500/20" />
                      <div className="absolute inset-0 border border-red-500/20 rotate-45" />
                    </motion.div>

                    {/* Subtle Central Glow */}
                    <motion.div
                      animate={{ 
                        scale: [1, 1.2, 1],
                        opacity: [0.1, 0.3, 0.1]
                      }}
                      transition={{ 
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-red-600/20 to-orange-600/20 rounded-full blur-3xl"
                    />

                    {/* Floating Text Elements */}
                    <div className="absolute inset-0">
                      {[
                        { text: 'WEB', position: 'top-0 left-1/2 -translate-x-1/2 -translate-y-full' },
                        { text: 'AI', position: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-full' },
                        { text: 'APPS', position: 'left-0 top-1/2 -translate-y-1/2 -translate-x-full' },
                        { text: 'DATA', position: 'right-0 top-1/2 -translate-y-1/2 translate-x-full' }
                      ].map((item, i) => (
                        <motion.div
                          key={item.text}
                          animate={{ 
                            opacity: [0.3, 1, 0.3],
                            scale: [0.8, 1, 0.8]
                          }}
                          transition={{ 
                            duration: 3,
                            delay: i * 0.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className={`absolute ${item.position}`}
                        >
                          <span className="text-2xl font-black text-white/20">{item.text}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Floating Particles */}
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ 
                          y: [-20, 20],
                          x: [-10, 10],
                          opacity: [0, 0.5, 0]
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
                        <div className="w-1 h-1 bg-gradient-to-br from-red-400 to-orange-400 rounded-full" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Animated Lines */}
                  <div className="absolute inset-0 overflow-hidden">
                    <motion.div
                      animate={{ 
                        x: [-100, 100],
                        opacity: [0, 0.5, 0]
                      }}
                      transition={{ 
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="absolute top-1/3 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-500/50 to-transparent"
                    />
                    <motion.div
                      animate={{ 
                        x: [100, -100],
                        opacity: [0, 0.5, 0]
                      }}
                      transition={{ 
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1.5
                      }}
                      className="absolute bottom-1/3 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 100" className="w-full h-20 fill-black">
            <path d="M0,50 C360,100 1080,0 1440,50 L1440,100 L0,100 Z" opacity="0.5" />
            <path d="M0,70 C360,20 1080,120 1440,70 L1440,100 L0,100 Z" opacity="0.3" />
          </svg>
        </div>
      </section>
      

      {/* Services Section - Why Choose Bromander */}
      <section id="services" className="relative section-padding bg-black overflow-hidden">
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ff333310_1px,transparent_1px),linear-gradient(to_bottom,#ff333310_1px,transparent_1px)] bg-[size:4rem_4rem]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        </div>
        
        {/* Floating Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-600/20 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600/20 rounded-full blur-[120px] animate-float animation-delay-400" />
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "auto" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="inline-block overflow-hidden mb-6"
            >
              <span className="inline-block px-6 py-2 text-sm font-bold tracking-[0.3em] text-orange-500 uppercase">
                Excellence in Every Pixel
              </span>
            </motion.div>
            
            <h2 className="text-6xl md:text-8xl font-black mb-6">
              <span className="block text-white/20 mb-2">Why Choose</span>
              <span className="block">
                {'BROMANDER'.split('').map((char, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="inline-block gradient-text-gold hover:gradient-text-red transition-all duration-300"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            </h2>
            
            <p className="text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
              Transforming visions into digital excellence through cutting-edge technology and unparalleled expertise
            </p>
          </motion.div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[280px]">
            {/* Large Feature Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="col-span-1 md:col-span-2 lg:col-span-2 row-span-1 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-orange-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative h-full border border-white/10 bg-white/[0.02] backdrop-blur-sm p-8 flex flex-col justify-between hover:border-orange-500/50 transition-all duration-300">
                <div>
                  <div className="w-16 h-16 mb-6 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-orange-600 blur-lg opacity-50" />
                    <div className="relative w-full h-full bg-gradient-to-br from-red-600 to-orange-600 flex items-center justify-center">
                      <Cpu className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold gradient-text-red mb-4">AI Solutions</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Harness the power of artificial intelligence with custom ML models, NLP systems, and intelligent automation tailored to your business needs. We specialize in computer vision, natural language processing, predictive analytics, and deep learning solutions that give your business a competitive edge.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Medium Cards */}
            {[
              {
                icon: Globe,
                title: 'Web Development',
                description: 'Next-gen web applications with React, Next.js, Vue, and Angular. Full-stack solutions with Node.js, Python, and serverless architectures. Progressive Web Apps with offline capabilities.',
                gradient: 'from-cyan-600 to-blue-600'
              },
              {
                icon: Shield,
                title: 'Mobile Apps',
                description: 'Native iOS & Android apps, cross-platform solutions with React Native and Flutter. Hybrid apps that work seamlessly across all devices with stunning UX.',
                gradient: 'from-green-600 to-emerald-600'
              }
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="col-span-1 row-span-1 group relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                <div className="relative h-full border border-white/10 bg-white/[0.02] backdrop-blur-sm p-6 flex flex-col justify-between hover:border-white/20 transition-all duration-300">
                  <div>
                    <service.icon className="w-10 h-10 text-orange-500 mb-4" />
                    <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
                  </div>
                  <div className={`w-full h-1 bg-gradient-to-r ${service.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
                </div>
              </motion.div>
            ))}

            {/* Bottom Row Cards */}
            {[
              {
                icon: Zap,
                title: 'Cloud Infrastructure',
                description: 'Scalable solutions on AWS, Azure & GCP. Kubernetes orchestration, microservices architecture, and serverless computing. Auto-scaling and load balancing for high availability.',
                gradient: 'from-yellow-600 to-orange-600'
              },
              {
                icon: Lock,
                title: 'Blockchain & Web3',
                description: 'Smart contracts on Ethereum, Solana, and Polygon. DeFi protocols, NFT marketplaces, and DAOs. Web3 integration with MetaMask and wallet connectivity.',
                gradient: 'from-purple-600 to-pink-600'
              },
              {
                icon: BarChart3,
                title: 'Data Analytics',
                description: 'Real-time insights with Apache Spark and Kafka. Interactive BI dashboards with Tableau and Power BI. Predictive analytics and data warehousing solutions.',
                gradient: 'from-indigo-600 to-blue-600'
              },
              {
                icon: Rocket,
                title: 'DevOps & CI/CD',
                description: 'Automated deployment with Jenkins, GitLab CI, and GitHub Actions. Infrastructure as Code with Terraform. Container orchestration and monitoring.',
                gradient: 'from-red-600 to-orange-600'
              }
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className="col-span-1 row-span-1 group relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                <div className="relative h-full border border-white/10 bg-white/[0.02] backdrop-blur-sm p-6 flex flex-col justify-between hover:border-white/20 transition-all duration-300">
                  <div>
                    <service.icon className="w-8 h-8 text-orange-500 mb-3" />
                    <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
                    <p className="text-gray-500 text-sm">{service.description}</p>
                  </div>
                  <div className={`absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r ${service.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
                </div>
              </motion.div>
            ))}
          </div>


          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-center mt-16"
          >
            <Link href="/estimate" className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold uppercase tracking-wider hover:from-red-700 hover:to-orange-700 transition-all duration-300 group">
              Get Your Free Estimate
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>


      {/* Alternative Products Section - Version 2 */}
      <section className="section-padding bg-black relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-red-950/5 to-black" />
          <motion.div
            animate={{ 
              y: [0, -50, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ 
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut" 
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-orange-600/10 via-transparent to-transparent rounded-full blur-3xl"
          />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block px-6 py-2 mb-6 text-sm font-bold tracking-[0.2em] text-orange-500 uppercase"
            >
              Flagship Solutions
            </motion.span>
            <h2 className="text-6xl md:text-7xl font-black mb-6">
              <span className="gradient-text-red">BROMANDER</span>
              <span className="block text-3xl md:text-4xl text-white/80 mt-2">ORIGINALS</span>
            </h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Cutting-edge products crafted by our studio to revolutionize how businesses operate
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto">
            {/* Smart Bookkeeping Card - Horizontal Layout */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group mb-8"
            >
              <div className="relative">
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-orange-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-lg" />
                
                <div className="relative grid lg:grid-cols-2 gap-8 items-center p-8 lg:p-12 border border-white/5 hover:border-orange-500/30 transition-all duration-500 rounded-lg bg-black/30 backdrop-blur-sm">
                  {/* Left Content */}
                  <div className="space-y-6">
                    <div className="inline-flex items-center gap-3">
                      <div className="w-2 h-8 bg-gradient-to-b from-orange-600 to-red-600" />
                      <span className="text-xs font-bold tracking-[0.2em] text-orange-500 uppercase">01 / Advanced Reconciliation</span>
                    </div>
                    
                    <div>
                      <h3 className="text-4xl lg:text-5xl font-black text-white mb-3">
                        SMART
                        <span className="block gradient-text-gold">BOOKKEEPING</span>
                      </h3>
                      <p className="text-gray-400 text-lg leading-relaxed">
                        Advanced reconciliation engine for Swedish businesses using Fortnox. Automates the tedious work of cleaning, categorizing, and reconciling messy transaction data through intelligent rule-based processing.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {['Fortnox Integration', 'Rule Engine', 'Auto-Reconciliation', 'VAT Management'].map((tag) => (
                        <span key={tag} className="px-3 py-1 text-xs border border-orange-500/30 text-orange-500/80 uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link 
                      href="/products/bookkeeping" 
                      className="inline-flex items-center gap-3 text-orange-500 font-bold uppercase tracking-wider hover:gap-5 transition-all group/link"
                    >
                      <span>View Details</span>
                      <div className="relative w-10 h-10 border border-orange-500/30 group-hover/link:border-orange-500 transition-colors">
                        <ArrowRight className="w-5 h-5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                      </div>
                    </Link>
                  </div>

                  {/* Right Visual */}
                  <div className="relative h-64 lg:h-80">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 to-red-600/20 blur-2xl" />
                    <div className="relative h-full border border-white/10 bg-gradient-to-br from-orange-950/50 to-black/50 backdrop-blur-sm flex items-center justify-center overflow-hidden">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 opacity-30"
                      >
                        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,transparent_30%,orange_50%,transparent_70%)]" />
                      </motion.div>
                      <Calculator className="w-24 h-24 text-orange-500/50" />
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 bg-orange-500/20 text-orange-500 text-xs font-bold">UNDER DEVELOPMENT</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* AI Reliance Tracker Card - Horizontal Layout Reversed */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group"
            >
              <div className="relative">
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-l from-cyan-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-lg" />
                
                <div className="relative grid lg:grid-cols-2 gap-8 items-center p-8 lg:p-12 border border-white/5 hover:border-cyan-500/30 transition-all duration-500 rounded-lg bg-black/30 backdrop-blur-sm">
                  {/* Left Visual */}
                  <div className="relative h-64 lg:h-80 order-2 lg:order-1">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-600/20 to-blue-600/20 blur-2xl" />
                    <div className="relative h-full border border-white/10 bg-gradient-to-br from-cyan-950/50 to-black/50 backdrop-blur-sm flex items-center justify-center overflow-hidden">
                      <motion.div
                        animate={{ 
                          scale: [1, 1.2, 1],
                          opacity: [0.3, 0.5, 0.3]
                        }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute inset-0"
                      >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-cyan-500/30 rounded-full blur-xl" />
                      </motion.div>
                      <Brain className="w-24 h-24 text-cyan-500/50" />
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 bg-cyan-500/20 text-cyan-500 text-xs font-bold">BETA</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Content */}
                  <div className="space-y-6 order-1 lg:order-2">
                    <div className="inline-flex items-center gap-3">
                      <div className="w-2 h-8 bg-gradient-to-b from-cyan-600 to-blue-600" />
                      <span className="text-xs font-bold tracking-[0.2em] text-cyan-500 uppercase">02 / Cognitive Wellness</span>
                    </div>
                    
                    <div>
                      <h3 className="text-4xl lg:text-5xl font-black text-white mb-3">
                        AI RELIANCE
                        <span className="block gradient-text-blue">TRACKER</span>
                      </h3>
                      <p className="text-gray-400 text-lg leading-relaxed">
                        Pro-human app that helps track AI reliance and build awareness. Log AI usage, get mindfulness reports, join human-only discussions, and strengthen independent thinking through reflection tools and cognitive wellness exercises.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {['Usage Analytics', 'Human Community', 'Mindfulness', 'Privacy-First'].map((tag) => (
                        <span key={tag} className="px-3 py-1 text-xs border border-cyan-500/30 text-cyan-500/80 uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link 
                      href="/products/ai-tracker" 
                      className="inline-flex items-center gap-3 text-cyan-500 font-bold uppercase tracking-wider hover:gap-5 transition-all group/link"
                    >
                      <span>View Details</span>
                      <div className="relative w-10 h-10 border border-cyan-500/30 group-hover/link:border-cyan-500 transition-colors">
                        <ArrowRight className="w-5 h-5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Coming Soon Teaser */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-16 text-center"
            >
              <p className="text-gray-600 text-sm uppercase tracking-wider mb-4">More Innovations Coming Soon</p>
              <div className="flex justify-center gap-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-2 h-2 bg-gray-800 rounded-full" />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="relative py-20 bg-black overflow-hidden">
        <div className="relative">
          {/* First Row - Moving Right */}
          <div className="flex items-center mb-4">
            <motion.div
              animate={{ x: [0, -2000] }}
              transition={{
                x: {
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear",
                },
              }}
              className="flex items-center gap-8 whitespace-nowrap"
            >
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center gap-8">
                  <span className="text-6xl md:text-8xl font-black text-white/10">INNOVATE</span>
                  <span className="text-6xl md:text-8xl font-black gradient-text-red">CREATE</span>
                  <span className="text-6xl md:text-8xl font-black text-white/10">TRANSFORM</span>
                  <span className="text-6xl md:text-8xl font-black gradient-text-gold">ELEVATE</span>
                  <span className="text-6xl md:text-8xl font-black text-white/10">DISRUPT</span>
                  <span className="text-6xl md:text-8xl font-black gradient-text-blue">BUILD</span>
                  <span className="text-red-500 text-4xl">•</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Second Row - Moving Left */}
          <div className="flex items-center">
            <motion.div
              animate={{ x: [-2000, 0] }}
              transition={{
                x: {
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear",
                },
              }}
              className="flex items-center gap-8 whitespace-nowrap"
            >
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center gap-8">
                  <span className="text-6xl md:text-8xl font-black gradient-text-blue">DESIGN</span>
                  <span className="text-6xl md:text-8xl font-black text-white/10">DEVELOP</span>
                  <span className="text-6xl md:text-8xl font-black gradient-text-gold">DEPLOY</span>
                  <span className="text-6xl md:text-8xl font-black text-white/10">OPTIMIZE</span>
                  <span className="text-6xl md:text-8xl font-black gradient-text-red">SCALE</span>
                  <span className="text-6xl md:text-8xl font-black text-white/10">GROW</span>
                  <span className="text-orange-500 text-4xl">•</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding bg-gradient-to-b from-black via-red-950/5 to-black relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ff333305_1px,transparent_1px),linear-gradient(to_bottom,#ff333305_1px,transparent_1px)] bg-[size:8rem_8rem]" />
        </div>
        
        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block px-6 py-2 mb-6 text-sm font-bold tracking-wider text-orange-500 uppercase"
              >
                Our Philosophy
              </motion.span>
              
              <h2 className="text-5xl md:text-6xl font-black mb-6">
                <span className="text-white">Code With </span>
                <span className="gradient-text-red">Purpose</span>
              </h2>
              
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                We believe technology should serve humanity, not the other way around. Every line of code we write, every interface we design, and every system we architect is guided by this principle.
              </p>
              
              <div className="space-y-6">
                {[
                  {
                    title: "Human-Centered",
                    description: "Technology that enhances human capabilities without replacing human judgment"
                  },
                  {
                    title: "Privacy-First",
                    description: "Your data belongs to you. We build with privacy and security at the core"
                  },
                  {
                    title: "Sustainable Code",
                    description: "Clean, maintainable, and efficient solutions that stand the test of time"
                  }
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="w-1 bg-gradient-to-b from-red-600 to-orange-600 flex-shrink-0" />
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-gray-500">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative h-[500px] flex items-center justify-center">
                {/* Ripple Effect Circles - More Visible */}
                <motion.div
                  animate={{ 
                    scale: [1, 1.4, 1],
                    opacity: [0.6, 0.2, 0.6],
                    rotate: 360
                  }}
                  transition={{ 
                    scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                    opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                    rotate: { duration: 20, repeat: Infinity, ease: "linear" }
                  }}
                  className="absolute w-96 h-96 border-2 border-red-500/50 rounded-full"
                />
                <motion.div
                  animate={{ 
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0.1, 0.5],
                    rotate: -360
                  }}
                  transition={{ 
                    scale: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
                    opacity: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
                    rotate: { duration: 15, repeat: Infinity, ease: "linear" }
                  }}
                  className="absolute w-72 h-72 border-2 border-orange-500/50 rounded-full"
                />
                <motion.div
                  animate={{ 
                    scale: [1, 1.6, 1],
                    opacity: [0.7, 0.2, 0.7]
                  }}
                  transition={{ 
                    scale: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 },
                    opacity: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }
                  }}
                  className="absolute w-48 h-48 border-2 border-yellow-500/60 rounded-full"
                />
                
                {/* Additional Ripple Layers - More Prominent */}
                <motion.div
                  animate={{ 
                    scale: [0.8, 1.8, 0.8],
                    opacity: [0, 0.4, 0]
                  }}
                  transition={{ 
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeOut"
                  }}
                  className="absolute w-96 h-96 bg-gradient-to-r from-red-600/20 to-orange-600/20 rounded-full blur-2xl"
                />
                
                <motion.div
                  animate={{ 
                    scale: [1, 2, 1],
                    opacity: [0, 0.3, 0]
                  }}
                  transition={{ 
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeOut",
                    delay: 2
                  }}
                  className="absolute w-72 h-72 bg-gradient-to-r from-orange-600/15 to-yellow-600/15 rounded-full blur-3xl"
                />
                
                {/* Center Content */}
                <motion.div 
                  className="relative z-10 text-center"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="text-8xl font-black gradient-text-gold mb-4">05+</div>
                  <p className="text-white text-xl font-bold">Years of Excellence</p>
                  <p className="text-gray-500 mt-2">Building the Future</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section id="process" className="section-padding bg-gradient-to-b from-black via-gray-950 to-black relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 pattern-dots opacity-10" />
        
        {/* Corner Gradients */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-red-600/10 via-transparent to-transparent" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-tl from-orange-600/10 via-transparent to-transparent" />
        
        {/* Animated Lines */}
        <motion.div
          animate={{ 
            opacity: [0.3, 0.6, 0.3],
            scaleX: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="absolute top-1/3 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-600/30 to-transparent"
        />
        <motion.div
          animate={{ 
            opacity: [0.3, 0.6, 0.3],
            scaleX: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-1/3 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-orange-600/30 to-transparent"
        />
        
        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                y: [-20, 20, -20],
                x: [-10, 10, -10],
                opacity: [0.2, 0.4, 0.2]
              }}
              transition={{ 
                duration: 10 + i * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5
              }}
              className="absolute w-2 h-2 bg-orange-500/40 rounded-full"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + i * 10}%`
              }}
            />
          ))}
        </div>
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block px-6 py-2 mb-6 text-sm font-bold tracking-wider text-red-500 uppercase"
            >
              How We Work
            </motion.span>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-white">Our Development </span>
              <span className="gradient-text-red">Process</span>
            </h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">
              From concept to launch, we follow a proven methodology that ensures quality and innovation at every step
            </p>
          </motion.div>

          {/* Timeline Style Process */}
          <div className="relative max-w-5xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-[2px] h-full bg-gradient-to-b from-red-600 via-orange-600 to-yellow-600 opacity-20" />
            
            {[
              {
                number: "01",
                title: "DISCOVERY & RESEARCH",
                description: "Deep dive into your business, market analysis, and competitive landscape. We understand your unique challenges and opportunities.",
                icon: Lightbulb,
                side: "left"
              },
              {
                number: "02",
                title: "STRATEGIC DESIGN",
                description: "User experience mapping, interface design, and prototyping. Every pixel is crafted with purpose and precision.",
                icon: Palette,
                side: "right"
              },
              {
                number: "03",
                title: "AGILE DEVELOPMENT",
                description: "Iterative development with continuous feedback loops. We build, test, and refine in rapid cycles.",
                icon: Code,
                side: "left"
              },
              {
                number: "04",
                title: "LAUNCH & OPTIMIZATION",
                description: "Seamless deployment, performance monitoring, and continuous improvement. Your success is our mission.",
                icon: Rocket,
                side: "right"
              }
            ].map((phase, index) => (
              <motion.div
                key={phase.title}
                initial={{ opacity: 0, x: phase.side === "left" ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`relative flex items-center mb-20 ${
                  phase.side === "right" ? "flex-row-reverse" : ""
                }`}
              >
                {/* Content Card */}
                <div className={`w-1/2 ${phase.side === "left" ? "pr-12 text-right" : "pl-12"}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="group cursor-pointer"
                  >
                    <div className={`mb-4 ${phase.side === "right" ? "text-left" : ""}`}>
                      <span className="text-8xl font-black">
                        {phase.number.split('').map((char, i) => (
                          <span key={i} className="inline-block gradient-text-red">
                            {char}
                          </span>
                        ))}
                      </span>
                    </div>
                    <h3 className={`text-2xl font-black text-white mb-3 group-hover:gradient-text-red transition-all ${phase.side === "right" ? "text-left" : ""}`}>
                      {phase.title}
                    </h3>
                    <p className={`text-gray-500 leading-relaxed ${phase.side === "right" ? "text-left" : ""}`}>
                      {phase.description}
                    </p>
                  </motion.div>
                </div>
                
                {/* Center Node */}
                <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 45 }}
                    className="w-16 h-16 bg-black border-2 border-red-500/50 flex items-center justify-center group"
                  >
                    <phase.icon className="w-8 h-8 text-red-500 group-hover:text-orange-500 transition-colors" />
                  </motion.div>
                </div>
                
                {/* Empty Space */}
                <div className="w-1/2" />
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="relative section-padding bg-black overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-t from-red-950/20 via-black to-black" />
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              rotate: { duration: 60, repeat: Infinity, ease: "linear" },
              scale: { duration: 10, repeat: Infinity, ease: "easeInOut" }
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px]"
          >
            <div className="w-full h-full bg-gradient-conic from-red-600/10 via-transparent to-orange-600/10 blur-3xl" />
          </motion.div>
        </div>
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Animated Text */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <h2 className="text-6xl md:text-8xl font-black mb-6">
                <span className="block text-white mb-2">READY TO</span>
                <span className="block">
                  {'BUILD?'.split('').map((char, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="inline-block gradient-text-red"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              </h2>
            </motion.div>
            
            <p className="text-xl md:text-2xl text-gray-400 mb-12 leading-relaxed">
              Transform your ideas into reality with Bromander Studios
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  href="/contact" 
                  className="group relative inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold uppercase tracking-wider overflow-hidden"
                >
                  <span className="relative z-10">Contact Us</span>
                  <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  href="/estimate" 
                  className="group relative inline-flex items-center gap-3 px-10 py-5 border-2 border-white/20 text-white font-bold uppercase tracking-wider hover:border-orange-500 transition-all overflow-hidden"
                >
                  <span className="relative z-10">Get Estimate</span>
                  <Calculator className="relative z-10 w-5 h-5" />
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
              </motion.div>
            </div>
            
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
}