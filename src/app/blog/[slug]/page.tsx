'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  ArrowLeft,
  ArrowRight, 
  Calendar, 
  Clock, 
  User, 
  Tag, 
  Share2,
  Heart,
  MessageCircle,
  Bookmark,
  TrendingUp,
  Brain,
  Zap,
  Target,
  BarChart3,
  Eye,
  Twitter,
  Linkedin,
  Facebook,
  Link,
  Check
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const [slug, setSlug] = useState<string>('');
  
  useEffect(() => {
    params.then(p => setSlug(p.slug));
  }, [params]);
  const [heroRef, heroInView] = useInView({ threshold: 0.3 });
  const [contentRef, contentInView] = useInView({ threshold: 0.2 });
  const [relatedRef, relatedInView] = useInView({ threshold: 0.2 });

  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Mock blog post data (in real app, this would be fetched based on slug)
  const blogPost = {
    id: 1,
    title: "The Future of AI in Business Automation: What to Expect in 2024",
    slug: slug,
    excerpt: "Discover the latest trends in AI-powered business automation and how they're reshaping industries. Learn about emerging technologies, implementation strategies, and real-world success stories.",
    content: `
      <p class="text-xl leading-relaxed mb-8">Artificial Intelligence is revolutionizing the way businesses operate, and 2024 promises to be a pivotal year for AI-powered automation. As we stand on the brink of unprecedented technological advancement, organizations worldwide are discovering new ways to streamline operations, reduce costs, and enhance productivity through intelligent automation.</p>

      <h2 class="text-3xl font-bold mb-6 mt-12">The Current State of AI in Business</h2>
      
      <p class="mb-6">The adoption of AI technologies has accelerated dramatically over the past few years. According to recent studies, over 70% of businesses have implemented some form of AI-driven solution, with automation being the most popular application. This surge in adoption is driven by several key factors:</p>

      <ul class="list-disc pl-8 mb-8 space-y-2">
        <li><strong>Improved accessibility:</strong> AI tools have become more user-friendly and affordable</li>
        <li><strong>Proven ROI:</strong> Companies are seeing measurable returns on their AI investments</li>
        <li><strong>Competitive pressure:</strong> Organizations must adapt to stay competitive</li>
        <li><strong>Technological maturity:</strong> AI solutions are now more reliable and scalable</li>
      </ul>

      <blockquote class="border-l-4 border-orange-500 pl-6 py-4 my-8 bg-orange-500/10 italic text-lg">
        "The companies that will thrive in the coming decade are those that embrace AI not as a replacement for human intelligence, but as an amplifier of human potential." - Industry Expert
      </blockquote>

      <h2 class="text-3xl font-bold mb-6 mt-12">Key Trends Shaping 2024</h2>

      <p class="mb-6">As we look ahead to 2024, several trends are emerging that will define the landscape of AI-powered business automation:</p>

      <h3 class="text-2xl font-semibold mb-4 mt-8">1. Hyper-Personalization at Scale</h3>
      <p class="mb-6">AI systems are becoming increasingly sophisticated at understanding individual customer preferences and behaviors. This enables businesses to deliver highly personalized experiences without the traditional overhead of manual customization.</p>

      <h3 class="text-2xl font-semibold mb-4 mt-8">2. Predictive Automation</h3>
      <p class="mb-6">Moving beyond reactive automation, AI systems are now capable of predicting issues before they occur and taking preventive action. This shift from reactive to proactive automation represents a fundamental change in how businesses operate.</p>

      <h3 class="text-2xl font-semibold mb-4 mt-8">3. Cross-Platform Integration</h3>
      <p class="mb-6">The future of AI automation lies in seamless integration across multiple platforms and systems. Businesses are moving away from siloed solutions toward comprehensive automation ecosystems that span their entire operation.</p>

      <h2 class="text-3xl font-bold mb-6 mt-12">Implementation Strategies for Success</h2>

      <p class="mb-6">Successfully implementing AI automation requires a strategic approach. Here are the key strategies that leading organizations are using:</p>

      <div class="bg-black/50 border border-white/10 p-8 my-8">
        <h4 class="text-xl font-bold mb-4">Best Practices for AI Implementation</h4>
        <ol class="list-decimal pl-6 space-y-3">
          <li><strong>Start Small:</strong> Begin with pilot projects to prove value before scaling</li>
          <li><strong>Focus on Data Quality:</strong> Ensure your data is clean, relevant, and accessible</li>
          <li><strong>Invest in Training:</strong> Prepare your team for the changes AI will bring</li>
          <li><strong>Measure Everything:</strong> Track KPIs to ensure your AI initiatives deliver results</li>
          <li><strong>Stay Flexible:</strong> Be prepared to adapt your strategy as technology evolves</li>
        </ol>
      </div>

      <h2 class="text-3xl font-bold mb-6 mt-12">Real-World Success Stories</h2>

      <p class="mb-6">The impact of AI automation is already being felt across industries. Here are some compelling examples:</p>

      <p class="mb-4"><strong>Manufacturing:</strong> A leading automotive manufacturer reduced production downtime by 40% using predictive maintenance powered by AI.</p>

      <p class="mb-4"><strong>Financial Services:</strong> A major bank automated 80% of their customer service inquiries, reducing response times from hours to minutes.</p>

      <p class="mb-4"><strong>Healthcare:</strong> A hospital system improved patient outcomes by 25% through AI-powered diagnostic assistance and treatment recommendations.</p>

      <h2 class="text-3xl font-bold mb-6 mt-12">Preparing for the Future</h2>

      <p class="mb-6">As we move into 2024 and beyond, organizations must prepare for an increasingly AI-driven world. This preparation involves not just technology adoption, but also cultural and organizational changes.</p>

      <p class="mb-6">The key is to view AI not as a threat to human workers, but as a tool that can augment human capabilities and free people to focus on more strategic, creative, and meaningful work.</p>

      <h2 class="text-3xl font-bold mb-6 mt-12">Conclusion</h2>

      <p class="mb-6">The future of AI in business automation is bright, with 2024 set to be a landmark year for adoption and innovation. Organizations that embrace this technology thoughtfully and strategically will find themselves with significant competitive advantages.</p>

      <p class="text-lg font-medium">The question isn't whether AI will transform your business – it's whether you'll lead that transformation or be left behind. The time to act is now.</p>
    `,
    author: {
      name: "Carl Oscar",
      avatar: "CO",
      role: "Founder",
      bio: "Visionary leader with 15+ years in tech innovation, passionate about transforming industries through AI and automation.",
      social: {
        twitter: "@alexbromander",
        linkedin: "/in/alexbromander"
      }
    },
    publishedAt: "Dec 15, 2023",
    updatedAt: "Dec 15, 2023",
    readTime: "8 min read",
    category: "ai-ml",
    categoryName: "AI & Machine Learning",
    tags: ["AI", "Automation", "Business Strategy", "Technology Trends", "Machine Learning", "Digital Transformation"],
    views: "2.1k",
    likes: 148,
    comments: 23,
    shares: 67
  };

  const relatedPosts = [
    {
      id: 2,
      title: "Smart Bookkeeping: How AI is Revolutionizing Financial Management",
      excerpt: "Explore how artificial intelligence is transforming bookkeeping and financial management for businesses.",
      publishedAt: "Dec 12, 2023",
      readTime: "6 min read",
      category: "ai-ml",
      slug: "smart-bookkeeping-ai-revolution",
      views: "1.8k"
    },
    {
      id: 3,
      title: "5 Ways to Reduce Manual Work with Business Process Automation",
      excerpt: "Learn practical strategies to automate repetitive tasks and improve efficiency in your organization.",
      publishedAt: "Dec 10, 2023",
      readTime: "5 min read",
      category: "automation",
      slug: "reduce-manual-work-automation",
      views: "1.5k"
    },
    {
      id: 4,
      title: "Building a Culture of Innovation in Your Organization",
      excerpt: "Strategies for fostering innovation and embracing change in today's fast-paced business environment.",
      publishedAt: "Nov 25, 2023",
      readTime: "7 min read",
      category: "productivity",
      slug: "building-culture-innovation",
      views: "1.6k"
    }
  ];

  const handleShare = async (platform: string) => {
    const url = window.location.href;
    const text = blogPost.title;
    
    switch (platform) {
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`);
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`);
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`);
        break;
      case 'copy':
        await navigator.clipboard.writeText(url);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
        break;
    }
  };

  return (
    <>
      <SmoothScroll />
      <Navbar />
      
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20">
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
            className="max-w-4xl mx-auto"
          >
            {/* Back Button */}
            <motion.a
              href="/blog"
              initial={{ opacity: 0, x: -20 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center space-x-2 text-orange-500 hover:text-orange-400 transition-colors mb-8 group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Blog</span>
            </motion.a>

            {/* Category and Meta */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 mb-8"
            >
              <span className="px-4 py-2 bg-gradient-to-r from-red-600 to-orange-600 text-white text-sm font-bold uppercase tracking-wider">
                {blogPost.categoryName}
              </span>
              <div className="flex items-center space-x-4 text-gray-400">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>{blogPost.publishedAt}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>{blogPost.readTime}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Eye className="w-4 h-4" />
                  <span>{blogPost.views} views</span>
                </div>
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight text-white"
            >
              {blogPost.title}
            </motion.h1>

            {/* Excerpt */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-xl text-gray-400 mb-12 leading-relaxed"
            >
              {blogPost.excerpt}
            </motion.p>

            {/* Author and Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
            >
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 aspect-square bg-gradient-to-r from-red-600 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  {blogPost.author.avatar}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{blogPost.author.name}</h3>
                  <p className="text-gray-400">{blogPost.author.role}</p>
                  <p className="text-gray-500 text-sm">{blogPost.author.bio}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsLiked(!isLiked)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${
                    isLiked 
                      ? 'bg-red-500/20 text-red-500' 
                      : 'bg-white/10 text-gray-400'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                  <span>{blogPost.likes + (isLiked ? 1 : 0)}</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsBookmarked(!isBookmarked)}
                  className={`p-2 rounded-full transition-all ${
                    isBookmarked 
                      ? 'bg-orange-500/20 text-orange-500' 
                      : 'bg-white/10 text-gray-400'
                  }`}
                >
                  <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
                </motion.button>

                <div className="relative group">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 bg-white/10 text-gray-400 rounded-full"
                  >
                    <Share2 className="w-5 h-5" />
                  </motion.button>

                  <div className="absolute right-0 top-full mt-2 w-48 bg-black/90 backdrop-blur-sm shadow-lg border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                    <div className="p-2">
                      <button
                        onClick={() => handleShare('twitter')}
                        className="w-full flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-white/10 transition-colors"
                      >
                        <Twitter className="w-4 h-4" />
                        <span>Twitter</span>
                      </button>
                      <button
                        onClick={() => handleShare('linkedin')}
                        className="w-full flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-white/10 transition-colors"
                      >
                        <Linkedin className="w-4 h-4" />
                        <span>LinkedIn</span>
                      </button>
                      <button
                        onClick={() => handleShare('facebook')}
                        className="w-full flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-white/10 transition-colors"
                      >
                        <Facebook className="w-4 h-4" />
                        <span>Facebook</span>
                      </button>
                      <button
                        onClick={() => handleShare('copy')}
                        className="w-full flex items-center space-x-3 px-3 py-2 text-gray-300 hover:bg-white/10 transition-colors"
                      >
                        {isCopied ? <Check className="w-4 h-4" /> : <Link className="w-4 h-4" />}
                        <span>{isCopied ? 'Copied!' : 'Copy Link'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section ref={contentRef} className="section-padding bg-black">
        <div className="container mx-auto max-w-4xl">
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={contentInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="prose prose-lg prose-invert max-w-none prose-headings:text-white prose-p:text-gray-300 prose-strong:text-white prose-li:text-gray-300 prose-blockquote:text-gray-400 prose-blockquote:border-orange-500 prose-ul:text-gray-300 prose-ol:text-gray-300 prose-h2:text-white prose-h3:text-white prose-h4:text-white prose-a:text-orange-500 prose-a:no-underline hover:prose-a:text-orange-400"
            dangerouslySetInnerHTML={{ __html: blogPost.content }}
          />

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={contentInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 pt-8 border-t border-white/10"
          >
            <div className="flex items-center space-x-2 mb-4">
              <Tag className="w-5 h-5 text-gray-500" />
              <span className="text-gray-400 font-semibold">Tags:</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {blogPost.tags.map(tag => (
                <span
                  key={tag}
                  className="px-4 py-2 bg-white/10 text-gray-400 hover:bg-orange-500/20 hover:text-orange-500 transition-colors cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Author Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={contentInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 p-8 bg-gradient-to-br from-red-950/20 to-orange-950/20 border border-white/10"
          >
            <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="w-20 h-20 aspect-square bg-gradient-to-r from-red-600 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                {blogPost.author.avatar}
              </div>
              <div className="flex-1">
                <h4 className="text-2xl font-bold text-white mb-2">About {blogPost.author.name}</h4>
                <p className="text-orange-500 font-semibold mb-3">{blogPost.author.role}</p>
                <p className="text-gray-400 leading-relaxed mb-4">{blogPost.author.bio}</p>
                <div className="flex space-x-4">
                  <a href="#" className="text-orange-500 hover:text-orange-400 transition-colors">
                    {blogPost.author.social.twitter}
                  </a>
                  <a href="#" className="text-orange-500 hover:text-orange-400 transition-colors">
                    {blogPost.author.social.linkedin}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Posts */}
      <section ref={relatedRef} className="section-padding bg-gradient-to-b from-black to-red-950/10">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={relatedInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Related Articles
            </h2>
            <p className="text-gray-400 text-lg">
              Continue reading with these related insights and guides
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={relatedInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {relatedPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={relatedInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="group bg-black/50 backdrop-blur-sm overflow-hidden border border-white/10 hover:border-orange-500/50 transition-all duration-300"
              >
                <div className="relative h-48 bg-gradient-to-br from-red-600 to-orange-600">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center text-white">
                      {post.category === 'ai-ml' && <Brain className="w-8 h-8" />}
                      {post.category === 'automation' && <Zap className="w-8 h-8" />}
                      {post.category === 'productivity' && <Target className="w-8 h-8" />}
                      {post.category === 'case-studies' && <BarChart3 className="w-8 h-8" />}
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 flex items-center space-x-1 text-white/80 text-sm">
                    <Eye className="w-4 h-4" />
                    <span>{post.views}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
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
                    <div className="flex items-center space-x-2 text-gray-500 text-sm">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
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
                </div>
              </motion.article>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={relatedInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center mt-12"
          >
            <motion.a
              href="/blog"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary"
            >
              View All Articles
            </motion.a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}