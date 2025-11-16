import React, { useState, useEffect, Suspense, lazy } from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate, Outlet } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';

export type Theme = 'light' | 'dark';

export interface User {
  name: string;
  photoURL: string;
}

// Lazy load page components
const HomePage = lazy(() => import('./components/pages/HomePage'));
const AboutPage = lazy(() => import('./components/pages/AboutPage'));
const ServicesPage = lazy(() => import('./components/pages/ServicesPage'));
const PortfolioPage = lazy(() => import('./components/pages/PortfolioPage'));
const BlogPage = lazy(() => import('./components/pages/BlogPage'));
const BlogPostPage = lazy(() => import('./components/pages/BlogPostPage'));
const ContactPage = lazy(() => import('./components/pages/ContactPage'));
const TermsOfServicePage = lazy(() => import('./components/pages/TermsOfServicePage'));
const PrivacyPolicyPage = lazy(() => import('./components/pages/PrivacyPolicyPage'));
const UserDashboardPage = lazy(() => import('./components/pages/UserDashboardPage'));


// A fallback component to show while lazy-loaded components are loading
const LoadingSpinner = () => (
  <div className="flex justify-center items-center min-h-screen bg-white dark:bg-slate-900">
    <div className="animate-spin rounded-full h-24 w-24 border-t-2 border-b-2 border-blue-600 dark:border-blue-400"></div>
  </div>
);

// Component to scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

interface PublicContentProps {
    theme: Theme;
    toggleTheme: () => void;
    currentUser: User | null;
    onLoginSuccess: (user: User) => void;
    onLogout: () => void;
}

const PublicContent: React.FC<PublicContentProps> = ({ theme, toggleTheme, currentUser, onLoginSuccess, onLogout }) => {
    
    const PublicProtectedRoute: React.FC = () => {
      return currentUser ? <Outlet /> : <Navigate to="/" replace />;
    };

    return (
        <div className="bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 overflow-x-hidden">
            <div className="relative">
                <Header 
                    theme={theme} 
                    toggleTheme={toggleTheme}
                    currentUser={currentUser}
                    onLoginSuccess={onLoginSuccess}
                    onLogout={onLogout}
                />
                <main className="pt-20">
                    <ScrollToTop />
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/services" element={<ServicesPage />} />
                        <Route path="/portfolio" element={<PortfolioPage />} />
                        <Route path="/blog" element={<BlogPage />} />
                        <Route path="/blog/:slug" element={<BlogPostPage theme={theme} />} />
                        <Route path="/contact" element={<ContactPage />} />
                        <Route path="/terms-of-service" element={<TermsOfServicePage />} />
                        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />

                        {/* Protected Routes for Logged-in Public Users */}
                        <Route element={<PublicProtectedRoute />}>
                            <Route path="/dashboard" element={<UserDashboardPage />} />
                        </Route>

                        {/* Fallback for any public routes not matching */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </main>
                <Footer />
                <ScrollToTopButton />
            </div>
        </div>
    );
};

const AppContent: React.FC = () => {
  // Centralized theme management
  const [theme, setTheme] = useState<Theme>(() => {
      if (typeof window === 'undefined') return 'light';
      const storedTheme = localStorage.getItem('theme') as Theme | null;
      if (storedTheme) {
          return storedTheme;
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const toggleTheme = () => {
      setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };
  
  useEffect(() => {
      const root = window.document.documentElement;
      root.classList.toggle('dark', theme === 'dark');
      localStorage.setItem('theme', theme);
  }, [theme]);

  // Public user authentication state
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
      try {
          const userJson = sessionStorage.getItem('currentUser');
          return userJson ? JSON.parse(userJson) : null;
      } catch (error) {
          return null;
      }
  });

  useEffect(() => {
    if (currentUser) {
      sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      sessionStorage.removeItem('currentUser');
    }
  }, [currentUser]);
  
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
  };

  const handlePublicUserLogout = () => {
    setCurrentUser(null);
  };

 

  return (
      <Suspense fallback={<LoadingSpinner />}>
        <PublicContent 
            theme={theme} 
            toggleTheme={toggleTheme} 
            currentUser={currentUser}
            onLoginSuccess={handleLoginSuccess}
            onLogout={handlePublicUserLogout}
        />
      </Suspense>
  );
};


const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;