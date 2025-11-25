import React, { useEffect, useRef } from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { 
  Activity, Stethoscope, FileHeart, ShieldCheck, 
  Users, TrendingUp, Search, Database, 
  Globe, Clock, BarChart3, CheckCircle2,
  Building2, Zap, ArrowRight, Lock
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

export const Industries: React.FC = () => {
  // Scroll Reveal Observer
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
      {/* 1. HERO SECTION (Dark) */}
      <section className="bg-[#020617] pt-40 pb-32 text-white relative overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 z-0">
           <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3"></div>
           <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4"></div>
           {/* Grid Pattern */}
           <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        </div>

        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
           <div className="inline-flex items-center space-x-2 mb-8 animate-[fadeIn_1s_ease-out]">
            <span className="px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-bold tracking-widest uppercase">
              Vertical Expertise
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-[1.1] animate-[fadeIn_1.2s_ease-out]">
            Deep Domain Precision. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              Sector Specific.
            </span>
          </h1>
          
          <p className="text-xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed font-light animate-[fadeIn_1.4s_ease-out]">
            Generic outsourcing fails at the enterprise level. We engineer industry-specific operational architectures compliant with HIPAA, GDPR, and ISO standards.
          </p>

          <div className="flex flex-wrap justify-center gap-4 animate-[fadeIn_1.6s_ease-out]">
             <SectorBadge icon={Stethoscope} label="Healthcare" />
             <SectorBadge icon={Users} label="Global RPO" />
             <SectorBadge icon={ShieldCheck} label="Insurance" />
             <SectorBadge icon={Globe} label="Logistics" />
          </div>
        </div>
      </section>

      {/* 2. SECTOR: HEALTHCARE & RCM */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             
             {/* Content Side */}
             <div className="reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
                <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 mb-8 border border-teal-100">
                   <Activity size={32} />
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">Healthcare & RCM</h2>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                   In an industry defined by razor-thin margins and regulatory scrutiny, our Revenue Cycle Management (RCM) units operate as financial safeguards. We reduce friction between care delivery and reimbursement.
                </p>
                
                <div className="space-y-6">
                   <StatRow 
                      label="Clean Claims Rate (First Pass)" 
                      value="98.5%" 
                      desc="Industry average sits at ~90%. We recover the difference."
                   />
                   <StatRow 
                      label="A/R Days Reduction" 
                      value="32%" 
                      desc="Accelerating cash flow velocity for private practices."
                   />
                   <StatRow 
                      label="Chart Accuracy" 
                      value="99.9%" 
                      desc="ISO 9001 certified auditing protocols."
                   />
                </div>

                <div className="mt-10 flex items-center space-x-4 text-sm font-semibold text-slate-500">
                   <span className="flex items-center"><Lock size={14} className="mr-1 text-teal-500"/> HIPAA Compliant</span>
                   <span className="flex items-center"><CheckCircle2 size={14} className="mr-1 text-teal-500"/> SOC 2 Type II</span>
                </div>
             </div>

             {/* Visual Side (Bento) */}
             <div className="grid grid-cols-2 gap-4 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-200">
                <div className="col-span-2 bg-slate-50 rounded-3xl p-8 border border-slate-100">
                   <h3 className="font-bold text-slate-900 mb-2">Denial Management Engine</h3>
                   <div className="w-full bg-slate-200 rounded-full h-2 mb-4">
                      <div className="bg-teal-500 h-2 rounded-full w-[85%]"></div>
                   </div>
                   <p className="text-sm text-slate-500">
                      Our proactive denial teams recover <span className="text-slate-900 font-bold">$12M+ annually</span> for clients by addressing coding errors before submission.
                   </p>
                </div>
                <div className="bg-teal-50 rounded-3xl p-6 border border-teal-100 flex flex-col justify-center items-center text-center">
                   <FileHeart size={32} className="text-teal-600 mb-3" />
                   <span className="text-2xl font-bold text-slate-900">24/7</span>
                   <span className="text-xs text-slate-500 uppercase tracking-wide">Coding Coverage</span>
                </div>
                <div className="bg-slate-900 rounded-3xl p-6 flex flex-col justify-center items-center text-center text-white">
                   <Database size={32} className="text-blue-400 mb-3" />
                   <span className="text-2xl font-bold">10+</span>
                   <span className="text-xs text-slate-400 uppercase tracking-wide">EHR Systems</span>
                </div>
             </div>

          </div>
        </div>
      </section>

      {/* 3. SECTOR: RECRUITMENT (RPO) */}
      <section className="py-24 bg-slate-50 relative border-y border-slate-200">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center lg:flex-row-reverse">
             
             {/* Visual Side (Image/Graphic) */}
             <div className="order-2 lg:order-1 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                   <img 
                      src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2664&auto=format&fit=crop" 
                      alt="RPO Team" 
                      className="w-full h-full object-cover"
                   />
                   <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md p-6 m-4 rounded-2xl border border-white/50">
                      <div className="flex justify-between items-end">
                         <div>
                            <p className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Active Pipeline</p>
                            <p className="text-3xl font-bold text-slate-900">45,000+</p>
                         </div>
                         <div className="text-right">
                             <p className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Avg Time-to-Fill</p>
                             <p className="text-3xl font-bold text-blue-600">14 Days</p>
                         </div>
                      </div>
                   </div>
                </div>
             </div>

             {/* Content Side */}
             <div className="order-1 lg:order-2 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-200">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-8 border border-blue-100">
                   <Users size={32} />
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">Recruitment (RPO)</h2>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                   For agencies and scaling enterprises, the cost of an empty seat is exponential. Our RPO division functions as a high-velocity extension of your internal HR, handling sourcing, screening, and onboarding.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                   <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-300 transition-colors">
                      <Search className="text-blue-500 mb-3" />
                      <h4 className="font-bold text-slate-900">Sourcing</h4>
                      <p className="text-sm text-slate-500 mt-2">24/7 candidate generation across LinkedIn Recruiter, Indeed, and Monster.</p>
                   </div>
                   <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-300 transition-colors">
                      <TrendingUp className="text-green-500 mb-3" />
                      <h4 className="font-bold text-slate-900">Cost Efficacy</h4>
                      <p className="text-sm text-slate-500 mt-2">Reduce cost-per-hire by up to 40% compared to onshore models.</p>
                   </div>
                </div>

                <NavLink to="/contact">
                   <Button variant="primary" className="rounded-full">Analyze Your Hiring Costs</Button>
                </NavLink>
             </div>

          </div>
        </div>
      </section>

      {/* 4. SECTOR: INSURANCE */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
             
             {/* Header */}
             <div className="lg:col-span-4 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
                <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-8 border border-indigo-100">
                   <ShieldCheck size={32} />
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">Insurance BPO</h2>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                   From First Notice of Loss (FNOL) to policy administration, we streamline the insurance lifecycle, allowing carriers to focus on risk assessment and growth.
                </p>
                <ul className="space-y-4">
                   <li className="flex items-center text-slate-700">
                      <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center mr-3 text-indigo-600"><CheckCircle2 size={14}/></div>
                      Claims Processing & Adjudication
                   </li>
                   <li className="flex items-center text-slate-700">
                      <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center mr-3 text-indigo-600"><CheckCircle2 size={14}/></div>
                      Policy Issuance & Renewals
                   </li>
                   <li className="flex items-center text-slate-700">
                      <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center mr-3 text-indigo-600"><CheckCircle2 size={14}/></div>
                      Premium Audits
                   </li>
                </ul>
             </div>

             {/* Stats Grid */}
             <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-200">
                <div className="bg-[#0f172a] rounded-[2rem] p-10 text-white flex flex-col justify-between relative overflow-hidden group">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
                   <div>
                      <h3 className="text-5xl font-bold mb-2 text-indigo-400">50k+</h3>
                      <p className="text-lg text-slate-300">Claims Processed Annually</p>
                   </div>
                   <div className="mt-8 pt-8 border-t border-white/10">
                      <p className="text-sm text-slate-400">Accuracy rate maintained consistently above 99% across all policy types.</p>
                   </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-[2rem] p-10 shadow-lg shadow-slate-200/50 flex flex-col justify-between">
                   <div>
                      <h3 className="text-5xl font-bold mb-2 text-slate-900">35%</h3>
                      <p className="text-lg text-slate-500">Reduction in Processing Time</p>
                   </div>
                   <div className="mt-8 flex items-center space-x-2 text-green-600 font-semibold bg-green-50 w-fit px-4 py-2 rounded-full">
                      <Zap size={16} fill="currentColor" />
                      <span>Accelerated Settlements</span>
                   </div>
                </div>
             </div>

          </div>
        </div>
      </section>

       {/* 5. UNIVERSAL METRICS (CTA) */}
       <section className="py-32 bg-[#111] text-white text-center">
          <div className="container mx-auto px-6">
             <h2 className="text-3xl md:text-5xl font-bold mb-16 tracking-tight">The CCMS Performance Standard</h2>
             
             <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20 divide-x divide-white/10">
                <div className="px-4">
                   <div className="text-4xl font-bold text-blue-400 mb-2">96%</div>
                   <div className="text-sm text-slate-400 uppercase tracking-widest">Client Retention</div>
                </div>
                <div className="px-4">
                   <div className="text-4xl font-bold text-purple-400 mb-2">&lt; 3%</div>
                   <div className="text-sm text-slate-400 uppercase tracking-widest">Staff Attrition</div>
                </div>
                <div className="px-4">
                   <div className="text-4xl font-bold text-green-400 mb-2">24/7</div>
                   <div className="text-sm text-slate-400 uppercase tracking-widest">Operational Uptime</div>
                </div>
                <div className="px-4">
                   <div className="text-4xl font-bold text-orange-400 mb-2">ISO</div>
                   <div className="text-sm text-slate-400 uppercase tracking-widest">Certified Security</div>
                </div>
             </div>

             <div className="bg-white/5 border border-white/10 rounded-3xl p-12 max-w-4xl mx-auto backdrop-blur-sm">
                <h3 className="text-2xl font-bold mb-6">Ready to scale your sector operations?</h3>
                <p className="text-slate-400 mb-8 max-w-xl mx-auto">
                   Book a consultation with our industry specialists to audit your current workflow and identify efficiency gaps.
                </p>
                <NavLink to="/contact">
                   <Button size="xl" className="bg-white text-black hover:bg-slate-200 rounded-full px-12">
                      Schedule Audit
                   </Button>
                </NavLink>
             </div>
          </div>
       </section>

    </Layout>
  );
};

const SectorBadge: React.FC<{ icon: React.ElementType, label: string }> = ({ icon: Icon, label }) => (
   <div className="flex items-center space-x-2 bg-white/5 border border-white/10 px-6 py-3 rounded-full hover:bg-white/10 transition-colors cursor-default">
      <Icon size={18} className="text-blue-400" />
      <span className="text-sm font-medium text-slate-200">{label}</span>
   </div>
);

const StatRow: React.FC<{ label: string, value: string, desc: string }> = ({ label, value, desc }) => (
   <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 mb-4 last:border-0 last:mb-0 last:pb-0 group">
      <div>
         <div className="text-slate-900 font-bold text-lg mb-1">{label}</div>
         <div className="text-slate-500 text-xs sm:max-w-xs">{desc}</div>
      </div>
      <div className="text-3xl font-bold text-teal-600 mt-2 sm:mt-0 group-hover:scale-105 transition-transform">{value}</div>
   </div>
);