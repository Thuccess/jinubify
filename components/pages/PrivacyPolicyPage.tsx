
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
                    Privacy Policy
                </h1>
                <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
                    Your privacy is important to us. It is Jinubify's policy to respect your privacy regarding any information we may collect from you across our website.
                </p>
            </div>
        </div>
    </div>
);

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <PageHeader />
      <main className="py-16 sm:py-24 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
                <article className="prose prose-lg lg:prose-xl dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 prose-headings:font-extrabold prose-headings:text-slate-800 dark:prose-headings:text-slate-100">
                    <p className="lead">This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.</p>
                    
                    <p>We use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.</p>

                    <h3>1. Information We Collect</h3>
                    <p>We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent. We also let you know why we’re collecting it and how it will be used.</p>
                    <p>Information you provide to us directly: We may ask for certain information such as your username, first and last name, birthdate, phone number, and e-mail address when you register for a Jinubify account, or if you correspond with us.</p>

                    <h3>2. How We Use Your Information</h3>
                    <p>We use the information we collect in various ways, including to:</p>
                    <ul className="list-disc list-inside space-y-2 mt-4">
                        <li>Provide, operate, and maintain our website</li>
                        <li>Improve, personalize, and expand our website</li>
                        <li>Understand and analyze how you use our website</li>
                        <li>Develop new products, services, features, and functionality</li>
                        <li>Communicate with you, either directly or through one of our partners</li>
                    </ul>

                    <h3>3. Log Files</h3>
                    <p>Jinubify follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable.</p>

                    <h3>4. Cookies and Web Beacons</h3>
                    <p>Like any other website, Jinubify uses 'cookies'. These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users' experience by customizing our web page content based on visitors' browser type and/or other information.</p>
                    
                    <h3>5. Security of Your Personal Data</h3>
                    <p>The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While We strive to use commercially acceptable means to protect Your Personal Data, We cannot guarantee its absolute security.</p>

                    <h3>6. Children's Privacy</h3>
                    <p>Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from anyone under the age of 13. If You are a parent or guardian and You are aware that Your child has provided Us with Personal Data, please contact Us.</p>

                    <h3>7. Changes to This Privacy Policy</h3>
                    <p>We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.</p>

                    <h3>Contact Us</h3>
                    <p>If you have any questions about this Privacy Policy, you can contact us.</p>
                </article>
            </AnimatedSection>
        </div>
      </main>
      <CTABanner />
    </div>
  );
};

export default PrivacyPolicyPage;
