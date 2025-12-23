import React, { useState, useEffect } from 'react';

const navLinks = [
    { href: '#services', label: 'Services' },
    { href: '#process', label: 'Process' },
    { href: '#work', label: 'Work' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#about', label: 'About' },
    { href: '#contact', label: 'Contact' },
];

const Header: React.FC = () => {
  const [isCtaVisible, setIsCtaVisible] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const toggleCtaVisibility = () => {
      if (window.scrollY > window.innerHeight * 0.8) {
        setIsCtaVisible(true);
      } else {
        setIsCtaVisible(false);
      }
    };
    window.addEventListener('scroll', toggleCtaVisibility);
    return () => window.removeEventListener('scroll', toggleCtaVisibility);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);
  
  const handleNavClick = (e: React.MouseEvent<HTMLElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 p-6 md:p-8">
        <div className="mx-auto flex items-center max-w-7xl px-6 py-3 rounded-full bg-black/30 backdrop-blur-lg border border-white/10">
          <div className="flex-shrink-0">
            <h1
              onClick={(e) => handleNavClick(e, 'hero')}
              className="text-2xl font-heading font-bold tracking-tighter text-white cursor-pointer"
            >
              YASTUDIO.
            </h1>
          </div>

          <div className="flex-1 min-w-0">
            <nav className={`hidden md:flex items-center space-x-8 transition-all duration-500 ease-in-out ${isCtaVisible ? 'justify-center' : 'justify-end'}`}>
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href.substring(1))} className="text-gray-300 hover:text-rose-500 transition-colors duration-300">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
          
          <div className="flex-shrink-0 flex items-center ml-4">
            <a 
                href="https://calendly.com/y-yassermokhtari/30min"
                target="_blank"
                rel="noopener noreferrer"
                className={`overflow-hidden whitespace-nowrap text-sm font-medium text-white bg-teal-600 rounded-full hover:bg-teal-500 transition-all duration-300 ease-in-out ${isCtaVisible ? 'px-5 py-2 opacity-100 scale-100' : 'w-0 p-0 opacity-0 scale-95 pointer-events-none'}`}
                aria-hidden={!isCtaVisible}
                tabIndex={isCtaVisible ? 0 : -1}
            >
              Book a Call
            </a>
            <div className="md:hidden ml-2">
                <button 
                    onClick={() => setIsMobileMenuOpen(true)} 
                    className="text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-rose-500 p-2 rounded-full"
                    aria-label="Open main menu"
                    aria-expanded={isMobileMenuOpen}
                >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>
          </div>
        </div>
      </header>
      
      {/* Mobile Menu Overlay */}
      <div 
        role="dialog"
        aria-modal="true"
        aria-hidden={!isMobileMenuOpen}
        className={`fixed inset-0 z-[100] bg-slate-900/95 backdrop-blur-sm transition-opacity duration-300 ease-in-out md:hidden ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="absolute top-0 right-0 p-6 md:p-8">
            <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-400 hover:text-white p-2"
                aria-label="Close menu"
            >
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
        <div className="flex flex-col items-center justify-center h-full">
            <nav className="flex flex-col items-center space-y-8">
                {navLinks.map((link) => (
                  <a 
                    key={link.href} 
                    href={link.href} 
                    onClick={(e) => handleNavClick(e, link.href.substring(1))} 
                    className="text-3xl font-semibold text-gray-200 hover:text-rose-500 transition-colors duration-300"
                    tabIndex={isMobileMenuOpen ? 0 : -1}
                  >
                    {link.label}
                  </a>
                ))}
            </nav>
        </div>
      </div>
    </>
  );
};

export default Header;
