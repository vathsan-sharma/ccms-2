import React, { useEffect } from 'react';
import { Layout } from '../components/Layout';
import { ShieldCheck, Lock, Eye, FileText, Globe } from 'lucide-react';

export const PrivacyPolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <div className="bg-slate-50 pt-40 pb-20">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center p-3 bg-white rounded-2xl shadow-sm mb-6">
              <ShieldCheck className="text-blue-600" size={32} />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Privacy Policy</h1>
            <p className="text-lg text-slate-500">
              Last Updated: October 24, 2024
            </p>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-200">
            <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
              <p className="lead text-xl text-slate-900 font-medium mb-8">
                CCMS Ltd ("we," "our," or "us") is committed to protecting your privacy and ensuring the security of your personal data. This Privacy Policy outlines our practices regarding data collection, processing, and storage in compliance with global standards including GDPR, CCPA, and ISO 27001.
              </p>

              <div className="space-y-12">
                <section>
                  <h2 className="flex items-center text-2xl font-bold text-slate-900 mb-4">
                    <FileText className="mr-3 text-blue-500" size={24}/> 1. Information We Collect
                  </h2>
                  <p className="mb-4">
                    As a Business Process Outsourcing (BPO) provider, we collect information necessary to deliver our services and operate our website:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 marker:text-blue-500">
                    <li><strong>Personal Identification Data:</strong> Name, email address, phone number, and job title when you request a consultation.</li>
                    <li><strong>Operational Data:</strong> Information provided by clients for the purpose of service delivery (e.g., recruitment criteria, operational metrics).</li>
                    <li><strong>Technical Data:</strong> IP address, browser type, device information, and usage data collected via cookies and analytics tools.</li>
                  </ul>
                </section>

                <section>
                  <h2 className="flex items-center text-2xl font-bold text-slate-900 mb-4">
                    <Eye className="mr-3 text-blue-500" size={24}/> 2. How We Use Your Data
                  </h2>
                  <p className="mb-4">
                    We process your data for specific, legitimate business purposes:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 marker:text-blue-500">
                    <li>To provide, maintain, and improve our outsourcing services.</li>
                    <li>To communicate with you regarding project inquiries, updates, and strategic insights.</li>
                    <li>To comply with legal obligations and regulatory frameworks (e.g., HIPAA for healthcare clients).</li>
                    <li>To monitor and analyze trends, usage, and activities in connection with our website.</li>
                  </ul>
                </section>

                <section>
                  <h2 className="flex items-center text-2xl font-bold text-slate-900 mb-4">
                    <Lock className="mr-3 text-blue-500" size={24}/> 3. Data Security & Sovereignty
                  </h2>
                  <p className="mb-4">
                    Security is the cornerstone of our operational model. We implement enterprise-grade security measures:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 marker:text-blue-500">
                    <li><strong>Encryption:</strong> All data is encrypted in transit (TLS 1.3) and at rest (AES-256).</li>
                    <li><strong>Access Control:</strong> Strict Role-Based Access Control (RBAC) ensures data is accessible only to authorized personnel.</li>
                    <li><strong>ISO 27001 Compliance:</strong> Our Information Security Management System (ISMS) is independently audited.</li>
                    <li><strong>Physical Security:</strong> Biometric access controls and 24/7 surveillance at all operational hubs.</li>
                  </ul>
                </section>

                <section>
                  <h2 className="flex items-center text-2xl font-bold text-slate-900 mb-4">
                    <Globe className="mr-3 text-blue-500" size={24}/> 4. International Data Transfers
                  </h2>
                  <p className="mb-4">
                    As a global organization, data may be transferred to and processed in countries other than the one in which you reside. We utilize Standard Contractual Clauses (SCCs) and adequacy decisions to ensure GDPR compliance for all cross-border data flows between the UK/EU and our delivery centers in Sri Lanka.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Your Rights</h2>
                  <p className="mb-4">
                    Depending on your jurisdiction, you may have the right to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 marker:text-blue-500">
                    <li>Access the personal data we hold about you.</li>
                    <li>Request correction of inaccurate data.</li>
                    <li>Request deletion of your data ("Right to be Forgotten").</li>
                    <li>Object to or restrict processing of your data.</li>
                    <li>Data portability.</li>
                  </ul>
                  <p className="mt-4 text-sm bg-slate-50 p-4 rounded-xl border border-slate-200">
                    To exercise these rights, please contact our Data Protection Officer at <a href="mailto:dpo@ccmsltd.com" className="text-blue-600 hover:underline">dpo@ccmsltd.com</a>.
                  </p>
                </section>
                
                <section>
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Contact Us</h2>
                    <p>
                        If you have questions about this Privacy Policy, please contact us at:
                    </p>
                    <div className="mt-4 text-slate-900 font-medium">
                        CCMS Ltd - Legal Dept.<br/>
                        Level 4, Innovation Tower<br/>
                        Kandy, Sri Lanka<br/>
                        Email: legal@ccmsltd.com
                    </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};