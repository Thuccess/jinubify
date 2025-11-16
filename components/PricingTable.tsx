import React from 'react';
import { CheckIcon } from './icons/Icons';

const plans = [
  {
    name: 'Starter',
    price: '$29',
    frequency: '/ mo',
    description: 'Perfect for individuals and small teams getting started.',
    features: [
      '1 Social Media Profile',
      'Basic Analytics',
      'Content Scheduling (10 posts/mo)',
      'Email Support',
    ],
    ctaText: 'Choose Starter',
    isPopular: false,
  },
  {
    name: 'Pro',
    price: '$79',
    frequency: '/ mo',
    description: 'For growing businesses that need more power and features.',
    features: [
      '5 Social Media Profiles',
      'Advanced Analytics',
      'Content Scheduling (Unlimited)',
      'AI Content Generation',
      'Priority Email & Chat Support',
    ],
    ctaText: 'Get Started with Pro',
    isPopular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    frequency: '',
    description: 'Tailored solutions for large organizations with specific needs.',
    features: [
      'Unlimited Social Profiles',
      'Custom Analytics & Reporting',
      'Dedicated Account Manager',
      'API Access & Integrations',
      '24/7 Phone Support',
    ],
    ctaText: 'Contact Sales',
    isPopular: false,
  },
];

const PricingTable: React.FC = () => {
  return (
    <div className="py-16 sm:py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 sm:text-4xl">
            Flexible Plans for Every Need
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Choose the perfect plan to accelerate your growth. All plans come with a 14-day money-back guarantee.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col p-8 rounded-2xl border ${
                plan.isPopular
                  ? 'bg-slate-50 dark:bg-slate-800/50 border-blue-500 shadow-2xl shadow-blue-500/10'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center px-4 py-1 rounded-full text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-blue-500 to-indigo-600">
                    Most Popular
                  </span>
                </div>
              )}
              
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{plan.name}</h3>
              <p className="mt-4 text-slate-500 dark:text-slate-400 flex-grow">{plan.description}</p>
              
              <div className="mt-6">
                <span className="text-4xl font-extrabold text-slate-900 dark:text-white">{plan.price}</span>
                {plan.frequency && <span className="text-base font-medium text-slate-500 dark:text-slate-400">{plan.frequency}</span>}
              </div>

              <ul className="mt-8 space-y-4 text-slate-600 dark:text-slate-300">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0 mt-1" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <a
                  href="#"
                  className={`w-full text-center block px-6 py-3 text-base font-semibold rounded-lg transition-all duration-300 ${
                    plan.isPopular
                      ? 'text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-md hover:shadow-lg hover:shadow-blue-500/40 transform hover:scale-105'
                      : 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/40 hover:bg-blue-100 dark:hover:bg-blue-900/60'
                  }`}
                >
                  {plan.ctaText}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingTable;
