import React, { useState, useEffect, useRef } from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { 
  Mail, Phone, MapPin, Send, Globe, Clock, 
  ShieldCheck, CheckCircle2, ArrowRight, MessageSquare, 
  Building2, Users, Zap, Calendar 
} from 'lucide-react';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => setSubmitted(true), 1500);
  };

  return (
    <Layout>
      {/* 1. HERO SECTION (Dark Mode) */}
      <section className="bg-[#020617] pt-40 pb-32 relative overflow-hidden text-white">
        <div className="absolute inset-0 z-0">
           <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3"></div>
           <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4"></div>
           <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        </div>

        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
           <div className="inline-flex items-center space-x-2 mb-8 animate-[fadeIn_1s_ease-out]">
            <span className="px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-bold tracking-widest uppercase flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></span>
              Systems Operational
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-[1.1] animate-[fadeIn_1.2s_ease-out]">
            Architect Your <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              Operational Model.
            </span>
          </h1>
          
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-light animate-[fadeIn_1.4s_ease-out] mb-12">
            Connect with our solution architects to build a bespoke offshore engine. We analyze your workflow, define the tech stack, and deploy elite talent in 14 days.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto border-t border-white/10 pt-10 animate-[fadeIn_1.6s_ease-out]">
             <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">14 Days</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">Avg. Deployment</div>
             </div>
             <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">ISO 27001</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">Security Standard</div>
             </div>
             <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">24/7/365</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">Global Coverage</div>
             </div>
             <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">100%</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">SLA Adherence</div>
             </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN INTERACTION LAYER */}
      <section className="bg-slate-50 py-24 -mt-20 relative z-20">
         <div className="container mx-auto px-6 lg:px-12">
            <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200 overflow-hidden flex flex-col lg:flex-row border border-slate-100 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
               
               {/* Left: Operational Context (Dark Sidebar) */}
               <div className="lg:w-1/3 bg-[#0B1120] text-white p-10 lg:p-14 relative overflow-hidden flex flex-col justify-between">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-20"></div>
                  
                  <div className="relative z-10">
                     <h3 className="text-2xl font-bold mb-2">Operational Readiness</h3>
                     <p className="text-slate-400 text-sm mb-10">Current infrastructure status.</p>

                     <div className="space-y-8">
                        <div>
                           <div className="flex justify-between items-center mb-2">
                              <span className="text-sm font-bold text-slate-300">Talent Pool Availability</span>
                              <span className="text-green-400 text-xs font-bold bg-green-400/10 px-2 py-0.5 rounded">High</span>
                           </div>
                           <div className="w-full bg-slate-800 h-1.5 rounded-full">
                              <div className="bg-green-500 h-1.5 rounded-full w-[85%]"></div>
                           </div>
                        </div>

                        <div>
                           <div className="flex justify-between items-center mb-2">
                              <span className="text-sm font-bold text-slate-300">Compliance Frameworks</span>
                              <span className="text-blue-400 text-xs font-bold bg-blue-400/10 px-2 py-0.5 rounded">Active</span>
                           </div>
                           <div className="flex gap-2">
                              <span className="px-2 py-1 bg-slate-800 rounded text-xs text-slate-400 border border-slate-700">HIPAA</span>
                              <span className="px-2 py-1 bg-slate-800 rounded text-xs text-slate-400 border border-slate-700">GDPR</span>
                              <span className="px-2 py-1 bg-slate-800 rounded text-xs text-slate-400 border border-slate-700">SOC2</span>
                           </div>
                        </div>

                        <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                           <div className="flex items-start space-x-4">
                              <MapPin className="text-blue-400 mt-1" size={20} />
                              <div>
                                 <h4 className="font-bold text-white text-sm">Global HQ</h4>
                                 <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                                    Level 4, Innovation Tower,<br/>
                                    Kandy, Sri Lanka
                                 </p>
                              </div>
                           </div>
                           <div className="mt-6 pt-6 border-t border-white/10 flex items-start space-x-4">
                              <Mail className="text-blue-400 mt-1" size={20} />
                              <div>
                                 <h4 className="font-bold text-white text-sm">Strategic Inquiries</h4>
                                 <p className="text-slate-400 text-xs mt-1">
                                    info@ccmsltd.com
                                 </p>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="relative z-10 mt-12">
                     <p className="text-xs text-slate-500">
                        *Responses typically within 2 hours during business days.
                     </p>
                  </div>
               </div>

               {/* Right: Consultation Form */}
               <div className="lg:w-2/3 p-10 lg:p-14">
                  {submitted ? (
                     <div className="h-full flex flex-col items-center justify-center text-center min-h-[400px]">
                        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-600 mb-6 animate-[scaleIn_0.5s_ease-out]">
                           <CheckCircle2 size={40} />
                        </div>
                        <h3 className="text-3xl font-bold text-slate-900 mb-4">Request Received</h3>
                        <p className="text-slate-500 max-w-md mx-auto mb-8 text-lg">
                           Your strategic profile has been logged. A Solution Architect will contact you shortly to schedule your discovery session.
                        </p>
                        <Button onClick={() => setSubmitted(false)} variant="outline" className="rounded-full">
                           Submit Another Inquiry
                        </Button>
                     </div>
                  ) : (
                     <div className="h-full">
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">Schedule Discovery Session</h3>
                        <p className="text-slate-500 mb-10">Tell us about your operational goals.</p>
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div className="group">
                                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 group-focus-within:text-blue-600 transition-colors">First Name</label>
                                 <input type="text" required className="w-full bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all font-medium text-slate-900 placeholder:text-slate-400" placeholder="Jane" />
                              </div>
                              <div className="group">
                                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 group-focus-within:text-blue-600 transition-colors">Last Name</label>
                                 <input type="text" required className="w-full bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all font-medium text-slate-900 placeholder:text-slate-400" placeholder="Doe" />
                              </div>
                           </div>

                           <div className="group">
                              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 group-focus-within:text-blue-600 transition-colors">Work Email</label>
                              <input type="email" required className="w-full bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all font-medium text-slate-900 placeholder:text-slate-400" placeholder="jane@enterprise.com" />
                           </div>

                           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div className="group">
                                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 group-focus-within:text-blue-600 transition-colors">Solution Vertical</label>
                                 <select className="w-full bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all font-medium text-slate-900">
                                    <option>Strategic RPO (Recruitment)</option>
                                    <option>Healthcare RCM</option>
                                    <option>Insurance BPO</option>
                                    <option>Digital Acceleration</option>
                                    <option>IT & Development</option>
                                    <option>General Inquiry</option>
                                 </select>
                              </div>
                              <div className="group">
                                 <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 group-focus-within:text-blue-600 transition-colors">Team Scale</label>
                                 <select className="w-full bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all font-medium text-slate-900">
                                    <option>1 - 5 Specialists</option>
                                    <option>5 - 20 Specialists</option>
                                    <option>20 - 50 Specialists</option>
                                    <option>50+ Enterprise Unit</option>
                                 </select>
                              </div>
                           </div>

                           <div className="group">
                              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 group-focus-within:text-blue-600 transition-colors">Strategic Objectives</label>
                              <textarea rows={4} className="w-full bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all font-medium text-slate-900 placeholder:text-slate-400 resize-none" placeholder="Briefly describe your operational bottlenecks and goals..."></textarea>
                           </div>

                           <div className="pt-4">
                              <Button type="submit" size="xl" className="w-full rounded-full shadow-lg shadow-blue-200 bg-slate-900 text-white hover:bg-blue-600">
                                 Initiate Consultation <ArrowRight size={18} className="ml-2"/>
                              </Button>
                           </div>
                        </form>
                     </div>
                  )}
               </div>
            </div>
         </div>
      </section>

      {/* 3. GLOBAL COMMAND GRID */}
      <section className="py-24 bg-white border-t border-slate-100">
         <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
               <h2 className="text-3xl font-bold text-slate-900 mb-4">Regional Command Hubs</h2>
               <p className="text-slate-500">
                  Strategic locations providing 24-hour operational overlap with major global markets.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {/* Location 1 */}
               <div className="bg-white border border-slate-200 rounded-[2rem] p-8 hover:shadow-xl transition-all duration-300 group cursor-default reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-100">
                  <div className="flex justify-between items-start mb-8">
                     <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                        <Globe size={24} />
                     </div>
                     <span className="flex items-center text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse mr-2"></span> Active
                     </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">London, UK</h3>
                  <p className="text-sm text-slate-500 mb-6">Client Relations & Sales</p>
                  <div className="space-y-3 pt-6 border-t border-slate-100">
                     <div className="flex items-center text-sm text-slate-600">
                        <Clock size={16} className="text-slate-400 mr-3"/> 09:00 - 18:00 GMT
                     </div>
                     <div className="flex items-center text-sm text-slate-600">
                        <Phone size={16} className="text-slate-400 mr-3"/> +44 (0) 20 7123 4567
                     </div>
                  </div>
               </div>

               {/* Location 2 */}
               <div className="bg-slate-900 text-white rounded-[2rem] p-8 shadow-2xl shadow-blue-900/20 group cursor-default transform scale-105 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-200">
                   <div className="flex justify-between items-start mb-8">
                     <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-blue-400">
                        <Building2 size={24} />
                     </div>
                     <span className="flex items-center text-xs font-bold text-blue-300 bg-blue-500/20 px-3 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse mr-2"></span> HQ
                     </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">Kandy, Sri Lanka</h3>
                  <p className="text-sm text-slate-400 mb-6">Global Operations Center</p>
                  <div className="space-y-3 pt-6 border-t border-white/10">
                     <div className="flex items-center text-sm text-slate-300">
                        <Clock size={16} className="text-slate-500 mr-3"/> 24/7 Operations
                     </div>
                     <div className="flex items-center text-sm text-slate-300">
                        <Users size={16} className="text-slate-500 mr-3"/> 350+ Specialists
                     </div>
                  </div>
               </div>

               {/* Location 3 */}
               <div className="bg-white border border-slate-200 rounded-[2rem] p-8 hover:shadow-xl transition-all duration-300 group cursor-default reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-300">
                   <div className="flex justify-between items-start mb-8">
                     <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600">
                        <Globe size={24} />
                     </div>
                     <span className="flex items-center text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 bg-slate-400 rounded-full mr-2"></span> Offline
                     </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">New York, USA</h3>
                  <p className="text-sm text-slate-500 mb-6">Strategic Partnership Hub</p>
                  <div className="space-y-3 pt-6 border-t border-slate-100">
                     <div className="flex items-center text-sm text-slate-600">
                        <Clock size={16} className="text-slate-400 mr-3"/> 09:00 - 17:00 EST
                     </div>
                     <div className="flex items-center text-sm text-slate-600">
                        <Phone size={16} className="text-slate-400 mr-3"/> +1 212 555 0123
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* 4. PRE-FLIGHT INTELLIGENCE (FAQ) */}
      <section className="py-24 bg-slate-50">
         <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
            <div className="text-center mb-16 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
               <h2 className="text-3xl font-bold text-slate-900 mb-4">Pre-Flight Intelligence</h2>
               <p className="text-slate-500">Common strategic questions regarding our engagement model.</p>
            </div>

            <div className="space-y-4">
               {[
                  { q: "What is the minimum seat requirement for engagement?", a: "We are designed for scale but start agile. Our minimum engagement is typically 1 full-time equivalent (FTE) specialist, allowing you to prove concept before scaling to an enterprise unit." },
                  { q: "How do you handle data security and compliance?", a: "We operate zero-trust environments. All operations are ISO 27001 certified, and our healthcare units are fully HIPAA compliant. Data sovereignty remains with the client." },
                  { q: "What is the typical mobilization timeline?", a: "For standard roles (RPO, Admin, Support), our 'Rapid Mobilization' protocol targets a 14-day go-live from contract signature. Specialized technical roles may require 3-4 weeks." },
                  { q: "Do I manage the team, or do you?", a: "We offer both Managed Services (we handle KPIs and day-to-day) and Staff Augmentation (you manage them directly) models. We recommend the model that fits your internal management bandwidth." }
               ].map((item, i) => (
                  <div key={i} className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-400 transition-colors reveal-on-scroll opacity-0 translate-y-10" style={{ transitionDelay: `${i * 100}ms` }}>
                     <h4 className="text-lg font-bold text-slate-900 mb-2 flex items-start">
                        <MessageSquare className="text-blue-500 mr-3 mt-1 flex-shrink-0" size={18} />
                        {item.q}
                     </h4>
                     <p className="text-slate-600 ml-8 text-sm leading-relaxed">{item.a}</p>
                  </div>
               ))}
            </div>
         </div>
      </section>
    </Layout>
  );
};
