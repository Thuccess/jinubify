import React, { useState, useEffect, Fragment } from 'react';
import { NavLink as RouterNavLink, Link } from 'react-router-dom';
import { Menu, Transition } from '@headlessui/react';
import { SunIcon, MoonIcon, UserCircleIcon, LogoutIcon, DashboardIcon } from './icons/Icons';
import { TwitterIcon, InstagramIcon, TikTokIcon, FacebookIcon } from './icons/Socials';
import { Theme, User } from '../App';

const Logo: React.FC = () => (
  <Link to="/" className="flex items-center space-x-2" aria-label="Jinubify Home">
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-md">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
    </div>
    <span className="font-bold text-xl text-slate-800 dark:text-slate-200">Jinubify</span>
  </Link>
);

interface HeaderProps {
    theme: Theme;
    toggleTheme: () => void;
    currentUser: User | null;
    onLoginSuccess: (user: User) => void;
    onLogout: () => void;
}

const NavLink: React.FC<{
  to: string;
  children: React.ReactNode;
  onClick?: () => void;
}> = ({ to, children, onClick }) => {
  return (
    <RouterNavLink 
      to={to} 
      onClick={onClick}
      className={({ isActive }) => `relative text-sm font-medium transition-colors duration-200 group ${
        isActive 
          ? 'text-blue-600 dark:text-blue-400' 
          : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
      }`}
    >
       {({ isActive }) => (
        <>
          {children}
          <span className={`absolute bottom-[-4px] left-0 h-0.5 bg-blue-600 dark:bg-blue-400 transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
        </>
      )}
    </RouterNavLink>
  );
};

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, currentUser, onLoginSuccess, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalView, setAuthModalView] = useState<'signIn' | 'signUp'>('signIn');
  
  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  const handleSignInClick = () => {
    setAuthModalView('signIn');
    setIsAuthModalOpen(true);
  };
  
  const handleSignUpClick = () => {
    setAuthModalView('signUp');
    setIsAuthModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsAuthModalOpen(false);
  };

  const handleSuccessfulLogin = (user: User) => {
    onLoginSuccess(user);
    handleCloseModal();
  };

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
    { to: '/portfolio', label: 'Portfolio' },
    { to: '/blog', label: 'Blog' },
    { to: '/contact', label: 'Contact' },
  ];
  
  const socialLinks = [
      { name: 'Twitter', href: '#', icon: <TwitterIcon className="w-6 h-6" /> },
      { name: 'Instagram', href: '#', icon: <InstagramIcon className="w-6 h-6" /> },
      { name: 'TikTok', href: '#', icon: <TikTokIcon className="w-6 h-6" /> },
      { name: 'Facebook', href: '#', icon: <FacebookIcon className="w-6 h-6" /> },
  ];

  return (
    <>
      <header className="fixed top-0 w-full z-50 transition-colors duration-300 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-md border-b border-slate-200/80 dark:border-slate-800/80">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Logo />
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map(item => <NavLink key={item.to} to={item.to}>{item.label}</NavLink>)}
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button 
                onClick={toggleTheme} 
                className="p-2 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors" 
                aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              >
                {theme === 'light' ? <MoonIcon className="h-5 w-5" /> : <SunIcon className="h-5 w-5" />}
              </button>

              <div className="hidden md:block border-l border-slate-200 dark:border-slate-700 h-6"></div>

              <div className="md:hidden">
                <button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)} 
                  className={`w-10 h-10 flex items-center justify-center rounded-full text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-all duration-300 relative z-[60] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                    isMenuOpen 
                      ? 'bg-slate-100 dark:bg-slate-800' 
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`} 
                  aria-label="Toggle menu" 
                  aria-expanded={isMenuOpen} 
                  aria-controls="mobile-menu"
                >
                    <div className="w-5 h-5 flex items-center justify-center">
                        <span className={`block absolute h-0.5 w-5 bg-current rounded-full transform transition-all duration-300 ease-in-out ${isMenuOpen ? 'rotate-45' : '-translate-y-[5px]'}`}></span>
                        <span className={`block absolute h-0.5 w-5 bg-current rounded-full transform transition-all duration-300 ease-in-out ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                        <span className={`block absolute h-0.5 w-5 bg-current rounded-full transform transition-all duration-300 ease-in-out ${isMenuOpen ? '-rotate-45' : 'translate-y-[5px]'}`}></span>
                    </div>
                </button>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
      >
        {/* Curtain Panels */}
        <div className={`absolute top-0 left-0 w-full h-1/2 bg-white dark:bg-slate-900 transition-transform duration-500 ease-in-out ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`} style={{ transitionDelay: isMenuOpen ? '0s' : '0.3s' }}></div>
        <div className={`absolute bottom-0 left-0 w-full h-1/2 bg-white dark:bg-slate-900 transition-transform duration-500 ease-in-out ${isMenuOpen ? 'translate-y-0' : 'translate-y-full'}`} style={{ transitionDelay: isMenuOpen ? '0s' : '0.3s' }}></div>
        
        {/* Menu Content */}
        <div className={`relative z-50 flex flex-col items-center justify-center h-full text-center p-4 transition-opacity duration-300 ease-in-out ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: isMenuOpen ? '0.3s' : '0s' }}>
          <nav className="flex flex-col space-y-4">
            {navItems.map((item, index) => (
              <div
                key={item.to}
                className={`transition-all duration-500 ease-out ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                style={{ transitionDelay: isMenuOpen ? `${300 + index * 100}ms` : '0ms' }}
              >
                <RouterNavLink
                  to={item.to}
                  onClick={closeMenu}
                  className={({ isActive }) => `block text-3xl font-semibold py-2 px-4 rounded-full transition-colors duration-300 ${
                    isActive
                      ? 'text-white bg-blue-600'
                      : 'text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </RouterNavLink>
              </div>
            ))}
          </nav>
          

          {/* Socials and Footer */}
          <div
            className={`absolute bottom-8 left-0 right-0 transition-all duration-500 ease-out ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            style={{ transitionDelay: isMenuOpen ? `${300 + (navItems.length + 1) * 100}ms` : '0ms' }}
          >
            <div className="flex justify-center space-x-6">
              {socialLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-transform duration-300 hover:scale-110" aria-label={`Follow us on ${link.name}`}>
                  {link.icon}
                </a>
              ))}
            </div>
            <p className="mt-6 text-xs text-slate-500 dark:text-slate-500">
              &copy; {new Date().getFullYear()} Jinubify, Inc.
            </p>
          </div>
        </div>
      </div>
      

    </>
  );
};

export default Header;