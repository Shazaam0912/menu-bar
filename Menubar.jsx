import React, { useState, useEffect } from 'react';

// --- SVG Icons ---
const BuroFlagIcon = ({ className = "" }) => (
  <svg width="24" height="24" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M45.9629 5.62317H4.23822L1.96289 7.14031V23.8296L45.9629 7.14031V5.62317Z" fill="currentColor"></path>
    <path d="M4.23822 42.0367L45.9621 25.3475V23.8296H1.96289V40.5196L4.23822 42.0367Z" fill="currentColor"></path>
  </svg>
);

const MinusIcon = ({ className = "" }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ArrowUpIcon = ({ className = "" }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 19V5M12 5L5 12M12 5L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// --- Navigation Data ---
const navLinks = [
  { 
    name: 'Homepage', 
    href: '/',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop'
  },
  { 
    name: 'About', 
    href: '/about',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop'
  },
  { 
    name: 'Experience', 
    href: '/experience',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop'
  },
  { 
    name: 'Work', 
    href: '/work', 
    children: [{ name: 'Branding', href: '/branding' }, { name: 'Naming', href: '/naming' }],
    image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop'
  },
  { 
    name: 'Contact', 
    href: '/contact', 
    external: true,
    image: 'https://images.unsplash.com/photo-1596524430615-b46475ddff6e?q=80&w=2070&auto=format&fit=crop'
  },
];

const socialLinks = [
  { name: 'LinkedIn', href: '#' },
  { name: 'Instagram', href: '#' },
  { name: 'Facebook', href: '#' },
  { name: 'Büro on X', href: '#' },
];

// --- Sub-Components ---

/**
 * The "closed" state navigation bar.
 */
const PersistentBar = ({ isVisible, onOpenMenu }) => {
  return (
    <div 
      className={`fixed bottom-12 left-1/2 -translate-x-1/2 z-50 transition-all duration-[1000ms] cubic-bezier(0.19, 1, 0.22, 1)
        ${isVisible ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-32 opacity-0 blur-md'}`}
    >
      <button 
        onClick={onOpenMenu} 
        className="group relative flex items-center justify-center gap-4 h-14 px-10 rounded-full 
                   bg-[#111] border border-white/10 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.5)]
                   hover:border-white/20 hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)]
                   hover:scale-[1.02] active:scale-[0.96]
                   transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] overflow-hidden"
      >
        {/* Magnetic gradient sheen */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

        <span className="relative flex flex-col overflow-hidden h-5 text-[13px] font-semibold tracking-[0.2em] uppercase text-center w-[4rem]">
            <span className="absolute inset-0 flex items-center justify-center text-white/90 group-hover:-translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]">
                Menu
            </span>
            <span className="absolute inset-0 flex items-center justify-center text-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]">
                Open
            </span>
        </span>
        
        <div className="relative w-4 h-4 overflow-hidden text-white/90">
            <div className="absolute inset-0 flex items-center justify-center group-hover:-translate-y-full group-hover:rotate-45 transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] delay-75">
                <ArrowUpIcon className="w-4 h-4" />
            </div>
             <div className="absolute inset-0 flex items-center justify-center translate-y-full -rotate-45 group-hover:translate-y-0 group-hover:rotate-0 transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] delay-75">
                <ArrowUpIcon className="w-4 h-4" />
            </div>
        </div>
      </button>
    </div>
  );
};

/**
 * The "open" state menu modal.
 */
const MenuModal = ({ isOpen, onCloseMenu }) => {
  const [hoveredLink, setHoveredLink] = useState(null);

  return (
    <div
      className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50
                  w-[95%] md:w-[90%] max-w-xl h-auto max-h-[85vh] overflow-hidden
                  bg-[#080808]/95 backdrop-blur-[40px] text-white rounded-[32px] shadow-2xl 
                  border border-white/10 ring-1 ring-white/5
                  transform-gpu origin-bottom transition-all duration-[800ms] ease-[cubic-bezier(0.32,0.72,0,1)]
                  ${isOpen ? 'opacity-100 scale-100 translate-y-[-50%] blur-0' : 'opacity-0 scale-95 translate-y-[-45%] blur-sm invisible'}`}
    >
      {/* Cinematic Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat mix-blend-overlay"></div>

      <div className="flex flex-col justify-between p-6 md:p-8 h-full relative z-10">
        
        {/* Header Section */}
        <header 
          className={`flex justify-between items-start pb-6 transition-all duration-700 delay-100 ease-[cubic-bezier(0.215,0.61,0.355,1)]
                      ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'}`}
        >
          <div className="flex items-center gap-5">
            <a href="/" className="block group text-white hover:text-white/80 transition-colors">
              <BuroFlagIcon className="w-8 h-8 md:w-10 md:h-10 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
            </a>
            <div className="h-8 w-[1px] bg-gradient-to-b from-white/0 via-white/20 to-white/0"></div>
            <div className="flex flex-col justify-center h-full">
                 <span className="text-[10px] font-bold tracking-[0.15em] text-white/40 uppercase mb-0.5">Büro</span>
                 <span className="text-xs font-bold tracking-[0.15em] text-white uppercase">We are</span>
            </div>
          </div>
          <a
            href="#"
            className="relative overflow-hidden bg-white text-black rounded-full py-2.5 px-6 text-[11px] font-extrabold uppercase tracking-[0.15em] 
                       hover:scale-105 active:scale-95 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group shadow-lg shadow-white/10"
          >
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">Talk</span>
            <div className="absolute inset-0 bg-[#1a1a1a] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"></div>
          </a>
        </header>

        {/* Navigation Links - Spotlight Effect Container */}
        <nav 
          className="my-2 flex-grow flex flex-col justify-center min-h-0"
          onMouseLeave={() => setHoveredLink(null)}
        >
          <ul className="space-y-1"> 
            {navLinks.map((link, i) => (
              <li 
                key={link.name} 
                onMouseEnter={() => setHoveredLink(i)}
                className={`border-b border-white/5 last:border-b-0 transition-all duration-500 ease-out
                            ${hoveredLink !== null && hoveredLink !== i ? 'opacity-40 blur-[0.5px]' : 'opacity-100'}
                           `}
              >
                <a
                  href={link.href}
                  target={link.external ? '_blank' : '_self'}
                  rel={link.external ? 'noopener noreferrer' : ''}
                  className="flex items-center justify-between group py-3 relative w-full"
                >
                  <div className="flex items-center gap-6 overflow-hidden">
                    {/* Image Container - Mask Reveal on Load */}
                    <div className={`relative overflow-hidden rounded-lg w-16 h-11 md:w-20 md:h-14 bg-[#1a1a1a] shrink-0 ring-1 ring-white/10 group-hover:ring-white/40 transition-all duration-500 
                                     ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
                         style={{ transitionDelay: `${100 + (i * 50)}ms` }}>
                        <img 
                            src={link.image}
                            alt={link.name}
                            className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 
                                       scale-110 group-hover:scale-100 group-hover:rotate-1
                                       transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                        />
                    </div>
                    
                    {/* Text Mask Reveal - FIX: Added py-2 and leading-snug to prevent clipping of descenders */}
                    <div className="relative overflow-hidden py-2 px-1 -ml-1">
                        <span className={`block text-2xl md:text-[1.75rem] font-light tracking-tight leading-snug text-white/90 group-hover:text-white 
                                          group-hover:translate-x-3 transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]
                                          ${isOpen ? 'translate-y-0' : 'translate-y-[110%]'}`}
                              style={{ transitionDelay: `${150 + (i * 50)}ms` }}>
                          {link.name}
                        </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {link.children && (
                      <div className={`hidden md:flex items-center gap-4 text-white/50 text-[10px] font-bold uppercase tracking-[0.15em]
                                      ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}
                           style={{ transitionDelay: `${300 + (i * 50)}ms` }}>
                        {link.children.map((child) => (
                          <span key={child.name} className="hover:text-white transition-colors duration-300 cursor-pointer relative group/sub">
                            {child.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover/sub:w-full"></span>
                          </span>
                        ))}
                      </div>
                    )}
                    
                    {/* Interactive Arrow */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border border-white/10 text-white/40 
                                    group-hover:border-white/40 group-hover:text-white group-hover:bg-white/5
                                    transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] 
                                    opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:-translate-x-0
                                    ${link.children ? 'hidden md:flex' : 'flex'}`}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:rotate-45 transition-transform duration-500">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </div>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer Section */}
        <footer 
          className={`flex justify-between items-end pt-6 mt-2 border-t border-white/5
                      transition-all duration-1000 delay-300 ease-[cubic-bezier(0.19,1,0.22,1)]
                      ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
        >
           <div className="flex flex-col gap-3 w-full max-w-[70%]">
               <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/30">Connect</p>
               {/* Horizontal Social Links */}
               <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {socialLinks.map((link, i) => (
                <li key={link.name} style={{ transitionDelay: `${450 + (i * 50)}ms` }} className={`${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'} transition-all duration-700 ease-out`}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" 
                       className="text-[11px] font-medium text-white/50 hover:text-white transition-colors duration-300 flex items-center gap-2 group/social">
                       <span className="w-1 h-1 rounded-full bg-white/20 group-hover/social:bg-white group-hover/social:scale-150 transition-all duration-300"></span>
                       {link.name}
                    </a>
                </li>
                ))}
            </ul>
           </div>
          
          <button
            onClick={onCloseMenu}
            className="w-12 h-12 rounded-full flex items-center justify-center shrink-0
                       bg-white/5 text-white/70 border border-white/5
                       hover:bg-white hover:text-black hover:scale-110 active:scale-90 
                       transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group"
            aria-label="Close menu"
          >
            <MinusIcon className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500 ease-in-out" />
          </button>
        </footer>
      </div>
    </div>
  );
};


/**
 * Main App Component
 */
export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  
  const openMenu = () => setIsMenuOpen(true);
  const closeMenu = () => setIsMenuOpen(false);

  // Initial load animation
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <>
       {/* --- Font Injection --- */}
       <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600;800&display=swap');
        body { font-family: 'Inter', sans-serif; }
      `}</style>

      <div className="text-white h-screen w-full relative overflow-hidden bg-[#050505]">
        
        {/* Background content simulator */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
            <img 
              src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop" 
              alt="Background" 
              className="w-full h-full object-cover opacity-30 blur-[2px] scale-105 grayscale contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent mix-blend-multiply"></div>
            
            <div className="absolute bottom-40 left-8 md:left-16 max-w-3xl">
               <div className="overflow-hidden mb-3">
                  <p className="text-xs font-extrabold uppercase tracking-[0.4em] text-white/40 animate-pulse">Portfolio 2025</p>
               </div>
               <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-6 leading-[0.85] text-white mix-blend-overlay opacity-90">
                 Digital<br/>Architecture.
               </h1>
            </div>
        </div>

        {/* Backdrop */}
        <div
          className={`fixed inset-0 bg-black/40 backdrop-blur-[2px] z-40 transition-all duration-1000 ease-in-out
                      ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible delay-200'}`}
          onClick={closeMenu}
        />

        {/* The "closed" persistent bar */}
        <PersistentBar
          isVisible={isLoaded && !isMenuOpen}
          onOpenMenu={openMenu}
        />

        {/* The "open" menu overlay */}
        <MenuModal isOpen={isMenuOpen} onCloseMenu={closeMenu} />
      </div>
    </>
  );
}
