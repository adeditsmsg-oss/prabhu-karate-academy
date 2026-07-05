"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ChevronRight,
  Star,
  Phone,
  Shield,
  Award,
  Users,
  Menu,
  X,
  Flame,
  BookOpen,
  MapPin,
  Clock,
  Compass,
  CheckCircle,
  TrendingUp,
  Send,
  Smartphone,
  ChevronDown,
  Info,
  DollarSign
} from "lucide-react";

// ==========================================
// ACADEMY CONFIGURATION (EASY TO TWEAK)
// ==========================================
const ACADEMY_INFO = {
  name: "Prabhu Karate Academy",
  founded: "1985",
  rating: "4.9",
  reviewsCount: "128",
  phone: "+91 94342 16543", // Placeholder Indian phone - easily adjustable
  whatsapp: "919434216543", // WhatsApp API format
  address: "Chittaranjan Club, Talbagicha, Kharagpur, West Bengal 721306",
  mapsLink: "https://www.google.com/maps/place/Prabhu+Karate+Academy/@22.3157241,87.2884151,17z/data=!3m1!4b1!4m6!3m5!1s0x3a1d433c45a73bd3:0xe553941da4a70555!8m2!3d22.3157241!4d87.29099!16s%2Fg%2F11xkq51dgr",
  email: "info@prabhukarate.com",
};

// Course / Program List with standard local pricing and details
const PROGRAMS = [
  {
    id: "kids",
    title: "Kids Karate (শিশু ক্যারাটে)",
    age: "5 - 12 Years",
    level: "Beginner Friendly",
    description: "Build respect, discipline, focus, and coordination through interactive and fun martial arts sessions.",
    benefits: ["Improve School Focus", "Build Confidence & Discipline", "Basic Self-Defense Techniques"],
    price: "₹800/Month",
    offer: "First 2 Sessions FREE",
    badge: "Most Popular",
    image: "/images/kids_karate.png"
  },
  {
    id: "adults",
    title: "Adult Karate & Fitness (বয়স্কদের ফিটনেস)",
    age: "18+ Years",
    level: "All Levels",
    description: "A dynamic mix of traditional karate, high-intensity interval training, and full-body conditioning.",
    benefits: ["Stress Relief & Mental Focus", "Weight Loss & Core Power", "Advanced Combat Tactics"],
    price: "₹1,000/Month",
    offer: "Free Trial Class",
    badge: "Core Strength",
    image: "/images/hero_kick.png"
  },
  {
    id: "women",
    title: "Women's Self-Defense (নারীদের আত্মরক্ষা)",
    age: "13+ Years",
    level: "Beginner Friendly",
    description: "Empowering women with practical self-defense techniques, situational awareness, and psychological confidence.",
    benefits: ["Real-world Defense Scenarios", "Boost Security Awareness", "High-intensity Cardio Workout"],
    price: "₹600/Month",
    offer: "Special Sibling/Group Discount",
    badge: "Highly Essential",
    image: "/images/self_defense.png"
  },
  {
    id: "tournament",
    title: "Tournament Coaching (প্রতিযোগিতা প্রশিক্ষণ)",
    age: "10+ Years",
    level: "Intermediate to Advanced",
    description: "Specialized training for State and National championship aspirants, focusing on Kumite and Kata precision.",
    benefits: ["Official Rules & Tactics", "Reaction Time & Speed Drills", "Medal Ceremony Preparation"],
    price: "₹1,200/Month",
    offer: "Custom Coaching Sessions Available",
    badge: "Elites Only",
    image: "/images/coach_certificate.png"
  }
];

// Belt progression sequence
const BELTS = [
  { color: "White (সাদা)", level: "10th Kyu", meaning: "Purity & Open Mind - The seed is sown.", hex: "#FFFFFF", textHex: "#111827" },
  { color: "Yellow (হলুদ)", level: "8th Kyu", meaning: "First Ray of Sunlight - Growth begins.", hex: "#FBBF24", textHex: "#111827" },
  { color: "Orange (কমলা)", level: "7th Kyu", meaning: "Warmth of Earth - Preparing the soil.", hex: "#F97316", textHex: "#FFFFFF" },
  { color: "Green (সবুজ)", level: "6th Kyu", meaning: "Sprouting Seed - Techniques blossom.", hex: "#10B981", textHex: "#FFFFFF" },
  { color: "Blue (নীল)", level: "4th Kyu", meaning: "Reaching for the Sky - Expanding horizons.", hex: "#3B82F6", textHex: "#FFFFFF" },
  { color: "Brown (বাদামী)", level: "2nd Kyu", meaning: "Deeply Rooted - Techniques mature.", hex: "#78350F", textHex: "#FFFFFF" },
  { color: "Black (কালো)", level: "1st Dan", meaning: "Mastery & Humility - The cycle starts anew.", hex: "#111827", textHex: "#FFFFFF" }
];

// Trainer profiles
const TRAINERS = [
  {
    name: "Sensei Prabhu Dayal Verma",
    role: "Founder & Chief Instructor",
    belt: "Black Belt (5th Dan, KAI)",
    experience: "35+ Years",
    specialty: "Kata Precision & Self-Defense Tactics",
    bio: "Certified State Referee and Examiner. Dedicated over three decades to spreading martial arts in Kharagpur, mentoring thousands of young minds into champions.",
    achievements: ["National Karate Federation Referee", "Best Coach Award 2018", "Trained 20+ Gold Medalists"],
    image: "/images/coach_portrait.png"
  },
  {
    name: "Sensei Gopal Sen",
    role: "Senior Coach & Kumite Expert",
    belt: "Black Belt (3rd Dan)",
    experience: "15+ Years",
    specialty: "Kumite (Sparring) Tactics & Speed Conditioning",
    bio: "Ex-State Champion. Specializes in designing intensive tactical training regimens for state and national tournament preparations.",
    achievements: ["West Bengal Gold Medalist (2012)", "National Level Competitor", "Certified Physical Trainer"],
    image: "/images/coach_senior.png"
  }
];

// Facilities descriptions
const FACILITIES = [
  { name: "Spacious Training Hall (Dojo)", desc: "Fully ventilated dojo hall fitted with professional shock-absorbing safety mats to prevent injuries.", icon: Shield },
  { name: "Safety Gear & Punching Bags", desc: "Equipped with state-of-the-art kick shields, punching pads, weight training gear, and sparring gear.", icon: Flame },
  { name: "Certified Safe Environment", desc: "A safe, respectful, clean, and family-friendly environment with separate changing facilities.", icon: CheckCircle }
];

// Student Transformations
const TRANSFORMATIONS = [
  {
    title: "Shy Child → Confident Leader",
    before: "Sujit (Ages 7) struggled with focus in school and was extremely shy.",
    after: "Within 6 months of training under Sensei Prabhu, he improved his grades, became class monitor, and won a Silver medal in Kata.",
    quote: "ক্যারাটে আমার ছেলের মনোযোগ ও আত্মবিশ্বাস বদলে দিয়েছে। - Sujit's Mother",
    tag: "Character Building"
  },
  {
    title: "Weight Loss & Ultimate Fitness",
    before: "Rohan (Age 28) was dealing with corporate stress and high weight (92kg).",
    after: "Lost 14kg in 8 months, gained stamina, and completed his Green Belt certification.",
    quote: "It's not just karate; it's stress relief and high-performance training. - Rohan",
    tag: "Adult Fitness"
  },
  {
    title: "Empowered Self-Defense",
    before: "Anjali (College Student) felt unsafe traveling late from tuition.",
    after: "Acquired real-world self-defense skills, boosted confidence, and holds a Yellow Belt.",
    quote: "আমি এখন সুরক্ষিত ও আত্মবিশ্বাসী বোধ করি। - Anjali",
    tag: "Women's Safety"
  }
];

// Success stories / Reviews (80% English, 20% Bengali)
const REVIEWS = [
  {
    author: "Debashis Banerjee",
    rating: 5,
    date: "2 weeks ago",
    text: "Prabhu Karate Academy is hands down the best karate class in Kharagpur. Sensei Prabhu Dayal is incredibly disciplined yet friendly with kids. My son has improved his concentration and behavior tremendously since joining. Talbagicha Chittaranjan Club is a great venue.",
  },
  {
    author: "Riya Mukherjee",
    rating: 5,
    date: "1 month ago",
    text: "নারীদের আত্মরক্ষার জন্য এটি অত্যন্ত নিরাপদ ও নির্ভরযোগ্য একাডেমী। প্রশিক্ষকরা প্রতিটি কৌশল খুব ধৈর্য সহকারে শেখান। I highly recommend the women's self-defense batch to everyone.",
  },
  {
    author: "Amitava Das",
    rating: 5,
    date: "3 months ago",
    text: "Excellent training environment! Proper guidance for state and national tournaments. Very professional approach with affordable fees. Discipline and fitness under one roof.",
  },
  {
    author: "Sanjay Dutta",
    rating: 5,
    date: "5 months ago",
    text: "আমার মেয়ে এখানে ৩ বছর ধরে শিখছে। শৃঙ্খলা এবং নিয়মানুবর্তিতা শেখানোর জন্য প্রভু স্যার সেরা। His belt grading ceremonies are very structured and encouraging.",
  }
];

// FAQs
const FAQS = [
  { q: "What is the minimum age to enroll?", a: "We enroll children starting from age 5. Our 'Kids Karate' program is specifically designed to accommodate the physical capabilities and attention spans of young kids." },
  { q: "ক্লাসের সময়সূচী কেমন থাকে? (What are the class timings?)", a: "We run batches in both the morning and evening, especially on weekends (Saturdays & Sundays). Weekday batches are also available. Contact us directly to get the specific calendar for your chosen program." },
  { q: "Is karate safe for children?", a: "Yes, absolutely. Safety is our top priority. We train on thick safety mats, utilize high-quality padding, and teach control (non-contact/semi-contact sparring) under constant professional supervision." },
  { q: "How long does it take to get a Black Belt?", a: "On average, it takes 3 to 4 years of consistent training (2-3 times a week) and passing all structured belt examinations to reach the 1st Dan Black Belt." },
  { q: "Do you offer demo or trial classes?", a: "Yes! We offer 1 to 2 free trial classes so that parents or adult students can experience the training style, environment, and interact with the instructors before officially registering." }
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState("EN"); // EN or BN toggle
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  // Review Widget State
  const [userRating, setUserRating] = useState<number | null>(null);
  const [showReviewSuccess, setShowReviewSuccess] = useState(false);
  const [showLowRatingFeedback, setShowLowRatingFeedback] = useState(false);
  const [lowRatingFeedbackText, setLowRatingFeedbackText] = useState("");
  const [feedbackName, setFeedbackName] = useState("");
  const [feedbackPhone, setFeedbackPhone] = useState("");

  // Lead Form State
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadAge, setLeadAge] = useState("");
  const [leadProgram, setLeadProgram] = useState("Kids Karate");
  const [leadTime, setLeadTime] = useState("Morning Batch");

  // Schema Markup
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "SportsSchool",
    "name": ACADEMY_INFO.name,
    "image": "https://prabhukarate.com/images/group_students_1.png",
    "description": "Premium Karate Academy in Talbagicha, Kharagpur offering martial arts, self-defense, and fitness training since 1985.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Chittaranjan Club, Talbagicha",
      "addressLocality": "Kharagpur",
      "addressRegion": "West Bengal",
      "postalCode": "721306",
      "addressCountry": "IN"
    },
    "telephone": ACADEMY_INFO.phone,
    "priceRange": "₹600 - ₹1200",
    "openingHours": "Mo-Su 06:30-09:30, 16:30-19:30",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": ACADEMY_INFO.rating,
      "reviewCount": ACADEMY_INFO.reviewsCount
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  // Review interaction handling (Step 12)
  const handleRatingClick = (rating: number) => {
    setUserRating(rating);
    if (rating >= 4) {
      setShowReviewSuccess(true);
      setShowLowRatingFeedback(false);
      // Wait briefly, then redirect
      setTimeout(() => {
        window.open(ACADEMY_INFO.mapsLink, "_blank");
      }, 1500);
    } else {
      setShowLowRatingFeedback(true);
      setShowReviewSuccess(false);
    }
  };

  // Low rating feedback submission (Step 12 redirect to WhatsApp)
  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackName || !feedbackPhone) {
      alert("Please fill in your name and phone number.");
      return;
    }
    const message = `Hello Sensei, I wanted to share feedback regarding Prabhu Karate Academy.\n\n*Name:* ${feedbackName}\n*Phone:* ${feedbackPhone}\n*Rating given:* ${userRating} Stars\n*Feedback/Suggestions:* ${lowRatingFeedbackText}`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${ACADEMY_INFO.whatsapp}?text=${encoded}`, "_blank");
    // Reset state
    setShowLowRatingFeedback(false);
    setLowRatingFeedbackText("");
    setFeedbackName("");
    setFeedbackPhone("");
    setUserRating(null);
    alert("Thank you for your feedback! Your message has been prepared for WhatsApp.");
  };

  // Lead Form Submission (Step 13 redirect to WhatsApp)
  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName || !leadPhone || !leadAge) {
      alert("Please fill in your name, phone number, and age.");
      return;
    }
    const message = `Hello Prabhu Karate Academy, I would like to book a trial class.\n\n*Student Name:* ${leadName}\n*Phone:* ${leadPhone}\n*Age:* ${leadAge}\n*Program:* ${leadProgram}\n*Preferred Batch Time:* ${leadTime}`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${ACADEMY_INFO.whatsapp}?text=${encoded}`, "_blank");
    // Reset Form
    setLeadName("");
    setLeadPhone("");
    setLeadAge("");
    alert("Success! Redirecting you to WhatsApp to confirm your booking.");
  };

  return (
    <>
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="flex flex-col min-h-screen">
        
        {/* ==========================================
            1. FLOATING NAVIGATION (Step 8)
           ========================================== */}
        <header className="fixed top-0 left-0 right-0 z-50 glass-nav transition-all duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              
              {/* Logo / Brand Name */}
              <div className="flex-shrink-0 flex items-center">
                <a href="#" className="flex items-center gap-2 group">
                  <div className="w-10 h-10 rounded-lg bg-brand-primary flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:scale-105 transition-transform duration-200">
                    P
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white font-bold tracking-tight text-lg leading-none md:text-xl heading-outfit">
                      PRABHU
                    </span>
                    <span className="text-brand-primary font-semibold text-xs tracking-widest uppercase leading-none mt-1">
                      Karate Academy
                    </span>
                  </div>
                </a>
              </div>

              {/* Desktop Menu */}
              <nav className="hidden md:flex space-x-8 text-sm font-medium">
                <a href="#about" className="text-gray-300 hover:text-brand-primary transition-colors py-2">About</a>
                <a href="#programs" className="text-gray-300 hover:text-brand-primary transition-colors py-2">Programs</a>
                <a href="#belts" className="text-gray-300 hover:text-brand-primary transition-colors py-2">Belt Journey</a>
                <a href="#facilities" className="text-gray-300 hover:text-brand-primary transition-colors py-2">Dojo</a>
                <a href="#reviews" className="text-gray-300 hover:text-brand-primary transition-colors py-2">Reviews</a>
                <a href="#faq" className="text-gray-300 hover:text-brand-primary transition-colors py-2">FAQ</a>
              </nav>

              {/* Languages Toggle & CTA */}
              <div className="hidden md:flex items-center gap-4">
                <button 
                  onClick={() => setLanguage(language === "EN" ? "BN" : "EN")}
                  className="px-3 py-1 text-xs font-bold border border-brand-primary/30 rounded-md text-brand-primary hover:bg-brand-primary hover:text-white transition-all duration-200"
                >
                  {language === "EN" ? "বাংলা" : "ENGLISH"}
                </button>
                <a 
                  href="#contact" 
                  className="bg-brand-primary hover:bg-brand-dark text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-premium hover:shadow-premium-hover hover:-translate-y-0.5 transition-all duration-200"
                >
                  Join Trial Class
                </a>
              </div>

              {/* Mobile hamburger menu */}
              <div className="md:hidden flex items-center gap-3">
                <button 
                  onClick={() => setLanguage(language === "EN" ? "BN" : "EN")}
                  className="px-2 py-1 text-xs font-bold border border-brand-primary/30 rounded-md text-brand-primary"
                >
                  {language === "EN" ? "বাংলা" : "EN"}
                </button>
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="text-white hover:text-brand-primary p-2 focus:outline-none"
                  aria-label="Toggle menu"
                >
                  {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>

            </div>
          </div>

          {/* Mobile Drawer menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden bg-brand-bg-dark border-t border-white/5 px-4 pt-2 pb-6 space-y-3"
              >
                <a 
                  href="#about" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-gray-300 hover:text-brand-primary py-2 font-medium"
                >
                  About Academy
                </a>
                <a 
                  href="#programs" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-gray-300 hover:text-brand-primary py-2 font-medium"
                >
                  Programs & Fees
                </a>
                <a 
                  href="#belts" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-gray-300 hover:text-brand-primary py-2 font-medium"
                >
                  Belt Journey
                </a>
                <a 
                  href="#facilities" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-gray-300 hover:text-brand-primary py-2 font-medium"
                >
                  Dojo Facilities
                </a>
                <a 
                  href="#reviews" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-gray-300 hover:text-brand-primary py-2 font-medium"
                >
                  Google Reviews
                </a>
                <a 
                  href="#faq" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-gray-300 hover:text-brand-primary py-2 font-medium"
                >
                  FAQ
                </a>
                <div className="pt-2">
                  <a
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center bg-brand-primary hover:bg-brand-dark text-white py-3 rounded-lg font-semibold"
                  >
                    Join Trial Class
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* ==========================================
            2. HERO BANNER WITH GREEN CIRCLE CREATIVE ACCENT (Step 8 & 3)
           ========================================== */}
        <section className="relative bg-brand-bg-dark pt-32 pb-24 overflow-hidden flex items-center min-h-[90vh]">
          {/* Creative layout: Radial green glow behind practitioner */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[350px] h-[350px] md:w-[600px] md:h-[600px] hero-circle-accent rounded-full -z-10" />
          <div className="absolute top-[20%] right-[10%] w-72 h-72 rounded-full border border-brand-primary/10 -z-10 animate-pulse-slow hidden md:block" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Side: Bold Typography & Details */}
              <div className="lg:col-span-7 flex flex-col text-left space-y-6">
                
                {/* Local Badge */}
                <div className="inline-flex items-center gap-2 self-start bg-brand-primary/10 border border-brand-primary/20 px-3 py-1.5 rounded-full text-brand-primary text-xs md:text-sm font-semibold tracking-wider uppercase">
                  <MapPin size={14} /> Talbagicha, Kharagpur
                </div>
                
                <h1 className="text-white text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight heading-outfit">
                  {language === "EN" ? (
                    <>
                      Build Discipline, <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-[#34D399]">
                        Confidence & Strength
                      </span>
                    </>
                  ) : (
                    <>
                      শৃঙ্খলা, চরিত্র গঠন ও <br />
                      <span className="text-brand-primary">
                        আত্মরক্ষার সেরা একাডেমি
                      </span>
                    </>
                  )}
                </h1>

                {/* Bengali tagline */}
                <p className="text-brand-light font-bold text-lg tracking-wider border-l-4 border-brand-primary pl-3 bg-brand-primary/5 py-1">
                  শৃঙ্খলা • চরিত্র গঠন • আত্মরক্ষা
                </p>

                <p className="text-gray-300 text-base md:text-lg max-w-xl">
                  Prabhu Karate Academy teaches traditional Shotokan Karate and modern self-defense. Founded in 1985 at Talbagicha, we empower kids, women, and adults to achieve peak physical conditioning and ultimate mental strength.
                </p>

                {/* Info Pills */}
                <div className="flex flex-wrap gap-4 text-xs font-semibold text-gray-400">
                  <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-md border border-white/5">
                    <Check size={14} className="text-brand-primary" /> Established since 1985
                  </div>
                  <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-md border border-white/5">
                    <Star size={14} className="fill-brand-primary text-brand-primary" /> 4.9★ Local Rating
                  </div>
                  <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-md border border-white/5">
                    <Shield size={14} className="text-brand-primary" /> Certified Examiners
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <a 
                    href="#contact" 
                    className="bg-brand-primary hover:bg-brand-dark text-white px-8 py-4 rounded-xl font-bold shadow-premium hover:shadow-premium-hover text-center transition-all duration-200"
                  >
                    Start 2 Free Classes Trial
                  </a>
                  <a 
                    href={`tel:${ACADEMY_INFO.phone}`}
                    className="border border-white/10 hover:border-brand-primary text-white hover:text-brand-primary bg-white/5 hover:bg-white/10 px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-200"
                  >
                    <Phone size={18} /> Call: {ACADEMY_INFO.phone}
                  </a>
                </div>

              </div>

              {/* Right Side: Creative Action Portrait (Step 4 Image) */}
              <div className="lg:col-span-5 relative flex justify-center items-center">
                {/* Creative solid primary green circle behind model */}
                <div className="absolute w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[420px] md:h-[420px] rounded-full bg-gradient-to-tr from-brand-primary to-brand-dark/40 opacity-70 -z-10 shadow-premium hero-glow" />
                
                {/* Action Portrait Frame */}
                <div className="relative w-[320px] h-[400px] sm:w-[380px] sm:h-[480px] hover:scale-102 transition-transform duration-300">
                  <Image 
                    src="/images/hero_kick.png" 
                    alt="Indian Karate athlete high kick" 
                    fill 
                    priority
                    className="object-contain drop-shadow-[0_20px_50px_rgba(14,159,110,0.3)]"
                  />
                  
                  {/* Floating Stat card */}
                  <div className="absolute bottom-6 -left-4 bg-brand-card-dark border border-white/10 rounded-xl p-3.5 flex items-center gap-3 shadow-2xl glass-card">
                    <div className="w-12 h-12 rounded-lg bg-brand-primary/20 flex items-center justify-center text-brand-primary">
                      <Award size={24} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-white text-xs font-semibold text-gray-400">Kumite & Kata</span>
                      <span className="text-white font-extrabold text-sm text-brand-light">WKF Affiliated Syllabus</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* ==========================================
            3. TRUST INDICATORS & STATISTICS (Step 8)
           ========================================== */}
        <section className="bg-brand-card-dark py-12 border-t border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-4xl md:text-5xl font-black text-brand-primary heading-outfit">35+</p>
                <p className="text-xs md:text-sm text-gray-400 uppercase tracking-widest font-bold mt-2">Years of Legacy (legacy since 1985)</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-black text-brand-primary heading-outfit">1,500+</p>
                <p className="text-xs md:text-sm text-gray-400 uppercase tracking-widest font-bold mt-2">Students Mentored</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-black text-brand-primary heading-outfit">25+</p>
                <p className="text-xs md:text-sm text-gray-400 uppercase tracking-widest font-bold mt-2">Black Belt Graduates</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-black text-brand-primary heading-outfit">100%</p>
                <p className="text-xs md:text-sm text-gray-400 uppercase tracking-widest font-bold mt-2">Discipline & Safety Focus</p>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            4. WHY CHOOSE US & BENEFITS (Step 8)
           ========================================== */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-brand-primary font-bold text-xs uppercase tracking-widest">Why Prabhu Karate Academy</span>
              <h2 className="text-brand-text-dark text-3xl sm:text-4xl font-extrabold mt-2 heading-outfit">
                Beyond Fitness: Cultivating Life Skills
              </h2>
              <div className="w-16 h-1 bg-brand-primary mx-auto mt-4" />
              <p className="text-gray-600 mt-4">
                Karate is not just kicking and punching. It is a structured psychological training system that instills discipline, mental resilience, and safety.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Kids Benefits */}
              <div className="bg-brand-gray-light p-8 rounded-2xl border border-gray-200/50 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-6">
                  <Users size={24} />
                </div>
                <h3 className="text-xl font-bold text-brand-text-dark heading-outfit">For Parents & Kids</h3>
                <ul className="mt-4 space-y-3 text-gray-600 text-sm">
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-brand-primary shrink-0 mt-0.5" />
                    <span><strong>Better Focus:</strong> Transports directly into improved academic studies.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-brand-primary shrink-0 mt-0.5" />
                    <span><strong>Character Building:</strong> Teaches respect (শ্রদ্ধা) to parents and elders.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-brand-primary shrink-0 mt-0.5" />
                    <span><strong>Anti-Bully Safety:</strong> Builds the confidence to say no and stand up safely.</span>
                  </li>
                </ul>
              </div>

              {/* Adults Benefits */}
              <div className="bg-brand-gray-light p-8 rounded-2xl border border-gray-200/50 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-6">
                  <TrendingUp size={24} />
                </div>
                <h3 className="text-xl font-bold text-brand-text-dark heading-outfit">For Adults & Professionals</h3>
                <ul className="mt-4 space-y-3 text-gray-600 text-sm">
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-brand-primary shrink-0 mt-0.5" />
                    <span><strong>Stress Relief:</strong> Perfect way to detoxify from hectic corporate work hours.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-brand-primary shrink-0 mt-0.5" />
                    <span><strong>Weight Control:</strong> Burns up to 800 calories per training session.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-brand-primary shrink-0 mt-0.5" />
                    <span><strong>Agility & Power:</strong> Restore joint flexibility, core stability, and stamina.</span>
                  </li>
                </ul>
              </div>

              {/* Women Benefits */}
              <div className="bg-brand-gray-light p-8 rounded-2xl border border-gray-200/50 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-6">
                  <Shield size={24} />
                </div>
                <h3 className="text-xl font-bold text-brand-text-dark heading-outfit">For Girls & Women</h3>
                <ul className="mt-4 space-y-3 text-gray-600 text-sm">
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-brand-primary shrink-0 mt-0.5" />
                    <span><strong>Practical Defense:</strong> Leverage-based defense techniques against larger attackers.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-brand-primary shrink-0 mt-0.5" />
                    <span><strong>High Awareness:</strong> Mental alerts to anticipate and avoid hazardous situations.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-brand-primary shrink-0 mt-0.5" />
                    <span><strong>Confidence Boost:</strong> Walk securely with mental power and complete self-assurance.</span>
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </section>

        {/* ==========================================
            5. FEATURED PROGRAMS & PRICING (Step 9)
           ========================================== */}
        <section id="programs" className="py-20 bg-brand-bg-dark text-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-brand-primary font-bold text-xs uppercase tracking-widest">Our Programs & Pricing</span>
              <h2 className="text-white text-3xl sm:text-4xl font-extrabold mt-2 heading-outfit">
                Find Your Perfect Training Batch
              </h2>
              <div className="w-16 h-1 bg-brand-primary mx-auto mt-4" />
              <p className="text-gray-400 mt-4">
                Structured batches for children, women, and athletes. Choose your routine and request a free trial lesson.
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              <button 
                onClick={() => setActiveTab("all")}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${activeTab === "all" ? "bg-brand-primary text-white" : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10"}`}
              >
                All Programs
              </button>
              <button 
                onClick={() => setActiveTab("kids")}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${activeTab === "kids" ? "bg-brand-primary text-white" : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10"}`}
              >
                Kids Batch
              </button>
              <button 
                onClick={() => setActiveTab("adults")}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${activeTab === "adults" ? "bg-brand-primary text-white" : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10"}`}
              >
                Adults & Fitness
              </button>
              <button 
                onClick={() => setActiveTab("women")}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${activeTab === "women" ? "bg-brand-primary text-white" : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10"}`}
              >
                Women's Self-Defense
              </button>
              <button 
                onClick={() => setActiveTab("tournament")}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${activeTab === "tournament" ? "bg-brand-primary text-white" : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10"}`}
              >
                Tournament Coaching
              </button>
            </div>

            {/* Programs Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {PROGRAMS.filter(p => activeTab === "all" || p.id === activeTab).map((prog) => (
                <div 
                  key={prog.id} 
                  className="bg-brand-card-dark border border-white/5 rounded-2xl overflow-hidden hover:border-brand-primary/50 hover:shadow-premium group transition-all duration-300 flex flex-col justify-between"
                >
                  
                  {/* Card Header Media */}
                  <div className="relative h-64 bg-slate-900 overflow-hidden">
                    <Image 
                      src={prog.image} 
                      alt={prog.title} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-card-dark via-transparent to-transparent" />
                    
                    {/* Floating badge */}
                    <div className="absolute top-4 right-4 bg-brand-primary text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                      {prog.badge}
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 text-xs text-brand-primary font-bold tracking-wider uppercase mb-2">
                        <span>{prog.age}</span>
                        <span>•</span>
                        <span>{prog.level}</span>
                      </div>
                      
                      <h3 className="text-2xl font-bold text-white heading-outfit mb-3 group-hover:text-brand-primary transition-colors">
                        {prog.title}
                      </h3>
                      
                      <p className="text-gray-400 text-sm leading-relaxed mb-6">
                        {prog.description}
                      </p>

                      <div className="space-y-2 mb-6">
                        {prog.benefits.map((ben, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
                            <Check size={16} className="text-brand-primary shrink-0" />
                            <span>{ben}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Pricing & CTA */}
                    <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                      <div>
                        <span className="text-gray-400 text-xs uppercase tracking-wider block">Academy Fee</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-black text-white">{prog.price}</span>
                        </div>
                        {prog.offer && (
                          <span className="text-brand-primary text-xs font-bold block mt-1">{prog.offer}</span>
                        )}
                      </div>

                      <a 
                        href="#contact" 
                        className="bg-brand-primary/10 hover:bg-brand-primary border border-brand-primary/30 hover:border-brand-primary text-brand-primary hover:text-white px-4 py-2.5 rounded-lg text-sm font-bold flex items-center gap-1.5 transition-all duration-200"
                      >
                        Book Trial <ChevronRight size={16} />
                      </a>
                    </div>

                  </div>

                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ==========================================
            6. ABOUT THE ACADEMY & SENSEI PROFILE (Step 11 & 5)
           ========================================== */}
        <section id="about" className="py-20 bg-brand-gray-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Real portraits and certifications (combines media photos) */}
              <div className="lg:col-span-5 grid grid-cols-1 gap-6">
                
                {/* Main Head Instructor Portrait */}
                <div className="relative h-[380px] w-full rounded-2xl overflow-hidden border border-gray-300 shadow-lg">
                  <Image 
                    src="/images/coach_portrait.png" 
                    alt="Sensei Prabhu Dayal Verma Portrait" 
                    fill 
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="bg-brand-primary text-white text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wider block w-max mb-1">
                      Chief Examiner
                    </span>
                    <h4 className="text-xl font-bold heading-outfit">Sensei Prabhu Dayal Verma</h4>
                    <p className="text-xs text-gray-300">5th Dan Black Belt, WKF Affiliated Referee</p>
                  </div>
                </div>

                {/* Sub-Images: Credential Display */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative h-44 rounded-xl overflow-hidden border border-gray-300 shadow-md bg-white">
                    <Image 
                      src="/images/coach_certificate.png" 
                      alt="Karate Certificate Presentation" 
                      fill 
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-44 rounded-xl overflow-hidden border border-gray-300 shadow-md bg-white">
                    <Image 
                      src="/images/coach_referee.png" 
                      alt="Sensei Referee Ceremony" 
                      fill 
                      className="object-cover"
                    />
                  </div>
                </div>

              </div>

              {/* Right Column: Narrative Biography */}
              <div className="lg:col-span-7 space-y-6">
                <span className="text-brand-primary font-bold text-xs uppercase tracking-widest">About the Instructors</span>
                <h2 className="text-brand-text-dark text-3xl sm:text-4xl font-extrabold heading-outfit leading-tight">
                  Discipline, Tradition & Experience: Prabhu Karate Academy
                </h2>
                <div className="w-16 h-1 bg-brand-primary" />
                
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  Established in <strong>1985</strong>, Prabhu Karate Academy has been the hallmark of authentic martial arts in Kharagpur, West Bengal. Operating out of the local <strong>Chittaranjan Club in Talbagicha</strong>, our dojo is led by <strong>Sensei Prabhu Dayal Verma (5th Dan Black Belt)</strong>, a registered federation official with over 35 years of martial arts experience.
                </p>

                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  Our training structure is fully aligned with the World Karate Federation (WKF) guidelines. We focus on training students in both <strong>Kata</strong> (traditional forms) and <strong>Kumite</strong> (combat/sparring), ensuring they develop not only high physical proficiency but also core ethical values like respect, discipline, and non-violence.
                </p>

                {/* Bio Accolades list */}
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
                  <h4 className="font-bold text-brand-text-dark text-base border-b border-gray-100 pb-2">Instructors Qualifications:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-start gap-2 text-sm text-gray-600">
                      <Award size={18} className="text-brand-primary shrink-0 mt-0.5" />
                      <span>Certified WKF / KAI Examiner & Referee</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-gray-600">
                      <Shield size={18} className="text-brand-primary shrink-0 mt-0.5" />
                      <span>Specialized Combat Self-Defense training</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle size={18} className="text-brand-primary shrink-0 mt-0.5" />
                      <span>Coached 20+ National & State Medalists</span>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-gray-600">
                      <Users size={18} className="text-brand-primary shrink-0 mt-0.5" />
                      <span>Affordable monthly fee structure for locals</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </section>

        {/* ==========================================
            7. BELT PROGRESSION SYSTEM (Step 8)
           ========================================== */}
        <section id="belts" className="py-20 bg-brand-bg-dark text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-brand-primary font-bold text-xs uppercase tracking-widest">Syllabus & Milestones</span>
              <h2 className="text-white text-3xl sm:text-4xl font-extrabold mt-2 heading-outfit">
                The Karate Belt Progression Journey
              </h2>
              <div className="w-16 h-1 bg-brand-primary mx-auto mt-4" />
              <p className="text-gray-400 mt-4">
                We follow a rigorous Kyu/Dan testing protocol. Each belt represents a change in the practitioner's skill level, psychological development, and responsibilities.
              </p>
            </div>

            {/* Belt Cards Slider/Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {BELTS.map((belt, index) => (
                <div 
                  key={index}
                  className="bg-brand-card-dark border border-white/5 rounded-xl p-4 flex flex-col items-center justify-between text-center hover:border-brand-primary/50 transition-all duration-300"
                >
                  <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">{belt.level}</span>
                  
                  {/* Colored belt visual block */}
                  <div 
                    className="w-full h-8 rounded-md my-4 shadow-inner border border-white/10 flex items-center justify-center font-bold text-xs"
                    style={{ backgroundColor: belt.hex, color: belt.textHex }}
                  >
                    BELT
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-extrabold text-sm text-white heading-outfit">{belt.color}</h4>
                    <p className="text-xxs md:text-xs text-gray-400 leading-tight italic">
                      {belt.meaning}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ==========================================
            8. GALLERY & REAL LIFE AT DOJO (Step 8 & 5)
           ========================================== */}
        <section id="facilities" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-brand-primary font-bold text-xs uppercase tracking-widest">Our Dojo & Activities</span>
              <h2 className="text-brand-text-dark text-3xl sm:text-4xl font-extrabold mt-2 heading-outfit">
                Inside Prabhu Karate Academy Dojo
              </h2>
              <div className="w-16 h-1 bg-brand-primary mx-auto mt-4" />
              <p className="text-gray-600 mt-4">
                Real photos from our training hall at Talbagicha Chittaranjan Club. Take a look at our children's classes, certificate ceremonies, and senior sparring.
              </p>
            </div>

            {/* Grid of Real Photos (Step 5 Assets) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Photo 1: Large Kids Group with certificates */}
              <div className="md:col-span-2 relative h-96 rounded-2xl overflow-hidden shadow-lg border border-gray-200">
                <Image 
                  src="/images/group_students_1.png" 
                  alt="Karate student belt grading certificate ceremony" 
                  fill
                  className="object-cover hover:scale-102 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <span className="bg-brand-primary text-white text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider">Ceremony</span>
                  <h4 className="text-lg font-bold mt-1 heading-outfit">Belt Grading & Certificate Distribution</h4>
                  <p className="text-xs text-gray-300">Celebrating the hard work and promotion of our young trainees</p>
                </div>
              </div>

              {/* Photo 2: Sensei Prabhu with Senior Partner */}
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-lg border border-gray-200">
                <Image 
                  src="/images/coach_senior.png" 
                  alt="Sensei Prabhu Dayal with Senior Instructor" 
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <span className="bg-brand-primary text-white text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider">Tradition</span>
                  <h4 className="text-lg font-bold mt-1 heading-outfit">Black Belt Instructors</h4>
                  <p className="text-xs text-gray-300">Ensuring high quality and structured mentoring</p>
                </div>
              </div>

              {/* Photo 3: Dojo group stance practice */}
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg border border-gray-200">
                <Image 
                  src="/images/group_students_2.png" 
                  alt="Students practicing karate forms" 
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h4 className="text-base font-bold heading-outfit">Kata & Kihon Drills</h4>
                  <p className="text-xs text-gray-300">Form and coordination training</p>
                </div>
              </div>

              {/* Photo 4: Another grading ceremony group */}
              <div className="md:col-span-2 relative h-80 rounded-2xl overflow-hidden shadow-lg border border-gray-200">
                <Image 
                  src="/images/group_students_3.png" 
                  alt="Children posing with karate certificates" 
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h4 className="text-base font-bold heading-outfit">Growing Stronger Together</h4>
                  <p className="text-xs text-gray-300">A vibrant local community of young martial artists in West Bengal</p>
                </div>
              </div>

            </div>

            {/* Dojo Facilities stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-12 border-t border-gray-100">
              {FACILITIES.map((fac, i) => {
                const IconComponent = fac.icon;
                return (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0">
                      <IconComponent size={24} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-brand-text-dark heading-outfit">{fac.name}</h4>
                      <p className="text-sm text-gray-600">{fac.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* ==========================================
            9. STUDENT TRANSFORMATIONS (Step 10)
           ========================================== */}
        <section className="py-20 bg-brand-bg-dark text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-brand-primary font-bold text-xs uppercase tracking-widest">Real Results</span>
              <h2 className="text-white text-3xl sm:text-4xl font-extrabold mt-2 heading-outfit">
                Student Transformations & Legacies
              </h2>
              <div className="w-16 h-1 bg-brand-primary mx-auto mt-4" />
              <p className="text-gray-400 mt-4">
                Read about real changes parents and students have observed in their lifestyle, safety awareness, and confidence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TRANSFORMATIONS.map((trans, i) => (
                <div 
                  key={i} 
                  className="bg-brand-card-dark border border-white/5 p-8 rounded-2xl flex flex-col justify-between hover:border-brand-primary/50 hover:shadow-premium transition-all duration-300"
                >
                  <div className="space-y-4">
                    <span className="bg-brand-primary/15 text-brand-primary border border-brand-primary/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider inline-block">
                      {trans.tag}
                    </span>
                    <h3 className="text-xl font-bold text-white heading-outfit">{trans.title}</h3>
                    
                    <div className="space-y-3 pt-2">
                      <div className="text-xs">
                        <span className="text-red-400 font-bold block uppercase tracking-wider">Before:</span>
                        <p className="text-gray-400 mt-0.5">{trans.before}</p>
                      </div>
                      <div className="text-xs">
                        <span className="text-brand-primary font-bold block uppercase tracking-wider">After:</span>
                        <p className="text-gray-300 mt-0.5">{trans.after}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/5">
                    <p className="text-sm text-brand-light italic leading-relaxed font-medium">
                      "{trans.quote}"
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ==========================================
            10. CUSTOM GOOGLE REVIEWS ROUTING SYSTEM (Step 12 & 8)
           ========================================== */}
        <section id="reviews" className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            
            <div className="text-center mb-12">
              <span className="text-brand-primary font-bold text-xs uppercase tracking-widest font-mono">Feedback & Review Desk</span>
              <h2 className="text-brand-text-dark text-3xl font-black mt-2 heading-outfit">
                Rate Your Experience
              </h2>
              <p className="text-gray-600 mt-2 text-sm max-w-lg mx-auto">
                We strive for maximum discipline and student satisfaction. Your feedback helps our academy grow and improve.
              </p>
            </div>

            {/* Interactive Rating Card (Step 12 Logic) */}
            <div className="bg-brand-gray-light border border-gray-200 p-8 sm:p-12 rounded-3xl shadow-md text-center max-w-xl mx-auto">
              
              <h3 className="text-xl font-bold text-brand-text-dark heading-outfit mb-4">
                How would you rate Prabhu Karate Academy?
              </h3>

              {/* Star selector */}
              <div className="flex justify-center gap-2 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => handleRatingClick(star)}
                    className="p-1 transition-transform hover:scale-115 focus:outline-none"
                    aria-label={`Rate ${star} Stars`}
                  >
                    <Star 
                      size={42} 
                      className={`transition-colors duration-150 ${userRating && userRating >= star ? "fill-brand-primary text-brand-primary" : "text-gray-300 hover:text-brand-primary"}`}
                    />
                  </button>
                ))}
              </div>

              {/* Dynamic flow overlays */}
              <AnimatePresence mode="wait">
                
                {/* 4-5 Stars: Direct Redirect message */}
                {showReviewSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-3 p-4 bg-brand-light/30 border border-brand-primary/20 rounded-xl"
                  >
                    <div className="w-10 h-10 rounded-full bg-brand-primary text-white flex items-center justify-center mx-auto">
                      <CheckCircle size={20} />
                    </div>
                    <h4 className="font-bold text-brand-dark">Thank you for the rating!</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      Redirecting you to Prabhu Karate Academy's official Google Business Profile reviews page to share your experience with the world...
                    </p>
                    <a 
                      href={ACADEMY_INFO.mapsLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block mt-2 text-xs font-bold text-brand-primary hover:underline"
                    >
                      Click here if not redirected automatically.
                    </a>
                  </motion.div>
                )}

                {/* 1-3 Stars: Feedback Form redirects to WhatsApp */}
                {showLowRatingFeedback && (
                  <motion.form 
                    onSubmit={handleFeedbackSubmit}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-left space-y-4 p-6 bg-white border border-gray-200 rounded-xl mt-4"
                  >
                    <div className="flex items-center gap-2 text-yellow-600 text-xs bg-yellow-50 border border-yellow-100 p-3 rounded-lg">
                      <Info size={16} className="shrink-0" />
                      <span>We apologize that we did not meet your expectations. Your feedback will go directly to Sensei Prabhu's WhatsApp.</span>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Your Name</label>
                      <input 
                        type="text" 
                        required
                        value={feedbackName}
                        onChange={(e) => setFeedbackName(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:border-brand-primary focus:outline-none"
                        placeholder="Enter your name"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Mobile Phone (WhatsApp)</label>
                      <input 
                        type="tel" 
                        required
                        value={feedbackPhone}
                        onChange={(e) => setFeedbackPhone(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:border-brand-primary focus:outline-none"
                        placeholder="Enter phone number"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">How can we improve? (Suggestions)</label>
                      <textarea
                        required
                        rows={3}
                        value={lowRatingFeedbackText}
                        onChange={(e) => setLowRatingFeedbackText(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:border-brand-primary focus:outline-none"
                        placeholder="Please write details..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-brand-primary hover:bg-brand-dark text-white py-2.5 rounded-lg font-bold text-sm shadow-md transition-colors"
                    >
                      Send Feedback via WhatsApp
                    </button>
                  </motion.form>
                )}

              </AnimatePresence>

            </div>

            {/* List of Google Reviews */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
              {REVIEWS.map((rev, i) => (
                <div key={i} className="bg-brand-gray-light border border-gray-200/60 p-6 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-extrabold text-brand-text-dark text-sm leading-tight">{rev.author}</h4>
                      <span className="text-xxs text-gray-400">{rev.date}</span>
                    </div>
                    <div className="flex gap-0.5">
                      {[...Array(rev.rating)].map((_, idx) => (
                        <Star key={idx} size={14} className="fill-brand-primary text-brand-primary" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed italic">
                    "{rev.text}"
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ==========================================
            11. FAQ & SERVICE AREAS (Step 8)
           ========================================== */}
        <section id="faq" className="py-20 bg-brand-gray-light border-t border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4">
            
            <div className="text-center mb-16">
              <span className="text-brand-primary font-bold text-xs uppercase tracking-widest">Help Desk</span>
              <h2 className="text-brand-text-dark text-3xl font-extrabold mt-2 heading-outfit">
                Frequently Asked Questions
              </h2>
              <div className="w-16 h-1 bg-brand-primary mx-auto mt-4" />
            </div>

            {/* FAQ Accordion list */}
            <div className="space-y-4">
              {FAQS.map((faq, index) => {
                const isOpen = faqOpen === index;
                return (
                  <div 
                    key={index} 
                    className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all duration-200 shadow-sm"
                  >
                    <button
                      onClick={() => setFaqOpen(isOpen ? null : index)}
                      className="w-full flex items-center justify-between p-5 text-left font-bold text-brand-text-dark hover:text-brand-primary focus:outline-none"
                    >
                      <span className="text-sm md:text-base">{faq.q}</span>
                      <ChevronDown 
                        size={18} 
                        className={`text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180 text-brand-primary" : ""}`}
                      />
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="px-5 pb-5 text-xs md:text-sm text-gray-600 border-t border-gray-100 pt-3 leading-relaxed">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Service Areas (Step 14 Local SEO benefit) */}
            <div className="mt-16 text-center bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <h4 className="font-extrabold text-sm text-brand-text-dark uppercase tracking-widest mb-3">
                Serving West Bengal & Local Communities:
              </h4>
              <div className="flex flex-wrap justify-center gap-3 text-xs font-semibold text-gray-600">
                <span className="bg-brand-gray-light border border-gray-200 px-3 py-1.5 rounded-full">Talbagicha (তালবাগিচা)</span>
                <span className="bg-brand-gray-light border border-gray-200 px-3 py-1.5 rounded-full">Kharagpur Town (খড়্গপুর টাউন)</span>
                <span className="bg-brand-gray-light border border-gray-200 px-3 py-1.5 rounded-full">Prembazar (প্রেমবাজার)</span>
                <span className="bg-brand-gray-light border border-gray-200 px-3 py-1.5 rounded-full">Golebazar (গোলবাজার)</span>
                <span className="bg-brand-gray-light border border-gray-200 px-3 py-1.5 rounded-full">Satkui (সাতকুই)</span>
                <span className="bg-brand-gray-light border border-gray-200 px-3 py-1.5 rounded-full">Midnapore (মেদিনীপুর)</span>
              </div>
            </div>

          </div>
        </section>

        {/* ==========================================
            12. CONVERSION LEAD FORM & MAPS (Step 13 & 8)
           ========================================== */}
        <section id="contact" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Left Column: Lead Capture Form (Step 13) */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="text-brand-primary font-bold text-xs uppercase tracking-widest">Get Started Today</span>
                  <h2 className="text-brand-text-dark text-3xl font-extrabold mt-1 heading-outfit">
                    Book Your Free Trial Class
                  </h2>
                  <p className="text-gray-600 mt-2 text-sm">
                    Enter your details below to schedule 2 free trial sessions. We will send a confirmation voucher directly to your WhatsApp.
                  </p>
                </div>

                <form onSubmit={handleLeadSubmit} className="space-y-4 bg-brand-gray-light border border-gray-200 p-6 sm:p-8 rounded-2xl shadow-inner">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Student Name</label>
                      <input 
                        type="text" 
                        required
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:border-brand-primary focus:outline-none bg-white"
                        placeholder="Enter full name"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">WhatsApp Mobile Number</label>
                      <input 
                        type="tel" 
                        required
                        value={leadPhone}
                        onChange={(e) => setLeadPhone(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:border-brand-primary focus:outline-none bg-white"
                        placeholder="e.g. 9876543210"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Age of Student</label>
                      <input 
                        type="number" 
                        required
                        value={leadAge}
                        onChange={(e) => setLeadAge(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:border-brand-primary focus:outline-none bg-white"
                        placeholder="Student's age"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Select Program</label>
                      <select 
                        value={leadProgram}
                        onChange={(e) => setLeadProgram(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:border-brand-primary focus:outline-none bg-white"
                      >
                        <option value="Kids Karate">Kids Karate (Ages 5-12)</option>
                        <option value="Adult Karate & Fitness">Adult Karate (Ages 18+)</option>
                        <option value="Women's Self-Defense">Women's Self-Defense</option>
                        <option value="Tournament Coaching">Tournament Preparation</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Preferred Training Time</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                        <input 
                          type="radio" 
                          name="leadTime" 
                          value="Morning Batch" 
                          checked={leadTime === "Morning Batch"}
                          onChange={() => setLeadTime("Morning Batch")}
                        />
                        Morning (06:30 - 08:30 AM)
                      </label>
                      <label className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                        <input 
                          type="radio" 
                          name="leadTime" 
                          value="Evening Batch"
                          checked={leadTime === "Evening Batch"}
                          onChange={() => setLeadTime("Evening Batch")}
                        />
                        Evening (04:30 - 06:30 PM)
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brand-primary hover:bg-brand-dark text-white py-3 rounded-xl font-bold text-base shadow-premium hover:shadow-premium-hover flex items-center justify-center gap-2 transition-all duration-200 mt-2"
                  >
                    <Send size={18} /> Confirm Trial via WhatsApp
                  </button>

                </form>
              </div>

              {/* Right Column: Google Maps Location & Details */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-brand-primary font-bold text-xs uppercase tracking-widest">Our Dojo Location</span>
                  <h2 className="text-brand-text-dark text-3xl font-extrabold mt-1 heading-outfit">
                    Visit Our Training Hall
                  </h2>
                  <p className="text-gray-600 mt-2 text-sm">
                    Located inside the landmark Chittaranjan Club building at Talbagicha. Easily accessible from Kharagpur IIT, Golebazar, and prembazar.
                  </p>
                </div>

                {/* Map Embed */}
                <div className="relative w-full h-[300px] rounded-2xl overflow-hidden border border-gray-300 shadow-md">
                  <iframe
                    title="Prabhu Karate Academy Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m4!2s0x3a1d433c45a73bd3:0xe553941da4a70555!8m2!3d22.3157241!4d87.29099!3sPrabhu+Karate+Academy!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                {/* Direct info cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex gap-3 bg-brand-gray-light p-4 rounded-xl border border-gray-200">
                    <MapPin size={20} className="text-brand-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-extrabold text-brand-text-dark">Address</h4>
                      <p className="text-xs text-gray-600 mt-1">{ACADEMY_INFO.address}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 bg-brand-gray-light p-4 rounded-xl border border-gray-200">
                    <Clock size={20} className="text-brand-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-extrabold text-brand-text-dark">Training Hours</h4>
                      <p className="text-xs text-gray-600 mt-1">
                        Sat & Sun: 6:30 - 9:30 AM <br />
                        Tues & Thurs: 4:30 - 7:30 PM
                      </p>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* ==========================================
            13. FOOTER (Step 8)
           ========================================== */}
        <footer className="bg-brand-bg-dark text-white pt-16 pb-24 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              
              {/* Col 1: About Brand */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-lg bg-brand-primary flex items-center justify-center text-white font-bold text-lg">
                    P
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white font-black tracking-tight text-lg leading-none heading-outfit">
                      PRABHU
                    </span>
                    <span className="text-brand-primary font-semibold text-xs tracking-widest uppercase leading-none mt-1">
                      Karate Academy
                    </span>
                  </div>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Empowering children and families through professional, safety-oriented martial arts, Shotokan Kata, and Kumite since 1985 in Kharagpur.
                </p>
              </div>

              {/* Col 2: Quick Links */}
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-brand-primary pl-2">Quick Navigation</h4>
                <ul className="space-y-2 text-xs text-gray-400">
                  <li><a href="#about" className="hover:text-brand-primary">About Sensei Prabhu</a></li>
                  <li><a href="#programs" className="hover:text-brand-primary">Programs & Pricing</a></li>
                  <li><a href="#belts" className="hover:text-brand-primary">Belt Progression</a></li>
                  <li><a href="#facilities" className="hover:text-brand-primary">Academy Dojo</a></li>
                  <li><a href="#reviews" className="hover:text-brand-primary">Google Reviews</a></li>
                </ul>
              </div>

              {/* Col 3: Programs */}
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-brand-primary pl-2">Our Programs</h4>
                <ul className="space-y-2 text-xs text-gray-400">
                  <li><a href="#programs" className="hover:text-brand-primary">Kids Karate Batches</a></li>
                  <li><a href="#programs" className="hover:text-brand-primary">Adult Fitness Classes</a></li>
                  <li><a href="#programs" className="hover:text-brand-primary">Women's Safety Self-Defense</a></li>
                  <li><a href="#programs" className="hover:text-brand-primary">Tournament Coaching</a></li>
                  <li><a href="#programs" className="hover:text-brand-primary">Belt Examination Prep</a></li>
                </ul>
              </div>

              {/* Col 4: Contact info */}
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-brand-primary pl-2">Get in Touch</h4>
                <ul className="space-y-3 text-xs text-gray-400">
                  <li className="flex items-start gap-2">
                    <MapPin size={16} className="text-brand-primary shrink-0 mt-0.5" />
                    <span>{ACADEMY_INFO.address}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone size={16} className="text-brand-primary shrink-0" />
                    <span>Call: {ACADEMY_INFO.phone}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Smartphone size={16} className="text-brand-primary shrink-0" />
                    <span>WhatsApp: {ACADEMY_INFO.phone}</span>
                  </li>
                </ul>
              </div>

            </div>

            {/* Bottom bar */}
            <div className="pt-8 mt-12 border-t border-white/5 text-center text-xs text-gray-500 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p>© {new Date().getFullYear()} Prabhu Karate Academy. All rights reserved.</p>
              <div className="flex gap-4">
                <a href="#contact" className="hover:underline">Privacy Policy</a>
                <span>•</span>
                <a href="#contact" className="hover:underline">Terms of Enrollment</a>
              </div>
            </div>

          </div>
        </footer>

        {/* ==========================================
            14. CONVERSION SYSTEM: STICKY MOBILE BAR (Step 13)
           ========================================== */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-brand-bg-dark border-t border-white/10 shadow-2xl">
          <div className="grid grid-cols-4 h-16 text-center text-xxs font-bold text-gray-400">
            
            {/* Call Now */}
            <a 
              href={`tel:${ACADEMY_INFO.phone}`} 
              className="flex flex-col items-center justify-center gap-1 hover:text-white border-r border-white/5 active:bg-white/5"
            >
              <Phone size={18} className="text-brand-primary" />
              <span>Call Now</span>
            </a>

            {/* WhatsApp */}
            <a 
              href={`https://wa.me/${ACADEMY_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer" 
              className="flex flex-col items-center justify-center gap-1 hover:text-white border-r border-white/5 active:bg-white/5"
            >
              <Smartphone size={18} className="text-[#25D366]" />
              <span>WhatsApp</span>
            </a>

            {/* Directions */}
            <a 
              href={ACADEMY_INFO.mapsLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1 hover:text-white border-r border-white/5 active:bg-white/5"
            >
              <MapPin size={18} className="text-brand-primary" />
              <span>Directions</span>
            </a>

            {/* Join Now */}
            <a 
              href="#contact" 
              className="flex flex-col items-center justify-center gap-1 bg-brand-primary text-white hover:bg-brand-dark active:bg-brand-dark"
            >
              <Flame size={18} className="animate-pulse" />
              <span>Join Now</span>
            </a>

          </div>
        </div>

      </div>
    </>
  );
}
