import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'motion/react';
import { ArrowRight, CheckSquare, Clock, Users, PenTool, Image as ImageIcon, Video, MonitorPlay, Menu, X, Sparkles, ArrowUpRight, Dumbbell, Coffee, Utensils, Rocket, Camera, Building } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="section-label">{children}</div>
);

const Button = ({ children, variant = 'primary', className = '', onClick, ...props }: any) => {
  const base = "btn inline-flex items-center justify-center gap-2 font-medium text-sm px-6 py-3.5 transition-all duration-400 rounded-lg";
  const variants = {
    primary: "bg-black text-white hover:bg-gray-900 hover:shadow-[0_8px_20px_rgba(0,0,0,0.16)] hover:-translate-y-1",
    secondary: "bg-white text-black border border-gray-200 hover:bg-gray-50 hover:border-gray-300 hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] hover:-translate-y-1",
    gradient: "bg-gradient-brand text-white hover:shadow-[0_8px_24px_rgba(75,114,254,0.3)] hover:-translate-y-1"
  };
  
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
    if (onClick) onClick(e);
  };

  return (
    <button onClick={handleClick} className={`${base} ${variants[variant as keyof typeof variants]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const FadeIn = ({ children, delay = 0, className = "" }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

const ParallaxBars = ({ id, className = "relative w-full h-[500px]" }: { id: string, className?: string }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current || !trackRef.current) return;

      const barCount = 17;
      const centerIndex = Math.floor(barCount / 2);

      // 1. Generate Bars - Initial state is FLAT at the top
      gsap.set(barsRef.current, { y: 0 });

      // 2. Scroll Animation - Concave Top Bend
      gsap.to(barsRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
        y: (i) => {
          const distanceFromCenter = Math.abs(i - centerIndex);
          const maxSink = 140;
          return (1 - (distanceFromCenter / centerIndex)) * maxSink;
        },
        stagger: {
          each: 0.02,
          from: "center",
          ease: "power1.inOut"
        },
        ease: "none"
      });

      // 3. Horizontal drift
      gsap.to(trackRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        },
        x: -25,
        ease: "none"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const barCount = 17;

  return (
    <div ref={sectionRef} id={id} className={`${className} flex items-start justify-center overflow-hidden`}>
      {/* Dot Grid Background with seamless fade */}
      <div className="absolute inset-0" style={{
        backgroundImage: 'radial-gradient(#e5e7eb 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        opacity: 0.6,
        zIndex: 0,
        maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)'
      }} />
      
      {/* Container for the bars */}
      <div className="relative z-10 w-full flex justify-center items-start pointer-events-none">
        <div ref={trackRef} className="flex gap-0 items-start justify-center">
          {Array.from({ length: barCount }).map((_, i) => (
            <div
              key={i}
              ref={el => barsRef.current[i] = el}
              className="w-[80px] h-[350px] shrink-0 rounded-b-[10px]"
              style={{
                background: 'linear-gradient(180deg, #a5d8ff 0%, #ffadea 50%, #ffb347 100%)',
                transformOrigin: 'top center'
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const GradientHorizon = ({ flipped = false }: { flipped?: boolean }) => (
  <div className="gradient-horizon" style={{ transform: flipped ? 'scaleY(-1)' : 'none' }} aria-hidden="true" />
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Services', href: '#services' },
    { name: 'How it Works', href: '#how-it-works' },
    { name: 'Work', href: '#work' },
    { name: 'About', href: '#about' },
    { name: 'Join the Team', href: '#join' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'nav-scrolled' : 'bg-transparent border-b border-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16">
        <a href="#" className="text-2xl font-serif italic font-bold tracking-tight flex items-center gap-2">
          <div className="w-6 h-6 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-black" />
          </div>
          Lucente
        </a>

        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {links.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="text-sm font-medium text-gray-600 hover:text-black transition-colors link-premium">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <button className="px-5 py-2 text-sm font-medium border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors uppercase tracking-wide">
              Talk to us
            </button>
          </div>
        </div>

        <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden absolute top-full left-0 w-full"
          >
            <ul className="px-6 py-4 flex flex-col gap-4">
              {links.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-base font-medium text-gray-800 block py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <button className="nav-cta w-full">Talk to Us</button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const contentY = useTransform(scrollY, [0, 1000], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section className="hero relative pt-32 pb-0 overflow-hidden flex flex-col items-center">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      
      <motion.div style={{ y: contentY, opacity }} className="relative z-10 flex flex-col items-center text-center max-w-7xl mx-auto px-6 md:px-12 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="flex flex-col items-center w-full"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 border border-gray-200 text-sm font-medium text-gray-800 mb-6 shadow-sm">
            <Sparkles className="w-4 h-4 text-[#ff8705]" />
            <span>Introducing Lucente Studio</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[1.05] max-w-5xl text-gray-900">
            Great work happens when you <br className="hidden md:block" /> have the <span className="text-gradient">right support.</span>
          </h1>
          
          <p className="mt-8 text-lg md:text-xl text-gray-500 max-w-2xl leading-relaxed">
            We handle the talent and the timing, so you don't have to.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button variant="primary" size="lg" className="!px-8 !py-4 !rounded-xl font-medium">
              Create a project
            </Button>
            <Button variant="secondary" size="lg" className="!px-8 !py-4 !rounded-xl font-medium bg-white border border-gray-200 text-black hover:bg-gray-50">
              Talk to us
            </Button>
          </div>
        </motion.div>
      </motion.div>

      {/* The new section from the image */}
      <div className="relative mt-24 w-full flex flex-col items-center">
        {/* Video overlapping the gradient */}
        <div className="relative z-20 -mb-40 flex justify-center pointer-events-none">
          <video width="600" height="100%" autoPlay loop muted playsInline className="Video">
            <source src="https://www.llamaindex.ai/animations/home-engine.mp4" type='video/mp4; codecs="hvc1"' />
            <source src="https://www.llamaindex.ai/animations/home-engine.webm" type="video/webm" />
          </video>
        </div>

        {/* Gradient Background with Marquee */}
        <div className="w-full relative z-10 pt-40 pb-24 overflow-hidden" style={{ background: 'linear-gradient(180deg, #8AEDFF 0%, #D4A5FF 55%, #FFB870 100%)' }}>
          <div className="flex flex-col gap-8 w-full" style={{ maskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)' }}>
            <div className="flex whitespace-nowrap" style={{ animation: 'scrollLeft 30s linear infinite' }}>
              <span className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900/80 mr-12 tracking-tight">
                After Effects &nbsp;&nbsp;&nbsp; DaVinci Resolve &nbsp;&nbsp;&nbsp; Final Cut Pro &nbsp;&nbsp;&nbsp; Avid Media Composer
              </span>
              <span className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900/80 mr-12 tracking-tight">
                After Effects &nbsp;&nbsp;&nbsp; DaVinci Resolve &nbsp;&nbsp;&nbsp; Final Cut Pro &nbsp;&nbsp;&nbsp; Avid Media Composer
              </span>
            </div>
            <div className="flex whitespace-nowrap" style={{ animation: 'scrollRight 30s linear infinite' }}>
              <span className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900/80 mr-12 tracking-tight">
                Affinity Photo &nbsp;&nbsp;&nbsp; Photoshop &nbsp;&nbsp;&nbsp; Illustrator &nbsp;&nbsp;&nbsp; Lightroom &nbsp;&nbsp;&nbsp; Figma &nbsp;&nbsp;&nbsp; Canva
              </span>
              <span className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900/80 mr-12 tracking-tight">
                Affinity Photo &nbsp;&nbsp;&nbsp; Photoshop &nbsp;&nbsp;&nbsp; Illustrator &nbsp;&nbsp;&nbsp; Lightroom &nbsp;&nbsp;&nbsp; Figma &nbsp;&nbsp;&nbsp; Canva
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};



const WhoWeServe = () => {
  const clients = [
    {
      title: "Gyms",
      desc: "Motion Graphics & VFX for Fitness Brands",
      icon: <Dumbbell className="w-6 h-6" />,
      video: "https://www.llamaindex.ai/animations/home-engine.mp4",
      color: "from-cyan-400 to-blue-500"
    },
    {
      title: "Cafes",
      desc: "Aesthetic Content for Coffee Shops",
      icon: <Coffee className="w-6 h-6" />,
      video: "https://www.llamaindex.ai/animations/home-engine.mp4",
      color: "from-amber-400 to-orange-500"
    },
    {
      title: "Restaurants",
      desc: "Mouth-watering Visuals for Dining",
      icon: <Utensils className="w-6 h-6" />,
      video: "https://www.llamaindex.ai/animations/home-engine.mp4",
      color: "from-rose-400 to-red-500"
    },
    {
      title: "Startups",
      desc: "High-impact Pitch & Promo Videos",
      icon: <Rocket className="w-6 h-6" />,
      video: "https://www.llamaindex.ai/animations/home-engine.mp4",
      color: "from-purple-400 to-indigo-500"
    },
    {
      title: "Content Creators",
      desc: "Engaging Edits for YouTube & TikTok",
      icon: <Camera className="w-6 h-6" />,
      video: "https://www.llamaindex.ai/animations/home-engine.mp4",
      color: "from-pink-400 to-rose-500"
    },
    {
      title: "Real Estate",
      desc: "Cinematic Property Tours & Drone Footage",
      icon: <Building className="w-6 h-6" />,
      video: "https://www.llamaindex.ai/animations/home-engine.mp4",
      color: "from-emerald-400 to-teal-500"
    }
  ];

  return (
    <section id="who-we-serve" className="relative py-32 bg-[#fafafa] overflow-hidden">
      {/* Iridescent Wash */}
      <div className="absolute bottom-0 left-0 right-0 h-[800px] bg-gradient-to-t from-[#8AEDFF]/20 via-[#D4A5FF]/10 to-transparent pointer-events-none" style={{ filter: 'blur(100px)' }} />
      <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-gradient-to-tl from-[#FFB870]/20 via-[#FF8DF2]/10 to-transparent rounded-full pointer-events-none" style={{ filter: 'blur(120px)' }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <FadeIn>
          <SectionLabel>INDUSTRIES</SectionLabel>
          <div className="mb-24">
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-gray-900 mb-6">
              Who We Serve
            </h2>
            <p className="text-xl text-gray-500 max-w-2xl">
              Tailored visual solutions for industries that demand excellence.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          {clients.map((client, idx) => (
            <FadeIn key={idx} delay={idx * 0.1} className="h-full">
              <div className="group relative h-full">
                {/* Contextual Video Vignette */}
                <div className="absolute -top-16 -right-8 w-32 h-32 rounded-full overflow-hidden opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-out z-20 shadow-2xl pointer-events-none border-4 border-white/50 backdrop-blur-sm">
                  <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="w-full h-full object-cover"
                  >
                    <source src={client.video} type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent" />
                </div>

                {/* Title Pill */}
                <div className="relative h-full bg-white/80 backdrop-blur-xl border border-white/40 p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-500 ease-out transform group-hover:-translate-y-2 group-hover:rotate-1 z-10 flex flex-col justify-center">
                  
                  {/* Bloom Gradient Effect */}
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden">
                    <div className={`absolute -inset-8 bg-gradient-to-r ${client.color} opacity-20 blur-2xl animate-spin-slow`} />
                  </div>

                  <div className="relative z-10 flex items-center gap-5">
                    <div className="w-14 h-14 shrink-0 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-700 group-hover:scale-110 group-hover:text-white transition-all duration-500 ease-out relative overflow-hidden shadow-sm">
                      <div className={`absolute inset-0 bg-gradient-to-br ${client.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                      <div className="relative z-10">
                        {client.icon}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-1 group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-gray-900 group-hover:to-gray-600 transition-all duration-300">
                        {client.title}
                      </h3>
                      <p className="text-sm text-gray-500 font-medium leading-relaxed">
                        {client.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      category: "Design",
      items: [
        { title: "Brand Identity", desc: "Logos, typography, and visual systems that tell your story.", icon: <PenTool className="w-5 h-5" />, color: "from-cyan-400 to-blue-500" },
        { title: "UI/UX Design", desc: "Intuitive, beautiful interfaces for web and mobile apps.", icon: <MonitorPlay className="w-5 h-5" />, color: "from-amber-400 to-orange-500" },
        { title: "Graphic Design", desc: "Marketing materials, presentations, and social media assets.", icon: <ImageIcon className="w-5 h-5" />, color: "from-rose-400 to-red-500" }
      ]
    },
    {
      category: "Media",
      items: [
        { title: "Video Editing", desc: "From short-form social content to full-length documentaries.", icon: <Video className="w-5 h-5" />, color: "from-purple-400 to-indigo-500" },
        { title: "Motion Graphics", desc: "Engaging animations that bring your ideas to life.", icon: <Sparkles className="w-5 h-5" />, color: "from-pink-400 to-rose-500" },
        { title: "Photo Retouching", desc: "Professional color grading and image enhancement.", icon: <ImageIcon className="w-5 h-5" />, color: "from-emerald-400 to-teal-500" }
      ]
    }
  ];

  return (
    <section id="services" className="relative py-32 bg-gray-50 overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-[#8AEDFF]/30 to-[#D4A5FF]/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-r from-[#FFB870]/30 to-[#FF8DF2]/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-gradient-to-r from-[#37D7FA]/30 to-[#4B72FE]/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <FadeIn>
          <SectionLabel>WHAT WE DO</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-20 max-w-2xl">
            Specialized <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8AEDFF] via-[#D4A5FF] to-[#FFB870]">talent</span> for every creative need.
          </h2>
        </FadeIn>

        <div className="space-y-32">
          {services.map((section, idx) => (
            <div key={idx} className="relative grid lg:grid-cols-12 gap-12 items-start">
              {/* Vertical Label */}
              <FadeIn className="lg:col-span-2 hidden lg:block">
                <h3 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#8AEDFF] via-[#D4A5FF] to-[#FFB870] uppercase tracking-tighter transform -rotate-90 origin-bottom-left absolute top-32 -left-12">
                  {section.category}
                </h3>
              </FadeIn>
              {/* Mobile Label */}
              <FadeIn className="lg:hidden mb-8">
                <h3 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#8AEDFF] via-[#D4A5FF] to-[#FFB870] uppercase tracking-tighter">
                  {section.category}
                </h3>
              </FadeIn>

              <div className="lg:col-span-10 lg:col-start-3 grid md:grid-cols-3 gap-8">
                {section.items.map((item, i) => (
                  <FadeIn key={i} delay={i * 0.1} className="h-full">
                    <div className="glass-card group h-full cursor-pointer">
                      <div className="glass-card-border"></div>
                      <div className="glass-card-content flex flex-col items-start text-left">
                        <div className="relative mb-6">
                          <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-40 blur-xl transition-opacity duration-500`} />
                          <div className="w-12 h-12 rounded-xl bg-gray-900/5 flex items-center justify-center text-gray-900 group-hover:scale-110 group-hover:rotate-3 group-hover:text-white transition-all duration-300 relative overflow-hidden shadow-sm">
                            <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                            <div className="relative z-10">
                              {item.icon}
                            </div>
                          </div>
                        </div>
                        <h4 className="text-xl font-semibold mb-3 flex items-center gap-2">
                          {item.title}
                          <ArrowUpRight className="w-4 h-4 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all text-gray-400" />
                        </h4>
                        <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-gray-100">
      <div className="text-center mb-16">
        <SectionLabel>BY THE NUMBERS</SectionLabel>
      </div>
      <div className="grid md:grid-cols-3 gap-12 text-center">
        <FadeIn delay={0}>
          <div className="flex flex-col items-center">
            <div className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#8AEDFF] via-[#D4A5FF] to-[#FFB870] mb-4 tracking-tighter">48hrs</div>
            <div className="text-xl font-medium text-gray-600">Average turnaround time</div>
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="flex flex-col items-center">
            <div className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#8AEDFF] via-[#D4A5FF] to-[#FFB870] mb-4 tracking-tighter">100%</div>
            <div className="text-xl font-medium text-gray-600">Client satisfaction rate</div>
          </div>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div className="flex flex-col items-center">
            <div className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#8AEDFF] via-[#D4A5FF] to-[#FFB870] mb-4 tracking-tighter">1</div>
            <div className="text-xl font-medium text-gray-600">Point of contact. Always.</div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const WhyUs = () => {
  const features = [
    { 
      title: "Vetted Excellence", 
      desc: "We only work with the top 5% of freelance talent. No more sifting through endless portfolios.", 
      icon: <CheckSquare className="w-8 h-8" />,
      color: "from-[#a5d8ff] to-[#ffadea]",
      glow: "group-hover:text-[#a5d8ff] group-hover:drop-shadow-[0_0_15px_rgba(165,216,255,0.8)]",
      delay: 0.1
    },
    { 
      title: "Single Point of Contact", 
      desc: "You talk to us. We manage the freelancers. One clear line of communication for your entire project.", 
      icon: <Users className="w-8 h-8" />,
      color: "from-[#ffadea] to-[#ffb347]",
      glow: "group-hover:text-[#ffadea] group-hover:drop-shadow-[0_0_15px_rgba(255,173,234,0.8)]",
      delay: 0.2
    },
    { 
      title: "Guaranteed Delivery", 
      desc: "We take responsibility for timelines and quality. If a freelancer gets sick, we seamlessly swap them out.", 
      icon: <Clock className="w-8 h-8" />,
      color: "from-[#ffb347] to-[#a5d8ff]",
      glow: "group-hover:text-[#ffb347] group-hover:drop-shadow-[0_0_15px_rgba(255,179,71,0.8)]",
      delay: 0.3
    }
  ];

  return (
    <section id="why-us" className="relative py-32 px-6 md:px-12 w-full overflow-hidden bg-gray-50/50">
      
      {/* Animated Mesh Gradient Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-70">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#a5d8ff] rounded-full mix-blend-multiply filter blur-[100px] animate-[pulse_8s_ease-in-out_infinite]" />
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-[#ffadea] rounded-full mix-blend-multiply filter blur-[100px] animate-[pulse_10s_ease-in-out_infinite_2s]" />
        <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] bg-[#ffb347] rounded-full mix-blend-multiply filter blur-[100px] animate-[pulse_12s_ease-in-out_infinite_4s]" />
      </div>

      {/* Background Parallax Bars */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <ParallaxBars id="why-us-bg" className="absolute inset-0 w-full h-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <FadeIn className="text-center mb-20">
          <SectionLabel>WHY US</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mt-4 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-gray-600 to-gray-900 bg-[length:200%_auto] animate-gradient-x">
            The freelance advantage,<br />without the freelance risk.
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <FadeIn key={idx} delay={feature.delay} className="h-full">
              <div className="group relative h-full rounded-3xl bg-white/40 backdrop-blur-xl border border-white/40 p-10 overflow-hidden transition-all duration-500 hover:bg-white/60 hover:shadow-2xl hover:-translate-y-1">
                
                {/* Subtle Rainbow Border on Hover */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl border-2 border-transparent bg-gradient-to-br ${feature.color} [mask-composite:exclude] [mask-image:linear-gradient(white,white),linear-gradient(white,white)] bg-origin-border p-[1px]`} style={{ WebkitMaskComposite: 'xor' }} />
                
                {/* Mesh Gradient Glow behind the card */}
                <div className={`absolute -inset-20 opacity-0 group-hover:opacity-30 transition-opacity duration-700 blur-3xl bg-gradient-to-br ${feature.color} rounded-full pointer-events-none`} />

                <div className="relative z-10 flex flex-col h-full">
                  <div className={`w-16 h-16 rounded-2xl bg-white/50 border border-white/50 flex items-center justify-center text-gray-400 mb-8 transition-all duration-500 ${feature.glow}`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-medium mb-4 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-lg">{feature.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { num: "01", title: "Tell Us Your Vision", desc: "Describe your project, and we'll handle the scoping and timeline.", img: "https://picsum.photos/seed/step1/600/500", label: "PROJECT BRIEF" },
    { num: "02", title: "The Perfect Match", desc: "We pair you with a vetted specialist from Lucente and set the wheels in motion.", img: "https://picsum.photos/seed/step2/600/500", label: "TALENT MATCHED" },
    { num: "03", title: "Stress-Free Delivery", desc: "We manage the process and quality — you just review and approve the final result.", img: "https://picsum.photos/seed/step3/600/500", label: "DELIVERED" }
  ];

  const [activeStep, setActiveStep] = useState(0);
  const [imgOpacity, setImgOpacity] = useState(1);

  const handleStepClick = (idx: number) => {
    if (idx === activeStep) return;
    setImgOpacity(0);
    setTimeout(() => {
      setActiveStep(idx);
      setImgOpacity(1);
    }, 200);
  };

  return (
    <section id="how-it-works" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <FadeIn>
        <SectionLabel>THE PROCESS</SectionLabel>
        <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-20 max-w-2xl">
          How it works
        </h2>
      </FadeIn>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <FadeIn>
          <div className="process-preview">
            <img 
              src={steps[activeStep].img} 
              alt="Process step preview" 
              style={{ opacity: imgOpacity }}
              referrerPolicy="no-referrer"
            />
            <div className="process-img-label">{steps[activeStep].label}</div>
          </div>
        </FadeIn>

        <div className="process-steps">
          {steps.map((step, idx) => (
            <FadeIn key={step.num} delay={idx * 0.15}>
              <details 
                className="step" 
                open={activeStep === idx}
                onClick={(e) => {
                  e.preventDefault();
                  handleStepClick(idx);
                }}
              >
                <summary>
                  <span className="step-num">{step.num}</span>
                  <span className="step-title">{step.title}</span>
                </summary>
                <p>{step.desc}</p>
              </details>
            </FadeIn>
          ))}
        </div>
      </div>

      <FadeIn delay={0.4}>
        <div className="mt-20 p-8 rounded-none bg-gray-900 text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-brand opacity-20" />
          <div className="relative z-10">
            <h4 className="text-xl font-medium mb-2">Payment Structure</h4>
            <p className="text-gray-400">Flexible payment terms — milestone-based or project-based. Ask us what works for you.</p>
          </div>
          <Button variant="secondary" className="relative z-10 whitespace-nowrap">Discuss Terms</Button>
        </div>
      </FadeIn>
    </section>
  );
};

const Work = () => {
  const works = [
    { title: "Brand Campaign", category: "Video Editing", before: "https://picsum.photos/seed/work1a/800/600", after: "https://picsum.photos/seed/work1b/800/600" },
    { title: "Festival Poster", category: "Poster Design", before: "https://picsum.photos/seed/work2a/800/600", after: "https://picsum.photos/seed/work2b/800/600" },
    { title: "Social Media Kit", category: "Graphic Designing", before: "https://picsum.photos/seed/work3a/800/600", after: "https://picsum.photos/seed/work3b/800/600" },
    { title: "Product Retouch", category: "Photo Editing", before: "https://picsum.photos/seed/work4a/800/600", after: "https://picsum.photos/seed/work4b/800/600" },
  ];

  return (
    <section id="work" className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <SectionLabel>OUR WORK</SectionLabel>
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight">
              Crafted by Lucente.
            </h2>
          </div>
          <Button variant="secondary">View All Projects</Button>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8">
          {works.map((work, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="ba-card">
                <div className="ba-before" style={{ backgroundImage: `url(${work.before})` }} />
                <div className="ba-after" style={{ backgroundImage: `url(${work.after})` }} />
                <div className="ba-divider" />
                <div className="ba-label-before">BEFORE</div>
                <div className="ba-label-after">AFTER</div>
                <div className="ba-tag">{work.category}</div>
              </div>
              <h3 className="text-xl font-medium mt-4">{work.title}</h3>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const escaRef = useRef<HTMLDivElement>(null);
  const washRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const fishAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const pos = { x: section.offsetWidth / 2, y: section.offsetHeight / 2 };
    const mouse = { x: section.offsetWidth / 2, y: section.offsetHeight / 2 };

    const updateElements = () => {
      if (!escaRef.current || !washRef.current || !fishAnchorRef.current || !pathRef.current || !textRef.current) return;

      // Update Orb position
      gsap.set(escaRef.current, {
          x: pos.x - 10,
          y: pos.y - 10
      });

      // Update Atmosphere Wash
      gsap.set(washRef.current, {
          x: pos.x - 400,
          y: pos.y - 400
      });

      // Calculate anchor point from the mascot area
      const rect = fishAnchorRef.current.getBoundingClientRect();
      const sectionRect = section.getBoundingClientRect();
      
      // Anchor point relative to the section (adjusted for the new image's orb position)
      const anchorX = (rect.left - sectionRect.left) + (rect.width * 0.255);
      const anchorY = (rect.top - sectionRect.top) + (rect.height * 0.335);

      // Update string path (connected to fish anchor)
      const ctrlX = anchorX + (pos.x - anchorX) * 0.4;
      const ctrlY = anchorY + (pos.y - anchorY) * 0.45;
      pathRef.current.setAttribute('d', `M ${anchorX} ${anchorY} Q ${ctrlX} ${ctrlY} ${pos.x} ${pos.y}`);

      // Illuminating text logic
      const textRect = textRef.current.getBoundingClientRect();
      const textCenterX = (textRect.left - sectionRect.left) + textRect.width / 2;
      const textCenterY = (textRect.top - sectionRect.top) + textRect.height / 2;
      const dist = Math.hypot(pos.x - textCenterX, pos.y - textCenterY);
      
      const illumination = Math.max(0.15, 1.3 - (dist / 550));
      textRef.current.style.opacity = illumination.toString();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const sectionRect = section.getBoundingClientRect();
      mouse.x = e.clientX - sectionRect.left;
      mouse.y = e.clientY - sectionRect.top;

      gsap.to(pos, {
          x: mouse.x,
          y: mouse.y,
          duration: 0.22,
          ease: "power2.out",
          onUpdate: updateElements
      });
    };

    section.addEventListener('mousemove', handleMouseMove);

    // Breathe animation for the fish container
    const fishAnim = gsap.to(fishAnchorRef.current, {
        y: -15,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        onUpdate: updateElements 
    });

    // Breathing animation for the lure orb
    const escaAnim = gsap.to(escaRef.current, {
        scale: 1.3,
        boxShadow: "0 0 40px #fff, 0 0 80px rgba(184, 225, 255, 1), 0 0 120px rgba(255, 173, 234, 0.8)",
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    window.addEventListener('resize', updateElements);
    
    // Initial update after a tiny delay to ensure layout is ready
    setTimeout(updateElements, 50);

    return () => {
      section.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', updateElements);
      fishAnim.kill();
      escaAnim.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} id="about" className="about-deep-dive min-h-screen flex flex-col items-center pt-24 pb-32 px-8 text-center relative">
      <div className="dot-grid"></div>

      {/* The Anglerfish Lure UI */}
      <div className="lure-container">
          <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
              <path ref={pathRef} id="illicium-path" d="" />
          </svg>
          <div ref={escaRef} className="esca" id="esca"></div>
          <div ref={washRef} className="light-wash" id="lightWash"></div>
      </div>

      {/* Friendly Angler Fish Mascot */}
      <div ref={fishAnchorRef} className="fish-container" id="fishAnchor">
          <img id="fish-image" 
               src="/anglerfish.png" 
               alt="Friendly Angler Fish Mascot"
               referrerPolicy="no-referrer"
               onError={(e) => {
                 e.currentTarget.style.display = 'none';
                 const fallback = document.getElementById('fallback');
                 if (fallback) fallback.style.display = 'block';
               }}
          />
          <div id="fallback" className="fish-fallback"></div>
      </div>

      <div className="section-label mt-8 mb-12 uppercase tracking-[0.5em] text-xs text-white/30 relative z-10">• ABOUT US •</div>
      
      <h2 ref={textRef} className="about-text" id="revealText">
          We built <span className="highlight">Lucente</span> because we saw the 
          friction between great <span className="highlight">clients</span> and great 
          <span className="highlight">freelancers</span>. We exist to remove that friction, 
          allowing <span className="highlight">creativity</span> to flourish without the 
          administrative headache.
      </h2>
    </section>
  );
};

const Join = () => {
  return (
    <section id="join" className="bg-black text-white relative">
      <GradientHorizon flipped />
      <div className="py-32 px-6 md:px-12 max-w-7xl mx-auto text-center relative z-10">
        <FadeIn>
          <SectionLabel>FOR FREELANCERS</SectionLabel>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-8 mt-4">
            Do what you love.<br />We'll handle the rest.
          </h2>
          <p className="text-lg md:text-xl text-gray-400 mb-12 leading-relaxed max-w-3xl mx-auto">
            Join our network of independent experts and focus entirely on your craft while we find the clients and manage the paperwork.
          </p>
          <Button variant="gradient" className="!px-10 !py-5 text-sm">
            Apply to Join Lucente
          </Button>
        </FadeIn>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-20">
        <FadeIn>
          <SectionLabel>GET IN TOUCH</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-8 mt-4">
            Let's build something great together.
          </h2>
          <p className="text-gray-500 text-lg mb-12">
            Fill out the form and we'll get back to you within 24 hours to discuss your project needs.
          </p>
          
          <div className="space-y-6">
            <div>
              <h4 className="font-medium mb-1">Email Us</h4>
              <a href="mailto:hello@lucente.com" className="text-gray-500 hover:text-black link-premium">hello@lucente.com</a>
            </div>
            <div>
              <h4 className="font-medium mb-1">Location</h4>
              <p className="text-gray-500">Remote Worldwide<br />HQ in San Francisco, CA</p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Name</label>
                <input type="text" className="w-full bg-white border border-gray-200 rounded-none px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-400 transition-all" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email</label>
                <input type="email" className="w-full bg-white border border-gray-200 rounded-none px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-400 transition-all" placeholder="john@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Project Type</label>
              <select className="w-full bg-white border border-gray-200 rounded-none px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-400 transition-all appearance-none">
                <option>Design & Branding</option>
                <option>Video & Motion</option>
                <option>Web Development</option>
                <option>Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Message</label>
              <textarea rows={4} className="w-full bg-white border border-gray-200 rounded-none px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-400 transition-all resize-none" placeholder="Tell us about your project..."></textarea>
            </div>
            <Button variant="primary" className="w-full">Submit Inquiry</Button>
          </form>
        </FadeIn>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-24 pb-12 px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-24">
          <div className="md:col-span-2">
            <a href="#" className="text-2xl font-bold tracking-tight flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-white flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-black" />
              </div>
              Lucente.
            </a>
            <p className="text-gray-400 max-w-sm">
              The freelance network that handles the talent and the timing, so you don't have to.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="text-gray-400 hover:text-white link-premium">Services</a></li>
              <li><a href="#work" className="text-gray-400 hover:text-white link-premium">Our Work</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-white link-premium">About Us</a></li>
              <li><a href="#join" className="text-gray-400 hover:text-white link-premium">Join the Team</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white link-premium">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white link-premium">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white link-premium">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-wordmark" aria-hidden="true">LUCENTE</div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© 2026 Lucente. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Twitter</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-white text-black selection:bg-black selection:text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <WhoWeServe />
      <ParallaxBars id="parallax-bars-1" />
      <Services />
      <Stats />
      <GradientHorizon />
      <WhyUs />
      <HowItWorks />
      <ParallaxBars id="parallax-bars-2" />
      <Work />
      <About />
      <Join />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
