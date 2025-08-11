'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  ArrowRight, 
  Calendar, 
  Clock, 
  User, 
  Tag, 
  Search,
  Filter,
  TrendingUp,
  Brain,
  Zap,
  Shield,
  Globe,
  Code,
  Target,
  BarChart3,
  Lightbulb,
  BookOpen,
  Star,
  Eye,
  Mail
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

export default function BlogPage() {
  const [heroRef, heroInView] = useInView({ threshold: 0.3 });
  const [postsRef, postsInView] = useInView({ threshold: 0.2 });
  const [newsletterRef, newsletterInView] = useInView({ threshold: 0.3 });

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const categories = [
    { id: 'all', name: 'All Posts', count: 24 },
    { id: 'ai-ml', name: 'AI & Machine Learning', count: 8 },
    { id: 'automation', name: 'Business Automation', count: 6 },
    { id: 'productivity', name: 'Productivity', count: 5 },
    { id: 'tech-trends', name: 'Tech Trends', count: 3 },
    { id: 'case-studies', name: 'Case Studies', count: 2 }
  ];

  const featuredPost = {
    id: 1,
    title: "The Future of AI in Business Automation: What to Expect in 2024",
    excerpt: "Discover the latest trends in AI-powered business automation and how they're reshaping industries. Learn about emerging technologies, implementation strategies, and real-world success stories.",
    author: {
      name: "Carl Oscar",
      avatar: "CO",
      role: "Founder"
    },
    publishedAt: "Dec 15, 2023",
    readTime: "8 min read",
    category: "ai-ml",
    tags: ["AI", "Automation", "Business Strategy", "Technology Trends"],
    image: "/api/placeholder/800/400",
    views: "2.1k",
    featured: true,
    slug: "future-ai-business-automation-2024"
  };

  const blogPosts = [
    {
      id: 2,
      title: "Smart Bookkeeping: How AI is Revolutionizing Financial Management",
      excerpt: "Explore how artificial intelligence is transforming bookkeeping and financial management for businesses of all sizes.",
      author: {
        name: "Sarah Chen",
        avatar: "SC",
        role: "CTO"
      },
      publishedAt: "Dec 12, 2023",
      readTime: "6 min read",
      category: "ai-ml",
      tags: ["Bookkeeping", "AI", "FinTech"],
      image: "/api/placeholder/600/300",
      views: "1.8k",
      slug: "smart-bookkeeping-ai-revolution"
    },
    {
      id: 3,
      title: "5 Ways to Reduce Manual Work with Business Process Automation",
      excerpt: "Learn practical strategies to automate repetitive tasks and improve efficiency in your organization.",
      author: {
        name: "Marcus Rodriguez",
        avatar: "MR",
        role: "Head of Product Design"
      },
      publishedAt: "Dec 10, 2023",
      readTime: "5 min read",
      category: "automation",
      tags: ["Automation", "Productivity", "Process Improvement"],
      image: "/api/placeholder/600/300",
      views: "1.5k",
      slug: "reduce-manual-work-automation"
    },
    {
      id: 4,
      title: "AI Dependency Mapping: Essential Guide for Enterprise Leaders",
      excerpt: "Understanding and managing AI dependencies across your organization is crucial for risk mitigation and optimization.",
      author: {
        name: "Emily Johnson",
        avatar: "EJ",
        role: "VP of Business Development"
      },
      publishedAt: "Dec 8, 2023",
      readTime: "7 min read",
      category: "ai-ml",
      tags: ["AI Governance", "Enterprise", "Risk Management"],
      image: "/api/placeholder/600/300",
      views: "1.3k",
      slug: "ai-dependency-mapping-guide"
    },
    {
      id: 5,
      title: "Case Study: How TechCorp Saved $500K with Smart Automation",
      excerpt: "A detailed look at how one of our clients achieved massive cost savings through intelligent process automation.",
      author: {
        name: "David Kim",
        avatar: "DK",
        role: "Lead AI Engineer"
      },
      publishedAt: "Dec 5, 2023",
      readTime: "9 min read",
      category: "case-studies",
      tags: ["Case Study", "ROI", "Success Story"],
      image: "/api/placeholder/600/300",
      views: "2.3k",
      slug: "techcorp-500k-automation-savings"
    },
    {
      id: 6,
      title: "10 Productivity Hacks Every Business Owner Should Know",
      excerpt: "Boost your productivity with these simple yet effective techniques and tools that successful entrepreneurs use daily.",
      author: {
        name: "Rachel Thompson",
        avatar: "RT",
        role: "Head of Customer Success"
      },
      publishedAt: "Dec 3, 2023",
      readTime: "4 min read",
      category: "productivity",
      tags: ["Productivity", "Tips", "Business Growth"],
      image: "/api/placeholder/600/300",
      views: "1.9k",
      slug: "productivity-hacks-business-owners"
    },
    {
      id: 7,
      title: "The Rise of No-Code Automation: Opportunities and Challenges",
      excerpt: "Examining the growing no-code movement and its impact on business automation accessibility.",
      author: {
        name: "Carl Oscar",
        avatar: "CO",
        role: "Founder"
      },
      publishedAt: "Nov 30, 2023",
      readTime: "6 min read",
      category: "tech-trends",
      tags: ["No-Code", "Automation", "Technology"],
      image: "/api/placeholder/600/300",
      views: "1.7k",
      slug: "rise-no-code-automation"
    },
    {
      id: 8,
      title: "Data Security in the Age of AI: Best Practices for Businesses",
      excerpt: "Essential security considerations when implementing AI solutions in your business operations.",
      author: {
        name: "Sarah Chen",
        avatar: "SC",
        role: "CTO"
      },
      publishedAt: "Nov 28, 2023",
      readTime: "8 min read",
      category: "ai-ml",
      tags: ["Security", "AI", "Data Protection"],
      image: "/api/placeholder/600/300",
      views: "1.4k",
      slug: "data-security-ai-best-practices"
    },
    {
      id: 9,
      title: "Building a Culture of Innovation in Your Organization",
      excerpt: "Strategies for fostering innovation and embracing change in today's fast-paced business environment.",
      author: {
        name: "Emily Johnson",
        avatar: "EJ",
        role: "VP of Business Development"
      },
      publishedAt: "Nov 25, 2023",
      readTime: "7 min read",
      category: "productivity",
      tags: ["Innovation", "Culture", "Leadership"],
      image: "/api/placeholder/600/300",
      views: "1.6k",
      slug: "building-culture-innovation"
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <SmoothScroll />
      <Navbar />
      
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-red-950/20 to-black" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-r from-red-600/20 to-orange-600/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-40 -right-40 w-80 h-80 bg-gradient-to-r from-orange-600/20 to-yellow-600/20 rounded-full blur-3xl"
          />
        </div>

        <div className="container-custom section-padding relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-black/50 backdrop-blur-lg border border-white/10 mb-8">
              <BookOpen className="w-5 h-5 text-orange-500" />
              <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">Insights & Innovation</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-tight">
              <span className="gradient-text-red">BROMANDER</span>
              <br />
              <span className="text-white">INSIGHTS</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              Stay ahead of the curve with expert insights, industry trends, and practical guides on AI, automation, and business innovation.
            </p>

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-white/10 bg-black/50 backdrop-blur-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-orange-500 focus:border-orange-500/50 transition-all"
                />
              </div>
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    setIsDropdownOpen(false);
                  }}
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  onBlur={() => setTimeout(() => setIsDropdownOpen(false), 100)}
                  className="appearance-none px-6 py-4 pr-12 border border-white/10 bg-black/50 backdrop-blur-lg text-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500/50 transition-all cursor-pointer"
                  style={{ WebkitAppearance: 'none', MozAppearance: 'none' }}
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.id} className="bg-black">
                      {category.name} ({category.count})
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg 
                    className={`w-5 h-5 transition-all duration-200 ${isDropdownOpen ? 'text-orange-500 rotate-180' : 'text-gray-400'}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Featured Post */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="group relative bg-black/50 backdrop-blur-sm overflow-hidden border border-white/10 hover:border-orange-500/50 transition-all duration-300"
          >
            <div className="absolute top-6 left-6 z-10">
              <span className="px-4 py-2 bg-gradient-to-r from-red-600 to-orange-600 text-white text-sm font-bold uppercase tracking-wider">
                Featured Post
              </span>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="relative h-64 lg:h-full bg-gradient-to-br from-red-600 to-orange-600">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center text-white">
                    <Brain className="w-12 h-12" />
                  </div>
                </div>
              </div>
              
              <div className="p-8 lg:p-12">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="px-3 py-1 bg-orange-500/20 text-orange-500 text-sm font-semibold uppercase tracking-wider">
                    AI & ML
                  </span>
                  <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{featuredPost.publishedAt}</span>
                    <Clock className="w-4 h-4 ml-4" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>
                
                <h2 className="text-3xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors">
                  {featuredPost.title}
                </h2>
                
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 aspect-square bg-gradient-to-r from-red-600 to-orange-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                      {featuredPost.author.avatar}
                    </div>
                    <div>
                      <p className="text-white font-semibold">{featuredPost.author.name}</p>
                      <p className="text-gray-400 text-sm">{featuredPost.author.role}</p>
                    </div>
                  </div>
                  
                  <motion.a
                    href={`/blog/${featuredPost.slug}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold uppercase tracking-wider hover:from-red-700 hover:to-orange-700 transition-all duration-300 group"
                  >
                    Read Article
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section ref={postsRef} className="section-padding bg-black">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={postsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Latest Articles
            </h2>
            <p className="text-gray-400 text-lg">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'} 
              {selectedCategory !== 'all' && ` in ${categories.find(c => c.id === selectedCategory)?.name}`}
              {searchTerm && ` matching "${searchTerm}"`}
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            animate={postsInView ? "animate" : "initial"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                variants={fadeInUp}
                className="group bg-black/50 backdrop-blur-sm overflow-hidden border border-white/10 hover:border-orange-500/50 transition-all duration-300"
              >
                <div className="relative h-48 bg-gradient-to-br from-red-600 to-orange-600">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center text-white">
                      {post.category === 'ai-ml' && <Brain className="w-8 h-8" />}
                      {post.category === 'automation' && <Zap className="w-8 h-8" />}
                      {post.category === 'productivity' && <Target className="w-8 h-8" />}
                      {post.category === 'tech-trends' && <TrendingUp className="w-8 h-8" />}
                      {post.category === 'case-studies' && <BarChart3 className="w-8 h-8" />}
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 flex items-center space-x-1 text-white/80 text-sm">
                    <Eye className="w-4 h-4" />
                    <span>{post.views}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="px-3 py-1 bg-white/10 text-gray-400 text-sm font-semibold uppercase tracking-wider capitalize">
                      {post.category.replace('-', ' & ')}
                    </span>
                    <div className="flex items-center space-x-2 text-gray-500 text-sm">
                      <Calendar className="w-4 h-4" />
                      <span>{post.publishedAt}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-gray-400 mb-6 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 aspect-square bg-gradient-to-r from-red-600 to-orange-600 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                        {post.author.avatar}
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm">{post.author.name}</p>
                        <p className="text-gray-400 text-xs">{post.readTime}</p>
                      </div>
                    </div>

                    <motion.a
                      href={`/blog/${post.slug}`}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 bg-orange-500/20 flex items-center justify-center text-orange-500 hover:bg-orange-500/30 transition-colors group"
                    >
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </motion.a>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="flex flex-wrap gap-2">
                      {post.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="px-2 py-1 bg-white/10 text-gray-500 text-xs uppercase tracking-wider">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {filteredPosts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">No articles found</h3>
              <p className="text-gray-400 mb-6">
                Try adjusting your search terms or browse different categories.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
                className="btn-primary"
              >
                View All Articles
              </button>
            </motion.div>
          )}

          {/* Load More Button */}
          {filteredPosts.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={postsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-center mt-16"
            >
              <button className="btn-secondary">
                Load More Articles
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section ref={newsletterRef} className="section-padding bg-gradient-to-br from-slate-900 via-orange-900 to-slate-900 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={newsletterInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center mx-auto mb-8">
              <Mail className="w-8 h-8 text-white" />
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Stay Updated with Our Newsletter
            </h2>
            
            <p className="text-xl text-white/80 mb-12 leading-relaxed">
              Get the latest insights on AI, automation, and business innovation delivered straight to your inbox. Join 5,000+ subscribers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-8">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-full border-none bg-white/20 backdrop-blur-lg text-white placeholder-white/70 focus:ring-2 focus:ring-white focus:outline-none"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-black font-bold uppercase tracking-wider hover:bg-gray-100 transition-all duration-300"
              >
                Subscribe
              </motion.button>
            </div>

            <p className="text-white/60 text-sm">
              No spam, ever. Unsubscribe at any time. Read our Privacy Policy.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}