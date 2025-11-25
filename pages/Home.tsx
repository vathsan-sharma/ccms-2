import React, { useEffect, useRef, useState } from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import {
   ArrowRight, TrendingUp, Zap, ShieldCheck,
   PlayCircle, Check, Users, Globe, Server,
   Cpu, MessageSquare, BarChart3, Wifi,
   ChevronLeft, ChevronRight, Star, Award, Layers,
   CheckCircle2, Clock, Activity, Lock, Database,
   Code2, Mic, Terminal, Fingerprint, Network,
   FileCheck, RefreshCw, Key, Shield, Box, Share2,
   Workflow, Quote, Play, MousePointer2, Radio,
   Stethoscope, Landmark, ShoppingCart, Truck, HardHat,
   Monitor, Headset
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const LogoPlaceholder = ({ name }: { name: string }) => (
   <div className="flex items-center space-x-2 opacity-50 hover:opacity-100 transition-opacity cursor-default grayscale hover:grayscale-0 duration-300 min-w-[150px] justify-center">
      <div className="w-8 h-8 rounded bg-slate-200 flex-shrink-0 flex items-center justify-center text-xs font-bold text-slate-500">
         {name.charAt(0)}
      </div>
      <span className="text-lg font-bold text-slate-400 hover:text-slate-600 whitespace-nowrap">{name}</span>
   </div>
);

// Real Client List
const clientList = [
   "Careproviders Healthcare",
   "DayWebster Group",
   "Staffing Professionals",
   "Urgent Staffing",
   "Nexere",
   "18 Week Support",
   "Candy Healthcare",
   "Hunter AHP",
   "NextStep Nursing",
   "Novello Healthcare",
   "M Recruitment",
   "McMillan Healthcare",
   "Direct Healthcare",
   "Altrix Group",
   "Social Work First",
   "Work Savy"
];

// Data for Operational Architecture
const architectureModules = [
   {
      id: "MOD-01",
      title: "Strategic RPO",
      icon: Users,
      desc: "End-to-end recruitment pipelines. Sourcing, vetting, and onboarding at scale.",
      specs: {
         stack: ["Workday", "Greenhouse", "LinkedIn Recruiter"],
         protocol: "GDPR Compliant",
         throughput: "45k+ Candidates/mo"
      }
   },
   {
      id: "MOD-02",
      title: "Healthcare RCM",
      icon: Activity,
      desc: "Precision financial management. Medical billing, coding (ICD-10), and denial mitigation.",
      specs: {
         stack: ["Epic", "Cerner", "Allscripts"],
         protocol: "HIPAA / HITECH",
         throughput: "99.9% Clean Claims"
      }
   },
   {
      id: "MOD-03",
      title: "Insurance Ops",
      icon: ShieldCheck,
      desc: "Streamlining claims lifecycle. Policy administration and FNOL support for carriers.",
      specs: {
         stack: ["Guidewire", "Duck Creek", "Salesforce"],
         protocol: "SOC 2 Type II",
         throughput: "24h Claim Cycle"
      }
   },
   {
      id: "MOD-04",
      title: "Digital Growth",
      icon: TrendingUp,
      desc: "Data-driven marketing engines. SEO, PPC, and lead generation to amplify market presence.",
      specs: {
         stack: ["HubSpot", "Google Ads", "SEMrush"],
         protocol: "Data Sovereignty",
         throughput: "35% Lead Uplift"
      }
   },
   {
      id: "MOD-05",
      title: "Enterprise IT",
      icon: Server,
      desc: "Custom software engineering and 24/7 infrastructure support for business continuity.",
      specs: {
         stack: ["AWS", "Azure", "React/Node"],
         protocol: "ISO 27001",
         throughput: "99.99% Uptime"
      }
   },
   {
      id: "MOD-06",
      title: "Data Analytics",
      icon: BarChart3,
      desc: "Turning raw operational data into strategic foresight and actionable business intelligence.",
      specs: {
         stack: ["Tableau", "PowerBI", "Python"],
         protocol: "Encryption AES-256",
         throughput: "Real-time BI"
      }
   }
];

// Hero Slideshow Images
const heroSlides = [
   "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000", // Corporate Office
   "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=2000", // Meeting
   "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000", // Skyscrappers
   "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=2000"  // Tech/Server
];

// Rotating Hero Words
const heroWords = ["Operational", "Scalable", "Resilient", "Strategic", "BPO"];

export const Home: React.FC = () => {
   // Operational Architecture State
   const [activeModule, setActiveModule] = useState(0);

   // Value Prop Accordion State
   const [activeValue, setActiveValue] = useState<number>(0);

   // Hero States
   const [currentSlide, setCurrentSlide] = useState(0);
   const [currentWordIndex, setCurrentWordIndex] = useState(0);

   // Scroll Animation Observer
   const observerRef = useRef<IntersectionObserver | null>(null);

   useEffect(() => {
      // Hero Slideshow Timer
      const slideInterval = setInterval(() => {
         setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
      }, 6000);

      // Hero Word Rotator Timer
      const wordInterval = setInterval(() => {
         setCurrentWordIndex((prev) => (prev + 1) % heroWords.length);
      }, 3000);

      return () => {
         clearInterval(slideInterval);
         clearInterval(wordInterval);
      };
   }, []);

   useEffect(() => {
      observerRef.current = new IntersectionObserver((entries) => {
         entries.forEach((entry) => {
            if (entry.isIntersecting) {
               entry.target.classList.add('animate-fade-in-up');
               entry.target.classList.remove('opacity-0', 'translate-y-10');
            }
         });
      }, { threshold: 0.1 });

      document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
         observerRef.current?.observe(el);
      });

      return () => observerRef.current?.disconnect();
   }, []);

   return (
      <Layout>
         {/* 1. CINEMATIC HERO: THE UNIVERSAL ENGINE */}
         <section className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#020617] text-white overflow-hidden">

            {/* SLIDESHOW BACKGROUND */}
            {heroSlides.map((slide, index) => (
               <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
               >
                  {/* Ken Burns Effect Image */}
                  <div
                     className={`w-full h-full bg-cover bg-center transition-transform duration-[10000ms] ease-out ${index === currentSlide ? 'scale-110' : 'scale-100'}`}
                     style={{
                        backgroundImage: `url(${slide})`,
                     }}
                  ></div>
               </div>
            ))}

            {/* OVERLAYS */}
            {/* Stronger Dark Overlay for better text contrast */}
            <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-[2px]"></div>

            {/* Navigation Visibility Gradient - Stronger and deeper */}
            <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-black/90 via-black/60 to-transparent z-10 pointer-events-none"></div>

            {/* Bottom Gradient for smooth transition */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#fbfbfd] to-transparent z-10 pointer-events-none"></div>

            {/* Animated Particles/Grid */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
               <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30"></div>
            </div>

            {/* Main Content: Focused & Centered */}
            <div className="relative z-20 text-center px-6 max-w-5xl mx-auto flex flex-col items-center pt-32 pb-20">

               {/* Status Badge */}
               <div className="inline-flex items-center space-x-2 mb-8 animate-[fadeIn_1s_ease-out] relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                  <span className="relative px-6 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/20 text-xs font-bold tracking-[0.2em] uppercase text-blue-200 flex items-center shadow-lg">
                     <Globe className="w-3 h-3 mr-2 text-blue-400 animate-pulse" />
                     Global BPO Infrastructure
                  </span>
               </div>

               {/* H1 Headline with Rotating Text */}
               <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-12 animate-[fadeIn_1.2s_ease-out] drop-shadow-2xl flex flex-col items-center gap-2 sm:gap-4">
                  <span className="leading-tight">The Universal</span>
                  <span className="relative inline-flex justify-center min-w-[340px] sm:min-w-[600px] h-[1.3em] overflow-hidden py-1">
                     {heroWords.map((word, i) => (
                        <span
                           key={i}
                           className={`absolute inset-x-0 text-center transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-indigo-400 pb-4 ${i === currentWordIndex
                              ? 'opacity-100 transform translate-y-0 blur-0'
                              : 'opacity-0 transform translate-y-full blur-sm'
                              }`}
                        >
                           {word}
                        </span>
                     ))}
                  </span>
                  <span className="leading-tight">Engine.</span>
               </h1>

               {/* Subheadline */}
               <p className="text-lg md:text-2xl text-slate-300 mb-12 max-w-3xl leading-relaxed font-light animate-[fadeIn_1.4s_ease-out] drop-shadow-md">
                  We architect the high-performance offshore teams that power the world's leading enterprises. <br className="hidden md:block" />
                  <span className="text-white font-medium">Any Industry. Any Scale. Total Compliance.</span>
               </p>

               {/* CTA Array */}
               <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 animate-[fadeIn_1.6s_ease-out]">
                  <NavLink to="/contact">
                     <Button size="xl" variant="primary" className="rounded-full px-12 py-5 hover:scale-105 transition-transform duration-300 shadow-[0_0_50px_rgba(59,130,246,0.3)] border-t border-white/20 bg-gradient-to-b from-blue-600 to-blue-700">
                        Deploy Your Team
                     </Button>
                  </NavLink>
                  <NavLink to="/services" className="group flex items-center text-white font-medium hover:text-blue-400 transition-colors px-8 py-4 rounded-full hover:bg-white/5 border border-white/10 hover:border-blue-500/30 backdrop-blur-sm">
                     <Layers className="mr-3 group-hover:scale-110 transition-transform duration-300" />
                     Explore Models
                  </NavLink>
               </div>

               {/* Trust Indicators */}
               <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center border-t border-white/10 pt-8 w-full max-w-4xl animate-[fadeIn_2s_ease-out] backdrop-blur-sm bg-black/30 rounded-2xl p-6 border border-white/5">
                  <div className="hover:-translate-y-1 transition-transform duration-300">
                     <div className="text-2xl font-bold text-white flex justify-center items-center"><HardHat className="w-5 h-5 mr-2 text-blue-500" /> Any</div>
                     <div className="text-xs text-slate-400 uppercase tracking-widest">Industry Sector</div>
                  </div>
                  <div className="hover:-translate-y-1 transition-transform duration-300">
                     <div className="text-2xl font-bold text-white flex justify-center items-center"><Users className="w-5 h-5 mr-2 text-blue-500" /> Global</div>
                     <div className="text-xs text-slate-400 uppercase tracking-widest">Talent Pool</div>
                  </div>
                  <div className="hover:-translate-y-1 transition-transform duration-300">
                     <div className="text-2xl font-bold text-white flex justify-center items-center"><Zap className="w-5 h-5 mr-2 text-blue-500" /> 14 Days</div>
                     <div className="text-xs text-slate-400 uppercase tracking-widest">Mobilization</div>
                  </div>
                  <div className="hover:-translate-y-1 transition-transform duration-300">
                     <div className="text-2xl font-bold text-white flex justify-center items-center"><ShieldCheck className="w-5 h-5 mr-2 text-blue-500" /> ISO/HIPAA</div>
                     <div className="text-xs text-slate-400 uppercase tracking-widest">Compliant</div>
                  </div>
               </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center animate-[fadeIn_2.5s_ease-out] cursor-pointer hover:translate-y-2 transition-transform">
               <div className="text-[10px] text-slate-400 mb-2 uppercase tracking-widest">Scroll to Explore</div>
               <div className="w-[1px] h-12 bg-gradient-to-b from-blue-500 via-blue-500/50 to-transparent relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-[translateY_1.5s_linear_infinite]"></div>
               </div>
            </div>
         </section>

         {/* 2. CLIENT LOGO MARQUEE */}
         <section className="py-12 bg-white border-b border-slate-100 overflow-hidden relative z-20">
            <div className="container mx-auto px-6 mb-8 text-center">
               <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Powering Next-Gen Enterprises</p>
            </div>

            {/* Infinite Scroll Container */}
            <div className="flex overflow-hidden space-x-16 group">
               <div className="flex space-x-24 animate-scroll min-w-full items-center">
                  {clientList.map((client, index) => (
                     <LogoPlaceholder key={index} name={client} />
                  ))}
               </div>
               <div className="flex space-x-24 animate-scroll min-w-full items-center" aria-hidden="true">
                  {clientList.map((client, index) => (
                     <LogoPlaceholder key={`dup-${index}`} name={client} />
                  ))}
               </div>
            </div>
         </section>

         {/* 3. SECTION A: THE HUMAN CAPITAL ENGINE */}
         <section className="py-24 bg-[#020617] text-white relative overflow-hidden">
            {/* Background glow effects */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-900/30 rounded-full blur-[100px] animate-pulse-slow" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-900/20 rounded-full blur-[100px]" />

            <div className="container mx-auto px-6 lg:px-12 relative z-10">
               <div className="mb-16 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
                  <span className="text-blue-400 font-semibold tracking-wider uppercase text-sm">The Human Capital Engine</span>
                  <h2 className="text-4xl md:text-6xl font-bold mt-4 tracking-tight">
                     Elite Talent. <br />
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                        Radical Efficiency.
                     </span>
                  </h2>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Card 1: Talent Funnel (Large) */}
                  <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12 backdrop-blur-sm relative overflow-hidden group hover:border-white/20 transition-all reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-100">
                     <div className="relative z-10">
                        <h3 className="text-2xl font-semibold mb-4 flex items-center">
                           <Users className="mr-3 text-blue-400" /> Top 1.8% Acceptance Rate
                        </h3>
                        <p className="text-slate-400 mb-8 max-w-md">
                           Our rigorous 4-stage vetting process filters thousands to find the masters of their craft. We don't just hire; we curate.
                        </p>

                        {/* Visual Funnel Representation with Hover Effects */}
                        <div className="space-y-6">
                           <div className="group/bar relative cursor-default">
                              <div className="flex items-center justify-between text-sm mb-2 group-hover/bar:text-white transition-colors">
                                 <span className="text-slate-500 font-medium group-hover/bar:text-slate-300">Monthly Applications</span>
                                 <span className="text-slate-300">1,200+</span>
                              </div>
                              <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                                 <div className="bg-slate-600 h-3 rounded-full w-full transform origin-left group-hover/bar:scale-x-105 transition-transform duration-500" />
                              </div>
                           </div>

                           <div className="group/bar relative cursor-default">
                              <div className="flex items-center justify-between text-sm mb-2 group-hover/bar:text-white transition-colors">
                                 <span className="text-slate-500 font-medium group-hover/bar:text-slate-300">Screened & Tested</span>
                                 <span className="text-slate-300">350</span>
                              </div>
                              <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                                 <div className="bg-blue-600 h-3 rounded-full w-[30%] shadow-[0_0_15px_rgba(37,99,235,0.5)] transform origin-left group-hover/bar:scale-x-110 transition-transform duration-500" />
                              </div>
                           </div>

                           <div className="group/bar relative cursor-default">
                              <div className="flex items-center justify-between text-sm mb-2">
                                 <span className="text-slate-500 font-medium group-hover/bar:text-slate-300">Final Selection</span>
                                 <span className="text-emerald-400 font-bold group-hover/bar:scale-110 transition-transform inline-block">21 (1.8%)</span>
                              </div>
                              <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                                 <div className="bg-emerald-500 h-3 rounded-full w-[5%] shadow-[0_0_15px_rgba(16,185,129,0.5)] animate-pulse" />
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Card 2: Cost Arbitrage (Vertical) */}
                  <div className="lg:col-span-5 bg-gradient-to-br from-blue-900/40 to-slate-900/40 border border-white/10 rounded-[2.5rem] p-8 md:p-12 backdrop-blur-sm flex flex-col justify-between hover:scale-[1.02] transition-transform duration-500 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-200">
                     <div>
                        <h3 className="text-2xl font-semibold mb-2 flex items-center">
                           <TrendingUp className="mr-3 text-emerald-400" /> Capital Efficiency
                        </h3>
                        <p className="text-slate-400 text-sm">Average annual savings per role.</p>
                     </div>

                     <div className="mt-8 relative group">
                        <div className="flex justify-between items-end mb-4 border-b border-white/10 pb-4 group-hover:border-white/20 transition-colors">
                           <span className="text-slate-400">London/NYC</span>
                           <span className="text-2xl font-bold text-slate-300 group-hover:text-white transition-colors">$65k+</span>
                        </div>
                        <div className="flex justify-between items-end">
                           <span className="text-white font-bold">CCMS Model</span>
                           <span className="text-4xl font-bold text-emerald-400 group-hover:scale-110 transition-transform origin-right">$28k</span>
                        </div>
                        <div className="mt-6 inline-flex items-center px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm font-medium animate-pulse">
                           <Zap size={14} className="mr-2" /> 58% Reduction in OpEx
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* 4. SECTION B: OPERATIONAL VELOCITY */}
         <section className="py-32 bg-slate-50 text-slate-900 border-t border-slate-200">
            <div className="container mx-auto px-6 lg:px-12">
               <div className="mb-20 text-center max-w-3xl mx-auto reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
                  <div className="inline-flex items-center space-x-2 mb-4">
                     <Zap className="text-indigo-600 fill-indigo-100" size={20} />
                     <span className="text-indigo-600 font-bold tracking-wider uppercase text-sm">Deployment Command</span>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 mb-6">
                     Zero Friction. <br />
                     <span className="text-slate-400">Total Compliance.</span>
                  </h2>
                  <p className="text-xl text-slate-500 leading-relaxed">
                     We have engineered the friction out of offshoring. No complex legal entities. No long lead times. Just a plug-and-play operational layer.
                  </p>
               </div>

               <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">

                  {/* Left: The Velocity Engine */}
                  <div className="bg-white rounded-[3rem] p-10 border border-slate-200 shadow-xl shadow-slate-200/50 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-100 flex flex-col group/timeline">
                     <div className="flex items-center justify-between mb-10">
                        <div>
                           <h3 className="text-2xl font-bold text-slate-900">The 14-Day Sprint Protocol</h3>
                           <p className="text-slate-500 text-sm">Rapid mobilization timeline from contract to go-live.</p>
                        </div>
                        <div className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full font-bold text-sm border border-indigo-100 animate-pulse">
                           Active
                        </div>
                     </div>

                     <div className="relative flex-grow pl-4">
                        {/* Vertical Line */}
                        <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-slate-100"></div>

                        {/* Phase 1 */}
                        <div className="relative flex items-start mb-12 group">
                           <div className="w-10 h-10 rounded-full bg-white border-4 border-indigo-500 z-10 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300">
                              <span className="font-bold text-xs">01</span>
                           </div>
                           <div className="ml-6 bg-slate-50 p-6 rounded-2xl w-full border border-slate-100 group-hover:border-indigo-200 group-hover:shadow-md transition-all">
                              <div className="flex justify-between items-center mb-2">
                                 <h4 className="font-bold text-slate-900">Config & Provisioning</h4>
                                 <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Days 1-3</span>
                              </div>
                              <ul className="space-y-2 text-sm text-slate-600">
                                 <li className="flex items-center"><FileCheck size={14} className="mr-2 text-indigo-500" /> MSA & SOW Finalization</li>
                                 <li className="flex items-center"><Server size={14} className="mr-2 text-indigo-500" /> VPN Tunneling & Hardware Setup</li>
                              </ul>
                           </div>
                        </div>

                        {/* Phase 2 */}
                        <div className="relative flex items-start mb-12 group">
                           <div className="w-10 h-10 rounded-full bg-white border-4 border-blue-500 z-10 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                              <span className="font-bold text-xs">02</span>
                           </div>
                           <div className="ml-6 bg-slate-50 p-6 rounded-2xl w-full border border-slate-100 group-hover:border-blue-200 group-hover:shadow-md transition-all">
                              <div className="flex justify-between items-center mb-2">
                                 <h4 className="font-bold text-slate-900">Transfer & Shadowing</h4>
                                 <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Days 4-10</span>
                              </div>
                              <ul className="space-y-2 text-sm text-slate-600">
                                 <li className="flex items-center"><RefreshCw size={14} className="mr-2 text-blue-500" /> SOP Ingestion & Knowledge Transfer</li>
                                 <li className="flex items-center"><Users size={14} className="mr-2 text-blue-500" /> Team Integration & Shadowing</li>
                              </ul>
                           </div>
                        </div>

                        {/* Phase 3 */}
                        <div className="relative flex items-start group">
                           <div className="w-10 h-10 rounded-full bg-indigo-600 border-4 border-indigo-200 z-10 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform">
                              <Zap size={16} className="text-white fill-white" />
                           </div>
                           <div className="ml-6 bg-gradient-to-r from-indigo-600 to-blue-600 p-6 rounded-2xl w-full text-white shadow-xl shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-shadow">
                              <div className="flex justify-between items-center mb-2">
                                 <h4 className="font-bold">Live Calibration</h4>
                                 <span className="text-xs font-bold text-blue-100 uppercase tracking-wide">Day 14</span>
                              </div>
                              <p className="text-sm text-blue-100 mb-3">Full operational handover. Systems live. SLAs active.</p>
                              <div className="h-1.5 w-full bg-blue-900/30 rounded-full overflow-hidden">
                                 <div className="h-full bg-white/90 rounded-full w-full animate-[width_1s_ease-out]"></div>
                              </div>
                           </div>
                        </div>
                     </div>

                     {/* Velocity Metric */}
                     <div className="mt-10 pt-8 border-t border-slate-100">
                        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                           <span>Speed to Value</span>
                           <span>4x Faster</span>
                        </div>
                        <div className="space-y-3">
                           <div className="relative h-8 bg-slate-100 rounded-md overflow-hidden flex items-center px-3 text-xs font-bold text-slate-400 group">
                              <span className="z-10 relative">Traditional Hiring (60 Days)</span>
                              <div className="absolute inset-0 bg-slate-200 w-full transition-all group-hover:bg-slate-300"></div>
                           </div>
                           <div className="relative h-8 bg-indigo-50 rounded-md overflow-hidden flex items-center px-3 text-xs font-bold text-indigo-700 group cursor-pointer">
                              <span className="z-10 flex items-center relative"><Zap size={12} className="mr-1" /> CCMS Mobilization (14 Days)</span>
                              <div className="absolute inset-0 bg-indigo-200 w-[23%] animate-[width_1.5s_ease-out] group-hover:w-[25%] transition-all"></div>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Right: The Compliance Matrix */}
                  <div className="bg-[#0f172a] rounded-[3rem] p-10 text-white relative overflow-hidden flex flex-col justify-between reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-200 group/container">
                     <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
                     <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full blur-[80px] opacity-10 group-hover/container:opacity-20 transition-opacity"></div>

                     <div className="relative z-10 mb-10">
                        <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-emerald-400 mb-6 backdrop-blur-md border border-white/10 shadow-lg shadow-emerald-900/20 group-hover/container:scale-110 transition-transform">
                           <ShieldCheck size={32} />
                        </div>
                        <h3 className="text-3xl font-bold mb-4">Enterprise Guardrails</h3>
                        <p className="text-slate-400 leading-relaxed">
                           Your data sovereignty is non-negotiable. We operate within rigorous international frameworks to ensure zero-risk scalability.
                        </p>
                     </div>

                     {/* Interactive Compliance Grid */}
                     <div className="grid grid-cols-2 gap-4 relative z-10">
                        {/* ISO 27001 */}
                        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 hover:border-emerald-500/50 transition-all duration-300 group/card hover:-translate-y-1 cursor-default">
                           <div className="flex justify-between items-start mb-3">
                              <Shield size={20} className="text-emerald-500" />
                              <CheckCircle2 size={14} className="text-slate-600 group-hover/card:text-emerald-500 transition-colors" />
                           </div>
                           <h4 className="font-bold text-lg mb-1">ISO 27001</h4>
                           <p className="text-xs text-slate-400 group-hover/card:text-slate-300">InfoSec Management. Annual Audits.</p>
                        </div>

                        {/* HIPAA */}
                        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300 group/card hover:-translate-y-1 cursor-default">
                           <div className="flex justify-between items-start mb-3">
                              <Activity size={20} className="text-blue-500" />
                              <CheckCircle2 size={14} className="text-slate-600 group-hover/card:text-blue-500 transition-colors" />
                           </div>
                           <h4 className="font-bold text-lg mb-1">HIPAA</h4>
                           <p className="text-xs text-slate-400 group-hover/card:text-slate-300">PHI Protection. BAA Frameworks.</p>
                        </div>

                        {/* GDPR */}
                        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300 group/card hover:-translate-y-1 cursor-default">
                           <div className="flex justify-between items-start mb-3">
                              <Globe size={20} className="text-purple-500" />
                              <CheckCircle2 size={14} className="text-slate-600 group-hover/card:text-purple-500 transition-colors" />
                           </div>
                           <h4 className="font-bold text-lg mb-1">GDPR</h4>
                           <p className="text-xs text-slate-400 group-hover/card:text-slate-300">EU Data Sovereignty & Privacy.</p>
                        </div>

                        {/* SOC 2 */}
                        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 hover:border-orange-500/50 transition-all duration-300 group/card hover:-translate-y-1 cursor-default">
                           <div className="flex justify-between items-start mb-3">
                              <Key size={20} className="text-orange-500" />
                              <CheckCircle2 size={14} className="text-slate-600 group-hover/card:text-orange-500 transition-colors" />
                           </div>
                           <h4 className="font-bold text-lg mb-1">SOC 2 Type II</h4>
                           <p className="text-xs text-slate-400 group-hover/card:text-slate-300">Trust Services Criteria.</p>
                        </div>
                     </div>

                     {/* Security Detail Footer */}
                     <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-slate-500 font-mono">
                        <div className="flex items-center space-x-4">
                           <span className="flex items-center"><Lock size={12} className="mr-1" /> AES-256</span>
                           <span className="flex items-center"><Fingerprint size={12} className="mr-1" /> Biometric Access</span>
                        </div>
                        <div className="text-emerald-500 animate-pulse">● System Secure</div>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* 5. GLOBAL IMPACT DASHBOARD */}
         <section className="py-24 bg-[#0F172A] relative overflow-hidden text-white">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"></div>

            <div className="container mx-auto px-6 relative z-10">
               <div className="flex flex-col md:flex-row justify-between items-end mb-16 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
                  <div>
                     <span className="text-blue-400 font-mono text-xs uppercase tracking-widest mb-2 block">Live Intelligence</span>
                     <h2 className="text-3xl md:text-5xl font-bold">Global Impact Monitor</h2>
                  </div>
                  <div className="flex items-center space-x-2 text-green-400 text-sm font-bold bg-green-900/20 px-4 py-2 rounded-full mt-4 md:mt-0 border border-green-500/20 animate-pulse-slow">
                     <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                     <span>System Status: Optimal</span>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <DashboardCard
                     title="Active Specialists"
                     value="350+"
                     trend="+12% MoM"
                     icon={Users}
                     color="blue"
                     delay={100}
                  />
                  <DashboardCard
                     title="Hours Saved (YTD)"
                     value="1.2M"
                     trend="Operational Efficiency"
                     icon={Clock}
                     color="purple"
                     delay={200}
                  />
                  <DashboardCard
                     title="First-Call Resolution"
                     value="98.2%"
                     trend="Top Tier Standard"
                     icon={CheckCircle2}
                     color="emerald"
                     delay={300}
                  />
                  <DashboardCard
                     title="Client Retention"
                     value="96%"
                     trend="Strategic Partners"
                     icon={Lock}
                     color="orange"
                     delay={400}
                  />
               </div>
            </div>
         </section>

         {/* 6. GLOBAL OPERATIONS COMMAND */}
         <section className="py-24 bg-[#0B1121] relative overflow-hidden text-white border-t border-white/5">
            <div className="container mx-auto px-6 relative z-10">

               {/* New Header */}
               <div className="mb-12 md:mb-16 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
                  <div className="inline-flex items-center space-x-2 mb-4">
                     <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                     <span className="text-blue-500 font-mono text-xs uppercase tracking-widest">Live Network Topology</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold mb-6">Global Operations Command</h2>
                  <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">
                     Our distributed infrastructure ensures zero-latency execution across all strategic time zones. Monitor our active nodes, real-time handovers, and security protocols live.
                  </p>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
                  {/* Left: Command Logs */}
                  <div className="lg:col-span-1 bg-black/20 border border-white/10 rounded-2xl p-6 font-mono text-xs overflow-hidden flex flex-col reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-100 hover:border-blue-500/30 transition-colors">
                     <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/10">
                        <span className="text-emerald-500 flex items-center"><Terminal size={12} className="mr-2" /> SYSTEM LOGS</span>
                        <span className="animate-pulse text-slate-500">LIVE</span>
                     </div>
                     <div className="space-y-2 text-slate-400 h-64 overflow-y-hidden relative">
                        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1121] to-transparent pointer-events-none z-10"></div>
                        <div className="animate-[translateY_10s_linear_infinite]">
                           <p><span className="text-blue-400">[10:42:12]</span> New Node Active: London_UK</p>
                           <p><span className="text-blue-400">[10:42:15]</span> Encrypting Data Stream...</p>
                           <p><span className="text-green-400">[10:42:16]</span> Handshake Complete (TLS 1.3)</p>
                           <p><span className="text-blue-400">[10:43:01]</span> RCM Batch Processed: #8921</p>
                           <p><span className="text-blue-400">[10:43:05]</span> Talent Pool Update: +12 Candidates</p>
                           <p><span className="text-orange-400">[10:44:22]</span> Latency Check: 45ms (Optimal)</p>
                           <p>
                              <span className="text-blue-400">[10:45:00]</span>
                              {' '}Shift Handover: Kandy {'>'} NYC
                           </p>
                           <p><span className="text-green-400">[10:45:10]</span> ISO Audit Check: Pass</p>
                           <p><span className="text-blue-400">[10:45:45]</span> VPN Tunnel Established: Client_04</p>
                           <p><span className="text-blue-400">[10:46:12]</span> Auto-Scaling: Capacity +15%</p>
                        </div>
                     </div>
                  </div>

                  {/* Right: Map Visualization with Radar */}
                  <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-8 relative flex items-center justify-center min-h-[400px] reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-200 overflow-hidden">
                     <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-no-repeat bg-center bg-contain z-0"></div>

                     {/* REPLACING RADAR WITH NETWORK LINES */}
                     <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
                        {/* Connection Lines with simple pulse animation */}
                        <line x1="25%" y1="45%" x2="48%" y2="40%" stroke="rgba(96, 165, 250, 0.3)" strokeWidth="1" strokeDasharray="4 4" className="animate-pulse" />
                        <line x1="48%" y1="40%" x2="68%" y2="55%" stroke="rgba(96, 165, 250, 0.3)" strokeWidth="1" strokeDasharray="4 4" className="animate-pulse" style={{ animationDelay: '1s' }} />
                        <line x1="68%" y1="55%" x2="25%" y2="45%" stroke="rgba(96, 165, 250, 0.1)" strokeWidth="1" strokeDasharray="4 4" />
                     </svg>

                     {/* Map Pins */}
                     <div className="absolute top-[40%] left-[48%] group cursor-pointer z-20">
                        <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse relative z-10 shadow-[0_0_20px_rgba(59,130,246,0.8)]"></div>
                        <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-slate-900 border border-white/20 px-3 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
                           London (Client Hub)
                        </div>
                     </div>

                     <div className="absolute top-[45%] left-[25%] group cursor-pointer z-20">
                        <div className="w-4 h-4 bg-purple-500 rounded-full animate-pulse relative z-10 shadow-[0_0_20px_rgba(168,85,247,0.8)]"></div>
                        <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-slate-900 border border-white/20 px-3 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
                           New York (Strategy)
                        </div>
                     </div>

                     <div className="absolute top-[55%] left-[68%] group cursor-pointer z-20">
                        <div className="w-6 h-6 bg-emerald-500 rounded-full animate-ping absolute opacity-75"></div>
                        <div className="w-6 h-6 bg-emerald-500 rounded-full relative z-10 shadow-[0_0_30px_rgba(16,185,129,1)] border-2 border-white"></div>
                        <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-slate-900 border border-white/20 px-4 py-2 rounded text-xs whitespace-nowrap z-20">
                           <span className="font-bold text-emerald-400">Kandy HQ</span><br />
                           Active Operations
                        </div>
                     </div>

                     <div className="absolute bottom-6 right-6 text-right z-20">
                        <div className="text-xs text-slate-500 uppercase tracking-widest font-mono mb-1">Active Connection</div>
                        <div className="text-emerald-400 font-mono font-bold flex items-center justify-end">
                           <Activity size={14} className="mr-2" /> SECURE (AES-256)
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* 7. OPERATIONAL ARCHITECTURE */}
         <section className="py-32 bg-[#0B1121] relative overflow-hidden text-white border-t border-white/5">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>

            <div className="container mx-auto px-6 relative z-10">
               <div className="flex flex-col md:flex-row justify-between items-end mb-16 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
                  <div>
                     <div className="inline-flex items-center space-x-2 mb-6">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)] animate-pulse"></span>
                        <span className="text-blue-400 font-mono text-xs uppercase tracking-widest">Service Layer Matrix</span>
                     </div>
                     <h2 className="text-4xl md:text-5xl font-bold mb-4">Operational Architecture</h2>
                     <p className="text-slate-400 max-w-xl">Hover over a module to inspect capabilities and integration specs.</p>
                  </div>
                  <div className="hidden md:block">
                     <div className="text-right">
                        <div className="text-xs text-slate-500 uppercase tracking-widest font-mono mb-1">System Status</div>
                        <div className="text-emerald-400 font-mono font-bold">ALL SYSTEMS ONLINE</div>
                     </div>
                  </div>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                  {/* LEFT: THE GRID */}
                  <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-100">
                     {architectureModules.map((mod, idx) => (
                        <div
                           key={mod.id}
                           onMouseEnter={() => setActiveModule(idx)}
                           className={`group cursor-pointer p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden ${activeModule === idx
                              ? 'bg-blue-600/10 border-blue-500/50 shadow-[0_0_30px_rgba(37,99,235,0.2)]'
                              : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                              }`}
                        >
                           <div className="flex justify-between items-start mb-4">
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${activeModule === idx ? 'bg-blue-600 text-white' : 'bg-white/10 text-slate-400'
                                 }`}>
                                 <mod.icon size={20} />
                              </div>
                              <span className="font-mono text-[10px] text-slate-500 opacity-50">{mod.id}</span>
                           </div>
                           <h3 className={`text-lg font-bold mb-2 transition-colors ${activeModule === idx ? 'text-white' : 'text-slate-200'}`}>
                              {mod.title}
                           </h3>
                           <p className="text-sm text-slate-400 leading-relaxed">
                              {mod.desc}
                           </p>
                        </div>
                     ))}
                  </div>

                  {/* RIGHT: THE INSPECTOR */}
                  <div className="lg:col-span-4 relative">
                     <div className="sticky top-32 bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-2xl reveal-on-scroll opacity-0 translate-x-10 transition-all duration-700 delay-200">
                        {/* Console Header */}
                        <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
                           <span className="text-xs font-mono text-blue-400">SPEC_INSPECTOR_V1.0</span>
                           <Activity size={16} className="text-emerald-500 animate-pulse" />
                        </div>

                        {/* Active Module Details */}
                        <div className="mb-8">
                           <h3 className="text-3xl font-bold text-white mb-2">{architectureModules[activeModule].title}</h3>
                           <div className="flex items-center space-x-2 text-xs font-mono text-slate-500">
                              <span>ID: {architectureModules[activeModule].id}</span>
                              <span>|</span>
                              <span>STATUS: ACTIVE</span>
                           </div>
                        </div>

                        {/* Tech Stack */}
                        <div className="mb-6">
                           <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Tech Integration</div>
                           <div className="flex flex-wrap gap-2">
                              {architectureModules[activeModule].specs.stack.map((tech) => (
                                 <span key={tech} className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs rounded font-mono">
                                    {tech}
                                 </span>
                              ))}
                           </div>
                        </div>

                        {/* Protocols */}
                        <div className="mb-6">
                           <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Compliance Protocol</div>
                           <div className="flex items-center space-x-2 text-sm text-white">
                              <ShieldCheck size={16} className="text-green-500" />
                              <span>{architectureModules[activeModule].specs.protocol}</span>
                           </div>
                        </div>

                        {/* Throughput */}
                        <div className="mb-8">
                           <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">System Throughput</div>
                           <div className="w-full bg-white/10 h-10 rounded-lg relative overflow-hidden flex items-center px-4 border border-white/5">
                              <div className="absolute inset-y-0 left-0 bg-emerald-500/20 w-[75%] animate-pulse"></div>
                              <span className="relative z-10 text-sm font-mono text-emerald-400 font-bold">
                                 {architectureModules[activeModule].specs.throughput}
                              </span>
                           </div>
                        </div>

                        <div className="pt-6 border-t border-white/10 text-center">
                           <NavLink to="/services">
                              <Button size="sm" variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
                                 View Full Documentation
                              </Button>
                           </NavLink>
                        </div>
                     </div>
                  </div>

               </div>
            </div>
         </section>

         {/* 8. THE STRATEGIC ADVANTAGE MATRIX */}
         <section className="py-24 bg-slate-50 border-t border-slate-200">
            <div className="container mx-auto px-6 lg:px-12">
               <div className="text-center mb-16 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
                  <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Structural Competitive Advantages</h2>
                  <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                     Beyond cost arbitrage. We deliver architectural advantages that redefine offshore capabilities.
                  </p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 h-auto md:h-[700px]">

                  {/* Card 1 */}
                  <div className="md:col-span-2 md:row-span-1 bg-white rounded-[2.5rem] p-8 border border-slate-200 relative overflow-hidden group hover:shadow-2xl hover:shadow-blue-200/50 transition-all duration-500 reveal-on-scroll opacity-0 translate-y-10 delay-100 flex flex-col justify-between">
                     <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-[80px] -mr-16 -mt-16 group-hover:bg-blue-100 transition-colors"></div>

                     <div className="relative z-10 flex items-start justify-between">
                        <div>
                           <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                              <Mic size={24} />
                           </div>
                           <h3 className="text-2xl font-bold text-slate-900">Neuro-Linguistic Matching</h3>
                           <p className="text-slate-500 text-sm mt-2 max-w-md">
                              Top 1% university talent with C2-level proficiency. We map accents and cultural nuance to your specific onshore region.
                           </p>
                        </div>
                        <div className="hidden sm:flex items-center space-x-2 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                           <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                           <span className="text-xs font-bold text-slate-500">Live Voice Analytics</span>
                        </div>
                     </div>

                     {/* Audio Visualizer Animation */}
                     <div className="relative z-10 mt-8 bg-slate-50 rounded-2xl p-6 border border-slate-100 group-hover:border-blue-200 transition-colors">
                        <div className="flex items-center justify-between">
                           <div className="flex items-center space-x-4">
                              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30 cursor-pointer hover:scale-110 transition-transform">
                                 <PlayCircle size={20} fill="currentColor" />
                              </div>
                              <div>
                                 <div className="text-xs font-bold text-slate-900">Voice_Sample_001.wav</div>
                                 <div className="text-[10px] text-slate-500">Native Neutral Accent</div>
                              </div>
                           </div>
                           {/* Animated Bars */}
                           <div className="flex items-center space-x-1 h-8">
                              {[...Array(20)].map((_, i) => (
                                 <div
                                    key={i}
                                    className="w-1 bg-blue-400 rounded-full group-hover:animate-[pulse_0.5s_ease-in-out_infinite]"
                                    style={{
                                       height: `${Math.random() * 100}%`,
                                       animationDelay: `${i * 0.05}s`
                                    }}
                                 ></div>
                              ))}
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Card 2 */}
                  <div className="md:col-span-1 md:row-span-1 bg-slate-900 rounded-[2.5rem] p-8 border border-slate-800 relative overflow-hidden group text-white reveal-on-scroll opacity-0 translate-y-10 delay-200 flex flex-col justify-between">
                     <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>

                     <div className="relative z-10">
                        <div className="flex justify-between items-start mb-4">
                           <h3 className="text-xl font-bold">Poly-Synchronous<br />Integration</h3>
                           <Network className="text-purple-400" />
                        </div>
                        <p className="text-slate-400 text-xs leading-relaxed">
                           Agnostic connectivity with Salesforce, AWS, Epic, and 50+ enterprise environments.
                        </p>
                     </div>

                     {/* Tech Constellation Viz */}
                     <div className="relative z-10 mt-4 flex flex-wrap gap-2">
                        {['AWS', 'Azure', 'SAP', 'Salesforce', 'Jira', 'Oracle'].map((tech) => (
                           <span key={tech} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-mono text-purple-200 hover:bg-purple-500/20 hover:border-purple-500/50 transition-colors cursor-default">
                              {tech}
                           </span>
                        ))}
                     </div>
                  </div>

                  {/* Card 3 */}
                  <div className="md:col-span-1 bg-[#0B1120] rounded-[2.5rem] p-8 border border-slate-800 relative overflow-hidden group text-white reveal-on-scroll opacity-0 translate-y-10 delay-300">
                     <div className="absolute top-0 right-0 p-6 opacity-20">
                        <Server size={64} className="text-emerald-500" />
                     </div>
                     <div className="relative z-10 h-full flex flex-col justify-between">
                        <div>
                           <div className="flex items-center space-x-2 text-emerald-400 mb-2">
                              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                              <span className="text-xs font-bold uppercase tracking-widest">System Optimal</span>
                           </div>
                           <h3 className="text-xl font-bold mb-1">Tier-3 Redundancy</h3>
                           <p className="text-slate-400 text-xs">Fiber-optic backbones with Starlink failovers.</p>
                        </div>

                        {/* Fake Terminal */}
                        <div className="mt-6 bg-black/50 rounded-xl p-4 font-mono text-[10px] text-emerald-500/80 border border-white/5 h-24 overflow-hidden">
                           <div className="animate-[translateY_5s_linear_infinite]">
                              <p>&gt; Uptime check: 100%</p>
                              <p>&gt; Latency: 4ms</p>
                              <p>&gt; Security Protocol: TLS 1.3</p>
                              <p>&gt; Backup Power: Active</p>
                              <p>&gt; Packet Loss: 0.00%</p>
                              <p>&gt; Firewall: Active</p>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Card 4 */}
                  <div className="md:col-span-2 bg-white rounded-[2.5rem] p-8 border border-slate-200 hover:shadow-2xl hover:shadow-indigo-200/50 transition-all duration-500 reveal-on-scroll opacity-0 translate-y-10 delay-400 relative overflow-hidden group">
                     <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-indigo-50 rounded-full blur-[80px] group-hover:bg-indigo-100 transition-colors"></div>

                     <div className="relative z-10 flex flex-col md:flex-row justify-between items-center h-full gap-8">
                        <div className="flex-1">
                           <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-4">
                              <Fingerprint size={24} />
                           </div>
                           <h3 className="text-2xl font-bold text-slate-900">Institutional Memory</h3>
                           <p className="text-slate-500 text-sm mt-2 leading-relaxed">
                              High churn kills knowledge. Our human-centric culture secures a <span className="text-indigo-600 font-bold">96% retention rate</span>, ensuring your processes get smarter, not reset.
                           </p>
                        </div>

                        <div className="flex-1 w-full bg-slate-50 rounded-2xl p-6 border border-slate-100 relative">
                           <div className="flex justify-between items-end mb-2">
                              <span className="text-xs font-bold uppercase text-slate-400">Industry Avg Churn</span>
                              <span className="text-xs font-bold text-slate-400">35%</span>
                           </div>
                           <div className="w-full bg-slate-200 h-2 rounded-full mb-6">
                              <div className="w-[35%] h-full bg-slate-400 rounded-full"></div>
                           </div>

                           <div className="flex justify-between items-end mb-2">
                              <span className="text-xs font-bold uppercase text-indigo-600">CCMS Attrition</span>
                              <span className="text-xs font-bold text-indigo-600">&lt; 4%</span>
                           </div>
                           <div className="w-full bg-slate-200 h-2 rounded-full">
                              <div className="w-[4%] h-full bg-indigo-600 rounded-full shadow-[0_0_15px_rgba(79,70,229,0.5)] relative">
                                 <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-indigo-600 rounded-full"></div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* 9. THE STRATEGIC EDGE */}
         <section className="py-24 bg-white border-y border-slate-100">
            <div className="container mx-auto px-6 lg:px-12">
               <div className="text-center mb-16 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
                  <span className="text-blue-600 font-bold uppercase tracking-wider text-sm">The CCMS Multiplier</span>
                  <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2">Why Strategic Partners Choose Us</h2>
               </div>

               {/* Horizontal Accordion */}
               <div className="flex flex-col lg:flex-row gap-4 h-[600px] lg:h-[500px]">
                  {[
                     {
                        id: 0,
                        title: "Elite Talent Density",
                        subtitle: "Top 1% of University Grads",
                        desc: "We don't recruit from the general pool. We partner with top universities to secure talent with C2-level English and critical thinking skills.",
                        icon: Award,
                        color: "bg-blue-600",
                        lightColor: "bg-blue-50",
                        textColor: "text-blue-600",
                        stat: "1.8% Acceptance",
                        viz: (
                           <div className="mt-6 flex items-end space-x-2 h-24">
                              <div className="w-8 bg-blue-200 h-full rounded-t-lg relative group"><div className="absolute bottom-[-20px] text-[10px] w-full text-center">Avg</div></div>
                              <div className="w-8 bg-blue-300 h-3/4 rounded-t-lg relative group"><div className="absolute bottom-[-20px] text-[10px] w-full text-center">BPO</div></div>
                              <div className="w-8 bg-blue-600 h-[15%] rounded-t-lg relative group shadow-lg shadow-blue-500/30"><div className="absolute bottom-[-20px] text-[10px] w-full text-center font-bold text-blue-600">CCMS</div></div>
                           </div>
                        )
                     },
                     {
                        id: 1,
                        title: "Velocity of Mobilization",
                        subtitle: "14-Day Deployment",
                        desc: "Time is money. Our pre-configured infrastructure allows us to launch full teams in a fraction of the time of traditional vendors.",
                        icon: Zap,
                        color: "bg-orange-500",
                        lightColor: "bg-orange-50",
                        textColor: "text-orange-500",
                        stat: "4x Faster",
                        viz: (
                           <div className="mt-6 w-full bg-slate-100 h-3 rounded-full overflow-hidden relative">
                              <div className="absolute left-0 top-0 h-full bg-orange-500 w-[25%] animate-[width_2s_ease-out]"></div>
                              <div className="absolute left-[25%] top-[-5px] w-0.5 h-6 bg-slate-900"></div>
                              <div className="absolute right-0 top-[-5px] w-0.5 h-6 bg-slate-300"></div>
                           </div>
                        )
                     },
                     {
                        id: 2,
                        title: "Cost Efficiency",
                        subtitle: "50-60% Arbitrage",
                        desc: "Reinvest your savings into R&D. We provide transparent pricing models that eliminate hidden overheads.",
                        icon: TrendingUp,
                        color: "bg-green-500",
                        lightColor: "bg-green-50",
                        textColor: "text-green-500",
                        stat: "$185k Saved",
                        viz: (
                           <div className="mt-6 flex flex-col space-y-2">
                              <div className="flex justify-between text-xs font-bold text-slate-400"><span>US Cost</span><span>$325k</span></div>
                              <div className="w-full bg-slate-200 h-2 rounded-full"></div>
                              <div className="flex justify-between text-xs font-bold text-green-600 mt-2"><span>CCMS Cost</span><span>$140k</span></div>
                              <div className="w-full bg-green-100 h-2 rounded-full overflow-hidden">
                                 <div className="h-full bg-green-500 w-[43%]"></div>
                              </div>
                           </div>
                        )
                     },
                     {
                        id: 3,
                        title: "Risk Mitigation",
                        subtitle: "Zero-Trust Security",
                        desc: "Your data never leaves our secure VDI environments. ISO 27001 certified and HIPAA compliant from day one.",
                        icon: ShieldCheck,
                        color: "bg-purple-600",
                        lightColor: "bg-purple-50",
                        textColor: "text-purple-600",
                        stat: "100% Secure",
                        viz: (
                           <div className="mt-6 flex justify-center">
                              <ShieldCheck size={64} className="text-purple-200 animate-pulse" />
                              <div className="absolute mt-6 bg-white px-2 py-1 rounded shadow text-xs font-bold text-purple-600">ISO 27001</div>
                           </div>
                        )
                     }
                  ].map((item) => (
                     <div
                        key={item.id}
                        onMouseEnter={() => setActiveValue(item.id)}
                        className={`relative rounded-[2rem] overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer border border-slate-200 shadow-lg ${activeValue === item.id ? 'lg:flex-[3] bg-white' : 'lg:flex-[1] bg-slate-50 hover:bg-slate-100'
                           }`}
                     >
                        <div className={`absolute inset-0 opacity-10 ${item.color} pointer-events-none`}></div>

                        <div className="p-8 h-full flex flex-col justify-between relative z-10">
                           <div className="flex justify-between items-start">
                              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${activeValue === item.id ? item.color + ' text-white shadow-xl' : 'bg-white text-slate-400'}`}>
                                 <item.icon size={24} />
                              </div>
                              {activeValue === item.id && (
                                 <div className={`text-2xl font-bold ${item.textColor}`}>{item.stat}</div>
                              )}
                           </div>

                           <div>
                              <h3 className={`font-bold text-slate-900 mb-2 transition-all duration-300 ${activeValue === item.id ? 'text-3xl' : 'text-xl rotate-0 lg:-rotate-90 lg:origin-bottom-left lg:translate-x-8 lg:-translate-y-8 lg:whitespace-nowrap'}`}>
                                 {item.title}
                              </h3>

                              {activeValue === item.id && (
                                 <div className="animate-[fadeIn_0.5s_ease-out]">
                                    <div className={`text-sm font-bold uppercase tracking-wider mb-4 ${item.textColor}`}>{item.subtitle}</div>
                                    <p className="text-slate-600 leading-relaxed max-w-md">
                                       {item.desc}
                                    </p>
                                    {item.viz}
                                 </div>
                              )}
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* 10. VOICE OF THE ENTERPRISE */}
         <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(30,58,138,0.3),transparent_50%)]"></div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10 mb-16 text-center">
               <h2 className="text-3xl md:text-5xl font-bold mb-6">Voice of the Enterprise</h2>
               <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full"></div>
            </div>

            {/* Marquee Row 1 (Left) */}
            <div className="relative flex overflow-x-hidden group mb-8">
               <div className="animate-scroll whitespace-nowrap flex space-x-8 items-center hover:[animation-play-state:paused]">
                  {[...Array(6)].map((_, i) => (
                     <TestimonialCard
                        key={i}
                        name={["Operations Director", "Head of Clinical Resourcing", "Managing Director", "Recruitment Lead", "Director", "Managing Director"][i]}
                        role={["Operations", "Resourcing", "Leadership", "Recruitment", "Operations", "Leadership"][i]}
                        company={["Careproviders Healthcare", "DayWebster Group", "Staffing Professionals", "Urgent Staffing", "Nexere", "18 Week Support"][i]}
                        quote={[
                           "Reduced our operational costs significantly in Q1.",
                           "The clinical talent is indistinguishable from our onshore team.",
                           "Mobilized a 20-person support unit in under 10 days.",
                           "Compliance audits were flawless. Zero findings.",
                           "An absolute game-changer for our recruitment margins.",
                           "Scaled from 2 to 50 seats in 18 months."
                        ][i]}
                        color="blue"
                     />
                  ))}
                  {/* Duplicates */}
                  {[...Array(6)].map((_, i) => (
                     <TestimonialCard
                        key={`dup-${i}`}
                        name={["Operations Director", "Head of Clinical Resourcing", "Managing Director", "Recruitment Lead", "Director", "Managing Director"][i]}
                        role={["Operations", "Resourcing", "Leadership", "Recruitment", "Operations", "Leadership"][i]}
                        company={["Careproviders Healthcare", "DayWebster Group", "Staffing Professionals", "Urgent Staffing", "Nexere", "18 Week Support"][i]}
                        quote={[
                           "Reduced our operational costs significantly in Q1.",
                           "The clinical talent is indistinguishable from our onshore team.",
                           "Mobilized a 20-person support unit in under 10 days.",
                           "Compliance audits were flawless. Zero findings.",
                           "An absolute game-changer for our recruitment margins.",
                           "Scaled from 2 to 50 seats in 18 months."
                        ][i]}
                        color="blue"
                     />
                  ))}
               </div>
               <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-900 to-transparent z-10"></div>
               <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-900 to-transparent z-10"></div>
            </div>

            {/* Marquee Row 2 (Right) */}
            <div className="relative flex overflow-x-hidden group">
               <div className="animate-[scroll_50s_linear_infinite_reverse] whitespace-nowrap flex space-x-8 items-center hover:[animation-play-state:paused]">
                  {[...Array(6)].map((_, i) => (
                     <TestimonialCard
                        key={i}
                        name={["Director", "Head of Nursing", "Operations Manager", "Director", "Recruitment Manager", "Managing Director"][i]}
                        role={["Leadership", "Nursing", "Operations", "Leadership", "Recruitment", "Leadership"][i]}
                        company={["Candy Healthcare", "Hunter AHP", "NextStep Nursing", "Novello Healthcare", "M Recruitment", "McMillan Healthcare"][i]}
                        quote={[
                           "24/7 coverage transformed our candidate engagement scores.",
                           "Finally, an offshore partner that understands proactive comms.",
                           "The transparency in billing and attendance is refreshing.",
                           "Seamless integration with our existing CRM environment.",
                           "They handle the heavy lifting, we focus on strategy.",
                           "Best investment we made this fiscal year."
                        ][i]}
                        color="indigo"
                     />
                  ))}
                  {/* Duplicates */}
                  {[...Array(6)].map((_, i) => (
                     <TestimonialCard
                        key={`dup2-${i}`}
                        name={["Director", "Head of Nursing", "Operations Manager", "Director", "Recruitment Manager", "Managing Director"][i]}
                        role={["Leadership", "Nursing", "Operations", "Leadership", "Recruitment", "Leadership"][i]}
                        company={["Candy Healthcare", "Hunter AHP", "NextStep Nursing", "Novello Healthcare", "M Recruitment", "McMillan Healthcare"][i]}
                        quote={[
                           "24/7 coverage transformed our candidate engagement scores.",
                           "Finally, an offshore partner that understands proactive comms.",
                           "The transparency in billing and attendance is refreshing.",
                           "Seamless integration with our existing CRM environment.",
                           "They handle the heavy lifting, we focus on strategy.",
                           "Best investment we made this fiscal year."
                        ][i]}
                        color="indigo"
                     />
                  ))}
               </div>
               <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-900 to-transparent z-10"></div>
               <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-900 to-transparent z-10"></div>
            </div>
         </section>

         {/* 11. THE LAUNCHPAD */}
         <section className="relative py-40 bg-black overflow-hidden flex items-center justify-center min-h-[800px]">
            {/* Hyperspace Background */}
            <div className="absolute inset-0">
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[radial-gradient(circle,rgba(59,130,246,0.2)_0%,transparent_70%)] rounded-full animate-pulse"></div>
               <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10 w-full max-w-4xl">
               <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/50 transform transition-transform hover:scale-[1.01] duration-500">
                  {/* Terminal Header */}
                  <div className="bg-slate-800/50 px-6 py-3 border-b border-white/10 flex items-center space-x-4">
                     <div className="flex space-x-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                     </div>
                     <div className="text-xs font-mono text-slate-400">ccms-deployment-terminal — -zsh — 80x24</div>
                  </div>

                  {/* Terminal Body */}
                  <div className="p-8 md:p-12 font-mono text-sm md:text-base">
                     <div className="space-y-2 mb-10">
                        <div className="text-green-400">➜  ~ initializing launch_sequence.exe</div>
                        <div className="text-slate-300">Analyzing operational requirements... <span className="text-green-500">Done</span></div>
                        <div className="text-slate-300">Checking talent pool availability... <span className="text-green-500">350+ Active</span></div>
                        <div className="text-slate-300">Verifying security protocols (ISO 27001)... <span className="text-green-500">Verified</span></div>
                        <div className="text-blue-400 animate-pulse">Ready for deployment. Awaiting user input...</div>
                     </div>

                     <div className="text-center py-8">
                        <div className="flex justify-center mb-6">
                           <CheckCircle2 size={48} className="text-emerald-500" />
                        </div>
                        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                           Scale Without <br />
                           <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                              Limits.
                           </span>
                        </h2>

                        {/* Trust Badges */}
                        <div className="flex justify-center gap-6 mb-8 text-xs text-slate-400 font-sans">
                           <span className="flex items-center"><Shield size={14} className="mr-1 text-emerald-500" /> Risk-Free Pilot</span>
                           <span className="flex items-center"><Clock size={14} className="mr-1 text-emerald-500" /> No Setup Fees</span>
                           <span className="flex items-center"><Activity size={14} className="mr-1 text-emerald-500" /> Cancel Anytime</span>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                           <NavLink to="/contact" className="w-full sm:w-auto">
                              <div className="group relative">
                                 <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                                 <button className="relative w-full bg-blue-600 text-white font-bold py-4 px-12 rounded-full border border-white/10 hover:bg-blue-700 transition-all flex items-center justify-center shadow-lg">
                                    Schedule Strategy Call <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                                 </button>
                              </div>
                           </NavLink>
                           <NavLink to="/services">
                              <button className="text-white hover:bg-white/10 transition-colors font-semibold py-4 px-8 rounded-full border border-white/20">
                                 View Service Models
                              </button>
                           </NavLink>
                        </div>
                     </div>
                  </div>

                  {/* Terminal Footer */}
                  <div className="bg-slate-800/30 px-6 py-2 border-t border-white/5 flex justify-between text-[10px] text-slate-500 font-mono">
                     <span>CPU: 12%</span>
                     <span>MEM: 4GB</span>
                     <span className="text-green-500">SYSTEM: ONLINE</span>
                  </div>
               </div>
            </div>
         </section>
      </Layout>
   );
};

// Sub-components for Home Page
const BenefitItem: React.FC<{ title: string, desc: string, icon: React.ElementType }> = ({ title, desc, icon: Icon }) => (
   <div className="flex items-start p-4 rounded-2xl hover:bg-slate-50 transition-colors group">
      <div className="w-12 h-12 bg-white border border-slate-100 shadow-sm rounded-xl flex items-center justify-center mr-4 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 group-hover:rotate-3 flex-shrink-0">
         <Icon size={24} className="text-blue-600 group-hover:text-white" />
      </div>
      <div>
         <h3 className="font-bold text-slate-900 text-lg mb-1">{title}</h3>
         <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
      </div>
   </div>
);

const DashboardCard: React.FC<{ title: string, value: string, trend: string, icon: React.ElementType, color: string, delay: number }> = ({ title, value, trend, icon: Icon, color, delay }) => {
   const colorClasses: { [key: string]: string } = {
      blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]',
      purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]',
      emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]',
      orange: 'text-orange-400 bg-orange-500/10 border-orange-500/20 group-hover:shadow-[0_0_20px_rgba(249,115,22,0.2)]',
   };

   return (
      <div className={`group bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 reveal-on-scroll opacity-0 translate-y-10 hover:-translate-y-1 cursor-default`} style={{ transitionDelay: `${delay}ms` }}>
         <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 ${colorClasses[color]}`}>
            <Icon size={20} className="group-hover:scale-110 transition-transform" />
         </div>
         <div className="text-2xl font-bold text-white mb-1 group-hover:text-blue-100 transition-colors">{value}</div>
         <div className="text-sm font-medium text-slate-400 mb-3">{title}</div>
         <div className="text-xs text-slate-500 flex items-center">
            <TrendingUp size={12} className="mr-1 text-green-500" /> {trend}
         </div>
      </div>
   );
};

const TestimonialCard: React.FC<{ name: string, role: string, company: string, quote: string, color: string }> = ({ name, role, company, quote, color }) => (
   <div className="inline-block w-[400px] bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 whitespace-normal group hover:bg-white/10 transition-colors cursor-default">
      <div className="mb-4 text-slate-400 opacity-50 group-hover:opacity-100 transition-opacity">
         <Quote size={24} />
      </div>
      <p className="text-lg text-slate-200 mb-6 font-light leading-relaxed">"{quote}"</p>
      <div className="flex items-center">
         <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mr-3 ${color === 'blue' ? 'bg-blue-600' : 'bg-indigo-600'}`}>
            {name.charAt(0)}
         </div>
         <div>
            <div className="font-bold text-white text-sm">{name}</div>
            <div className="text-xs text-slate-400 uppercase tracking-wide">{role}, {company}</div>
         </div>
      </div>
      <div className="mt-4 pt-4 border-t border-white/5 flex items-center text-xs text-blue-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
         <PlayCircle size={14} className="mr-2" /> Watch Story
      </div>
   </div>
);

const ActivityIcon = Activity;