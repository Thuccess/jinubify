import React, { useState, useEffect } from 'react';
import { User } from '../../App';
import { ShoppingBagIcon, SparklesIcon, WalletIcon, CheckIcon, PaperAirplaneIcon, CogIcon } from '../icons/Icons';
import AnimatedSection from '../AnimatedSection';

// --- Subcomponents for the Dashboard ---

const OverviewStatCard: React.FC<{ icon: React.ReactNode; title: string; value: string; }> = ({ icon, title, value }) => (
    <div className="flex items-center p-4 bg-slate-100/50 dark:bg-slate-800/50 rounded-lg">
        <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-white dark:bg-slate-700 rounded-lg shadow-sm">
            {icon}
        </div>
        <div className="ml-4">
            <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
            <p className="text-lg font-bold text-slate-800 dark:text-slate-100">{value}</p>
        </div>
    </div>
);

const ActivityItem: React.FC<{ icon: React.ReactNode; text: string; time: string; }> = ({ icon, text, time }) => (
    <div className="flex items-start space-x-4 py-3">
        <div className="flex-shrink-0 h-8 w-8 flex items-center justify-center bg-slate-100 dark:bg-slate-700/80 rounded-full">
            {icon}
        </div>
        <div className="flex-grow">
            <p className="text-sm text-slate-700 dark:text-slate-300">{text}</p>
            <p className="text-xs text-slate-400 dark:text-slate-500">{time}</p>
        </div>
    </div>
);

// --- Main Dashboard Components ---

const ProfileCard: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState<User | null>(null);
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        try {
            const localUserJson = localStorage.getItem('currentUser');
            const sessionUserJson = sessionStorage.getItem('currentUser');
            const userJson = localUserJson || sessionUserJson;

            if (userJson) {
                const loadedUser = JSON.parse(userJson);
                setUser(loadedUser);
                setFormData(loadedUser);
                if (localUserJson && !sessionUserJson) {
                    sessionStorage.setItem('currentUser', localUserJson);
                }
            }
        } catch (error) {
            console.error("Failed to parse user from storage", error);
        }
    }, []);

    const handleEdit = () => {
        setIsEditing(true);
        setSuccessMessage('');
    };

    const handleCancel = () => {
        setIsEditing(false);
        if (user) setFormData(user);
    };
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (formData) {
            setFormData(prev => ({ ...prev!, [name]: value }));
        }
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData) {
            setUser(formData);
            localStorage.setItem('currentUser', JSON.stringify(formData));
            sessionStorage.setItem('currentUser', JSON.stringify(formData));
            setIsEditing(false);
            setSuccessMessage('Profile updated successfully!');
            setTimeout(() => setSuccessMessage(''), 3000);
        }
    };

    if (!user || !formData) {
        return (
            <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-slate-700/50 shadow-lg flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-600 dark:border-blue-400"></div>
            </div>
        );
    }
    
    return (
         <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-slate-700/50 shadow-lg">
            <div className="flex flex-col items-center text-center">
                <img className="h-24 w-24 rounded-full object-cover border-4 border-white dark:border-slate-700 shadow-lg" src={formData.photoURL} alt="User avatar" />
                <div className="mt-4 w-full">
                     {isEditing ? (
                        <form onSubmit={handleSave} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="sr-only">Name</label>
                                <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} required className="block w-full text-center px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>
                            <div>
                                <label htmlFor="photoURL" className="sr-only">Photo URL</label>
                                <input type="text" id="photoURL" name="photoURL" value={formData.photoURL} onChange={handleInputChange} required className="block w-full text-center px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>
                            <div className="flex items-center justify-center space-x-3 pt-2">
                                <button type="button" onClick={handleCancel} className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg transition-colors">Cancel</button>
                                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors">Save</button>
                            </div>
                        </form>
                    ) : (
                        <>
                            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Welcome, {user.name}!</h1>
                            <p className="text-md text-slate-500 dark:text-slate-400 mt-1">It's great to see you again.</p>
                            <button onClick={handleEdit} className="mt-4 px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/40 hover:bg-blue-200 dark:hover:bg-blue-900/60 rounded-lg transition-colors">
                                Edit Profile
                            </button>
                        </>
                    )}
                    {successMessage && <p className="mt-4 text-center text-sm text-green-600 dark:text-green-400 animate-fade-in">{successMessage}</p>}
                </div>
            </div>
        </div>
    );
}

const AccountOverview: React.FC = () => (
    <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-slate-700/50 shadow-lg">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">Account Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <OverviewStatCard icon={<WalletIcon className="w-6 h-6 text-green-500" />} title="Current Balance" value="$50.00" />
            <OverviewStatCard icon={<ShoppingBagIcon className="w-6 h-6 text-blue-500" />} title="Total Orders" value="12" />
            <OverviewStatCard icon={<SparklesIcon className="w-6 h-6 text-purple-500" />} title="Active Services" value="3" />
        </div>
    </div>
);

const RecentActivity: React.FC = () => (
    <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-slate-700/50 shadow-lg">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">Recent Activity</h2>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
            <ActivityItem icon={<CheckIcon className="w-5 h-5 text-green-500"/>} text="Your order for '1000 Instagram Followers' was completed." time="2 hours ago" />
            <ActivityItem icon={<WalletIcon className="w-5 h-5 text-slate-500"/>} text="You added $25.00 to your account balance." time="1 day ago" />
            <ActivityItem icon={<CogIcon className="w-5 h-5 text-slate-500"/>} text="Your profile name was updated." time="3 days ago" />
        </div>
    </div>
);

const Recommendations: React.FC = () => (
    <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-slate-700/50 shadow-lg">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">Recommended For You</h2>
        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-800 dark:to-slate-800/50 p-6 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
                <h3 className="font-bold text-slate-800 dark:text-slate-100">TikTok Growth Package</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Expand your reach on the fastest-growing platform.</p>
            </div>
            <button className="group flex-shrink-0 inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-lg shadow-md transition-all transform hover:scale-105">
                Explore Now <PaperAirplaneIcon className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
        </div>
    </div>
);


const UserDashboardPage: React.FC = () => {
    return (
        <div className="animate-fade-in bg-slate-50 dark:bg-slate-800/50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                <div className="lg:grid lg:grid-cols-3 lg:gap-8 space-y-8 lg:space-y-0">
                    
                    {/* Left Column: Profile */}
                    <div className="lg:col-span-1">
                        <AnimatedSection>
                            <ProfileCard />
                        </AnimatedSection>
                    </div>

                    {/* Right Column: Dashboard Info */}
                    <div className="lg:col-span-2 space-y-8">
                        <AnimatedSection>
                           <AccountOverview />
                        </AnimatedSection>
                        <AnimatedSection>
                            <RecentActivity />
                        </AnimatedSection>
                         <AnimatedSection>
                            <Recommendations />
                        </AnimatedSection>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDashboardPage;