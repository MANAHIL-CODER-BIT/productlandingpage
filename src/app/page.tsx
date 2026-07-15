"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useInView } from "framer-motion";
import {
  ArrowRight,
  Star,
  Volume2,
  Battery,
  Sparkles,
  Bluetooth,
  Zap,
  Cpu,
  Check,
  X,
  Plus,
  Minus,
  Menu,
  ShoppingBag,
  Shield,
  Award,
  Globe,
  Smile,
  Send,
  Sliders,
  Tv,
  Music,
  ChevronDown // <--- Ye line add karein
} from "lucide-react";

// ==========================================
// STATIC ASSETS / DATA
// ==========================================

const FEATURES = [
  {
    icon: Volume2,
    title: "AI Noise Cancellation",
    description: "Our proprietary neural engine dynamically samples ambient sound 50,000 times per second to create absolute silence.",
    color: "from-violet-500/20 to-purple-500/0"
  },
  {
    icon: Sparkles,
    title: "Spatial Audio 2.0",
    description: "Advanced head-tracking technology maps sound sources into a virtual 3D space. Feel the music move with you.",
    color: "from-cyan-500/20 to-blue-500/0"
  },
  {
    icon: Battery,
    title: "48-Hour Battery",
    description: "An ultra-dense solid-state battery delivers continuous audiophile-grade playback on a single charge.",
    color: "from-emerald-500/20 to-green-500/0"
  },
  {
    icon: Cpu,
    title: "Neural Sound Chipset",
    description: "Powered by the custom dual-core Nova-1 silicon, optimizing sound signature in real-time based on your ear canal shape.",
    color: "from-pink-500/20 to-rose-500/0"
  },
  {
    icon: Bluetooth,
    title: "Bluetooth 5.4 Hybrid",
    description: "Ultra-low latency connection (12ms) with native support for dual-source audio swapping seamlessly.",
    color: "from-amber-500/20 to-orange-500/0"
  },
  {
    icon: Zap,
    title: "Flash Charge Protocol",
    description: "USB-C HyperCharge gives you 12 hours of high-fidelity playback in just a 5-minute charge cycle.",
    color: "from-indigo-500/20 to-blue-500/0"
  }
];

const SPECS = [
  { label: "Total Weight", value: "240g", detail: "Featherweight magnesium alloy headband" },
  { label: "Battery Cells", value: "48 Hrs", detail: "Lithium-silicon high-density technology" },
  { label: "Charge Time", value: "25 Min", detail: "From empty to 100% capacity" },
  { label: "Connectivity", value: "BT 5.4", detail: "LE Audio, LC3, aptX Adaptive codecs" },
  { label: "Audio Drivers", value: "45mm", detail: "Beryllium-coated custom dynamic transducers" },
  { label: "Waterproofing", value: "IPX6", detail: "Nano-coated chassis resists rain and sweat" }
];

const COMPARISONS = [
  { feature: "Adaptive AI Noise Cancellation", nova: true, traditional: false },
  { feature: "Active Spatial Head Tracking", nova: true, traditional: true },
  { feature: "48-Hour Battery Duration", nova: true, traditional: false },
  { feature: "Structural Magnesium Frame", nova: true, traditional: false },
  { feature: "Sub-15ms Ultra Low Latency Codec", nova: true, traditional: false },
  { feature: "Neural Adaptive Ear Scanning", nova: true, traditional: false }
];

const STATS = [
  { limit: 50, suffix: "K+", label: "Active Global Audiophiles" },
  { limit: 4.9, suffix: "/5", label: "Average Rating Across Platforms", decimals: true },
  { limit: 99, suffix: "%", label: "Customer Satisfaction Index" },
  { limit: 120, suffix: "+", label: "Countries Active Network Support" }
];

const TESTIMONIALS = [
  {
    name: "Alex Rivera",
    role: "Lead Music Producer, Studio M1",
    comment: "The spatial audio rendering is nothing short of magic. I can mix high-fidelity tracks directly from my Nova X without relying on studio monitors.",
    rating: 5,
    avatar: "AR"
  },
  {
    name: "Sophia Chen",
    role: "Tech Journalist & Reviewer",
    comment: "Nothing or Apple have a lot to worry about. The weight distribution makes it feel like you're wearing absolute air, and the design is stunning.",
    rating: 5,
    avatar: "SC"
  },
  {
    name: "Marcus Vance",
    role: "Software Architect & Digital Nomad",
    comment: "The ANC blocks out entire airport runways perfectly. And the bento design looks incredible on my desk. Definitely worth every single penny.",
    rating: 5,
    avatar: "MV"
  }
];

const FAQS = [
  {
    q: "How does the Neural Sound tuning work?",
    a: "Nova X uses micro-transmitters inside the ear cups to map your unique ear canal geometry. The internal AI chip dynamically recalibrates high, mid, and low frequencies every time you put them on."
  },
  {
    q: "Is the headphone compatible with consoles and PC?",
    a: "Yes, Nova X ships with a custom low-latency USB-C wireless transmitter, making it fully compatible with PS5, Nintendo Switch, PCs, and Mobile devices with zero audio lag."
  },
  {
    q: "How secure is the dynamic head tracking?",
    a: "We utilize high-speed gyroscopes coupled with an on-device machine learning model. It tracking your posture and head movements 1,000 times a second to anchor sound layers natively in real-world space."
  },
  {
    q: "What is the warranty period?",
    a: "We provide a 2-year premium global warranty. If you experience any physical or audio issues, we issue a brand new replacement directly to your door."
  }
];

// ==========================================
// SUB-COMPONENTS
// ==========================================

// Animated Counter Component
const Counter = ({ limit, suffix, decimals = false }: { limit: number; suffix: string; decimals?: boolean }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = limit;
      const duration = 2000;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        const currentVal = progress * (end - start) + start;

        setCount(currentVal);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [isInView, limit]);

  return (
    <span ref={ref} className="font-bold text-4xl md:text-5xl text-white tracking-tight">
      {decimals ? count.toFixed(1) : Math.floor(count)}
      {suffix}
    </span>
  );
};

// Accordion (FAQ Item)
const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/10 py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left py-4 focus:outline-none"
      >
        <span className="text-lg font-medium text-white pr-4">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="text-primary flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-slate-400 pb-6 leading-relaxed text-sm md:text-base">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Premium Image Display Component
const HeadphoneVisualizer = () => {
  return (
    <div className="relative w-72 h-72 md:w-[450px] md:h-[450px] flex items-center justify-center">
      {/* Background Glows */}
      <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full animate-pulse" />
      
      {/* Image Container */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="relative z-10 w-full h-full flex items-center justify-center"
      >
        {/* 
            Yahan apni image ka path daalein. 
            Agar image public/images/headphones.png mein hai, 
            toh src='/images/headphones.png' use karein.
        */}
        <img 
          src="headphoneimage.png.avif"
          alt="Nova X Headphones" 
          className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(124,58,237,0.4)]"
        />
      </motion.div>

      {/* Optional: Add decorative rings back around the image if you like */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
        className="absolute inset-0 border border-white/5 rounded-full border-dashed"
      />
    </div>
  );
};

// ==========================================
// MAIN LANDING PAGE COMPONENT
// ==========================================

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Custom Scroll spy logic to track active sections
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "features", "specs", "reviews", "pricing"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const offsetTop = el.offsetTop;
          const offsetHeight = el.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#050816] text-slate-100 selection:bg-primary/30 selection:text-white font-sans overflow-x-hidden relative">
      
      {/* Background Micro Grid Layer */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Dynamic Glowing Ambient Blobs */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-[140px] pointer-events-none" />
      <div className="absolute top-[50%] right-[-10%] w-[600px] h-[600px] rounded-full bg-secondary/5 blur-[160px] pointer-events-none" />

      {/* ==========================================
          STICKY NAVIGATION BAR
          ========================================== */}
      <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-[#050816]/75 backdrop-blur-md transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo with clean cybernetic accent */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => scrollTo("home")}>
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-all duration-300 group-hover:scale-105">
              N
              <div className="absolute inset-0 border border-white/30 rounded-xl scale-90" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary transition-all">
              NOVA X
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {["Home", "Features", "Specs", "Reviews", "Pricing"].map((item) => {
              const targetId = item.toLowerCase();
              return (
                <button
                  key={item}
                  onClick={() => scrollTo(targetId)}
                  className={`relative py-2 transition-colors duration-300 hover:text-white ${
                    activeSection === targetId ? "text-white font-semibold" : "text-slate-400"
                  }`}
                >
                  {item}
                  {activeSection === targetId && (
                    <motion.span
                      layoutId="navUnderline"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary to-secondary"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Call to Action Trigger */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => scrollTo("pricing")}
              className="bg-white/5 border border-white/10 text-white text-sm px-5 py-2.5 rounded-full hover:bg-white/10 hover:border-white/20 transition-all font-medium flex items-center gap-2 group"
            >
              Order Now
              <ArrowRight className="w-4 h-4 text-secondary group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white focus:outline-none"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Animated Mobile Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-20 left-0 w-full bg-[#050816] border-b border-white/10 px-6 py-8 flex flex-col gap-6 z-40"
            >
              {["Home", "Features", "Specs", "Reviews", "Pricing"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item.toLowerCase())}
                  className="text-left text-lg font-medium text-slate-300 hover:text-white border-b border-white/5 pb-2"
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => scrollTo("pricing")}
                className="bg-primary hover:bg-primary/95 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
              >
                Order Now
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ==========================================
          HERO SECTION
          ========================================== */}
      <section
        id="home"
        className="min-h-screen pt-32 pb-16 flex flex-col justify-center relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
          
          {/* Headline Content Box */}
          <div className="lg:col-span-7 text-center lg:text-left">
            
            {/* Rating Banner */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-6"
            >
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs md:text-sm text-slate-300 font-medium tracking-tight">
                Rated 4.9/5 by 50K+ Audiophiles
              </span>
            </motion.div>

            {/* Title / Slogan */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.05] tracking-tight mb-6"
            >
              Nova X. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#9B66FF] to-secondary">
                Sound Evolved.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-10"
            >
              Step into the future of sound. Engineered with state-of-the-art AI soundscapes, military-grade construction, and extreme solid-state battery architecture.
            </motion.p>

            {/* Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={() => scrollTo("pricing")}
                className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-4 rounded-full shadow-[0_0_30px_rgba(124,58,237,0.4)] transition-all flex items-center justify-center gap-2 group"
              >
                Acquire Nova X
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollTo("features")}
                className="bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-full transition-all flex items-center justify-center gap-2"
              >
                Discover Features
              </button>
            </motion.div>
          </div>

          {/* Glowing Product Presentation Column */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative"
            >
              {/* Main holographic headphones element */}
              <HeadphoneVisualizer />
            </motion.div>
          </div>

        </div>

        {/* Floating Ambient bottom scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer" onClick={() => scrollTo("features")}>
          <span className="text-xs uppercase tracking-widest font-semibold">Explore Specifications</span>
          <div className="w-6 h-10 border-2 border-white/10 rounded-full flex justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-1.5 h-1.5 bg-secondary rounded-full"
            />
          </div>
        </div>
      </section>

      {/* ==========================================
          FEATURES SECTION
          ========================================== */}
      <section id="features" className="py-24 relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-sm font-semibold tracking-[0.25em] text-primary uppercase mb-4 block">
              Architectural Design
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
              Features engineered to shatter current standards.
            </h2>
            <p className="text-slate-400 text-lg">
              We did not configure incremental upgrades. We reinvented the acoustic system from the atomic layer up.
            </p>
          </div>

          {/* Cards Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feat, index) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="relative p-8 bg-white/[0.02] border border-white/5 hover:border-white/15 rounded-3xl backdrop-blur-md transition-all group overflow-hidden"
                >
                  {/* Subtle hover back gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                  <div className="w-12 h-12 rounded-2xl bg-[#0e142e] border border-white/10 flex items-center justify-center mb-6 relative z-10 group-hover:bg-primary/20 transition-all duration-300">
                    <Icon className="w-6 h-6 text-secondary group-hover:text-white transition-colors" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-4 relative z-10">{feat.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed relative z-10">{feat.description}</p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ==========================================
          PRODUCT SHOWCASE / SPEC SPOTLIGHTS
          ========================================== */}
      <section className="py-24 bg-gradient-to-b from-transparent to-[#080d24] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Spec descriptions */}
            <div className="lg:col-span-6 space-y-10">
              <span className="text-sm font-semibold tracking-[0.25em] text-secondary uppercase block">
                Premium Ergonomics
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                Designed around perfect human geometric symmetry.
              </h2>
              <p className="text-slate-400 leading-relaxed text-lg">
                Crafted with pressure-free memory protein earpads that seal completely to maximize ambient sealing while providing endless wearing comfort on cross-continental flights.
              </p>

              {/* Multi points with micro-graphics */}
              <div className="space-y-6">
                {[
                  { icon: Sliders, t: "Infinite Fit Mechanism", d: "Micro-sliding telescopic adjustment tracks." },
                  { icon: Tv, t: "Ultra HD Spatial Radar", d: "Proprietary internal visual-sound tracking engine." },
                  { icon: Music, t: "Custom Equalizer Presets", d: "Store infinite personalized tuning charts natively on board." }
                ].map((pt) => {
                  const IconComp = pt.icon;
                  return (
                    <div key={pt.t} className="flex gap-4 items-start">
                      <div className="p-2 rounded-lg bg-primary/10 border border-primary/20 text-primary">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">{pt.t}</h4>
                        <p className="text-sm text-slate-400">{pt.d}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Large Interactive Visualizer Display */}
            <div className="lg:col-span-6 flex justify-center relative">
              <div className="relative p-6 border border-white/5 bg-white/[0.01] rounded-3xl backdrop-blur-sm max-w-lg w-full flex flex-col items-center">
                
                {/* Visualizer Header HUD layout */}
                <div className="w-full flex justify-between text-xs text-slate-500 font-mono border-b border-white/5 pb-4 mb-6">
                  <span>SYS_DIAG_ACTIVE //</span>
                  <span className="text-secondary animate-pulse">LIVE SIGNAL SCANNING</span>
                </div>

                <div className="relative py-10 w-full flex justify-center">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
                    className="absolute w-56 h-56 border-2 border-primary/20 rounded-full border-dashed flex items-center justify-center"
                  />
                  <div className="relative z-10 w-44 h-44 bg-gradient-to-tr from-[#0a0f27] to-[#141b44] border-2 border-white/10 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(6,182,212,0.2)]">
                    <Volume2 className="w-16 h-16 text-secondary animate-bounce" />
                  </div>
                </div>

                {/* Simulated Waveform controls */}
                <div className="w-full mt-6 space-y-3">
                  <div className="flex justify-between text-xs text-slate-400 font-medium">
                    <span>99.8% Active Silence Ratio</span>
                    <span>-45dB ANC</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      animate={{ width: ["10%", "95%", "80%", "99%"] }}
                      transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                      className="h-full bg-gradient-to-r from-primary to-secondary"
                    />
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==========================================
          SPECIFICATIONS SECTION
          ========================================== */}
      <section id="specs" className="py-24 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-sm font-semibold tracking-[0.25em] text-primary uppercase mb-4 block">
              Architectural Blueprint
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Hard specifications that back the premium promise.
            </h2>
          </div>

          {/* Specifications Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPECS.map((spec, i) => (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="p-8 bg-white/[0.01] border border-white/5 hover:border-white/10 rounded-2xl flex flex-col justify-between group transition-all"
              >
                <div>
                  <span className="text-xs font-mono uppercase text-secondary tracking-widest block mb-2">
                    {spec.label}
                  </span>
                  <span className="text-4xl font-extrabold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary transition-all duration-300">
                    {spec.value}
                  </span>
                </div>
                <p className="text-slate-400 text-sm mt-6 border-t border-white/5 pt-4">
                  {spec.detail}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ==========================================
          COMPARISON SECTION
          ========================================== */}
      <section className="py-24 bg-[#030612] relative border-t border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
              How Nova X compares with standard alternatives
            </h2>
            <p className="text-slate-400">
              There is an absolute divide between general electronics and high-performance engineering.
            </p>
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.01]">
            <table className="w-full border-collapse text-left text-sm md:text-base">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02]">
                  <th className="p-6 text-slate-300 font-semibold">Capabilities / Specifications</th>
                  <th className="p-6 text-primary font-bold text-center">Nova X</th>
                  <th className="p-6 text-slate-500 font-semibold text-center">Industry Averages</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {COMPARISONS.map((comp) => (
                  <tr key={comp.feature} className="hover:bg-white/[0.01] transition-colors">
                    <td className="p-6 text-slate-300 font-medium">{comp.feature}</td>
                    <td className="p-6 text-center">
                      {comp.nova ? (
                        <div className="inline-flex p-1.5 rounded-full bg-emerald-500/10 text-emerald-400">
                          <Check className="w-4 h-4" />
                        </div>
                      ) : (
                        <div className="inline-flex p-1.5 rounded-full bg-rose-500/10 text-rose-400">
                          <X className="w-4 h-4" />
                        </div>
                      )}
                    </td>
                    <td className="p-6 text-center">
                      {comp.traditional ? (
                        <div className="inline-flex p-1.5 rounded-full bg-emerald-500/10 text-emerald-400">
                          <Check className="w-4 h-4" />
                        </div>
                      ) : (
                        <div className="inline-flex p-1.5 rounded-full bg-rose-500/10 text-rose-400">
                          <X className="w-4 h-4" />
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* ==========================================
          STATISTICS SECTION (SCROLL IN-VIEW COUNTERS)
          ========================================== */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-r from-primary/5 via-transparent to-secondary/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {STATS.map((stat) => (
              <div key={stat.label} className="p-6">
                <Counter limit={stat.limit} suffix={stat.suffix} decimals={stat.decimals} />
                <p className="text-slate-400 text-sm mt-3 font-medium uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          REVIEWS / TESTIMONIALS SECTION
          ========================================== */}
      <section id="reviews" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-sm font-semibold tracking-[0.25em] text-primary uppercase mb-4 block">
              Global Validation
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Acoustic reviews that say it all.
            </h2>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((test, idx) => (
              <motion.div
                key={test.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 bg-[#090d22] border border-white/5 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-6">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 italic leading-relaxed text-sm md:text-base">
                    "{test.comment}"
                  </p>
                </div>

                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/5">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-sm text-white">
                    {test.avatar}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">{test.name}</h4>
                    <p className="text-xs text-slate-500">{test.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ==========================================
          PRICING PLANS (PRICING SECTION)
          ========================================== */}
      <section id="pricing" className="py-24 bg-[#030612] border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-sm font-semibold tracking-[0.25em] text-secondary uppercase mb-4 block">
              Flexible Acquisition
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
              Select your structural setup.
            </h2>
            <p className="text-slate-400">
              Each setup is meticulously calibrated with standard hardware packages. Ultra builds include lifetime concierge replacement.
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
            
            {/* Plan 1 - Basic Core */}
            <div className="p-8 rounded-3xl bg-white/[0.01] border border-white/5 flex flex-col justify-between hover:border-white/10 transition-all">
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-widest font-mono">Core Package</span>
                <h3 className="text-2xl font-bold text-white mt-2">Nova Lite</h3>
                <div className="my-6">
                  <span className="text-5xl font-black text-white">$199</span>
                  <span className="text-slate-500 text-sm"> / one-time</span>
                </div>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  Excellent option containing standard spatial rendering algorithms and lightweight composite frames.
                </p>
                <div className="h-[1px] bg-white/5 my-6" />
                <ul className="space-y-4 text-sm text-slate-300">
                  <li className="flex gap-2 items-center"><Check className="w-4 h-4 text-secondary" /> 30-Hour Standard Battery</li>
                  <li className="flex gap-2 items-center"><Check className="w-4 h-4 text-secondary" /> Standard Sound Profile</li>
                  <li className="flex gap-2 items-center"><Check className="w-4 h-4 text-secondary" /> Hybrid Bluetooth 5.3</li>
                  <li className="flex gap-2 items-center text-slate-500"><X className="w-4 h-4 text-rose-500/50" /> Beryllium Transducer</li>
                </ul>
              </div>
              <button className="w-full mt-8 py-3.5 rounded-full border border-white/10 text-white font-semibold hover:bg-white/5 transition-all">
                Acquire Core Plan
              </button>
            </div>

            {/* Plan 2 - Pro Flagship (HIGHLIGHTED CARD WITH GLOW) */}
            <div className="relative p-8 rounded-3xl bg-[#090d25] border-2 border-primary/50 flex flex-col justify-between shadow-[0_0_50px_rgba(124,58,237,0.3)] transform lg:-translate-y-2">
              <span className="absolute top-4 right-4 bg-primary text-white text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full">
                Most Acquired
              </span>
              <div>
                <span className="text-primary text-xs uppercase tracking-widest font-mono font-bold">Recommended Setup</span>
                <h3 className="text-2xl font-bold text-white mt-2">Nova X Pro</h3>
                <div className="my-6">
                  <span className="text-5xl font-black text-white">$299</span>
                  <span className="text-slate-400 text-sm"> / one-time</span>
                </div>
                <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                  Our flagship model fitted with full Beryllium dynamic soundscapes and 48 hours of uninterrupted performance.
                </p>
                <div className="h-[1px] bg-white/10 my-6" />
                <ul className="space-y-4 text-sm text-slate-100">
                  <li className="flex gap-2 items-center"><Check className="w-4 h-4 text-primary" /> Dynamic Ear-canal AI Scanning</li>
                  <li className="flex gap-2 items-center"><Check className="w-4 h-4 text-primary" /> Active 48-Hour High Capacity Battery</li>
                  <li className="flex gap-2 items-center"><Check className="w-4 h-4 text-primary" /> Extreme-Low Latency Transmitter</li>
                  <li className="flex gap-2 items-center"><Check className="w-4 h-4 text-primary" /> Solid Magnesium Alloy Framework</li>
                </ul>
              </div>
              <button className="w-full mt-8 py-4 rounded-full bg-primary hover:bg-primary/95 text-white font-bold shadow-[0_4px_20px_rgba(124,58,237,0.4)] transition-all">
                Acquire Flagship Pro
              </button>
            </div>

            {/* Plan 3 - Ultra Limited Edition */}
            <div className="p-8 rounded-3xl bg-white/[0.01] border border-white/5 flex flex-col justify-between hover:border-white/10 transition-all">
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-widest font-mono">Prestige Package</span>
                <h3 className="text-2xl font-bold text-white mt-2">Nova Ultra</h3>
                <div className="my-6">
                  <span className="text-5xl font-black text-white">$499</span>
                  <span className="text-slate-500 text-sm"> / one-time</span>
                </div>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  The ultimate acoustic statement. Finished with carbon fiber styling plates and bespoke serial engravings.
                </p>
                <div className="h-[1px] bg-white/5 my-6" />
                <ul className="space-y-4 text-sm text-slate-300">
                  <li className="flex gap-2 items-center"><Check className="w-4 h-4 text-secondary" /> Carbon Fiber Custom Frame accents</li>
                  <li className="flex gap-2 items-center"><Check className="w-4 h-4 text-secondary" /> Personalized Laser Engraved ID</li>
                  <li className="flex gap-2 items-center"><Check className="w-4 h-4 text-secondary" /> Premium Leather Carry Vault</li>
                  <li className="flex gap-2 items-center"><Check className="w-4 h-4 text-secondary" /> Lifetime Concierge Replacement</li>
                </ul>
              </div>
              <button className="w-full mt-8 py-3.5 rounded-full border border-white/10 text-white font-semibold hover:bg-white/5 transition-all">
                Acquire Nova Ultra
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* ==========================================
          FAQ SECTION
          ========================================== */}
      <section className="py-24 relative">
        <div className="max-w-3xl mx-auto px-6">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="border-t border-white/10">
            {FAQS.map((faq) => (
              <FAQItem key={faq.q} question={faq.q} answer={faq.a} />
            ))}
          </div>

        </div>
      </section>

      {/* ==========================================
          CALL TO ACTION (CTA BANNER)
          ========================================== */}
      <section className="py-24 relative z-10 overflow-hidden border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="relative rounded-3xl p-10 md:p-16 bg-gradient-to-r from-primary/20 via-[#0c112d] to-secondary/20 border border-white/10 overflow-hidden flex flex-col items-center text-center">
            
            {/* Back absolute lights */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#7C3AED25,transparent_60%)] pointer-events-none" />

            <span className="text-sm font-semibold tracking-[0.25em] text-secondary uppercase mb-4 relative z-10 block">
              Limited Availability
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-6 relative z-10">
              Experience the Future of Sound.
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-10 relative z-10">
              Stop settling for basic audio reproduction. Upgrade to the elite neural sound architecture of Nova X. Ships within 24 hours globally.
            </p>

            <button
              onClick={() => scrollTo("pricing")}
              className="bg-white text-[#050816] font-extrabold px-10 py-5 rounded-full shadow-[0_0_40px_rgba(255,255,255,0.25)] hover:scale-105 transition-transform relative z-10 flex items-center gap-2"
            >
              Secure My Nova X Unit
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* ==========================================
          FOOTER COMPONENT
          ========================================== */}
      <footer className="py-16 bg-[#02050f] border-t border-white/5 text-slate-500 relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          
          {/* Col 1 - Brand Summary */}
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo("home")}>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-base shadow-[0_0_15px_rgba(124,58,237,0.3)]">
                N
              </div>
              <span className="text-lg font-bold tracking-tight text-white">NOVA X</span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm">
              Creating unmatched acoustic neural architectures for professional sound artists and global audiophiles alike.
            </p>
          </div>

          {/* Col 2 - Site Maps */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase">Navigation map</h4>
            <div className="grid grid-cols-2 gap-2 text-sm text-slate-400">
              {["Home", "Features", "Specs", "Reviews", "Pricing"].map((lnk) => (
                <button
                  key={lnk}
                  onClick={() => scrollTo(lnk.toLowerCase())}
                  className="text-left hover:text-white transition-colors"
                >
                  {lnk}
                </button>
              ))}
            </div>
          </div>

          {/* Col 3 - Newsletter Registration */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase">Stay Updated</h4>
            <p className="text-sm text-slate-400">Receive firmware updates and premium private sale announcements.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Secure email address"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
              />
              <button className="p-3 bg-primary hover:bg-primary/95 rounded-xl text-white transition-all flex items-center justify-center">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

        {/* Legal copyright elements */}
        <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <span>&copy; {new Date().getFullYear()} Nova X Systems Inc. All global rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Charter</a>
            <a href="#" className="hover:text-white transition-colors">Service Standards</a>
            <a href="#" className="hover:text-white transition-colors">FCC Declaration</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
