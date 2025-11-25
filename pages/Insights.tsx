import React, { useEffect, useRef, useState } from 'react';
import { Layout } from '../components/Layout';
import { 
  ArrowRight, BookOpen, BarChart2, TrendingUp, Zap, PieChart, 
  Activity, Globe, FileText, Download, PlayCircle, BrainCircuit, 
  Lock, ChevronRight, LineChart, ChevronDown, MonitorPlay, Mic
} from 'lucide-react';
import { Button } from '../components/Button';
import { NavLink } from 'react-router-dom';

export const Insights: React.FC = () => {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [activeTab, setActiveTab] = useState<'cost' | 'retention' | 'speed'>('cost');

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
       {/* 1. HERO SECTION (Dark & High Tech) */}
       <div className="bg-[#020617] pt-40 pb-20 relative overflow-hidden text-white border-b border-white/5">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 z-0 opacity-20">
            <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 mb-8 animate-[fadeIn_0.8s_ease-out]">
            <span className="px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-bold tracking-widest uppercase">
              Strategic Foresight Unit
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-[1.1] animate-[fadeIn_1s_ease-out]">
            Market <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
               Intelligence.
            </span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto animate-[fadeIn_1.2s_ease-out] font-light mb-12">
            Deciphering the signals in global operations. We provide the data, analysis, and frameworks you need to navigate the future of work.
          </p>

          <div className="flex flex-wrap justify-center gap-4 animate-[fadeIn_1.4s_ease-out]">
             <div className="flex items-center px-4 py-2 bg-white/5 rounded-full border border-white/10">
                <BarChart2 size={14} className="text-blue-400 mr-2" /> <span className="text-sm text-slate-300">Benchmarks</span>
             </div>
             <div className="flex items-center px-4 py-2 bg-white/5 rounded-full border border-white/10">
                <FileText size={14} className="text-purple-400 mr-2" /> <span className="text-sm text-slate-300">Whitepapers</span>
             </div>
             <div className="flex items-center px-4 py-2 bg-white/5 rounded-full border border-white/10">
                <MonitorPlay size={14} className="text-green-400 mr-2" /> <span className="text-sm text-slate-300">Briefings</span>
             </div>
          </div>
        </div>
      </div>

      {/* 2. KPI TICKER */}
      <div className="bg-slate-950 border-b border-white/5 overflow-hidden py-3">
         <div className="relative flex overflow-x-hidden group">
            <div className="animate-scroll whitespace-nowrap flex space-x-16 items-center text-xs font-medium text-slate-400 uppercase tracking-widest">
               <span className="flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span> Global Wage Inflation: <strong className="text-white ml-2">+4.2%</strong></span>
               <span className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span> Remote Adoption: <strong className="text-white ml-2">Stable</strong></span>
               <span className="flex items-center"><span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span> AI Integration: <strong className="text-white ml-2">Rapid</strong></span>
               <span className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span> Compliance Risk: <strong className="text-white ml-2">High</strong></span>
               <span className="flex items-center"><span className="w-2 h-2 bg-cyan-500 rounded-full mr-2"></span> Tech Talent Gap: <strong className="text-white ml-2">Widening</strong></span>
               
               {/* Duplicate */}
               <span className="flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span> Global Wage Inflation: <strong className="text-white ml-2">+4.2%</strong></span>
               <span className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span> Remote Adoption: <strong className="text-white ml-2">Stable</strong></span>
               <span className="flex items-center"><span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span> AI Integration: <strong className="text-white ml-2">Rapid</strong></span>
               <span className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span> Compliance Risk: <strong className="text-white ml-2">High</strong></span>
               <span className="flex items-center"><span className="w-2 h-2 bg-cyan-500 rounded-full mr-2"></span> Tech Talent Gap: <strong className="text-white ml-2">Widening</strong></span>
            </div>
         </div>
      </div>

      {/* 3. FEATURED REPORT (Big Card) */}
      <section className="bg-[#fbfbfd] py-24">
         <div className="container mx-auto px-6 lg:px-12">
            <div className="bg-white rounded-[2.5rem] p-8 lg:p-12 shadow-2xl shadow-slate-200 border border-slate-100 flex flex-col lg:flex-row gap-12 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
               <div className="lg:w-1/2 flex flex-col justify-center">
                  <div className="inline-flex items-center space-x-2 mb-6">
                     <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wide rounded-full">Flagship Report</span>
                     <span className="text-slate-400 text-sm">Published Oct 2024</span>
                  </div>
                  <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                     The 2025 Offshoring <br/> Outlook
                  </h2>
                  <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                     A comprehensive analysis of global labor arbitrage, the impact of Generative AI on BPO models, and the shift from "Cost-Center" to "Value-Driver" in enterprise outsourcing.
                  </p>
                  <div className="flex flex-wrap gap-4">
                     <Button size="lg" className="rounded-full">
                        <Download size={18} className="mr-2"/> Download PDF
                     </Button>
                     <Button size="lg" variant="outline" className="rounded-full">
                        Read Executive Summary
                     </Button>
                  </div>
               </div>
               <div className="lg:w-1/2 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl transform rotate-2 opacity-10"></div>
                  <div className="relative bg-slate-900 rounded-3xl p-8 h-full min-h-[300px] flex flex-col justify-between overflow-hidden group">
                      {/* Abstract Viz */}
                      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-[80px] opacity-20 group-hover:opacity-30 transition-opacity"></div>
                      
                      <div className="relative z-10">
                         <div className="flex justify-between items-start mb-12">
                            <Globe className="text-blue-400 w-10 h-10" />
                            <div className="text-right">
                               <div className="text-3xl font-bold text-white">60+</div>
                               <div className="text-xs text-slate-400 uppercase">Pages of Data</div>
                            </div>
                         </div>
                         <div className="space-y-4">
                            <div className="h-2 bg-white/10 rounded-full w-full overflow-hidden">
                               <div className="h-full bg-blue-500 w-3/4 animate-[width_2s_ease-out]"></div>
                            </div>
                            <div className="h-2 bg-white/10 rounded-full w-full overflow-hidden">
                               <div className="h-full bg-purple-500 w-1/2 animate-[width_2s_ease-out_0.2s]"></div>
                            </div>
                            <div className="h-2 bg-white/10 rounded-full w-full overflow-hidden">
                               <div className="h-full bg-green-500 w-2/3 animate-[width_2s_ease-out_0.4s]"></div>
                            </div>
                         </div>
                      </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* 4. INTERACTIVE DATA EXPLORER */}
      <section className="py-24 bg-white border-y border-slate-100">
         <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center max-w-3xl mx-auto mb-16 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
               <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">The Efficiency Paradox</h2>
               <p className="text-slate-500 text-lg">
                  Explore how the CCMS model compares to traditional in-house operations across key performance indicators.
               </p>
            </div>

            <div className="bg-slate-50 rounded-[2.5rem] p-2 border border-slate-200 max-w-5xl mx-auto reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-100">
               <div className="flex justify-center space-x-2 mb-8 bg-white p-2 rounded-full border border-slate-100 shadow-sm w-fit mx-auto mt-6">
                  <button 
                     onClick={() => setActiveTab('cost')}
                     className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'cost' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-100'}`}
                  >
                     Cost Dynamics
                  </button>
                  <button 
                     onClick={() => setActiveTab('retention')}
                     className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'retention' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-100'}`}
                  >
                     Talent Retention
                  </button>
                  <button 
                     onClick={() => setActiveTab('speed')}
                     className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'speed' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-100'}`}
                  >
                     Operational Speed
                  </button>
               </div>

               <div className="bg-white rounded-[2rem] p-8 md:p-12 border border-slate-100 min-h-[400px] flex items-center">
                  {activeTab === 'cost' && (
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full animate-fade-in">
                        <div>
                           <h3 className="text-2xl font-bold text-slate-900 mb-4">The Arbitrage Advantage</h3>
                           <p className="text-slate-600 mb-8 leading-relaxed">
                              While Western labor markets face inflation, the CCMS model locks in fixed-cost efficiencies without compromising quality.
                           </p>
                           <ul className="space-y-3">
                              <li className="flex items-center text-slate-700"><ArrowRight size={16} className="text-green-500 mr-2"/> 60% Reduction in OpEx</li>
                              <li className="flex items-center text-slate-700"><ArrowRight size={16} className="text-green-500 mr-2"/> Zero Overhead (Office/Tech)</li>
                              <li className="flex items-center text-slate-700"><ArrowRight size={16} className="text-green-500 mr-2"/> Predictable Monthly Billing</li>
                           </ul>
                        </div>
                        <div className="bg-slate-50 rounded-2xl p-8 flex items-end justify-center space-x-8 h-64">
                            <div className="w-24 flex flex-col items-center group">
                               <div className="text-slate-500 text-xs font-bold mb-2 opacity-0 group-hover:opacity-100 transition-opacity">$65k</div>
                               <div className="w-full bg-slate-300 rounded-t-lg h-48 relative group-hover:bg-slate-400 transition-colors"></div>
                               <div className="mt-3 text-sm font-bold text-slate-500">In-House</div>
                            </div>
                            <div className="w-24 flex flex-col items-center group">
                               <div className="text-green-600 text-xs font-bold mb-2 opacity-0 group-hover:opacity-100 transition-opacity">$28k</div>
                               <div className="w-full bg-green-500 rounded-t-lg h-20 relative shadow-[0_0_20px_rgba(34,197,94,0.4)] group-hover:bg-green-400 transition-colors"></div>
                               <div className="mt-3 text-sm font-bold text-green-600">CCMS</div>
                            </div>
                        </div>
                     </div>
                  )}

                  {activeTab === 'retention' && (
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full animate-fade-in">
                        <div>
                           <h3 className="text-2xl font-bold text-slate-900 mb-4">Continuity is Capital</h3>
                           <p className="text-slate-600 mb-8 leading-relaxed">
                              High churn kills momentum. Our human-centric culture results in industry-leading retention rates, ensuring your institutional knowledge stays safe.
                           </p>
                           <ul className="space-y-3">
                              <li className="flex items-center text-slate-700"><ArrowRight size={16} className="text-blue-500 mr-2"/> 96% Annual Retention</li>
                              <li className="flex items-center text-slate-700"><ArrowRight size={16} className="text-blue-500 mr-2"/> Avg Tenure: 3.5 Years</li>
                              <li className="flex items-center text-slate-700"><ArrowRight size={16} className="text-blue-500 mr-2"/> Career Mapping Programs</li>
                           </ul>
                        </div>
                        <div className="flex items-center justify-center">
                            <div className="relative w-48 h-48">
                               <svg className="w-full h-full transform -rotate-90">
                                  <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" />
                                  <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray="552" strokeDashoffset="22" className="text-blue-600" />
                               </svg>
                               <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                                  <div className="text-4xl font-bold text-slate-900">96%</div>
                                  <div className="text-xs text-slate-500 uppercase tracking-wider">Retention</div>
                               </div>
                            </div>
                        </div>
                     </div>
                  )}

                  {activeTab === 'speed' && (
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full animate-fade-in">
                        <div>
                           <h3 className="text-2xl font-bold text-slate-900 mb-4">Velocity of Deployment</h3>
                           <p className="text-slate-600 mb-8 leading-relaxed">
                              Traditional hiring takes 45+ days. We deploy pre-vetted, infrastructure-ready teams in under two weeks.
                           </p>
                           <ul className="space-y-3">
                              <li className="flex items-center text-slate-700"><ArrowRight size={16} className="text-orange-500 mr-2"/> 14-Day Launch Cycle</li>
                              <li className="flex items-center text-slate-700"><ArrowRight size={16} className="text-orange-500 mr-2"/> Pre-Configured Tech Stack</li>
                              <li className="flex items-center text-slate-700"><ArrowRight size={16} className="text-orange-500 mr-2"/> Immediate Scalability</li>
                           </ul>
                        </div>
                        <div className="bg-slate-50 rounded-2xl p-8">
                           <div className="space-y-6">
                              <div>
                                 <div className="flex justify-between text-xs font-bold uppercase text-slate-400 mb-2">
                                    <span>Traditional Hiring</span>
                                    <span>60 Days</span>
                                 </div>
                                 <div className="w-full bg-slate-200 h-3 rounded-full">
                                    <div className="w-full h-full bg-slate-400 rounded-full"></div>
                                 </div>
                              </div>
                              <div>
                                 <div className="flex justify-between text-xs font-bold uppercase text-orange-600 mb-2">
                                    <span>CCMS Mobilization</span>
                                    <span>14 Days</span>
                                 </div>
                                 <div className="w-full bg-slate-200 h-3 rounded-full">
                                    <div className="w-[23%] h-full bg-orange-500 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.5)]"></div>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  )}
               </div>
            </div>
         </div>
      </section>

      {/* 5. THE KNOWLEDGE LIBRARY (Bento Grid) */}
      <section className="py-24 bg-[#0f172a] text-white">
         <div className="container mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
               <div>
                  <h2 className="text-3xl font-bold mb-2">Intelligence Vault</h2>
                  <p className="text-slate-400">Curated insights for the modern operational leader.</p>
               </div>
               <div className="flex gap-2 mt-4 md:mt-0">
                  <Button size="sm" variant="glass" className="rounded-full text-xs">Strategy</Button>
                  <Button size="sm" variant="glass" className="rounded-full text-xs">Technology</Button>
                  <Button size="sm" variant="glass" className="rounded-full text-xs">Case Studies</Button>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {/* Card 1 (Large) */}
               <div className="md:col-span-2 bg-white/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-all cursor-pointer group reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-100">
                  <div className="flex items-start justify-between mb-32">
                     <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold uppercase rounded-full">Case Study</span>
                     <ArrowRight className="text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </div>
                  <div>
                     <h3 className="text-2xl font-bold mb-3 group-hover:text-green-400 transition-colors">Scaling FinTech Operations: A 300% Growth Story</h3>
                     <p className="text-slate-400 line-clamp-2">
                        How a London-based NeoBank leveraged CCMS to handle customer support surges during their Series B expansion phase.
                     </p>
                  </div>
               </div>

               {/* Card 2 (Tall) */}
               <div className="md:row-span-2 bg-white/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-all cursor-pointer group flex flex-col justify-between reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-200">
                  <div>
                     <span className="px-3 py-1 bg-purple-500/20 text-purple-400 text-xs font-bold uppercase rounded-full mb-8 inline-block">Deep Dive</span>
                     <div className="w-16 h-16 bg-purple-900/30 rounded-2xl flex items-center justify-center mb-6 text-purple-400">
                        <BrainCircuit size={32} />
                     </div>
                     <h3 className="text-2xl font-bold mb-4 group-hover:text-purple-400 transition-colors">The AI Augmentation Playbook</h3>
                     <p className="text-slate-400 text-sm leading-relaxed">
                        Why replacing humans with AI is a mistake. Learn how to build "Centaur Teams" — human experts leveraged by machine intelligence.
                     </p>
                  </div>
                  <div className="mt-8">
                     <div className="flex items-center text-xs text-slate-500 mb-2">
                        <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span> Reading time: 12 min
                     </div>
                  </div>
               </div>

               {/* Card 3 */}
               <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-all cursor-pointer group reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-300">
                  <div className="flex items-start justify-between mb-12">
                     <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-xs font-bold uppercase rounded-full">Market Data</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">2024 Salary Benchmarks</h3>
                  <p className="text-slate-400 text-sm">Detailed breakdown of IT and Admin roles in South Asia.</p>
               </div>

               {/* Card 4 */}
               <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-all cursor-pointer group reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-400">
                  <div className="flex items-start justify-between mb-12">
                     <span className="px-3 py-1 bg-orange-500/20 text-orange-400 text-xs font-bold uppercase rounded-full">Compliance</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-orange-400 transition-colors">GDPR for Remote Teams</h3>
                  <p className="text-slate-400 text-sm">The checklist for maintaining data sovereignty offshore.</p>
               </div>
            </div>
         </div>
      </section>

      {/* 6. C-SUITE BRIEFINGS (Video Section) */}
      <section className="py-24 bg-white">
         <div className="container mx-auto px-6 lg:px-12">
            <div className="flex items-center space-x-2 mb-8 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
               <MonitorPlay className="text-red-600" size={24} />
               <h2 className="text-3xl font-bold text-slate-900">C-Suite Briefings</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {/* Video Card 1 */}
               <div className="group cursor-pointer reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-100">
                  <div className="relative rounded-2xl overflow-hidden mb-4 shadow-lg">
                     <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=2670&auto=format&fit=crop" className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105" alt="Webinar"/>
                     <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                           <PlayCircle className="text-white fill-white/20" size={32} />
                        </div>
                     </div>
                     <div className="absolute bottom-4 right-4 bg-black/70 px-2 py-1 rounded text-xs text-white font-mono">45:20</div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">Building Resilient Supply Chains with BPO</h3>
                  <p className="text-slate-500 text-sm mt-2">Webinar • Featuring COO of LogisticsOne</p>
               </div>

               {/* Video Card 2 */}
               <div className="group cursor-pointer reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-200">
                  <div className="relative rounded-2xl overflow-hidden mb-4 shadow-lg">
                     <img src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2670&auto=format&fit=crop" className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105" alt="Webinar"/>
                     <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                           <PlayCircle className="text-white fill-white/20" size={32} />
                        </div>
                     </div>
                     <div className="absolute bottom-4 right-4 bg-black/70 px-2 py-1 rounded text-xs text-white font-mono">32:15</div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">The Future of Work: Hybrid Models</h3>
                  <p className="text-slate-500 text-sm mt-2">Fireside Chat • Dr. S. Perera</p>
               </div>
            </div>
         </div>
      </section>

      {/* 7. NEWSLETTER CTA */}
      <section className="py-32 bg-slate-50 border-t border-slate-200">
         <div className="container mx-auto px-6 text-center max-w-2xl">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8">
               <Mic size={32} />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Join the Inner Circle</h2>
            <p className="text-slate-500 mb-10 text-lg">
               Get exclusive market data, whitepapers, and invite-only webinar access delivered to your inbox. No spam, just strategy.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4">
               <input 
                  type="email" 
                  placeholder="Enter your work email" 
                  className="flex-grow px-6 py-4 rounded-full border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
               />
               <Button size="xl" className="rounded-full px-10">Subscribe</Button>
            </form>
            <p className="text-xs text-slate-400 mt-4">
               By subscribing, you agree to our Privacy Policy. Unsubscribe at any time.
            </p>
         </div>
      </section>
    </Layout>
  );
};