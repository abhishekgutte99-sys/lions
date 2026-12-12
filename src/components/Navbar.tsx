import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { INSTITUTE_CONFIG } from '../data/institute';
import { InstituteLogo } from './InstituteLogo';

interface NavItem {
  label: string;
  to: string;
  isSection?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Courses', to: '/courses' },
  { label: 'Why Choose Us', to: '/#why-choose-us', isSection: true },
  { label: 'Results', to: '/results' },
  { label: 'Faculty', to: '/faculty' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleWhyChooseUsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById('why-choose-us');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      navigate('/#why-choose-us');
    }
  };

  const isWhyActive = location.pathname === '/' && location.hash === '#why-choose-us';

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-shadow duration-150 bg-white border-b border-slate-200/90 ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Brand Wordmark with Official Circular Emblem */}
        <Link
          to="/"
          aria-label={INSTITUTE_CONFIG.instituteName}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
        >
          <InstituteLogo size="sm" />
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#10264A] whitespace-nowrap">
            {INSTITUTE_CONFIG.shortName} ({INSTITUTE_CONFIG.acronym})
          </span>
        </Link>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-3.5 xl:gap-5"
        >
          {NAV_ITEMS.map((item) => {
            if (item.isSection) {
              return (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={handleWhyChooseUsClick}
                  className={`relative py-2 text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isWhyActive
                      ? 'text-[#10264A] font-semibold'
                      : 'text-[#475467] hover:text-[#10264A]'
                  }`}
                >
                  {item.label}
                  {isWhyActive && (
                    <span
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#D6AD55]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            }

            return (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => {
                  const active = isActive && !(item.to === '/' && isWhyActive);
                  return `relative py-2 text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'text-[#10264A] font-semibold'
                      : 'text-[#475467] hover:text-[#10264A]'
                  }`;
                }}
              >
                {({ isActive }) => {
                  const active = isActive && !(item.to === '/' && isWhyActive);
                  return (
                    <>
                      {item.label}
                      {active && (
                        <span
                          className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#D6AD55]"
                          aria-hidden="true"
                        />
                      )}
                    </>
                  );
                }}
              </NavLink>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action & Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/admissions"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs xl:text-sm font-semibold text-white bg-[#10264A] hover:bg-[#174A7E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Admission Enquiry
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#10264A] hover:bg-[#F5F7FA] transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 shadow-lg"
        >
          <p className="px-3 pb-2 text-xs font-medium text-[#475467] border-b border-slate-100">
            {INSTITUTE_CONFIG.instituteName}
          </p>
          <ul className="mt-2 space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                {item.isSection ? (
                  <a
                    href={item.to}
                    onClick={handleWhyChooseUsClick}
                    className={`flex items-center min-h-[44px] px-3 rounded-md text-sm font-medium transition-colors ${
                      isWhyActive
                        ? 'bg-[#F5F7FA] text-[#10264A] font-semibold'
                        : 'text-[#1D2939] hover:bg-[#F5F7FA]'
                    }`}
                  >
                    {item.label}
                  </a>
                ) : (
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center min-h-[44px] px-3 rounded-md text-sm font-medium transition-colors ${
                        isActive && !(item.to === '/' && isWhyActive)
                          ? 'bg-[#F5F7FA] text-[#10264A] font-semibold'
                          : 'text-[#1D2939] hover:bg-[#F5F7FA]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t border-slate-200">
            <Link
              to="/admissions"
              className="flex items-center justify-center w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white bg-[#10264A] hover:bg-[#174A7E] rounded-md transition-colors"
            >
              Admission Enquiry
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
