'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { 
  MessageCircle, 
  MapPin, 
  Truck, 
  CreditCard, 
  Heart, 
  ChevronDown, 
  Menu, 
  X,
  Sparkles
} from 'lucide-react';
import { siteConfig } from '../config/site';
import { siteContent, Product } from '../config/content';
import ReelCard from '../components/sections/ReelCard';
import ScrollReveal from '../components/ui/ScrollReveal';
import AnimatedHeading from '../components/ui/AnimatedHeading';
import { 
  fadeUp, 
  fadeIn, 
  staggerContainer, 
  scaleIn, 
  slideInLeft, 
  slideInRight 
} from '../lib/animations';

// Local SVG Icons for social links to avoid Lucide react version mismatches
const InstagramIcon = ({ size = 24, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ size = 24, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const shouldReduce = useReducedMotion();

  // Parallax Scroll for Hero Visual Collage
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 100]);

  // Monitor scroll for navbar transition
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Extract unique categories
  const categories = ['All', ...Array.from(new Set(siteContent.products.map(p => p.category)))];

  // Filter products
  const filteredProducts = selectedCategory === 'All' 
    ? siteContent.products 
    : siteContent.products.filter(p => p.category === selectedCategory);

  const toggleFaq = (id: string) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  // Video reels data matching downloaded video assets
  const reels = [
    {
      id: "r1",
      videoSrc: "/videos/post_2.mp4",
      caption: "Here is the OG Dubai pistachio Kunafa bar 🍫💚 Available in medium, semi large and large sizes. Delivery available all over India."
    },
    {
      id: "r2",
      videoSrc: "/videos/post_6.mp4",
      caption: "Craving these deliciously customized chocolates? 🍫✨ Contact us quickly to get yours!"
    },
    {
      id: "r3",
      videoSrc: "/videos/post_7.mp4",
      caption: "Summer's special Mango flavour chocolate bar 🍫🥭 Available now. Inbox for details!"
    }
  ];

  // Hero Headline character splitting
  const letters = "Chocolates from Ranaghat.".split("");

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#2C1A11] tracking-tight selection:bg-[#2C1A11] selection:text-[#FFFDF9]">
      
      {/* Sticky Header with Dynamic Glass Morphism & Entrance Stagger */}
      <motion.header 
        className="sticky top-0 z-50 border-b transition-all duration-500"
        animate={{
          backgroundColor: scrolled ? "rgba(44, 26, 17, 0.85)" : "rgba(255, 253, 249, 0.08)",
          backdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
          borderBottomColor: scrolled ? "rgba(212, 175, 55, 0.2)" : "rgba(212, 175, 55, 0.12)",
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.a 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            href="#" 
            className="flex items-center gap-3"
          >
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#D4AF37]/45">
              <Image 
                src="/photos/profile_pic.jpg" 
                alt="Anmico Chocolates Logo" 
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <span className={`font-serif text-lg tracking-wider font-bold transition-colors duration-300 ${scrolled ? 'text-[#FFFDF9]' : 'text-[#2C1A11]'}`}>
              ANMICO
            </span>
          </motion.a>

          {/* Desktop Navigation Links (Staggered Entrance) */}
          <motion.nav 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-widest uppercase"
          >
            <motion.a 
              variants={fadeUp} 
              href="#about" 
              className={`hover:text-[#D4AF37] transition-colors duration-300 ${scrolled ? 'text-[#FFFDF9]/85 hover:text-[#D4AF37]' : 'text-[#2C1A11]/85'}`}
            >
              Ranaghat Diaries
            </motion.a>
            <motion.a 
              variants={fadeUp} 
              href="#offerings" 
              className={`hover:text-[#D4AF37] transition-colors duration-300 ${scrolled ? 'text-[#FFFDF9]/85 hover:text-[#D4AF37]' : 'text-[#2C1A11]/85'}`}
            >
              Chocolate Catalog
            </motion.a>
            <motion.a 
              variants={fadeUp} 
              href="#reels" 
              className={`hover:text-[#D4AF37] transition-colors duration-300 ${scrolled ? 'text-[#FFFDF9]/85 hover:text-[#D4AF37]' : 'text-[#2C1A11]/85'}`}
            >
              Feed Reels
            </motion.a>
            <motion.a 
              variants={fadeUp} 
              href="#reviews" 
              className={`hover:text-[#D4AF37] transition-colors duration-300 ${scrolled ? 'text-[#FFFDF9]/85 hover:text-[#D4AF37]' : 'text-[#2C1A11]/85'}`}
            >
              Guestbook
            </motion.a>
            <motion.a 
              variants={fadeUp} 
              href="#faq" 
              className={`hover:text-[#D4AF37] transition-colors duration-300 ${scrolled ? 'text-[#FFFDF9]/85 hover:text-[#D4AF37]' : 'text-[#2C1A11]/85'}`}
            >
              Ordering Qs
            </motion.a>
          </motion.nav>

          {/* Desktop WhatsApp CTA Button (Magnetic compression + pulse) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="hidden md:block"
          >
            <div className="relative inline-block">
              {/* Pulsing ring background */}
              {!shouldReduce && (
                <motion.div
                  className="absolute inset-0 rounded-full bg-[#D4AF37] opacity-30"
                  animate={{ scale: [1, 1.4], opacity: [0.3, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                />
              )}
              <motion.a 
                whileTap={shouldReduce ? {} : { scale: 0.94 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                href={siteConfig.getWhatsAppLink()} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`relative z-10 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[10px] font-bold tracking-widest uppercase glass transition-colors duration-300 ${scrolled ? 'text-[#FFFDF9] hover:text-[#D4AF37]' : 'text-[#2C1A11] hover:text-[#D4AF37]'}`}
              >
                <MessageCircle size={14} className="fill-current" />
                Chat to Order
              </motion.a>
            </div>
          </motion.div>

          {/* Mobile Menu Toggle */}
          <button 
            className={`md:hidden p-1 transition-colors duration-300 ${scrolled ? 'text-[#FFFDF9]' : 'text-[#2C1A11]'}`} 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-20 z-40 bg-[#FFFDF9] border-b border-[#2C1A11]/10 px-6 py-8 flex flex-col gap-6 md:hidden shadow-lg"
          >
            <nav className="flex flex-col gap-4 text-sm font-semibold tracking-wider uppercase text-[#2C1A11]/85">
              <a 
                href="#about" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#2C1A11]/5"
              >
                Ranaghat Diaries
              </a>
              <a 
                href="#offerings" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#2C1A11]/5"
              >
                Chocolate Catalog
              </a>
              <a 
                href="#reels" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#2C1A11]/5"
              >
                Feed Reels
              </a>
              <a 
                href="#reviews" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#2C1A11]/5"
              >
                Guestbook
              </a>
              <a 
                href="#faq" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-2"
              >
                Ordering Qs
              </a>
            </nav>
            <a 
              href={siteConfig.getWhatsAppLink()} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#2C1A11] text-[#FFFDF9] py-3 rounded-full text-xs font-semibold tracking-widest uppercase"
            >
              <MessageCircle size={16} className="fill-current" />
              WhatsApp Inquiry
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section - Cinematic Entrance & Parallax */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-24 md:pb-32">
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl -translate-y-1/2 -z-10" />

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Content - Specific details, tightened tracking */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Eyebrow Label (fadeUp on load) */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase mb-4 text-[#D4AF37]"
            >
              <span>Ranaghat, West Bengal</span>
            </motion.div>
            
            {/* Headline (Character by Character stagger reveal) */}
            <h1 className="font-serif text-5xl sm:text-6xl font-bold leading-[1.05] tracking-tight mb-6 text-[#2C1A11] flex flex-wrap">
              {letters.map((char, i) => (
                <motion.span
                  key={i}
                  initial={shouldReduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    delay: shouldReduce ? 0 : 0.5 + i * 0.035, 
                    duration: 0.5, 
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                  className="inline-block will-change-transform"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </h1>
            
            {/* Subheading (fades up) */}
            <motion.p 
              initial={shouldReduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: shouldReduce ? 0 : 0.9, duration: 0.7 }}
              className="text-sm sm:text-base text-[#2C1A11]/85 leading-relaxed tracking-wide mb-8 max-w-lg"
            >
              {siteContent.hero.subtitle}
            </motion.p>

            {/* Asymmetric CTA layout (spring scale in + magnetic press + pulse) */}
            <motion.div 
              initial={shouldReduce ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: shouldReduce ? 0 : 1.1, type: "spring", stiffness: 300, damping: 20 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-start sm:items-center"
            >
              <div className="relative inline-block w-full sm:w-auto">
                {/* Pulse circle */}
                {!shouldReduce && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-[#2C1A11] opacity-35"
                    animate={{ scale: [1, 1.35], opacity: [0.35, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                  />
                )}
                <motion.a 
                  whileTap={shouldReduce ? {} : { scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  href={siteConfig.getWhatsAppLink()} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="relative z-10 inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-[#2C1A11] text-[#FFFDF9] hover:bg-[#D4AF37] hover:text-[#2C1A11] transition-all px-8 py-4 rounded-full text-xs font-bold tracking-widest uppercase border border-[#2C1A11] hover:border-[#D4AF37]"
                >
                  <MessageCircle size={16} className="fill-current" />
                  {siteContent.hero.ctaText}
                </motion.a>
              </div>
              
              <span className="text-[10px] text-[#2C1A11]/60 tracking-wider font-semibold uppercase sm:ml-2">
                🇮🇳 Shipping Nationwide
              </span>
            </motion.div>
          </div>

          {/* Right Column Visuals - Slow Ken Burns Loop + Scroll Parallax */}
          <motion.div 
            style={{ y: shouldReduce ? 0 : y }}
            className="lg:col-span-5 relative w-full aspect-square max-w-md lg:max-w-none mx-auto h-[26rem] sm:h-[32rem] lg:h-[28rem] will-change-transform"
          >
            {/* Main Center Image with Ken Burns animation */}
            <motion.div 
              initial={shouldReduce ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2 }}
              className="absolute top-[8%] left-[10%] w-[80%] h-[80%] rounded-2xl overflow-hidden shadow-2xl z-20 border border-[#2C1A11]/10"
            >
              <motion.div
                animate={shouldReduce ? {} : { scale: [1.08, 1.0, 1.08] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-full relative will-change-transform"
              >
                <Image 
                  src="/photos/post_2.jpg" 
                  alt="Dubai Pistachio Kunafa Chocolate Bar" 
                  fill
                  className="object-cover"
                  sizes="(max-w-768px) 100vw, 450px"
                  priority
                  unoptimized
                />
              </motion.div>
            </motion.div>

            {/* Overlapping small visual */}
            <motion.div 
              initial={shouldReduce ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="absolute bottom-[2%] left-[2%] w-[45%] h-[45%] rounded-2xl overflow-hidden shadow-xl z-30 -rotate-3 border border-[#FFFDF9]"
            >
              <motion.div
                animate={shouldReduce ? {} : { scale: [1.0, 1.06, 1.0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-full relative will-change-transform"
              >
                <Image 
                  src="/photos/post_1.jpg" 
                  alt="Customised Name Chocolate Bar" 
                  fill
                  className="object-cover"
                  sizes="200px"
                  unoptimized
                />
              </motion.div>
            </motion.div>

            {/* Small accent logo visual */}
            <motion.div 
              initial={shouldReduce ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="absolute top-[2%] right-[2%] w-[35%] h-[35%] rounded-2xl overflow-hidden shadow-lg z-10 rotate-6 border border-[#FFFDF9]"
            >
              <motion.div
                animate={shouldReduce ? {} : { scale: [1.08, 1.0, 1.08] }}
                transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-full relative will-change-transform"
              >
                <Image 
                  src="/photos/post_0.jpg" 
                  alt="Handmade Chocolate Lollipops" 
                  fill
                  className="object-cover"
                  sizes="150px"
                  unoptimized
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Marquee Row of Real Scraped Instagram Captions (ScrollReveal) */}
      <section className="bg-[#2C1A11] text-[#FFFDF9] py-5 overflow-hidden border-y border-[#D4AF37]/25 relative select-none">
        <ScrollReveal variants={fadeIn}>
          <div className="flex whitespace-nowrap gap-12 text-xs font-serif tracking-widest uppercase items-center animate-none overflow-x-auto scrollbar-none px-6">
            <span className="flex items-center gap-2 shrink-0">
              <Sparkles size={12} className="text-[#D4AF37]" />
              "Launching the chocolate menu 🤎🍫 Choose from the variety"
            </span>
            <span className="w-2 h-2 rounded-full bg-[#D4AF37] shrink-0" />
            <span className="flex items-center gap-2 shrink-0">
              <Heart size={12} className="text-[#D4AF37] fill-current" />
              "Customised name chocolate bar 🍫 Specially made"
            </span>
            <span className="w-2 h-2 rounded-full bg-[#D4AF37] shrink-0" />
            <span className="flex items-center gap-2 shrink-0">
              <Sparkles size={12} className="text-[#D4AF37]" />
              "Here is the OG Dubai pistachio Kunafa bar 🍫💚"
            </span>
            <span className="w-2 h-2 rounded-full bg-[#D4AF37] shrink-0" />
            <span className="flex items-center gap-2 shrink-0">
              <Heart size={12} className="text-[#D4AF37] fill-current" />
              "Delivery available all over India 🇮🇳"
            </span>
          </div>
        </ScrollReveal>
      </section>

      {/* Behind the Craft (Workshop Notes) Section */}
      <section id="about" className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Story Grid Visuals with Left Slide Reveal */}
            <ScrollReveal variants={slideInLeft} className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-sm">
                  <Image src="/photos/post_4.jpg" alt="Chocolate tempering process" fill className="object-cover" unoptimized />
                </div>
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-sm">
                  <Image src="/photos/post_5.jpg" alt="Chocolates sorting" fill className="object-cover" unoptimized />
                </div>
              </div>
              <div className="space-y-4 pt-10">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-sm">
                  <Image src="/photos/post_6.jpg" alt="Packaging boxes" fill className="object-cover" unoptimized />
                </div>
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-sm">
                  <Image src="/photos/post_7.jpg" alt="Custom bar details" fill className="object-cover" unoptimized />
                </div>
              </div>
            </ScrollReveal>

            {/* Story Content - Right Slide Reveal & Line Reveals */}
            <ScrollReveal variants={slideInRight} className="lg:col-span-6 flex flex-col items-start lg:pl-6 text-left">
              <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-widest mb-3">Workshop Notes</span>
              
              <AnimatedHeading text="Hand-tempered in West Bengal" className="font-serif text-3xl sm:text-4xl font-semibold mb-6" />
              
              <div className="space-y-6 text-sm sm:text-base text-[#2C1A11]/85 leading-relaxed tracking-wide">
                <p>
                  Every chocolate item is prepared individually in our Ranaghat kitchen. We focus on temperature control, using marble slabs to properly temper each batch of dark, milk, and white chocolate.
                </p>
                <p>
                  From custom lettering cast in block chocolate to our crispy pistachio kunafa bars, we build catalog additions around what our regular guests request. We package each shipment in temperature-controlled insulating wrapping to survive nationwide delivery.
                </p>
              </div>

              {/* Editorial pull quote from the feed */}
              <div className="mt-8 border-l-2 border-[#D4AF37] pl-6 py-2 italic font-serif text-[#2C1A11]/70 text-sm">
                "Orders made for your love. Inbox for customizations. Shipping nationwide."
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* Massive Typographic Layout Break (Unexpected Section with Parallax Reveal) */}
      <section className="py-12 bg-[#2C1A11]/5 overflow-hidden select-none">
        <ScrollReveal variants={fadeIn} className="max-w-7xl mx-auto px-6 text-left">
          <p className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-widest mb-4">Daily Grind</p>
          <h2 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-black leading-none text-[#2C1A11]/10 uppercase tracking-tighter">
            "Oneday the struggle will pay everything"
          </h2>
          <p className="text-xs text-[#2C1A11]/60 font-serif italic mt-3 text-right pr-6">— Saved caption from our April log</p>
        </ScrollReveal>
      </section>

      {/* Ranaghat Chocolate Catalog (Offerings Showcase) */}
      <section id="offerings" className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Section Header */}
          <div className="flex flex-col items-start text-left max-w-xl mb-16">
            <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-widest mb-3">Chocolate Catalog</span>
            
            <AnimatedHeading text="Choose Your Variety" className="font-serif text-3xl sm:text-4xl font-semibold mb-4" />
            
            <p className="text-xs sm:text-sm text-[#2C1A11]/75 leading-relaxed">
              Hand-poured options made fresh. Tap any item to start a chat with us regarding dimensions, flavors, and delivery coordinates.
            </p>
          </div>

          {/* Categories Tab Filter */}
          <div className="flex flex-wrap items-center justify-start gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all ${
                  selectedCategory === cat 
                    ? 'bg-[#2C1A11] text-[#FFFDF9] shadow-sm' 
                    : 'bg-[#2C1A11]/5 text-[#2C1A11]/85 border border-[#2C1A11]/10 hover:border-[#2C1A11]/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* STEP 5: Products Grid with Stagger Container */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => {
                const waLink = siteConfig.getWhatsAppLink(
                  `Hi ANMICO! I am visiting your website and would love to enquire about ordering "${product.name}". Could you share details on current availability and sizing?`
                );

                return (
                  <motion.div
                    layout
                    variants={scaleIn}
                    whileHover={shouldReduce ? {} : { y: -8, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    key={product.id}
                    className="bg-[#FFFDF9] rounded-2xl overflow-hidden border border-[#2C1A11]/5 flex flex-col group shadow-sm transition-all duration-300 hover:glass will-change-transform"
                  >
                    {/* Image Block with hover scale */}
                    <div className="relative aspect-square overflow-hidden bg-zinc-50 border-b border-[#2C1A11]/5">
                      <motion.div
                        whileHover={shouldReduce ? {} : { scale: 1.06 }}
                        transition={{ duration: 0.5 }}
                        className="w-full h-full relative overflow-hidden"
                      >
                        <Image 
                          src={product.imagePath} 
                          alt={product.name}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </motion.div>
                    </div>

                    {/* Content Block */}
                    <div className="p-6 flex flex-col flex-1 text-left">
                      <h3 className="font-serif text-base font-bold mb-2 leading-tight">
                        {product.name}
                      </h3>
                      
                      <p className="text-xs text-[#2C1A11]/75 mb-4 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                      
                      {product.details && (
                        <p className="text-[10px] text-[#2C1A11]/50 italic mb-6 leading-relaxed">
                          {product.details}
                        </p>
                      )}

                      <div className="mt-auto flex items-center justify-between gap-4 pt-4 border-t border-[#2C1A11]/5">
                        <div>
                          <span className="text-[9px] text-[#2C1A11]/50 block uppercase font-medium">Starting from</span>
                          <span className="font-serif text-base font-bold text-[#D4AF37]">
                            ₹{product.price}
                          </span>
                        </div>

                        <a 
                          href={waLink}
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-[9px] font-bold tracking-widest uppercase bg-[#2C1A11] text-[#FFFDF9] hover:bg-[#D4AF37] hover:text-[#2C1A11] transition-all"
                        >
                          <MessageCircle size={10} className="fill-current" />
                          Enquire
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          <div className="mt-12 text-left text-[10px] text-[#2C1A11]/50 italic">
            * All products are hand-tempered to order. Pricing varies based on custom lettering weights.
          </div>
        </div>
      </section>

      {/* Reels / Video Section — Scroll Entrance Stagger */}
      <section id="reels" className="py-20 md:py-32 bg-[#2C1A11]/5">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6 text-left">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-widest mb-3">Instagram Reels</span>
              
              <AnimatedHeading text="As Seen on Instagram" className="font-serif text-3xl sm:text-4xl font-semibold" />
            </div>
            <span className="text-xs text-[#2C1A11]/60 tracking-wider font-semibold uppercase">
              🔊 Tap video or toggle icon to unmute sound
            </span>
          </div>

          {/* Grid Layout: Staggered entrance */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto md:overflow-x-visible pb-6 md:pb-0 scrollbar-none snap-x snap-mandatory"
          >
            {reels.map((reel) => (
              <div key={reel.id} className="min-w-[75vw] sm:min-w-[45vw] md:min-w-0 snap-center shrink-0">
                <ReelCard 
                  videoSrc={reel.videoSrc}
                  caption={reel.caption}
                />
              </div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* Instagram Feed Grid (Minimal Gallery) */}
      <section id="gallery" className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6 text-left">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-widest mb-3">Instagram Moments</span>
              
              <AnimatedHeading text="Feed Snapshots" className="font-serif text-3xl sm:text-4xl font-semibold" />
            </div>
            <a 
              href={siteConfig.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold hover:text-[#D4AF37] transition-colors border-b border-[#2C1A11]/15 pb-1 uppercase tracking-widest"
            >
              <InstagramIcon size={14} />
              Follow Feed
            </a>
          </div>

          {/* Clean Grid Layout Staggered */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[4, 5, 6, 7, 8, 9, 10, 11].map((index) => (
              <motion.div 
                key={index} 
                variants={scaleIn}
                whileHover={shouldReduce ? {} : { scale: 1.02 }}
                className="relative aspect-square rounded-xl overflow-hidden group shadow-sm border border-[#2C1A11]/5 bg-zinc-100 will-change-transform"
              >
                <Image 
                  src={`/photos/post_${index}.jpg`} 
                  alt={`ANMICO Instagram Post ${index}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-all duration-500"
                  unoptimized
                />
                <a 
                  href={siteConfig.instagramUrl}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="absolute inset-0 bg-[#2C1A11]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-[#FFFDF9] z-10"
                >
                  <InstagramIcon size={18} />
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* STEP 8: Guestbook Section with Infinite Marquee Row */}
      <section id="reviews" className="py-20 md:py-32 bg-[#2C1A11]/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-left">
          <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-widest mb-3">Guestbook Log</span>
          
          <AnimatedHeading text="Guest Feedback" className="font-serif text-3xl sm:text-4xl font-semibold" />
          
          <p className="text-xs text-[#2C1A11]/60 mt-1 leading-relaxed">
            Verbatim comments taken directly from public post feed logs.
          </p>
        </div>

        {/* Marquee Wrapper Row */}
        <div className="w-full relative py-4 overflow-hidden select-none">
          {/* Gradient Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#FFFDF9]/10 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#FFFDF9]/10 to-transparent z-10 pointer-events-none" />
          
          <div className="animate-marquee gap-6">
            {/* Spread twice to build infinite looping scroll */}
            {[...siteContent.testimonials, ...siteContent.testimonials].map((test, index) => (
              <div 
                key={`${test.id}-${index}`} 
                className="w-[280px] sm:w-[320px] bg-[#FFFDF9] p-6 rounded-2xl border border-[#2C1A11]/10 flex flex-col justify-between shadow-sm hover:border-[#D4AF37]/50 transition-colors shrink-0 text-left"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#2C1A11]/5 flex items-center justify-center font-serif font-bold text-[#D4AF37] text-xs shrink-0">
                      {test.name[0]}
                    </div>
                    <div>
                      <span className="text-xs font-bold block">@{test.handle}</span>
                      <span className="text-[9px] text-[#2C1A11]/50 block">Verified Feed</span>
                    </div>
                  </div>
                  <Heart size={12} className="text-[#D4AF37] fill-current" />
                </div>
                <p className="text-xs text-[#2C1A11]/85 leading-relaxed italic">
                  &ldquo;{test.text}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ordering Qs (FAQs) */}
      <section id="faq" className="py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-6">
          
          <div className="text-left mb-16">
            <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-widest mb-3">Ordering Qs</span>
            
            <AnimatedHeading text="Common Queries" className="font-serif text-3xl sm:text-4xl font-semibold" />
          </div>

          <div className="space-y-4">
            {siteContent.faqs.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div 
                  key={faq.id}
                  className="bg-[#FFFDF9] rounded-xl border border-[#2C1A11]/10 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left font-serif font-semibold text-sm sm:text-base text-[#2C1A11] hover:text-[#D4AF37] transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown 
                      size={18} 
                      className={`text-[#2C1A11]/60 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#D4AF37]' : ''}`} 
                    />
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-[#2C1A11]/75 leading-relaxed border-t border-[#2C1A11]/5">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action Banner (Magnetic Press + Pulse) */}
      <section className="bg-[#2C1A11] text-[#FFFDF9] py-20 relative overflow-hidden text-left">
        <div className="absolute -bottom-20 -right-20 w-85 h-85 border-4 border-[#FFFDF9]/5 rounded-full -z-0" />

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-8">
            <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-widest mb-4 inline-block">Order Book Open</span>
            
            <AnimatedHeading text="Craving customized chocolate?" className="font-serif text-3xl sm:text-5xl font-bold mb-4 leading-tight" />
            
            <p className="text-sm sm:text-base text-[#FFFDF9]/80 leading-relaxed max-w-xl">
              Tell us your requirements on WhatsApp. We custom-letter chocolate bars, assemble box selections, and ship fresh batches across the country.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <div className="relative inline-block w-full sm:w-auto">
              {!shouldReduce && (
                <motion.div
                  className="absolute inset-0 rounded-full bg-[#FFFDF9] opacity-25"
                  animate={{ scale: [1, 1.35], opacity: [0.25, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                />
              )}
              <motion.a 
                whileTap={shouldReduce ? {} : { scale: 0.94 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                href={siteConfig.getWhatsAppLink("Hello! I visited your website and would love to enquire about ordering customized chocolates.")} 
                target="_blank" 
                rel="noopener noreferrer"
                className="relative z-10 inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 rounded-full text-xs font-bold tracking-widest uppercase bg-[#FFFDF9] text-[#2C1A11] hover:bg-[#D4AF37] hover:text-[#2C1A11] transition-all shadow-xl"
              >
                <MessageCircle size={18} className="fill-current" />
                Chat On WhatsApp
              </motion.a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Column Stagger Entrance */}
      <footer className="bg-[#170E0A] text-[#FFFDF9]/70 py-16 border-t border-[#FFFDF9]/5 text-left">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 mb-12"
        >
          
          {/* Brand Info */}
          <motion.div variants={fadeUp} className="md:col-span-5 flex flex-col items-start gap-4">
            <motion.span 
              variants={scaleIn}
              className="font-serif text-xl tracking-wider font-bold text-[#FFFDF9]"
            >
              ANMICO
            </motion.span>
            <p className="text-xs text-[#FFFDF9]/50 leading-relaxed max-w-sm">
              Hand-tempered chocolate preparations based in Ranaghat, West Bengal. Making custom name bars and chocolate box assortments. Nationwide shipping in insulated packaging.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a 
                href={siteConfig.instagramUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#2C1A11] transition-colors"
                aria-label="Instagram Feed"
              >
                <InstagramIcon size={16} />
              </a>
              <a 
                href={siteConfig.facebookUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#2C1A11] transition-colors"
                aria-label="Facebook Profile"
              >
                <FacebookIcon size={16} />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeUp} className="md:col-span-3 flex flex-col items-start gap-3">
            <h4 className="font-serif text-xs font-bold text-[#FFFDF9] tracking-wider uppercase mb-1">Navigation</h4>
            <a href="#about" className="text-xs hover:text-[#D4AF37] transition-colors">Ranaghat Diaries</a>
            <a href="#offerings" className="text-xs hover:text-[#D4AF37] transition-colors">Chocolate Catalog</a>
            <a href="#reels" className="text-xs hover:text-[#D4AF37] transition-colors">Feed Reels</a>
            <a href="#reviews" className="text-xs hover:text-[#D4AF37] transition-colors">Guestbook Comments</a>
            <a href="#faq" className="text-xs hover:text-[#D4AF37] transition-colors">Ordering Qs</a>
          </motion.div>

          {/* Shipping & Payment details */}
          <motion.div variants={fadeUp} className="md:col-span-4 flex flex-col items-start gap-3 text-xs leading-relaxed">
            <h4 className="font-serif text-xs font-bold text-[#FFFDF9] tracking-wider uppercase mb-1">Details</h4>
            <p>📍 Ranaghat, Nadia, West Bengal, India</p>
            <p>📦 Insulated package shipments nationwide</p>
            <p>💳 UPI, Cards, and Online transfers accepted</p>
          </motion.div>

        </motion.div>

        {/* Legal copyrights */}
        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[9px] text-[#FFFDF9]/30 tracking-wider uppercase">
          <p>© {new Date().getFullYear()} ANMICO. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
