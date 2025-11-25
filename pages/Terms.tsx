import React, { useEffect } from 'react';
import { Layout } from '../components/Layout';
import { Scale, FileCheck, AlertTriangle, Gavel } from 'lucide-react';

export const Terms: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <div className="bg-slate-50 pt-40 pb-20">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center p-3 bg-white rounded-2xl shadow-sm mb-6">
              <Scale className="text-indigo-600" size={32} />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Terms of Service</h1>
            <p className="text-lg text-slate-500">
              Effective Date: January 1, 2024
            </p>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-200">
            <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
              <p className="lead text-xl text-slate-900 font-medium mb-8">
                Welcome to CCMS Ltd. By accessing our website or engaging our services, you agree to be bound by these Terms of Service. These terms govern the relationship between CCMS Ltd ("Provider") and you ("Client" or "User").
              </p>

              <div className="space-y-12">
                <section>
                  <h2 className="flex items-center text-2xl font-bold text-slate-900 mb-4">
                    <FileCheck className="mr-3 text-indigo-500" size={24}/> 1. Services & Engagement
                  </h2>
                  <p className="mb-4">
                    CCMS Ltd provides Business Process Outsourcing (BPO) services, including but not limited to Recruitment Process Outsourcing (RPO), Revenue Cycle Management (RCM), and IT support.
                  </p>
                  <ul className="list-disc pl-6 space-y-2 marker:text-indigo-500">
                    <li><strong>Service Agreements:</strong> Specific deliverables, SLAs, and pricing for BPO services are governed by separate Master Service Agreements (MSAs) and Statements of Work (SOWs). In the event of a conflict, the MSA/SOW shall prevail over these website terms.</li>
                    <li><strong>Eligibility:</strong> You represent that you have the authority to bind your organization to these terms.</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Intellectual Property</h2>
                  <p className="mb-4">
                    <strong>Our IP:</strong> All content on this website, including text, graphics, logos, and software, is the property of CCMS Ltd and protected by international copyright laws.
                  </p>
                  <p className="mb-4">
                    <strong>Client IP:</strong> We claim no ownership over data, proprietary processes, or intellectual property you provide to us for the purpose of service delivery. Strict confidentiality is maintained as per our NDA.
                  </p>
                </section>

                <section>
                  <h2 className="flex items-center text-2xl font-bold text-slate-900 mb-4">
                    <AlertTriangle className="mr-3 text-indigo-500" size={24}/> 3. Limitation of Liability
                  </h2>
                  <p className="mb-4">
                    To the maximum extent permitted by law, CCMS Ltd shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses, resulting from:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 marker:text-indigo-500">
                    <li>Your access to or use of or inability to access or use the website;</li>
                    <li>Any conduct or content of any third party on the services;</li>
                    <li>Unauthorized access, use, or alteration of your transmissions or content.</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Acceptable Use</h2>
                  <p className="mb-4">
                    You agree not to use the website or services for any unlawful purpose or in any way that interrupts, damages, or impairs the service. Prohibited activities include transmitting malware, data scraping, or attempting to breach our security protocols.
                  </p>
                </section>

                <section>
                  <h2 className="flex items-center text-2xl font-bold text-slate-900 mb-4">
                    <Gavel className="mr-3 text-indigo-500" size={24}/> 5. Governing Law
                  </h2>
                  <p className="mb-4">
                    These Terms shall be governed and construed in accordance with the laws of Sri Lanka (or the jurisdiction specified in your Master Service Agreement), without regard to its conflict of law provisions.
                  </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Changes to Terms</h2>
                    <p>
                        We reserve the right, at our sole discretion, to modify or replace these Terms at any time. Material changes will be notified via the website. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.
                    </p>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};