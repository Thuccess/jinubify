
import React from 'react';
import AnimatedSection from '../AnimatedSection';
import CTABanner from '../CTABanner';

const PageHeader: React.FC = () => (
    <div className="relative isolate overflow-hidden bg-white dark:bg-slate-900 py-24 sm:py-32">
        <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
            <div className="mx-auto max-w-2xl">
                <p className="text-base font-semibold leading-7 text-blue-600 dark:text-blue-400">Legal</p>
                <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
                    Terms of Service
                </h1>
                <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
                    Please read our terms carefully before using our services. Your access to and use of the service is conditioned on your acceptance of and compliance with these Terms.
                </p>
            </div>
        </div>
    </div>
);

const TermsOfServicePage: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <PageHeader />
      <main className="py-16 sm:py-24 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
                <article className="prose prose-lg lg:prose-xl dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 prose-headings:font-extrabold prose-headings:text-slate-800 dark:prose-headings:text-slate-100">
                    <p className="lead">Welcome to Jinubify! These terms and conditions outline the rules and regulations for the use of Jinubify's Website, located at jinubify.com.</p>
                    
                    <p>By accessing this website we assume you accept these terms and conditions. Do not continue to use Jinubify if you do not agree to take all of the terms and conditions stated on this page.</p>

                    <h3>1. Accounts</h3>
                    <p>When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.</p>

                    <h3>2. Intellectual Property</h3>
                    <p>The Service and its original content, features and functionality are and will remain the exclusive property of Jinubify and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries.</p>

                    <h3>3. Links To Other Web Sites</h3>
                    <p>Our Service may contain links to third-party web sites or services that are not owned or controlled by Jinubify. Jinubify has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third party web sites or services.</p>

                    <h3>4. Termination</h3>
                    <p>We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. Upon termination, your right to use the Service will immediately cease.</p>

                    <h3>5. Limitation Of Liability</h3>
                    <p>In no event shall Jinubify, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.</p>
                    
                    <h3>6. Governing Law</h3>
                    <p>These Terms shall be governed and construed in accordance with the laws of the United States, without regard to its conflict of law provisions.</p>

                    <h3>7. Changes</h3>
                    <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.</p>

                    <h3>Contact Us</h3>
                    <p>If you have any questions about these Terms, please contact us.</p>
                </article>
            </AnimatedSection>
        </div>
      </main>
      <CTABanner />
    </div>
  );
};

export default TermsOfServicePage;
