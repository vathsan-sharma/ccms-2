import React, { useEffect, useRef } from 'react';
import { Layout } from '../components/Layout';
import { 
  Users, Shield, Megaphone, UserPlus, FileText, 
  Banknote, Code2, CheckCircle2, ArrowRight, 
  BarChart3, Clock, Zap, Globe, Server, Database,
  TrendingUp, Lock, ShieldCheck
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { Button } from '../components/Button';

const servicesList = [
  {
    id: 'rpo',
    title: 'Strategic Talent Acquisition (RPO)',
    desc: 'Architecting end-to-end recruitment frameworks that adapt to your organizational velocity. We do not just fill seats; we build high-performance engines.',
    icon: Users,
    stats: [
      { label: 'Time-to-Fill', value: '-40%', color: 'text-blue-600', bg: 'bg-blue-50' },
      { label: 'Cost Savings', value: '50%', color: 'text-green-600', bg: 'bg-green-50' }
    ],
    features: ['Strategic sourcing pipelines', 'Rigorous CV validation', 'Interview cycle management', 'Onboarding integration'],
  },
  {
    id: 'rcm',
    title: 'Revenue Cycle Optimization (RCM)',
    desc: 'Financial lifecycle management designed to minimize latency and maximize provider reimbursement. We operate as a financial firewall against claim denials.',
    icon: Banknote,
    stats: [
      { label: 'First Pass Rate', value: '98%', color: 'text-teal-600', bg: 'bg-teal-50' },
      { label: 'A/R Days', value: '-30%', color: 'text-purple-600', bg: 'bg-purple-50' }
    ],
    features: ['Patient registration protocols', 'Precision medical coding (ICD-10)', 'Claims adjudication', 'Denial mitigation strategies'],
  },
  {
    id: 'insurance',
    title: 'Insurance Operations BPO',
    desc: 'Ensuring operational excellence and regulatory compliance for global carriers. From FNOL to policy renewal, we handle the administrative heavy lifting.',
    icon: Shield,
    stats: [
      { label: 'Processing Speed', value: '2x', color: 'text-indigo-600', bg: 'bg-indigo-50' },
      { label: 'Accuracy', value: '99.9%', color: 'text-blue-600', bg: 'bg-blue-50' }
    ],
    features: ['Claims processing & adjudication', 'Policy administration', 'Member support services', 'Underwriting assistance'],
  },
  {
    id: 'marketing',
    title: 'Digital Acceleration',
    desc: 'Deploying data-driven growth strategies to amplify brand authority. Our digital teams function as an extension of your growth department.',
    icon: Megaphone,
    stats: [
      { label: 'Lead Quality', value: '+35%', color: 'text-orange-600', bg: 'bg-orange-50' },
      { label: 'Traffic Growth', value: '150%', color: 'text-pink-600', bg: 'bg-pink-50' }
    ],
    features: ['Technical SEO audits', 'Social ecosystem management', 'Performance marketing (PPC)', 'Lead acquisition funnels'],
  },
  {
    id: 'candidates',
    title: 'Talent Reactivation',
    desc: 'Leveraging dormant assets through strategic outreach. We turn your existing database into a renewable source of candidates.',
    icon: UserPlus,
    stats: [
      { label: 'Database ROI', value: 'High', color: 'text-emerald-600', bg: 'bg-emerald-50' },
      { label: 'Re-engagement', value: '24/7', color: 'text-cyan-600', bg: 'bg-cyan-50' }
    ],
    features: ['Candidate re-engagement', 'Database revitalization', 'Outreach campaigns', 'Data enrichment'],
  },
  {
    id: 'it',
    title: 'Enterprise Infrastructure',
    desc: 'Robust technology solutions and custom software development to support business continuity and digital transformation.',
    icon: Code2,
    stats: [
      { label: 'Uptime', value: '99.99%', color: 'text-slate-800', bg: 'bg-slate-100' },
      { label: 'Resolution', value: '<15m', color: 'text-red-600', bg: 'bg-red-50' }
    ],
    features: ['Custom software engineering', 'Web architecture', '24/7 Technical support', 'Cloud infrastructure management'],
  },
];

const techStack = [
  "Salesforce", "Workday", "HubSpot", "Epic Systems", "Allscripts", 
  "Xero", "QuickBooks", "Tableau", "PowerBI", "Jira", "Asana", 
  "AWS", "Azure", "Google Cloud", "Zoho", "Zendesk"
];

export const Services: React.FC = () => {
  // Scroll Observer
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
      {/* 1. HERO SECTION */}
      <section className="relative pt-40 pb-20 bg-white overflow-hidden">
        {/* Subtle Grid Background */}
        <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(203,213,225,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(203,213,225,0.2)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-4xl">
             <div className="inline-flex items-center space-x-2 mb-6 animate-[fadeIn_0.8s_ease-out]">
                <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
                <span className="text-blue-600 font-bold uppercase tracking-widest text-xs">Operational Capabilities</span>
             </div>
             
             <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight leading-[1.05] mb-8 animate-[fadeIn_1s_ease-out]">
               Engineered for <br/>
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                 Enterprise Velocity.
               </span>
             </h1>
             
             <p className="text-xl text-slate-500 max-w-2xl leading-relaxed mb-10 animate-[fadeIn_1.2s_ease-out]">
               We don't just "outsource." We architect high-performance operational layers that integrate seamlessly with your existing infrastructure, driving measurable efficiency from Day 1.
             </p>

             {/* Hero Stats */}
             <div className="flex flex-wrap gap-8 animate-[fadeIn_1.4s_ease-out]">
                <div className="pr-8 border-r border-slate-200">
                   <div className="text-3xl font-bold text-slate-900">40%</div>
                   <div className="text-sm text-slate-500 font-medium uppercase tracking-wide">Avg Cost Reduction</div>
                </div>
                <div className="pr-8 border-r border-slate-200">
                   <div className="text-3xl font-bold text-slate-900">14 Days</div>
                   <div className="text-sm text-slate-500 font-medium uppercase tracking-wide">Rapid Mobilization</div>
                </div>
                <div>
                   <div className="text-3xl font-bold text-slate-900">100%</div>
                   <div className="text-sm text-slate-500 font-medium uppercase tracking-wide">SLA Compliance</div>
                </div>
             </div>
          </div>
        </div>

        {/* Abstract Deco */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-blue-50 rounded-full blur-[100px] opacity-50 z-0 pointer-events-none"></div>
      </section>

      {/* 2. TECH STACK MARQUEE */}
      <section className="py-8 bg-slate-50 border-y border-slate-200 overflow-hidden">
         <div className="container mx-auto px-6 mb-4 text-center">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Seamless Integration With Your Stack</p>
         </div>
         <div className="relative flex overflow-x-hidden group">
            <div className="animate-scroll whitespace-nowrap flex space-x-12 items-center">
               {techStack.map((tech, i) => (
                  <span key={i} className="text-xl font-bold text-slate-300 mx-4">{tech}</span>
               ))}
               {/* Duplicate for loop */}
               {techStack.map((tech, i) => (
                  <span key={`dup-${i}`} className="text-xl font-bold text-slate-300 mx-4">{tech}</span>
               ))}
            </div>
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-50 to-transparent"></div>
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-50 to-transparent"></div>
         </div>
      </section>

      {/* 3. CAPABILITIES DEEP DIVE (Sticky Layout) */}
      <div className="bg-[#fbfbfd] border-b border-slate-200">
        <div className="container mx-auto px-6 lg:px-12 py-32">
          <div className="lg:flex lg:gap-24">
            
            {/* Sticky Header Section */}
            <div className="lg:w-1/3 mb-16 lg:mb-0">
               <div className="lg:sticky lg:top-32 lg:h-auto">
                 <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-[1.1]">
                   Modular Solutions. <br/>
                   <span className="text-slate-400">Total Scale.</span>
                 </h2>
                 <p className="text-lg text-slate-600 leading-relaxed mb-8">
                   Select individual capabilities to augment your team, or deploy full-stack operational units. Our model is elastic, allowing you to scale up or down based on market demand.
                 </p>
                 
                 <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-8">
                    <h4 className="font-bold text-slate-900 mb-4 flex items-center">
                       <ShieldCheck className="text-blue-600 mr-2" size={20}/> Enterprise Grade Security
                    </h4>
                    <ul className="space-y-3 text-sm text-slate-600">
                       <li className="flex items-center"><CheckCircle2 size={14} className="text-green-500 mr-2"/> ISO 27001 Certified</li>
                       <li className="flex items-center"><CheckCircle2 size={14} className="text-green-500 mr-2"/> HIPAA Compliant Environments</li>
                       <li className="flex items-center"><CheckCircle2 size={14} className="text-green-500 mr-2"/> GDPR Data Protocols</li>
                    </ul>
                 </div>

                 <div className="hidden lg:block">
                    <Button variant="primary" size="lg" className="rounded-full shadow-lg shadow-blue-200 w-full justify-between">
                       <span>Consult Solution Architect</span>
                       <ArrowRight size={18} />
                    </Button>
                 </div>
               </div>
            </div>

            {/* Scrollable Cards Section */}
            <div className="lg:w-2/3">
              <div className="grid grid-cols-1 gap-8 pb-20">
                {servicesList.map((service, idx) => (
                  <div 
                    key={service.id} 
                    className={`group rounded-[2.5rem] bg-white p-8 md:p-10 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 hover:border-blue-200 transition-all duration-500 border border-slate-100 flex flex-col relative overflow-hidden reveal-on-scroll opacity-0 translate-y-10`}
                    style={{ transitionDelay: `${idx * 100}ms` }}
                  >
                    
                    <div className="flex flex-col md:flex-row md:items-start justify-between mb-8">
                       <div>
                          {/* Icon */}
                          <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-900 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500 relative overflow-hidden border border-slate-100">
                             <service.icon size={28} strokeWidth={1.5} className="transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" />
                          </div>
                          <h3 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight group-hover:text-blue-600 transition-colors">{service.title}</h3>
                          <p className="text-slate-500 leading-relaxed text-[16px] max-w-xl">{service.desc}</p>
                       </div>

                       {/* Stats Badges */}
                       <div className="flex flex-row md:flex-col gap-3 mt-6 md:mt-0">
                          {service.stats.map((stat, i) => (
                             <div key={i} className={`px-4 py-3 rounded-2xl ${stat.bg} border border-slate-100 min-w-[120px] text-center md:text-right group-hover:scale-105 transition-transform duration-300 delay-100`}>
                                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                                <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">{stat.label}</div>
                             </div>
                          ))}
                       </div>
                    </div>
                    
                    <div className="mt-auto bg-slate-50 rounded-2xl p-6 border border-slate-100">
                       <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Core Deliverables</h4>
                       <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-4">
                          {service.features.map((f, i) => (
                             <li key={i} className="flex items-start text-sm text-slate-700 font-medium">
                                <CheckCircle2 size={16} className="text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                                <span className="leading-tight">{f}</span>
                             </li>
                          ))}
                       </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 4. ROI / METRICS COMPARISON */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
         {/* Background Glow */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none"></div>

         <div className="container mx-auto px-6 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-20 reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700">
               <h2 className="text-4xl font-bold mb-6">The Efficiency Delta</h2>
               <p className="text-slate-400 text-lg">
                  Comparing standard in-house operations vs. the CCMS optimized model.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {/* Card 1 */}
               <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-100">
                  <div className="flex items-center space-x-3 mb-6">
                     <TrendingUp className="text-green-400" />
                     <h3 className="text-xl font-bold">Cost Efficiency</h3>
                  </div>
                  <div className="space-y-6">
                     <div>
                        <div className="flex justify-between text-sm mb-2 text-slate-400">
                           <span>In-House (UK/US/AU)</span>
                           <span>$65k/yr</span>
                        </div>
                        <div className="w-full bg-white/10 h-2 rounded-full">
                           <div className="bg-slate-500 h-2 rounded-full w-full"></div>
                        </div>
                     </div>
                     <div>
                        <div className="flex justify-between text-sm mb-2 text-white font-bold">
                           <span>CCMS Model</span>
                           <span className="text-green-400">$28k/yr</span>
                        </div>
                        <div className="w-full bg-white/10 h-2 rounded-full">
                           <div className="bg-green-500 h-2 rounded-full w-[45%] shadow-[0_0_15px_rgba(34,197,94,0.5)]"></div>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Card 2 */}
               <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-200">
                  <div className="flex items-center space-x-3 mb-6">
                     <Clock className="text-blue-400" />
                     <h3 className="text-xl font-bold">Productivity Hours</h3>
                  </div>
                  <div className="space-y-6">
                     <div>
                        <div className="flex justify-between text-sm mb-2 text-slate-400">
                           <span>Standard (9-5)</span>
                           <span>40h/wk</span>
                        </div>
                        <div className="w-full bg-white/10 h-2 rounded-full">
                           <div className="bg-slate-500 h-2 rounded-full w-[30%]"></div>
                        </div>
                     </div>
                     <div>
                        <div className="flex justify-between text-sm mb-2 text-white font-bold">
                           <span>CCMS (Follow-the-Sun)</span>
                           <span className="text-blue-400">168h/wk</span>
                        </div>
                        <div className="w-full bg-white/10 h-2 rounded-full">
                           <div className="bg-blue-500 h-2 rounded-full w-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Card 3 */}
               <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md reveal-on-scroll opacity-0 translate-y-10 transition-all duration-700 delay-300">
                  <div className="flex items-center space-x-3 mb-6">
                     <Zap className="text-orange-400" />
                     <h3 className="text-xl font-bold">Deployment Speed</h3>
                  </div>
                   <div className="space-y-6">
                     <div>
                        <div className="flex justify-between text-sm mb-2 text-slate-400">
                           <span>Internal Hiring</span>
                           <span>45-60 Days</span>
                        </div>
                        <div className="w-full bg-white/10 h-2 rounded-full">
                           <div className="bg-slate-500 h-2 rounded-full w-full"></div>
                        </div>
                     </div>
                     <div>
                        <div className="flex justify-between text-sm mb-2 text-white font-bold">
                           <span>CCMS Deployment</span>
                           <span className="text-orange-400">14 Days</span>
                        </div>
                        <div className="w-full bg-white/10 h-2 rounded-full">
                           <div className="bg-orange-500 h-2 rounded-full w-[25%] shadow-[0_0_15px_rgba(249,115,22,0.5)]"></div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* 5. CTA Footer */}
      <div className="bg-white py-32 text-center">
        <div className="container mx-auto px-6">
           <h2 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">Need a bespoke configuration?</h2>
           <p className="text-slate-500 mb-10 max-w-xl mx-auto text-lg">
             Our strategists can build a custom operational model tailored to your specific enterprise requirements.
           </p>
           <NavLink to="/contact">
             <Button variant="primary" size="xl" className="rounded-full px-10 shadow-xl shadow-blue-100">
                Contact Solutions Team
             </Button>
           </NavLink>
        </div>
      </div>
    </Layout>
  );
};