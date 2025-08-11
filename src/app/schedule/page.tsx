'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar,
  Clock,
  Video,
  Phone,
  Users,
  Globe,
  CheckCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  MessageSquare,
  Target,
  Zap,
  Shield,
  Info
} from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';

const meetingTypes = [
  {
    id: 'discovery',
    title: 'Discovery Call',
    duration: '30 min',
    description: 'Initial consultation to understand your project needs and goals',
    icon: MessageSquare,
    color: 'from-blue-500 to-purple-500',
    popular: false
  },
  {
    id: 'demo',
    title: 'Product Demo',
    duration: '45 min',
    description: 'See our solutions in action with a personalized demonstration',
    icon: Target,
    color: 'from-red-500 to-orange-500',
    popular: false
  },
  {
    id: 'technical',
    title: 'Technical Consultation',
    duration: '60 min',
    description: 'Deep dive into technical requirements and architecture',
    icon: Zap,
    color: 'from-green-500 to-emerald-500',
    popular: false
  },
  {
    id: 'partnership',
    title: 'Partnership Discussion',
    duration: '45 min',
    description: 'Explore collaboration and partnership opportunities',
    icon: Users,
    color: 'from-purple-500 to-pink-500',
    popular: false
  }
];

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
];

const getDaysInMonth = (date: Date) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();
  
  const days = [];
  
  // Add empty cells for days before month starts
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null);
  }
  
  // Add all days of the month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(new Date(year, month, i));
  }
  
  return days;
};

export default function SchedulePage() {
  const [selectedType, setSelectedType] = useState('demo');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const days = getDaysInMonth(currentMonth);
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                      'July', 'August', 'September', 'October', 'November', 'December'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const isDateAvailable = (date: Date | null) => {
    if (!date) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Don't allow past dates or weekends
    if (date < today) return false;
    if (date.getDay() === 0 || date.getDay() === 6) return false;
    
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <>
      <SmoothScroll />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-[40vh] flex items-center overflow-hidden bg-black pt-24">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ff333310_1px,transparent_1px),linear-gradient(to_bottom,#ff333310_1px,transparent_1px)] bg-[size:4rem_4rem]" />
          
          {/* Floating Orbs */}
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
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-6 py-2 bg-white/5 border border-white/10 rounded-full mb-8"
            >
              <Calendar className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-medium text-gray-300">Book a Meeting</span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-black mb-6">
              <span className="block text-white mb-2">SCHEDULE A</span>
              <span className="block gradient-text-red">CONSULTATION</span>
            </h1>

            <p className="text-xl text-gray-400 leading-relaxed">
              Choose a convenient time to discuss your project with our experts
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="section-padding bg-black">
        <div className="container-custom">
          {!isSubmitted ? (
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Left - Meeting Types & Calendar */}
              <div className="lg:col-span-2 space-y-8">
                {/* Meeting Types */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-2xl font-bold text-white mb-6">1. Select Meeting Type</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {meetingTypes.map((type) => (
                      <motion.button
                        key={type.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedType(type.id)}
                        className={`relative p-6 text-left border transition-all ${
                          selectedType === type.id 
                            ? 'border-orange-500 bg-orange-500/10' 
                            : 'border-white/10 hover:border-white/20 bg-black'
                        }`}
                      >
                        {type.popular && (
                          <span className="absolute top-4 right-4 px-2 py-1 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold">
                            POPULAR
                          </span>
                        )}
                        <div className={`w-12 h-12 bg-gradient-to-br ${type.color} rounded-lg flex items-center justify-center mb-4`}>
                          <type.icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-1">{type.title}</h3>
                        <p className="text-sm text-gray-500 mb-2">{type.duration}</p>
                        <p className="text-sm text-gray-400">{type.description}</p>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>

                {/* Calendar */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <h2 className="text-2xl font-bold text-white mb-6">2. Select Date</h2>
                  <div className="bg-gradient-to-br from-gray-950 to-black border border-white/10 rounded-lg p-6">
                    {/* Calendar Header */}
                    <div className="flex items-center justify-between mb-6">
                      <button
                        onClick={handlePrevMonth}
                        className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5 text-white" />
                      </button>
                      <h3 className="text-lg font-bold text-white">
                        {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                      </h3>
                      <button
                        onClick={handleNextMonth}
                        className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                      >
                        <ChevronRight className="w-5 h-5 text-white" />
                      </button>
                    </div>

                    {/* Day Names */}
                    <div className="grid grid-cols-7 gap-2 mb-2">
                      {dayNames.map(day => (
                        <div key={day} className="text-center text-xs font-medium text-gray-500 py-2">
                          {day}
                        </div>
                      ))}
                    </div>

                    {/* Calendar Days */}
                    <div className="grid grid-cols-7 gap-2">
                      {days.map((date, index) => {
                        const isAvailable = isDateAvailable(date);
                        const isSelected = date && selectedDate && 
                          date.toDateString() === selectedDate.toDateString();
                        
                        return (
                          <button
                            key={index}
                            onClick={() => date && isAvailable && setSelectedDate(date)}
                            disabled={!date || !isAvailable}
                            className={`
                              aspect-square flex items-center justify-center text-sm font-medium
                              transition-all rounded-lg
                              ${!date ? 'cursor-default' : ''}
                              ${date && !isAvailable ? 'text-gray-700 cursor-not-allowed' : ''}
                              ${date && isAvailable && !isSelected ? 'text-white hover:bg-white/10 cursor-pointer' : ''}
                              ${isSelected ? 'bg-gradient-to-br from-red-500 to-orange-500 text-white' : ''}
                            `}
                          >
                            {date?.getDate()}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>

                {/* Time Slots */}
                {selectedDate && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <h2 className="text-2xl font-bold text-white mb-6">3. Select Time (CET)</h2>
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`
                            py-3 px-4 text-sm font-medium rounded-lg transition-all
                            ${selectedTime === time 
                              ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white' 
                              : 'border border-white/10 text-white hover:bg-white/5'
                            }
                          `}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Right - Contact Form */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="sticky top-24"
                >
                  <div className="bg-gradient-to-br from-gray-950 to-black border border-white/10 rounded-lg p-6">
                    <h2 className="text-2xl font-bold text-white mb-6">Your Information</h2>
                    
                    {/* Booking Summary */}
                    {(selectedType || selectedDate || selectedTime) && (
                      <div className="mb-6 p-4 bg-white/5 border border-white/10 rounded-lg">
                        <h3 className="text-sm font-medium text-gray-400 mb-3">Booking Summary</h3>
                        <div className="space-y-2 text-sm">
                          {selectedType && (
                            <div className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-white">
                                {meetingTypes.find(t => t.id === selectedType)?.title}
                              </span>
                            </div>
                          )}
                          {selectedDate && (
                            <div className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-white">
                                {selectedDate.toLocaleDateString('en-US', { 
                                  weekday: 'long', 
                                  year: 'numeric', 
                                  month: 'long', 
                                  day: 'numeric' 
                                })}
                              </span>
                            </div>
                          )}
                          {selectedTime && (
                            <div className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-white">{selectedTime} CET</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                          Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-orange-500 transition-colors outline-none"
                          placeholder="John Doe"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-orange-500 transition-colors outline-none"
                          placeholder="john@company.com"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                          Company
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-orange-500 transition-colors outline-none"
                          placeholder="Your Company"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                          Phone
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-orange-500 transition-colors outline-none"
                          placeholder="+46 70 123 45 67"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                          Message (Optional)
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={3}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-orange-500 transition-colors outline-none resize-none"
                          placeholder="Tell us about your project..."
                        />
                      </div>

                      <motion.button
                        type="submit"
                        disabled={!selectedType || !selectedDate || !selectedTime || isSubmitting}
                        whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                        className="w-full py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold uppercase tracking-wider hover:from-red-700 hover:to-orange-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Booking...</span>
                          </>
                        ) : (
                          <>
                            <Calendar className="w-5 h-5" />
                            <span>Book Meeting</span>
                          </>
                        )}
                      </motion.button>
                    </form>

                    <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                      <div className="flex items-start gap-3">
                        <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                        <div className="text-sm text-gray-400">
                          <p className="mb-1">Meeting will be conducted via Google Meet or Zoom</p>
                          <p>You'll receive a calendar invite with meeting details</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          ) : (
            // Success State
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto text-center py-20"
            >
              <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-white mb-4">Meeting Scheduled!</h2>
              <p className="text-xl text-gray-400 mb-8">
                We've sent a calendar invite to {formData.email} with all the meeting details.
              </p>
              <div className="bg-gradient-to-br from-gray-950 to-black border border-white/10 rounded-lg p-8 mb-8">
                <h3 className="text-lg font-bold text-white mb-4">Meeting Details</h3>
                <div className="space-y-3 text-left max-w-sm mx-auto">
                  <div className="flex items-center gap-3">
                    <Video className="w-5 h-5 text-orange-500" />
                    <span className="text-gray-300">
                      {meetingTypes.find(t => t.id === selectedType)?.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-orange-500" />
                    <span className="text-gray-300">
                      {selectedDate?.toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-orange-500" />
                    <span className="text-gray-300">{selectedTime} CET</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-orange-500" />
                    <span className="text-gray-300">Google Meet / Zoom</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/" className="px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold uppercase tracking-wider hover:from-red-700 hover:to-orange-700 transition-all">
                  Back to Home
                </Link>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setSelectedType('demo');
                    setSelectedDate(null);
                    setSelectedTime(null);
                    setFormData({
                      name: '',
                      email: '',
                      company: '',
                      phone: '',
                      message: ''
                    });
                  }}
                  className="px-6 py-3 border border-white/20 text-white font-bold uppercase tracking-wider hover:bg-white/5 transition-all"
                >
                  Schedule Another
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}