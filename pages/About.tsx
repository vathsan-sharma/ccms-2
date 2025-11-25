import React, { useEffect, useRef, useState } from 'react';
import { Layout } from '../components/Layout';
import { 
  Target, Lightbulb, Users, Award, History, 
  Globe, TrendingUp, Shield, CheckCircle2, 
  ArrowRight, MapPin, Clock, GraduationCap, 
  Languages, Gem, Landmark
} from 'lucide-react';
import { Button } from '../components/Button';
import { NavLink } from 'react-router-dom';

export const About: React.FC = () => {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [activeGeoTab, setActiveGeoTab] = useState(0);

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
      {/* 1. HERO SECTION */}
      <div className="bg-[#020617] pt-40 pb-32 relative overflow-hidden text-white">
         {/* Abstract Background Elements */}
         <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse-slow"></div>
         <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[100px]"></div>
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
         
         <div className="container mx-auto px-6 relative z-10 text-center">
            <div className="inline-flex items-center space-x-2 mb-8 animate-[fadeIn_1s_ease-out]">
              <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
              <span className="text-indigo-400 font-bold uppercase tracking-widest text-xs">The CCMS Narrative</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight leading-[1.1] animate-[fadeIn_1.2s_ease-out]">
              Architects of <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                Global Scale.
              </span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-light animate-[fadeIn_1.4s_ease-out]">
              We are not just a service provider. We are the strategic operational layer for enterprises that refuse to compromise on quality, speed, or ethics.
            </p>
         </div>
      </div>

      {/* 2. WHY SRI LANKA: THE STRATEGIC ADVANTAGE */}
      <section className="py-24 bg-white relative overflow-hidden">
         {/* Background Map Graphic (Subtle) */}
         <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none hidden lg:block">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/Grey_World_Map_By_Vardion.svg" className="w-[800px]" alt="World Map"/>
         </div>

         <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className="flex flex-col lg:flex-row gap-16">
               {/* Left Content */}
               <div className="lg:w-1/2 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
                  <span className="text-emerald-600 font-bold uppercase tracking-widest text-xs mb-2 block">The Geographic Edge</span>
                  <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                     Why Sri Lanka? <br/>
                     <span className="text-slate-400">The Hidden Gem of BPO.</span>
                  </h2>
                  <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                     While the world crowded into saturated markets, we established our fortress in Kandy. Sri Lanka offers a unique convergence of high intellect, western cultural compatibility, and cost efficiency that other regions simply cannot match.
                  </p>
                  
                  <div className="space-y-6">
                     <div 
                        className={`p-6 rounded-2xl cursor-pointer border transition-all duration-300 ${activeGeoTab === 0 ? 'bg-slate-900 text-white shadow-xl' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'}`}
                        onClick={() => setActiveGeoTab(0)}
                     >
                        <div className="flex items-center space-x-4 mb-2">
                           <GraduationCap className={activeGeoTab === 0 ? 'text-emerald-400' : 'text-slate-500'} />
                           <h3 className="text-lg font-bold">Intellectual Capital</h3>
                        </div>
                        <p className={`text-sm ${activeGeoTab === 0 ? 'text-slate-400' : 'text-slate-500'}`}>
                           92% Literacy Rate (highest in South Asia). The 2nd largest pool of CIMA/ACCA qualified accountants outside the UK.
                        </p>
                     </div>

                     <div 
                        className={`p-6 rounded-2xl cursor-pointer border transition-all duration-300 ${activeGeoTab === 1 ? 'bg-slate-900 text-white shadow-xl' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'}`}
                        onClick={() => setActiveGeoTab(1)}
                     >
                        <div className="flex items-center space-x-4 mb-2">
                           <Languages className={activeGeoTab === 1 ? 'text-blue-400' : 'text-slate-500'} />
                           <h3 className="text-lg font-bold">Linguistic Purity</h3>
                        </div>
                        <p className={`text-sm ${activeGeoTab === 1 ? 'text-slate-400' : 'text-slate-500'}`}>
                           Sri Lankan English is known for its neutral accent, making it indistinguishable from onshore teams for customer-facing roles.
                        </p>
                     </div>

                     <div 
                        className={`p-6 rounded-2xl cursor-pointer border transition-all duration-300 ${activeGeoTab === 2 ? 'bg-slate-900 text-white shadow-xl' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'}`}
                        onClick={() => setActiveGeoTab(2)}
                     >
                        <div className="flex items-center space-x-4 mb-2">
                           <Gem className={activeGeoTab === 2 ? 'text-purple-400' : 'text-slate-500'} />
                           <h3 className="text-lg font-bold">Value Arbitrage</h3>
                        </div>
                        <p className={`text-sm ${activeGeoTab === 2 ? 'text-slate-400' : 'text-slate-500'}`}>
                           Premium talent at 50% of the cost of Eastern Europe, without the saturation issues of India or the Philippines.
                        </p>
                     </div>
                  </div>
               </div>

               {/* Right Visuals */}
               <div className="lg:w-1/2 relative min-h-[500px] reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-200">
                  <div className="absolute inset-0 bg-slate-100 rounded-[3rem] overflow-hidden">
                     <img 
                       src="https://images.unsplash.com/photo-1588258524675-c61d3318e67d?q=80&w=2574&auto=format&fit=crop" 
                       className="w-full h-full object-cover opacity-80" 
                       alt="Sri Lanka Sigiriya"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                     
                     {/* Overlay Stats */}
                     <div className="absolute bottom-8 left-8 right-8">
                        <div className="grid grid-cols-2 gap-4">
                           <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
                              <div className="text-3xl font-bold text-white">#1</div>
                              <div className="text-xs text-slate-300 uppercase">Dest. for Outsourcing (NOA)</div>
                           </div>
                           <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
                              <div className="text-3xl font-bold text-white">85k+</div>
                              <div className="text-xs text-slate-300 uppercase">IT/BPO Workforce</div>
                           </div>
                        </div>
                     </div>
                  </div>
                  
                  {/* Floating Badge */}
                  <div className="absolute -top-6 -right-6 bg-white p-6 rounded-3xl shadow-xl shadow-slate-200/50 hidden md:block animate-float">
                     <div className="flex items-center space-x-3 mb-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="font-bold text-slate-900">Political Stability</span>
                     </div>
                     <div className="text-xs text-slate-500 max-w-[150px]">
                        Strong legal framework for IP protection and data sovereignty.
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* 3. THE GENESIS & TIMELINE */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-20 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
             <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Evolution</h2>
             <p className="text-lg text-slate-600">
               From a specialized boutique firm in Kandy to a global powerhouse, our trajectory has been defined by a single metric: Client Success.
             </p>
          </div>

          <div className="relative">
             {/* Central Line */}
             <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-slate-300 hidden md:block"></div>

             <div className="space-y-24 relative z-10">
                {/* Timeline Item 1 */}
                <div className="flex flex-col md:flex-row items-center justify-between reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-100">
                   <div className="md:w-5/12 text-right pr-8 hidden md:block">
                      <h3 className="text-3xl font-bold text-slate-900 mb-2">Inception</h3>
                      <p className="text-slate-500">Founded in Kandy with a vision to disrupt traditional BPO models through high-quality talent.</p>
                   </div>
                   <div className="w-14 h-14 rounded-full bg-blue-600 border-[6px] border-slate-50 shadow-xl flex items-center justify-center text-white font-bold z-10">
                      '18
                   </div>
                   <div className="md:w-5/12 pl-8">
                      <div className="md:hidden mb-2">
                         <h3 className="text-2xl font-bold text-slate-900">Inception</h3>
                      </div>
                      <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-300 shadow-sm transition-all hover:-translate-y-1">
                         <div className="flex items-center space-x-2 mb-2 text-blue-600 font-bold text-sm uppercase tracking-wider">
                            <History size={14} /> <span>The Beginning</span>
                         </div>
                         <p className="text-slate-600 text-sm">CCMS established to bridge the gap between Sri Lankan talent and UK markets.</p>
                      </div>
                   </div>
                </div>

                {/* Timeline Item 2 */}
                <div className="flex flex-col md:flex-row items-center justify-between reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-200">
                   <div className="md:w-5/12 text-right pr-8">
                      <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-indigo-300 shadow-sm transition-all hover:-translate-y-1">
                         <div className="flex items-center justify-end space-x-2 mb-2 text-indigo-600 font-bold text-sm uppercase tracking-wider">
                            <span>Diversification</span> <Target size={14} /> 
                         </div>
                         <p className="text-slate-600 text-sm">Expansion into Healthcare RCM and Insurance sectors, establishing HIPAA compliant wings.</p>
                      </div>
                   </div>
                   <div className="w-14 h-14 rounded-full bg-indigo-600 border-[6px] border-slate-50 shadow-xl flex items-center justify-center text-white font-bold z-10">
                      '20
                   </div>
                   <div className="md:w-5/12 pl-8 hidden md:block">
                      <h3 className="text-3xl font-bold text-slate-900 mb-2">Sector Depth</h3>
                      <p className="text-slate-500">Specialized units formed for Medical Billing and Insurance Operations.</p>
                   </div>
                </div>

                {/* Timeline Item 3 */}
                <div className="flex flex-col md:flex-row items-center justify-between reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-300">
                   <div className="md:w-5/12 text-right pr-8 hidden md:block">
                      <h3 className="text-3xl font-bold text-slate-900 mb-2">Global Scale</h3>
                      <p className="text-slate-500">Launch of Digital Acceleration services and expansion into US and Australian markets.</p>
                   </div>
                   <div className="w-14 h-14 rounded-full bg-purple-600 border-[6px] border-slate-50 shadow-xl flex items-center justify-center text-white font-bold z-10">
                      '22
                   </div>
                   <div className="md:w-5/12 pl-8">
                      <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-purple-300 shadow-sm transition-all hover:-translate-y-1">
                         <div className="flex items-center space-x-2 mb-2 text-purple-600 font-bold text-sm uppercase tracking-wider">
                            <Globe size={14} /> <span>International Reach</span>
                         </div>
                         <p className="text-slate-600 text-sm">Serving clients across 3 continents with 24/7 operational capability.</p>
                      </div>
                   </div>
                </div>
                
                {/* Timeline Item 4 (Present) */}
                 <div className="flex flex-col md:flex-row items-center justify-between reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-400">
                   <div className="md:w-5/12 text-right pr-8">
                       <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl hover:-translate-y-1 transition-transform">
                         <div className="flex items-center justify-end space-x-2 mb-2 text-emerald-400 font-bold text-sm uppercase tracking-wider">
                            <span>Future Ready</span> <TrendingUp size={14} /> 
                         </div>
                         <p className="text-slate-400 text-sm">Integration of AI-augmented workflows and enterprise-grade data security.</p>
                      </div>
                   </div>
                   <div className="w-14 h-14 rounded-full bg-emerald-500 border-[6px] border-slate-50 shadow-xl flex items-center justify-center text-white font-bold z-10 animate-pulse">
                      Now
                   </div>
                   <div className="md:w-5/12 pl-8 hidden md:block">
                      <h3 className="text-3xl font-bold text-slate-900 mb-2">Technological Edge</h3>
                      <p className="text-slate-500">Pioneering the next generation of AI-assisted BPO services.</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 4. CORE PILLARS GRID */}
      <section className="py-24 bg-white border-b border-slate-100">
         <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
               <span className="text-blue-600 font-bold uppercase tracking-widest text-xs">The CCMS Code</span>
               <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-2 mb-6">Our DNA</h2>
               <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                  Our operational philosophy is built on three non-negotiable pillars.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {/* Pillar 1 */}
               <div className="bg-slate-50 rounded-[2rem] p-10 shadow-sm hover:shadow-xl hover:bg-white transition-all duration-300 group border border-slate-200 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-100">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 text-blue-600 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                     <Shield size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Radical Transparency</h3>
                  <p className="text-slate-500 leading-relaxed mb-6">
                     We don't hide behind metrics. You get open-book access to your team's performance, attendance, and output. We operate as if we are in the office next door.
                  </p>
               </div>

               {/* Pillar 2 */}
               <div className="bg-slate-50 rounded-[2rem] p-10 shadow-sm hover:shadow-xl hover:bg-white transition-all duration-300 group border border-slate-200 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-200">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 text-indigo-600 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                     <Users size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Human-Centricity</h3>
                  <p className="text-slate-500 leading-relaxed mb-6">
                     Technology enables us, but people define us. We invest heavily in the well-being, training, and career progression of our specialists, resulting in industry-leading retention.
                  </p>
               </div>

               {/* Pillar 3 */}
               <div className="bg-slate-50 rounded-[2rem] p-10 shadow-sm hover:shadow-xl hover:bg-white transition-all duration-300 group border border-slate-200 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-300">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 text-emerald-600 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                     <Award size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Operational Precision</h3>
                  <p className="text-slate-500 leading-relaxed mb-6">
                     "Good enough" is failure. We employ Six Sigma methodologies to constantly refine workflows, reduce error rates, and optimize the speed of delivery.
                  </p>
               </div>
            </div>
         </div>
      </section>

      {/* 5. CULTURE & LIFE */}
      <section className="py-24 bg-[#0B1120] text-white overflow-hidden">
          <div className="container mx-auto px-6 mb-12">
             <div className="flex flex-col md:flex-row justify-between items-end">
                <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
                   <h2 className="text-4xl font-bold mb-4">Life at CCMS</h2>
                   <p className="text-slate-400 max-w-xl">Fostering a culture of excellence, innovation, and continuous learning.</p>
                </div>
                <div className="hidden md:flex gap-4">
                   <div className="text-center px-6">
                      <div className="text-3xl font-bold text-blue-400">4.8/5</div>
                      <div className="text-xs text-slate-500 uppercase">Glassdoor</div>
                   </div>
                   <div className="text-center px-6 border-l border-white/10">
                      <div className="text-3xl font-bold text-purple-400">50%</div>
                      <div className="text-xs text-slate-500 uppercase">Women in Leadership</div>
                   </div>
                </div>
             </div>
          </div>
          
          {/* Marquee Gallery */}
          <div className="relative flex overflow-x-hidden group">
            <div className="animate-scroll whitespace-nowrap flex space-x-6 items-center hover:[animation-play-state:paused]">
               {[
                  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=600",
                  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=600",
                  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600",
                  "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=600",
                  "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600",
               ].map((img, i) => (
                  <div key={i} className="w-[400px] h-[250px] rounded-2xl overflow-hidden relative group/img cursor-pointer">
                     <img src={img} className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110 opacity-80 group-hover/img:opacity-100" alt="Culture" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity flex items-end p-6">
                        <span className="text-white font-bold">Team Collaboration</span>
                     </div>
                  </div>
               ))}
               {/* Duplicates */}
               {[
                  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=600",
                  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=600",
                  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600",
                  "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=600",
                  "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600",
               ].map((img, i) => (
                  <div key={`dup-${i}`} className="w-[400px] h-[250px] rounded-2xl overflow-hidden relative group/img cursor-pointer">
                     <img src={img} className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110 opacity-80 group-hover/img:opacity-100" alt="Culture" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity flex items-end p-6">
                        <span className="text-white font-bold">Team Collaboration</span>
                     </div>
                  </div>
               ))}
            </div>
          </div>
      </section>

      {/* 6. GLOBAL FOOTPRINT (Data Viz) */}
      <section className="py-24 bg-white text-slate-900 relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
                   <div className="flex items-center space-x-2 text-blue-600 font-bold uppercase tracking-widest text-xs mb-4">
                      <Globe size={16} /> <span>Global Operations Center</span>
                   </div>
                   <h2 className="text-4xl md:text-5xl font-bold mb-6">Always On. <br/> Everywhere.</h2>
                   <p className="text-slate-600 text-lg leading-relaxed mb-8">
                      Headquartered in Kandy, Sri Lanka, our operations center serves as the heartbeat of our global network. We leverage time-zone advantages to provide "follow-the-sun" coverage for clients in the UK, US, and Australia.
                   </p>
                   
                   <div className="grid grid-cols-2 gap-8">
                      <div>
                         <div className="text-3xl font-bold text-slate-900 mb-1">GMT +5.30</div>
                         <div className="text-xs text-slate-500 uppercase tracking-wider">Strategic Timezone</div>
                      </div>
                      <div>
                         <div className="text-3xl font-bold text-slate-900 mb-1">100%</div>
                         <div className="text-xs text-slate-500 uppercase tracking-wider">English Proficiency</div>
                      </div>
                   </div>
                </div>

                {/* Location Cards */}
                <div className="grid grid-cols-1 gap-4 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-200">
                    <div className="bg-slate-900 text-white shadow-xl shadow-blue-900/10 p-6 rounded-xl flex items-center justify-between hover:scale-[1.02] transition-transform">
                        <div className="flex items-center">
                           <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center mr-4 shadow-lg shadow-blue-600/30">
                              <MapPin size={20} className="text-white"/>
                           </div>
                           <div>
                              <h4 className="font-bold text-white">Kandy, Sri Lanka</h4>
                              <p className="text-xs text-blue-200">Global Headquarters & Ops Center</p>
                           </div>
                        </div>
                        <div className="text-right">
                           <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse mb-1"></span>
                           <p className="text-xs text-slate-300">Active Now</p>
                        </div>
                    </div>

                    <div className="bg-white border border-slate-200 p-6 rounded-xl flex items-center justify-between hover:shadow-lg transition-all">
                        <div className="flex items-center">
                           <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center mr-4">
                              <Globe size={20} className="text-slate-600"/>
                           </div>
                           <div>
                              <h4 className="font-bold text-slate-900">London, UK</h4>
                              <p className="text-xs text-slate-500">Client Relations Office</p>
                           </div>
                        </div>
                        <div className="text-right">
                           <Clock size={14} className="ml-auto mb-1 text-slate-400"/>
                           <p className="text-xs text-slate-500">Sales & Support</p>
                        </div>
                    </div>

                    <div className="bg-white border border-slate-200 p-6 rounded-xl flex items-center justify-between hover:shadow-lg transition-all">
                        <div className="flex items-center">
                           <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center mr-4">
                              <Globe size={20} className="text-slate-600"/>
                           </div>
                           <div>
                              <h4 className="font-bold text-slate-900">New York, USA</h4>
                              <p className="text-xs text-slate-500">Strategic Partnership Hub</p>
                           </div>
                        </div>
                        <div className="text-right">
                           <Clock size={14} className="ml-auto mb-1 text-slate-400"/>
                           <p className="text-xs text-slate-500">Sales & Support</p>
                        </div>
                    </div>
                </div>
             </div>
          </div>
      </section>

      {/* 7. LEADERSHIP / CTA */}
      <section className="py-24 bg-slate-50 text-center border-t border-slate-200">
        <div className="container mx-auto px-6">
           <div className="max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Meet the Minds</h2>
              <p className="text-slate-500 mb-12 text-lg">
                 Our leadership team combines decades of experience in International Business, HR Strategy, and Information Technology.
              </p>
              
              <div className="bg-white rounded-[2rem] p-12 border border-slate-200 shadow-xl shadow-slate-200/50">
                 <h3 className="text-2xl font-bold text-slate-900 mb-4">Ready to align with us?</h3>
                 <p className="text-slate-600 mb-8">
                    Partner with a leadership team that prioritizes your growth as much as our own.
                 </p>
                 <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <NavLink to="/contact">
                       <Button variant="primary" size="xl" className="rounded-full px-10 w-full sm:w-auto">
                          Start Conversation
                       </Button>
                    </NavLink>
                    <NavLink to="/careers">
                       <Button variant="outline" size="xl" className="rounded-full px-10 w-full sm:w-auto">
                          Join The Team
                       </Button>
                    </NavLink>
                 </div>
              </div>
           </div>
        </div>
      </section>
    </Layout>
  );
};