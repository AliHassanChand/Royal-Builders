/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  ChevronRight, 
  Home, 
  Building2, 
  HardHat, 
  Paintbrush, 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  ArrowRight,
  CheckCircle2,
  Users,
  Award,
  Clock
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'services', 'projects', 'about', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="bg-royal-purple p-2 rounded-lg">
            <Building2 className="text-white w-6 h-6" />
          </div>
          <span className={`text-xl font-extrabold tracking-tight transition-colors ${isScrolled ? 'text-royal-purple' : 'text-white'}`}>
            ROYAL <span className="text-royal-accent">BUILDERS</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-semibold transition-colors hover:text-royal-accent ${
                activeSection === link.id 
                  ? 'text-royal-accent' 
                  : isScrolled ? 'text-slate-700' : 'text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="bg-royal-purple hover:bg-royal-accent text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all transform hover:scale-105 shadow-lg">
            Get a Quote
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled ? 'text-royal-purple' : 'text-white'} />
          ) : (
            <Menu className={isScrolled ? 'text-royal-purple' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-base font-medium p-2 rounded-lg ${activeSection === link.id ? 'bg-slate-50 text-royal-purple' : 'text-slate-600'}`}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-royal-purple text-white text-center py-3 rounded-lg font-bold"
              >
                Get a Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Video with Overlay */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover"
        >
          <source src="input_file_0.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-royal-gradient opacity-85"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 bg-royal-accent/20 text-royal-accent rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-royal-accent/30">
              Excellence in Construction
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 text-shadow">
              Building Your <span className="text-royal-accent">Legacy</span> with Precision
            </h1>
            <p className="text-lg md:text-xl text-slate-100 mb-10 leading-relaxed max-w-2xl">
              Mastering the art of construction through innovation and unwavering commitment. We transform visions into architectural masterpieces.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="bg-royal-accent hover:bg-royal-magenta text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-xl group">
                Get a Quote
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#projects" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg transition-all text-center">
                Our Projects
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Overlay */}
      <div className="absolute bottom-0 left-0 w-full bg-black/20 backdrop-blur-md border-t border-white/10 py-8 hidden lg:block">
        <div className="container mx-auto px-6 flex justify-between">
          {[
            { label: 'Projects Completed', value: '500+', icon: CheckCircle2 },
            { label: 'Happy Clients', value: '350+', icon: Users },
            { label: 'Years Experience', value: '15+', icon: Clock },
            { label: 'Awards Won', value: '25+', icon: Award },
          ].map((stat, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="bg-royal-accent/20 p-3 rounded-xl">
                <stat.icon className="text-royal-accent w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-slate-300 uppercase tracking-wider font-semibold">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: 'Residential Construction',
      desc: 'Custom homes designed and built to reflect your unique lifestyle and preferences.',
      icon: Home,
      color: 'bg-royal-purple'
    },
    {
      title: 'Commercial Projects',
      desc: 'State-of-the-art office spaces and retail centers built for business success.',
      icon: Building2,
      color: 'bg-royal-indigo'
    },
    {
      title: 'Interior Design',
      desc: 'Modern interior solutions that combine aesthetics with functional excellence.',
      icon: Paintbrush,
      color: 'bg-royal-magenta'
    },
    {
      title: 'Project Management',
      desc: 'Comprehensive oversight to ensure your project is completed on time and within budget.',
      icon: HardHat,
      color: 'bg-royal-purple'
    },
    {
      title: 'Renovation & Repair',
      desc: 'Expert restoration services to breathe new life into existing structures.',
      icon: CheckCircle2,
      color: 'bg-slate-700'
    },
    {
      title: 'Consultation',
      desc: 'Professional advice on feasibility, design, and construction strategies.',
      icon: Users,
      color: 'bg-royal-indigo'
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-royal-purple text-sm font-bold uppercase tracking-widest mb-3">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Premium Construction Services</h3>
            <p className="text-slate-600 text-lg">We offer a wide range of services tailored to meet the diverse needs of our clients, ensuring excellence at every stage.</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
            >
              <div className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                <service.icon className="text-white w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h4>
              <p className="text-slate-600 mb-6 leading-relaxed">{service.desc}</p>
              <a href="#contact" className="text-royal-purple font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn More <ChevronRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      name: 'Skyline Heights',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
      desc: 'A 45-story modern office complex in the heart of the city.'
    },
    {
      name: 'The Royal Villa',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800',
      desc: 'Luxury waterfront residence with sustainable design features.'
    },
    {
      name: 'Central Plaza',
      category: 'Retail',
      image: 'https://images.unsplash.com/photo-1555633514-abcee6ad93e1?auto=format&fit=crop&q=80&w=800',
      desc: 'Premium shopping destination with integrated green spaces.'
    },
    {
      name: 'Tech Hub Park',
      category: 'Industrial',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800',
      desc: 'Advanced manufacturing facility for global tech leaders.'
    },
    {
      name: 'Oceanic Resort',
      category: 'Hospitality',
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=800',
      desc: 'A 5-star resort blending luxury with coastal aesthetics.'
    },
    {
      name: 'Urban Lofts',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800',
      desc: 'Modern apartment complex designed for urban professionals.'
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-royal-purple text-sm font-bold uppercase tracking-widest mb-3">Portfolio</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900">Masterpieces in Progress</h3>
          </div>
          <a href="#" className="bg-slate-100 hover:bg-slate-200 text-slate-900 px-6 py-3 rounded-full font-bold transition-colors">
            View All Projects
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg aspect-[4/5]"
            >
              <img 
                src={project.image} 
                alt={project.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-royal-purple/95 via-royal-purple/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 text-shadow">
                <span className="text-royal-accent text-xs font-bold uppercase tracking-widest mb-2">{project.category}</span>
                <h4 className="text-2xl font-bold text-white mb-2">{project.name}</h4>
                <p className="text-slate-200 text-sm mb-6">{project.desc}</p>
                <button className="bg-white text-royal-purple px-6 py-2 rounded-full font-bold text-sm w-fit hover:bg-royal-accent hover:text-white transition-colors">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <img 
                src="https://images.unsplash.com/photo-1503387762-592dee58c460?auto=format&fit=crop&q=80&w=1000" 
                alt="Construction Team" 
                className="rounded-3xl shadow-2xl w-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -right-10 bg-royal-purple p-8 rounded-3xl shadow-xl hidden md:block">
                <div className="text-5xl font-extrabold text-white mb-1">15+</div>
                <div className="text-royal-accent font-bold uppercase tracking-widest text-xs">Years of Excellence</div>
              </div>
            </motion.div>
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-royal-purple/10 rounded-full blur-3xl -z-10"></div>
          </div>

          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-royal-purple text-sm font-bold uppercase tracking-widest mb-3">About Royal Builders</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">Crafting Structures That Define Eras</h3>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                Royal Builders has been at the forefront of the construction industry for over 15 years. We pride ourselves on our commitment to quality, safety, and innovation.
              </p>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Our team of expert architects, engineers, and craftsmen work in harmony to deliver projects that exceed expectations. Whether it's a luxury home or a complex industrial facility, we bring the same level of dedication and precision to every task.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                {[
                  'Certified Professionals',
                  'Quality Materials',
                  'Timely Completion',
                  'Sustainable Practices',
                  'Safety First Approach',
                  'Transparent Pricing'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="bg-royal-accent/10 p-1 rounded-full">
                      <CheckCircle2 className="text-royal-accent w-5 h-5" />
                    </div>
                    <span className="font-semibold text-slate-700">{item}</span>
                  </div>
                ))}
              </div>

              <a href="#contact" className="inline-flex items-center gap-2 bg-royal-purple hover:bg-royal-accent text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg">
                Our Story
                <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const LiveWork = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-royal-purple text-sm font-bold uppercase tracking-widest mb-3">Live from the Site</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">Witness Excellence in Action</h3>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                We don't just talk about quality; we show it. Watch our skilled craftsmen at work, meticulously building every detail to perfection. Our live site footage captures the rhythm and precision of Royal Builders.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="bg-royal-accent/10 p-1 rounded-full">
                    <CheckCircle2 className="text-royal-accent w-5 h-5" />
                  </div>
                  <span className="font-semibold text-slate-700">Real-time progress monitoring</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-royal-accent/10 p-1 rounded-full">
                    <CheckCircle2 className="text-royal-accent w-5 h-5" />
                  </div>
                  <span className="font-semibold text-slate-700">Skilled artisanal brickwork</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-royal-accent/10 p-1 rounded-full">
                    <CheckCircle2 className="text-royal-accent w-5 h-5" />
                  </div>
                  <span className="font-semibold text-slate-700">Strict safety protocols</span>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl overflow-hidden shadow-2xl border-8 border-slate-50 relative group"
            >
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="w-full h-full object-cover"
              >
                <source src="input_file_1.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-2 animate-pulse">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                LIVE SITE FEED
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-royal-purple text-sm font-bold uppercase tracking-widest mb-3">Contact Us</h2>
              <h3 className="text-4xl font-extrabold text-slate-900 mb-8">Start Your Legacy</h3>
              <p className="text-slate-600 mb-10">Ready to start your next project? Get in touch with our experts for a free consultation and quote.</p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-royal-purple/10 p-3 rounded-xl">
                    <MapPin className="text-royal-purple w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Our Office</h4>
                    <p className="text-slate-600">123 Construction Way, Suite 500<br />New York, NY 10001</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-royal-purple/10 p-3 rounded-xl">
                    <Phone className="text-royal-purple w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Call Us</h4>
                    <p className="text-slate-600">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-royal-purple/10 p-3 rounded-xl">
                    <Mail className="text-royal-purple w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Email Us</h4>
                    <p className="text-slate-600">info@royalbuilders.com</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:w-2/3">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-100 shadow-sm"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="John Doe"
                      className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-royal-purple focus:ring-2 focus:ring-royal-purple/20 outline-none transition-all bg-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Father Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Robert Doe"
                      className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-royal-purple focus:ring-2 focus:ring-royal-purple/20 outline-none transition-all bg-white"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-royal-purple focus:ring-2 focus:ring-royal-purple/20 outline-none transition-all bg-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Phone Number</label>
                    <input 
                      required
                      type="tel" 
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-royal-purple focus:ring-2 focus:ring-royal-purple/20 outline-none transition-all bg-white"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Project Type</label>
                  <select className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-royal-purple focus:ring-2 focus:ring-royal-purple/20 outline-none transition-all bg-white">
                    <option>Residential Construction</option>
                    <option>Commercial Project</option>
                    <option>Interior Design</option>
                    <option>Renovation</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
                  <textarea 
                    required
                    rows={5}
                    placeholder="Tell us about your project..."
                    className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-royal-purple focus:ring-2 focus:ring-royal-purple/20 outline-none transition-all bg-white resize-none"
                  ></textarea>
                </div>
                <button 
                  disabled={formStatus !== 'idle'}
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-2 ${
                    formStatus === 'success' ? 'bg-green-500 text-white' : 'bg-royal-purple hover:bg-royal-accent text-white'
                  }`}
                >
                  {formStatus === 'idle' && 'Send Message'}
                  {formStatus === 'submitting' && 'Sending...'}
                  {formStatus === 'success' && (
                    <>
                      <CheckCircle2 className="w-6 h-6" />
                      Message Sent!
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <a href="#home" className="flex items-center gap-2">
              <div className="bg-royal-purple p-2 rounded-lg">
                <Building2 className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight">
                ROYAL <span className="text-royal-accent">BUILDERS</span>
              </span>
            </a>
            <p className="text-slate-400 leading-relaxed">
              Building excellence since 2011. We are committed to delivering premium construction solutions with unmatched quality and efficiency.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="bg-white/5 hover:bg-royal-purple p-2.5 rounded-lg transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#home" className="hover:text-royal-accent transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-royal-accent transition-colors">Services</a></li>
              <li><a href="#projects" className="hover:text-royal-accent transition-colors">Projects</a></li>
              <li><a href="#about" className="hover:text-royal-accent transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-royal-accent transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Our Services</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#services" className="hover:text-royal-accent transition-colors">Residential Construction</a></li>
              <li><a href="#services" className="hover:text-royal-accent transition-colors">Commercial Projects</a></li>
              <li><a href="#services" className="hover:text-royal-accent transition-colors">Interior Design</a></li>
              <li><a href="#services" className="hover:text-royal-accent transition-colors">Project Management</a></li>
              <li><a href="#services" className="hover:text-royal-accent transition-colors">Renovation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Newsletter</h4>
            <p className="text-slate-400 mb-6">Subscribe to our newsletter for the latest updates and project highlights.</p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-royal-accent outline-none transition-all"
              />
              <button className="w-full bg-royal-purple hover:bg-royal-accent py-3 rounded-xl font-bold transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm">
          <p>© 2026 Royal Builders. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <About />
        <LiveWork />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
