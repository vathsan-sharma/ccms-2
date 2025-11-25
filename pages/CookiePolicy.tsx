import React, { useEffect } from 'react';
import { Layout } from '../components/Layout';
import { Cookie, Settings, BarChart2, Shield } from 'lucide-react';

export const CookiePolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <div className="bg-slate-50 pt-40 pb-20">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center p-3 bg-white rounded-2xl shadow-sm mb-6">
              <Cookie className="text-orange-500" size={32} />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Cookie Policy</h1>
            <p className="text-lg text-slate-500">
              Explaining how we use tracking technologies to improve your experience.
            </p>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-200">
            <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
              <p className="lead text-xl text-slate-900 font-medium mb-8">
                This Cookie Policy explains what cookies are and how CCMS Ltd uses them on our website. We use cookies to enhance functionality, analyze traffic, and ensure security.
              </p>

              <div className="space-y-12">
                <section>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">What are Cookies?</h2>
                  <p className="mb-4">
                    Cookies are small text files that are stored on your computer or mobile device when you visit a website. They allow the website to remember your actions and preferences (such as login, language, font size, and other display preferences) over a period of time.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">Types of Cookies We Use</h2>
                  
                  <div className="grid gap-6">
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <div className="flex items-start space-x-4">
                            <div className="bg-white p-3 rounded-xl shadow-sm text-green-600">
                                <Shield size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">Strictly Necessary Cookies</h3>
                                <p className="text-sm text-slate-500">
                                    These cookies are essential for you to browse the website and use its features, such as accessing secure areas of the site. Without these cookies, services like page navigation cannot be provided.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <div className="flex items-start space-x-4">
                            <div className="bg-white p-3 rounded-xl shadow-sm text-blue-600">
                                <BarChart2 size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">Analytics & Performance Cookies</h3>
                                <p className="text-sm text-slate-500">
                                    These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us to know which pages are the most and least popular and see how visitors move around the site.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <div className="flex items-start space-x-4">
                            <div className="bg-white p-3 rounded-xl shadow-sm text-purple-600">
                                <Settings size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">Functionality Cookies</h3>
                                <p className="text-sm text-slate-500">
                                    These allow the website to remember choices you make (such as your language or the region you are in) and provide enhanced, more personal features.
                                </p>
                            </div>
                        </div>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Managing Cookies</h2>
                  <p className="mb-4">
                    You can control and/or delete cookies as you wish. You can delete all cookies that are already on your computer and you can set most browsers to prevent them from being placed. If you do this, however, you may have to manually adjust some preferences every time you visit a site and some services and functionalities may not work.
                  </p>
                  <p className="mb-4">
                    To manage your settings, please consult the "Help" section of your browser.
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