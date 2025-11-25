import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Linkedin, Facebook, Twitter, ArrowRight, ChevronRight } from 'lucide-react';
import { Button } from './Button';
import { Chatbot } from './Chatbot';

const navItems = [
  { label: 'Capabilities', path: '/services' },
  { label: 'Industries', path: '/industries' },
  { label: 'Intelligence', path: '/insights' },
  { label: 'Our Ethos', path: '/about' },
  { label: 'Careers', path: '/careers' },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Pages that start with a dark background (requiring white text initially)
  const hasDarkHero = ['/', '/about', '/careers', '/industries', '/insights', '/contact'].includes(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  // Determine text color based on scroll state and page type
  const getTextColor = () => {
    if (mobileMenuOpen) return 'text-slate-900'; // Always dark on mobile menu
    if (isScrolled) return 'text-slate-900';     // Always dark when scrolled (white bg)
    if (hasDarkHero) return 'text-white';        // White on dark heroes
    return 'text-slate-900';                     // Dark on light heroes (Services)
  };

  const textColorClass = getTextColor();

  // Placeholder Logo URL - Replace this with your actual logo path
  const LOGO_URL = "/ccms-logo.png"; 

  return (
    <div className="flex flex-col min-h-screen font-sans bg-[#fbfbfd]">
      {/* Navigation Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled 
            ? 'bg-white/80 backdrop-blur-md saturate-180 border-slate-200/50 py-3 shadow-sm' 
            : 'bg-transparent border-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
          
          {/* Logo Section */}
          <NavLink to="/" className="flex items-center space-x-3 group relative z-50 focus:outline-none">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 overflow-hidden p-1.5 ${
              isScrolled || !hasDarkHero ? 'bg-slate-900 shadow-lg shadow-slate-900/20' : 'bg-white shadow-lg shadow-white/10'
            }`}>
              {/* REPLACE src below with your actual logo file path */}
              <img 
                src={LOGO_URL} 
                alt="CCMS Logo" 
                className={`w-full h-full object-contain ${isScrolled || !hasDarkHero ? 'invert-0 brightness-200' : ''}`} 
              />
            </div>
            <span className={`text-xl font-bold tracking-tight transition-colors duration-300 ${textColorClass}`}>
              CCMS
            </span>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-[13px] font-medium tracking-wide transition-all duration-300 relative group overflow-hidden ${
                    isActive
                      ? isScrolled || !hasDarkHero ? 'text-slate-900 bg-slate-100' : 'text-white bg-white/10'
                      : textColorClass
                  } hover:opacity-100`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="relative z-10">{item.label}</span>
                    {/* Hover Pill Effect */}
                    <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      isScrolled || !hasDarkHero ? 'bg-slate-100' : 'bg-white/10'
                    }`} />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
             <NavLink to="/contact">
              <Button 
                variant={isScrolled || !hasDarkHero ? 'primary' : 'white'} 
                size="sm" 
                className={`rounded-full px-5 text-xs font-semibold transition-all duration-300 ${
                  !isScrolled && hasDarkHero ? 'shadow-[0_0_20px_rgba(255,255,255,0.3)]' : ''
                }`}
              >
                Inquire Now
              </Button>
            </NavLink>
          </div>

          {/* Mobile Toggle Button */}
          <button
            className={`lg:hidden p-2 relative z-50 transition-colors duration-300 ${textColorClass}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X className="text-slate-900" />
            ) : (
              <Menu />
            )}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div 
          className={`fixed inset-0 bg-white/95 backdrop-blur-xl z-40 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] lg:hidden ${
            mobileMenuOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible'
          }`}
        >
          <div className="flex flex-col h-full pt-32 px-8 pb-10 overflow-y-auto">
              <div className="space-y-6 flex-grow">
                {navItems.map((item, index) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between text-3xl font-bold tracking-tight py-2 border-b border-slate-100 group transition-all duration-500 transform ${
                         mobileMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
                      }`
                    }
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    {({ isActive }) => (
                      <>
                        <span className={isActive ? 'text-blue-600' : 'text-slate-900 group-hover:text-blue-600 transition-colors'}>
                          {item.label}
                        </span>
                        <ChevronRight size={20} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
              
              <div className={`mt-auto pt-8 transition-all duration-700 delay-300 transform ${mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                <NavLink to="/contact" className="w-full" onClick={() => setMobileMenuOpen(false)}>
                  <Button size="lg" className="w-full rounded-full text-lg py-6 shadow-xl shadow-blue-200">
                    Start Your Project
                  </Button>
                </NavLink>
                <div className="flex justify-center space-x-8 mt-10 text-slate-400">
                   <a href="#" className="hover:text-blue-600 transition-colors"><Linkedin /></a>
                   <a href="#" className="hover:text-blue-600 transition-colors"><Twitter /></a>
                   <a href="#" className="hover:text-blue-600 transition-colors"><Facebook /></a>
                </div>
              </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full overflow-x-hidden">
        {children}
      </main>

      {/* Chatbot Integration */}
      <Chatbot />

      {/* Footer */}
      <footer className="bg-[#f5f5f7] text-slate-600 pt-24 pb-12 text-[12px]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            
            <div className="col-span-2 lg:col-span-2 pr-12">
               <NavLink to="/" className="flex items-center space-x-3 mb-6 text-slate-900 group">
                 <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center p-1.5 shadow-lg group-hover:scale-105 transition-transform">
                    <img src={LOGO_URL} alt="CCMS Logo" className="w-full h-full object-contain brightness-200" />
                 </div>
                 <span className="font-bold text-lg tracking-tight">CCMS Ltd</span>
               </NavLink>
               <p className="leading-relaxed mb-6 text-slate-500 max-w-sm text-sm">
                 Architecting the future of global outsourcing. We integrate human capital, advanced technology, and operational transparency to drive enterprise value.
               </p>
               <div className="flex space-x-4">
                  <SocialIcon Icon={Linkedin} />
                  <SocialIcon Icon={Twitter} />
                  <SocialIcon Icon={Facebook} />
               </div>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Capabilities</h4>
              <ul className="space-y-3">
                <FooterLink to="/services">Strategic RPO</FooterLink>
                <FooterLink to="/services">Healthcare Revenue Cycle</FooterLink>
                <FooterLink to="/services">Digital Acceleration</FooterLink>
                <FooterLink to="/services">Enterprise IT</FooterLink>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Organization</h4>
              <ul className="space-y-3">
                <FooterLink to="/about">Our Ethos</FooterLink>
                <FooterLink to="/careers">Talent Acquisition</FooterLink>
                <FooterLink to="/insights">Strategic Intelligence</FooterLink>
                <FooterLink to="/contact">Global Presence</FooterLink>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Legal & Support</h4>
              <ul className="space-y-3">
                <FooterLink to="/privacy">Privacy Policy</FooterLink>
                <FooterLink to="/terms">Terms of Service</FooterLink>
                <FooterLink to="/cookies">Cookie Policy</FooterLink>
                <li className="mt-4">
                  <NavLink to="/contact" className="flex items-center text-blue-600 hover:underline">
                    Client Support <ArrowRight size={12} className="ml-1"/>
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-400">
            <p>Copyright © {new Date().getFullYear()} CCMS Ltd. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
               <a href="mailto:info@ccmsltd.com" className="hover:text-slate-600 transition-colors">info@ccmsltd.com</a>
               <span>•</span>
               <span>+94 77 123 4567</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const FooterLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <li>
    <NavLink to={to} className="hover:text-slate-900 hover:underline transition-colors">
      {children}
    </NavLink>
  </li>
);

const SocialIcon: React.FC<{ Icon: React.ElementType }> = ({ Icon }) => (
  <a href="#" className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center hover:bg-slate-300 transition-colors text-slate-600">
    <Icon size={16} />
  </a>
);