import React, { useEffect, useRef } from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { 
  Briefcase, TrendingUp, Users, Heart, ArrowRight, 
  CheckCircle2, MapPin, Clock, Zap, Star, 
  Coffee, Globe, Rocket, Target, Award
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

export const Careers: React.FC = () => {
  // Scroll Animation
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

  return (
    <Layout>
      {/* 1. HERO SECTION (Dark & Immersive) */}
      <section className="bg-[#020617] pt-40 pb-32 relative overflow-hidden text-white">
         {/* Abstract Background */}
         <div className="absolute inset-0 z-0">
             <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-900/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3"></div>
             <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4"></div>
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
         </div>

         <div className="container mx-auto px-6 relative z-10 text-center">
            <div className="inline-flex items-center space-x-2 mb-8 animate-[fadeIn_1s_ease-out]">
              <span className="px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-xs font-bold tracking-widest uppercase">
                Talent Acquisition
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-[1.1] animate-[fadeIn_1.2s_ease-out]">
              Build the <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                Extraordinary.
              </span>
            </h1>
            
            <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-light mb-12 animate-[fadeIn_1.4s_ease-out]">
              We don't offer "jobs". We offer trajectories. Join a league of 350+ specialists defining the future of global operations.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto border-t border-white/10 pt-12 animate-[fadeIn_1.6s_ease-out]">
               <div>
                  <div className="text-3xl font-bold text-white mb-1">96%</div>
                  <div className="text-xs text-slate-500 uppercase tracking-widest">Retention Rate</div>
               </div>
               <div>
                  <div className="text-3xl font-bold text-white mb-1">4.8/5</div>
                  <div className="text-xs text-slate-500 uppercase tracking-widest">Glassdoor Score</div>
               </div>
               <div>
                  <div className="text-3xl font-bold text-white mb-1">18mo</div>
                  <div className="text-xs text-slate-500 uppercase tracking-widest">Avg Promotion</div>
               </div>
               <div>
                  <div className="text-3xl font-bold text-white mb-1">Top 1%</div>
                  <div className="text-xs text-slate-500 uppercase tracking-widest">Talent Pool</div>
               </div>
            </div>
         </div>
      </section>

      {/* 2. CULTURE GRID (Bento Style) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
             <h2 className="text-4xl font-bold text-slate-900 mb-4">More Than A Desk</h2>
             <p className="text-lg text-slate-600 max-w-2xl mx-auto">
               A workspace designed for high-performance athletes of the corporate world.
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-auto md:h-[600px]">
             {/* Large Card 1 */}
             <div className="md:col-span-2 md:row-span-2 bg-slate-50 rounded-[2rem] p-8 relative overflow-hidden group border border-slate-100 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-100">
                <div className="absolute inset-0">
                   <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90" alt="Team Collaboration"/>
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent"></div>
                </div>
                <div className="absolute bottom-8 left-8 right-8 text-white">
                   <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                      <Users size={24}/>
                   </div>
                   <h3 className="text-2xl font-bold mb-2">Radical Collaboration</h3>
                   <p className="text-slate-300 text-sm">Flat hierarchies. Open doors. We believe the best ideas can come from anywhere, from the intern to the CEO.</p>
                </div>
             </div>

             {/* Card 2 */}
             <div className="md:col-span-2 bg-slate-900 rounded-[2rem] p-8 relative overflow-hidden group reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-200">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500 rounded-full blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <div className="relative z-10">
                   <div className="flex items-center justify-between mb-6">
                      <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-purple-400">
                         <Rocket size={20}/>
                      </div>
                      <span className="text-xs font-bold text-white bg-purple-600 px-3 py-1 rounded-full">Fast-Track</span>
                   </div>
                   <h3 className="text-xl font-bold text-white mb-2">Accelerated Growth</h3>
                   <p className="text-slate-400 text-sm">
                      70% of our leadership team started in entry-level roles. We promote from within, aggressively.
                   </p>
                </div>
             </div>

             {/* Card 3 */}
             <div className="bg-white border border-slate-200 rounded-[2rem] p-8 flex flex-col justify-between hover:shadow-xl transition-all duration-300 group reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-300">
                <div>
                   <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-orange-600 mb-4">
                      <Coffee size={20}/>
                   </div>
                   <h3 className="text-lg font-bold text-slate-900">Work-Life Balance</h3>
                </div>
                <p className="text-slate-500 text-sm mt-4">Hybrid options, wellness programs, and a culture that respects downtime.</p>
             </div>

             {/* Card 4 */}
             <div className="bg-white border border-slate-200 rounded-[2rem] p-8 flex flex-col justify-between hover:shadow-xl transition-all duration-300 group reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-400">
                <div>
                   <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center text-teal-600 mb-4">
                      <Globe size={20}/>
                   </div>
                   <h3 className="text-lg font-bold text-slate-900">Global Exposure</h3>
                </div>
                <p className="text-slate-500 text-sm mt-4">Work directly with Fortune 500 stakeholders in UK, US, and AU markets.</p>
             </div>
          </div>
        </div>
      </section>

      {/* 3. THE HIRING PATH */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
         <div className="container mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
               <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">The Selection Gauntlet</h2>
                  <p className="text-slate-600 max-w-xl">
                     We are selective because our clients are demanding. Here is how you join the ranks.
                  </p>
               </div>
               <Button variant="outline" className="hidden md:flex">View Application Tips</Button>
            </div>

            <div className="relative">
               {/* Connecting Line */}
               <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2 hidden md:block z-0"></div>
               
               <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                  {[
                     { num: '01', title: "Application", desc: "Submit your CV. Show us your impact, not just your duties." },
                     { num: '02', title: "Screening", desc: "Initial logic & language assessment. We test for agility." },
                     { num: '03', title: "Challenge", desc: "Role-specific practical task. Show us how you solve problems." },
                     { num: '04', title: "Offer", desc: "Welcome to the ecosystem. Onboarding begins Day 1." }
                  ].map((step, i) => (
                     <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:-translate-y-2 transition-transform duration-300 reveal-on-scroll opacity-0 translate-y-10" style={{ transitionDelay: `${i * 100}ms` }}>
                        <div className="w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold text-lg mb-6 shadow-lg shadow-blue-900/20">
                           {step.num}
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                        <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      {/* 4. OPEN POSITIONS (Mock Job Board) */}
      <section className="py-24 bg-white">
         <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
            <div className="text-center mb-16 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
               <div className="inline-flex items-center space-x-2 mb-4 bg-green-50 text-green-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span>Hiring Now</span>
               </div>
               <h2 className="text-4xl font-bold text-slate-900">Strategic Openings</h2>
            </div>

            <div className="space-y-4">
               {/* Job Item 1 */}
               <div className="group bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl hover:border-blue-500 hover:shadow-lg transition-all duration-300 cursor-pointer reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-100">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                     <div>
                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-1">Senior RPO Recruiter</h3>
                        <div className="flex items-center space-x-4 text-sm text-slate-500">
                           <span className="flex items-center"><MapPin size={14} className="mr-1"/> Kandy (Hybrid)</span>
                           <span className="flex items-center"><Clock size={14} className="mr-1"/> Full-Time</span>
                           <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded text-xs font-bold">UK Shift</span>
                        </div>
                     </div>
                     <div className="mt-4 sm:mt-0">
                        <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
                           <ArrowRight size={20}/>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Job Item 2 */}
               <div className="group bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl hover:border-blue-500 hover:shadow-lg transition-all duration-300 cursor-pointer reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                     <div>
                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-1">Medical Coding Specialist (CPC)</h3>
                        <div className="flex items-center space-x-4 text-sm text-slate-500">
                           <span className="flex items-center"><MapPin size={14} className="mr-1"/> Remote / On-site</span>
                           <span className="flex items-center"><Clock size={14} className="mr-1"/> Full-Time</span>
                           <span className="bg-purple-50 text-purple-600 px-2 py-0.5 rounded text-xs font-bold">US Shift</span>
                        </div>
                     </div>
                     <div className="mt-4 sm:mt-0">
                        <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
                           <ArrowRight size={20}/>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Job Item 3 */}
               <div className="group bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl hover:border-blue-500 hover:shadow-lg transition-all duration-300 cursor-pointer reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                     <div>
                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-1">Full Stack Developer (React/Node)</h3>
                        <div className="flex items-center space-x-4 text-sm text-slate-500">
                           <span className="flex items-center"><MapPin size={14} className="mr-1"/> Kandy HQ</span>
                           <span className="flex items-center"><Clock size={14} className="mr-1"/> Contract</span>
                           <span className="bg-orange-50 text-orange-600 px-2 py-0.5 rounded text-xs font-bold">Flexible</span>
                        </div>
                     </div>
                     <div className="mt-4 sm:mt-0">
                        <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
                           <ArrowRight size={20}/>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
            
            <div className="text-center mt-12">
               <p className="text-slate-500 mb-6">Don't see your role?</p>
               <NavLink to="/contact">
                  <Button variant="secondary" size="lg" className="rounded-full px-8">Send Spontaneous Application</Button>
               </NavLink>
            </div>
         </div>
      </section>
    </Layout>
  );
};