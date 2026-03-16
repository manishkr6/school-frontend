import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, ChevronDown, GraduationCap, BookOpen, Users, Image, Bell, PhoneCall, LogIn } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/', icon: null },
  { name: 'About', path: '/about', icon: null },
  { name: 'Admissions', path: '/admissions', icon: null },
  { name: 'Notice Board', path: '/notices', icon: null },
  { name: 'Gallery', path: '/gallery', icon: null },
  { name: 'Contact', path: '/contact', icon: null },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location]);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary text-white py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm font-body">
          <div className="flex items-center gap-6">
            <a href="tel:+911234567890" className="flex items-center gap-2 hover:text-blue-200 transition-colors">
              <Phone size={13} />
              <span>+91 123 456 7890</span>
            </a>
            <a href="mailto:info@greenvalleyschool.edu" className="flex items-center gap-2 hover:text-blue-200 transition-colors">
              <Mail size={13} />
              <span>info@greenvalleyschool.edu</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-blue-200 text-xs">🎉 Admissions Open 2025-26 | Apply Now!</span>
            <Link to="/portal" className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full text-xs font-semibold transition-all">
              Student Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'glass shadow-nav border-b border-white/20' 
          : 'bg-white border-b border-slate-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-18 py-3">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-md group-hover:shadow-glow-blue transition-all duration-300">
                <GraduationCap size={24} className="text-white" />
              </div>
              <div>
                <div className="font-heading font-bold text-dark text-base leading-tight">Green Valley</div>
                <div className="font-body text-primary text-xs font-semibold tracking-wide">International School</div>
              </div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`nav-link px-4 py-2 rounded-lg text-sm font-medium font-body transition-all duration-200 ${
                    location.pathname === link.path
                      ? 'text-primary bg-primary/8 active'
                      : 'text-slate-700 hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link to="/portal" className="flex items-center gap-2 text-sm font-semibold font-body text-slate-700 hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-slate-50">
                <LogIn size={16} />
                Portal
              </Link>
              <Link to="/admissions" className="btn-primary text-sm px-5 py-2.5">
                Apply Now
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="bg-white border-t border-slate-100 px-4 py-4 space-y-1">
            {/* Mobile Top Info */}
            <div className="flex flex-col gap-2 mb-4 p-3 bg-primary/5 rounded-xl">
              <a href="tel:+911234567890" className="flex items-center gap-2 text-sm text-primary font-medium">
                <Phone size={14} /> +91 123 456 7890
              </a>
              <a href="mailto:info@greenvalleyschool.edu" className="flex items-center gap-2 text-sm text-primary font-medium">
                <Mail size={14} /> info@greenvalleyschool.edu
              </a>
            </div>
            
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center px-4 py-3 rounded-xl text-sm font-semibold font-body transition-all ${
                  location.pathname === link.path
                    ? 'bg-primary text-white'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-3 flex flex-col gap-3">
              <Link to="/portal" className="btn-outline w-full justify-center text-sm py-3">
                <LogIn size={16} /> Student/Parent Portal
              </Link>
              <Link to="/admissions" className="btn-primary w-full justify-center text-sm py-3">
                Apply for Admission
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
