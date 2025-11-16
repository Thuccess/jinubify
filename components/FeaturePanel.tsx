import React from 'react';
import { Link } from 'react-router-dom';
import { PaperAirplaneIcon, WandIcon, ChartBarIcon, CogIcon, ChatBubbleLeftRightIcon } from './icons/Icons';

const features = [
    {
        icon: <WandIcon className="h-6 w-6 text-white" />,
        name: 'AI-Powered Optimization',
        description: 'Our intelligent algorithms analyze trends to automatically boost your campaigns for maximum impact.'
    },
    {
        icon: <ChartBarIcon className="h-6 w-6 text-white" />,
        name: 'Real-time Analytics',
        description: 'Track your growth with a comprehensive dashboard that provides actionable insights at a glance.'
    },
    {
        icon: <CogIcon className="h-6 w-6 text-white" />,
        name: 'Automated Management',
        description: 'Set your campaigns and let our platform handle the day-to-day, saving you valuable time.'
    },
    {
        icon: <ChatBubbleLeftRightIcon className="h-6 w-6 text-white" />,
        name: 'Dedicated 24/7 Support',
        description: 'Our expert team is always available to assist you, ensuring you\'re never left in the dark.'
    },
];

const FeaturePanel: React.FC = () => {
  return (
    <div className="relative py-16 sm:py-24 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-slate-900 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-gradient-to-br from-blue-400/20 to-indigo-600/20 dark:from-blue-500/10 dark:to-indigo-600/10 rounded-full blur-3xl opacity-60"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                
                {/* Left side content */}
                <div className="relative z-10">
                    <div className="inline-flex items-center bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400 rounded-full px-3 py-1 text-sm font-semibold">
                        Powerful Features
                    </div>
                    <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 pb-2">
                        Automate Your Success with AI-Powered Management
                    </h2>
                    <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">
                        Our intelligent platform analyzes trends and optimizes your campaigns, so you can focus on creating, not managing. Stop guessing and start growing with data-driven precision.
                    </p>
                    <Link
                        to="/contact"
                        className="mt-8 group inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-xl shadow-md hover:shadow-lg hover:shadow-blue-500/40 transition-all transform hover:scale-105"
                    >
                        Get Started <PaperAirplaneIcon className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>
                
                {/* Right side features */}
                <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {features.map((feature, index) => (
                        <div 
                            key={feature.name} 
                            className="bg-white/40 dark:bg-slate-800/40 backdrop-blur-md p-6 rounded-2xl border border-slate-200/80 dark:border-slate-700/50 transform transition-transform duration-300 hover:-translate-y-2"
                            style={{ animation: `fadeInUp 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards ${index * 100}ms`, opacity: 0 }}
                        >
                            <div className="bg-gradient-to-br from-slate-700 to-slate-900 dark:from-slate-600 dark:to-slate-800 w-12 h-12 rounded-lg flex items-center justify-center shadow-lg">
                                {feature.icon}
                            </div>
                            <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-slate-100">{feature.name}</h3>
                            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
};

export default FeaturePanel;
