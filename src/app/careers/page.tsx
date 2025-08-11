'use client';

import { motion } from 'framer-motion';
import { 
  ArrowRight,
  Briefcase,
  MapPin,
  Clock,
  DollarSign,
  Users,
  Zap,
  Heart,
  Target,
  TrendingUp,
  Coffee,
  Gamepad2,
  Globe,
  Sparkles,
  Code,
  Palette,
  Server,
  Brain,
  Shield,
  ChevronRight,
  CheckCircle,
  Star
} from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';

const openPositions = [
  {
    id: 1,
    title: 'Senior Full Stack Developer',
    department: 'Engineering',
    location: 'Stockholm, Sweden',
    type: 'Full-time',
    level: 'Senior',
    salary: '70,000 - 90,000 SEK/month',
    description: 'Build scalable web applications using modern technologies like React, Node.js, and cloud services.',
    requirements: ['5+ years experience', 'React/Next.js', 'Node.js', 'Cloud (AWS/GCP)', 'System design'],
    color: 'from-red-500 to-orange-500'
  },
  {
    id: 2,
    title: 'UI/UX Designer',
    department: 'Design',
    location: 'Stockholm, Sweden',
    type: 'Full-time',
    level: 'Mid-Senior',
    salary: '55,000 - 75,000 SEK/month',
    description: 'Create beautiful, intuitive designs for web and mobile applications that delight users.',
    requirements: ['3+ years experience', 'Figma/Sketch', 'Design systems', 'User research', 'Prototyping'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 3,
    title: 'AI/ML Engineer',
    department: 'Engineering',
    location: 'Stockholm, Sweden',
    type: 'Full-time',
    level: 'Senior',
    salary: '80,000 - 100,000 SEK/month',
    description: 'Develop and deploy machine learning models to power intelligent features across our products.',
    requirements: ['Python/TensorFlow', 'ML algorithms', 'Data pipelines', 'Model deployment', 'NLP/Computer Vision'],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 4,
    title: 'DevOps Engineer',
    department: 'Infrastructure',
    location: 'Stockholm, Sweden',
    type: 'Full-time',
    level: 'Mid-Senior',
    salary: '65,000 - 85,000 SEK/month',
    description: 'Build and maintain scalable infrastructure and CI/CD pipelines for our applications.',
    requirements: ['Docker/Kubernetes', 'CI/CD', 'AWS/GCP', 'Monitoring', 'Infrastructure as Code'],
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 5,
    title: 'Product Manager',
    department: 'Product',
    location: 'Stockholm, Sweden',
    type: 'Full-time',
    level: 'Senior',
    salary: '75,000 - 95,000 SEK/month',
    description: 'Lead product strategy and execution for our flagship applications.',
    requirements: ['5+ years PM experience', 'Agile/Scrum', 'Data analysis', 'Stakeholder management', 'Technical background'],
    color: 'from-yellow-500 to-orange-500'
  }
];

const benefits = [
  {
    icon: Heart,
    title: 'Health & Wellness',
    description: 'Comprehensive health insurance and wellness programs',
    color: 'from-red-500 to-pink-500'
  },
  {
    icon: TrendingUp,
    title: 'Career Growth',
    description: 'Personal development budget and mentorship programs',
    color: 'from-blue-500 to-purple-500'
  },
  {
    icon: Coffee,
    title: 'Work-Life Balance',
    description: 'Flexible hours and generous vacation policy',
    color: 'from-orange-500 to-yellow-500'
  },
  {
    icon: Gamepad2,
    title: 'Fun Environment',
    description: 'Game room, team events, and hackathons',
    color: 'from-green-500 to-teal-500'
  },
  {
    icon: Globe,
    title: 'Remote Friendly',
    description: 'Hybrid work model with home office support',
    color: 'from-purple-500 to-indigo-500'
  },
  {
    icon: DollarSign,
    title: 'Competitive Pay',
    description: 'Market-leading salaries and equity options',
    color: 'from-yellow-500 to-red-500'
  }
];

const values = [
  {
    title: 'Innovation First',
    description: 'We push boundaries and embrace new technologies',
    icon: Zap
  },
  {
    title: 'User Obsessed',
    description: 'Every decision starts with the user experience',
    icon: Users
  },
  {
    title: 'Transparent Culture',
    description: 'Open communication and honest feedback',
    icon: Shield
  },
  {
    title: 'Continuous Learning',
    description: 'We invest in growth and skill development',
    icon: Brain
  }
];

export default function CareersPage() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-black pt-24">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ff333310_1px,transparent_1px),linear-gradient(to_bottom,#ff333310_1px,transparent_1px)] bg-[size:4rem_4rem]" />
          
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
              className="inline-flex items-center gap-2 px-6 py-2 bg-white/5 border border-white/10 rounded-full mb-8"
            >
              <Sparkles className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-medium text-gray-300">We're Hiring!</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-black mb-6">
              <span className="block text-white mb-2">JOIN THE</span>
              <span className="block gradient-text-red">FUTURE</span>
            </h1>

            <p className="text-xl text-gray-400 mb-12 leading-relaxed max-w-3xl mx-auto">
              Build innovative products that impact millions. Work with talented people who are passionate about technology and creating exceptional user experiences.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="#positions" className="px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold uppercase tracking-wider hover:from-red-700 hover:to-orange-700 transition-all">
                View Open Positions
                <ArrowRight className="inline-block ml-2 w-5 h-5" />
              </Link>
              <a href="mailto:hello@bromanderstudios.se" className="px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-wider hover:bg-white/5 transition-all">
                Send Your CV
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-gradient-to-b from-black via-gray-950 to-black">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              <span className="gradient-text-red">OUR VALUES</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              What drives us every day
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-red-600/20 to-orange-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <value.icon className="w-10 h-10 text-orange-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-black">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              <span className="text-white">PERKS &</span>{' '}
              <span className="gradient-text-red">BENEFITS</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              We take care of our team
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative p-8 bg-gradient-to-br from-gray-950 to-black border border-white/10 hover:border-orange-500/50 transition-all"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-orange-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative">
                  <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-lg flex items-center justify-center mb-6`}>
                    <benefit.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-3">{benefit.title}</h3>
                  <p className="text-gray-400">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="positions" className="section-padding bg-gradient-to-b from-black via-gray-950 to-black">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              <span className="gradient-text-red">OPEN POSITIONS</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Find your next opportunity
            </p>
          </motion.div>

          {/* No Positions Available */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center py-20"
          >
            <motion.div
              animate={{ 
                rotate: [0, 360],
              }}
              transition={{ 
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              className="w-24 h-24 mx-auto mb-8"
            >
              <div className="w-full h-full border-4 border-orange-500/20 rounded-full relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-gradient-to-br from-red-500 to-orange-500 rounded-full" />
              </div>
            </motion.div>
            
            <h3 className="text-3xl font-bold text-white mb-4">No Open Positions Right Now</h3>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
              We're not actively hiring at the moment, but we're always interested in meeting talented people. Send us your CV and we'll keep you in mind for future opportunities.
            </p>
            
            <a 
              href="mailto:hello@bromanderstudios.se" 
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold uppercase tracking-wider hover:from-red-700 hover:to-orange-700 transition-all"
            >
              Send Your CV
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-black border-t border-white/10">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              <span className="text-white">DON'T SEE A FIT?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              We're always looking for talented people. Send us your resume and we'll keep you in mind for future opportunities.
            </p>
            <a href="mailto:hello@bromanderstudios.se" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold uppercase tracking-wider hover:from-red-700 hover:to-orange-700 transition-all">
              Send Your CV
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}