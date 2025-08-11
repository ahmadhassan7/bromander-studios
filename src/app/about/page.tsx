'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  ArrowRight, 
  Users, 
  Target, 
  Award, 
  Heart, 
  Zap, 
  Globe, 
  Lightbulb,
  Shield,
  TrendingUp,
  Coffee,
  Code,
  Rocket,
  Star,
  CheckCircle,
  Eye,
  Handshake,
  Sparkles,
  Brain,
  Calendar,
  MapPin
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function AboutPage() {
  const [heroRef, heroInView] = useInView({ threshold: 0.3 });
  const [missionRef, missionInView] = useInView({ threshold: 0.2 });
  const [valuesRef, valuesInView] = useInView({ threshold: 0.2 });
  const [teamRef, teamInView] = useInView({ threshold: 0.2 });
  const [storyRef, storyInView] = useInView({ threshold: 0.2 });
  const [ctaRef, ctaInView] = useInView({ threshold: 0.3 });

  const coreValues = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation First",
      description: "We push the boundaries of what's possible, constantly exploring new technologies and methodologies to deliver cutting-edge solutions.",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Human-Centered Design",
      description: "Every solution we create puts people first, focusing on user experience, accessibility, and meaningful impact on real lives.",
      gradient: "from-pink-500 to-red-500"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Trust & Transparency",
      description: "We build lasting relationships through honest communication, reliable delivery, and unwavering commitment to our clients' success.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Continuous Growth",
      description: "We're committed to constant learning and improvement, both as individuals and as an organization, staying ahead of industry trends.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Collaborative Spirit",
      description: "We believe the best solutions emerge from diverse perspectives and open collaboration with our team and clients.",
      gradient: "from-purple-500 to-indigo-500"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Impact",
      description: "Our vision extends beyond individual projects to creating solutions that make a positive difference on a global scale.",
      gradient: "from-teal-500 to-blue-500"
    }
  ];

  const teamMembers = [
    {
      name: "Carl Oscar",
      role: "Founder & CEO",
      bio: "Visionary leader with 15+ years in tech innovation. Former VP of Engineering at Fortune 500 companies, passionate about transforming industries through AI and automation.",
      image: "AB",
      expertise: ["Strategic Leadership", "AI/ML", "Product Strategy"],
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "Sarah Chen",
      role: "Chief Technology Officer",
      bio: "Full-stack architect and AI specialist. Led engineering teams at major tech companies, expert in building scalable systems that serve millions of users.",
      image: "SC",
      expertise: ["System Architecture", "AI/ML Engineering", "Cloud Infrastructure"],
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "Marcus Rodriguez",
      role: "Head of Product Design",
      bio: "Design thinking evangelist with a passion for creating intuitive user experiences. Previously led design teams at award-winning startups and agencies.",
      image: "MR",
      expertise: ["UX/UI Design", "Design Systems", "User Research"],
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "Emily Johnson",
      role: "VP of Business Development",
      bio: "Strategic partnerships expert with extensive experience in scaling B2B SaaS companies from startup to enterprise level.",
      image: "EJ",
      expertise: ["Business Strategy", "Partnership Development", "Market Expansion"],
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "David Kim",
      role: "Lead AI Engineer",
      bio: "Machine learning researcher turned industry practitioner. PhD in Computer Science with focus on natural language processing and computer vision.",
      image: "DK",
      expertise: ["Machine Learning", "NLP", "Computer Vision"],
      linkedin: "#",
      twitter: "#"
    },
    {
      name: "Rachel Thompson",
      role: "Head of Customer Success",
      bio: "Customer experience champion dedicated to ensuring every client achieves maximum value from our solutions. Expert in change management and training.",
      image: "RT",
      expertise: ["Customer Success", "Training & Support", "Change Management"],
      linkedin: "#",
      twitter: "#"
    }
  ];

  const milestones = [
    {
      year: "2019",
      title: "Company Founded",
      description: "Started with a vision to revolutionize business operations through intelligent automation.",
      icon: <Rocket className="w-6 h-6" />
    },
    {
      year: "2020",
      title: "First Product Launch",
      description: "Launched our flagship Smart Bookkeeping solution, helping 100+ businesses automate their finances.",
      icon: <Sparkles className="w-6 h-6" />
    },
    {
      year: "2021",
      title: "AI Innovation Award",
      description: "Recognized as 'Most Innovative AI Solution' by the Tech Innovation Awards.",
      icon: <Award className="w-6 h-6" />
    },
    {
      year: "2022",
      title: "Team Expansion",
      description: "Grew to 50+ team members across engineering, design, and customer success.",
      icon: <Users className="w-6 h-6" />
    },
    {
      year: "2023",
      title: "AI Reliance Tracker Launch",
      description: "Pioneered AI dependency tracking, helping enterprises manage their AI ecosystems.",
      icon: <Brain className="w-6 h-6" />
    },
    {
      year: "2024",
      title: "Global Expansion",
      description: "Serving 10,000+ customers worldwide with 99.9% uptime and industry-leading support.",
      icon: <Globe className="w-6 h-6" />
    }
  ];

  const stats = [
    { number: 10000, suffix: "+", label: "Happy Customers" },
    { number: 50, suffix: "+", label: "Team Members" },
    { number: 99.9, suffix: "%", label: "Uptime" },
    { number: 24, suffix: "/7", label: "Support" }
  ];

  return (
    <>
      <SmoothScroll />
      <Navbar />
      
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-indigo-50 to-purple-50 dark:from-gray-950 dark:via-indigo-950/20 dark:to-purple-950/20">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-r from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-40 -right-40 w-80 h-80 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl"
          />
        </div>

        <div className="container-custom section-padding relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/50 dark:bg-gray-900/50 backdrop-blur-lg rounded-full border border-white/20 dark:border-gray-800/20 mb-8">
              <Users className="w-5 h-5 text-indigo-600" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Meet the Team Behind the Innovation</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
              <span className="gradient-text">Transforming Ideas</span>
              <br />
              <span className="text-gray-900 dark:text-white">Into Reality</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              We're a passionate team of innovators, engineers, and visionaries dedicated to creating digital solutions that make a real difference in how businesses operate and grow.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12"
            >
              {stats.map((stat, index) => (
                <div key={stat.label} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-2">
                    {stat.number}{stat.suffix}
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-lg px-10 py-5 group"
            >
              Join Our Team
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section ref={missionRef} className="section-padding bg-white dark:bg-gray-950">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={missionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-full border border-indigo-200 dark:border-indigo-800 mb-8">
                <Target className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <span className="text-sm font-medium text-indigo-700 dark:text-indigo-300">Our Mission</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
                Empowering Businesses Through <span className="gradient-text">Intelligent Innovation</span>
              </h2>

              <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                Our mission is to democratize access to cutting-edge technology solutions that traditionally only large corporations could afford. We believe every business, regardless of size, deserves tools that can transform their operations and accelerate their growth.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Accessibility First</h4>
                    <p className="text-gray-600 dark:text-gray-400">Making enterprise-grade solutions accessible to businesses of all sizes.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Innovation with Purpose</h4>
                    <p className="text-gray-600 dark:text-gray-400">Creating solutions that solve real problems and drive meaningful impact.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Sustainable Growth</h4>
                    <p className="text-gray-600 dark:text-gray-400">Building long-term partnerships that grow and evolve with our clients.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={missionInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-indigo-600 to-purple-600 rounded-3xl p-8 text-white">
                <div className="absolute -inset-1 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-3xl blur opacity-30"></div>
                <div className="relative">
                  <Eye className="w-16 h-16 text-white/80 mb-8" />
                  
                  <h3 className="text-3xl font-bold mb-6">Our Vision</h3>
                  
                  <p className="text-xl text-indigo-100 leading-relaxed mb-8">
                    "To become the global leader in intelligent business automation, where every organization has access to AI-powered solutions that amplify human potential and drive unprecedented growth."
                  </p>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-white mb-2">2030</div>
                      <p className="text-indigo-200 text-sm">Carbon Neutral Operations</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-white mb-2">1M+</div>
                      <p className="text-indigo-200 text-sm">Businesses Empowered</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section ref={valuesRef} className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/50 dark:bg-gray-800/50 backdrop-blur-lg rounded-full border border-white/20 dark:border-gray-700/20 mb-8">
              <Heart className="w-5 h-5 text-pink-600" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Our Core Values</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Values That <span className="gradient-text">Drive Us Forward</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              These principles guide every decision we make and every solution we create, ensuring we stay true to our mission while delivering exceptional value.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            animate={valuesInView ? "animate" : "initial"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {coreValues.map((value, index) => (
              <motion.div
                key={value.title}
                variants={fadeInUp}
                className="group relative p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 card-hover"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${value.gradient} rounded-2xl text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section ref={teamRef} className="section-padding bg-white dark:bg-gray-950">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={teamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-full border border-indigo-200 dark:border-indigo-800 mb-8">
              <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span className="text-sm font-medium text-indigo-700 dark:text-indigo-300">Meet Our Team</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              The <span className="gradient-text">Brilliant Minds</span> Behind Our Success
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Our diverse team brings together decades of experience in technology, design, and business strategy to create solutions that truly make a difference.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            animate={teamInView ? "animate" : "initial"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                variants={fadeInUp}
                className="group relative p-8 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-800 card-hover"
              >
                <div className="text-center mb-6">
                  <div className="w-24 h-24 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                    {member.image}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{member.name}</h3>
                  <p className="text-indigo-600 dark:text-indigo-400 font-semibold mb-4">{member.role}</p>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">{member.bio}</p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wide">Expertise</h4>
                  <div className="flex flex-wrap gap-2">
                    {member.expertise.map((skill, idx) => (
                      <span key={idx} className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-center space-x-4 mt-6">
                  <a href={member.linkedin} className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors">
                    <Users className="w-5 h-5" />
                  </a>
                  <a href={member.twitter} className="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center text-white hover:bg-sky-600 transition-colors">
                    <Users className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Company Story Timeline */}
      <section ref={storyRef} className="section-padding bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={storyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-lg rounded-full border border-white/20 mb-8">
              <Calendar className="w-5 h-5 text-white" />
              <span className="text-sm font-medium text-white">Our Journey</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              From Startup to Global Leader
            </h2>
            <p className="text-xl text-indigo-100 max-w-3xl mx-auto">
              Every great company has a story. Here's how we've grown from a small team with big dreams to a global leader in business automation.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            animate={storyInView ? "animate" : "initial"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                variants={fadeInUp}
                className="relative group"
              >
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                      {milestone.icon}
                    </div>
                    <div className="text-3xl font-bold text-white">{milestone.year}</div>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-white">{milestone.title}</h3>
                  <p className="text-indigo-100 leading-relaxed">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-full border border-gray-200 dark:border-gray-700 mb-8">
              <Handshake className="w-5 h-5 text-indigo-600" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Join Our Mission</span>
            </div>

            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight text-gray-900 dark:text-white">
              Ready to <span className="gradient-text">Work Together?</span>
            </h2>
            
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
              Whether you're looking to join our team, partner with us, or explore our solutions, we'd love to hear from you. Let's build something amazing together.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ctaInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-lg px-10 py-5 group"
              >
                Explore Careers
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary text-lg px-10 py-5"
              >
                Contact Us
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={ctaInView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  <MapPin className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Global Presence</h4>
                <p className="text-gray-600 dark:text-gray-400">Remote-first with offices in San Francisco, London, and Singapore</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  <Coffee className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Great Culture</h4>
                <p className="text-gray-600 dark:text-gray-400">Work-life balance, continuous learning, and inclusive environment</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  <Star className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Impact Driven</h4>
                <p className="text-gray-600 dark:text-gray-400">Work on products that make a real difference in people's lives</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}