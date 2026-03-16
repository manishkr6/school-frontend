import { Link } from 'react-router-dom';
import { GraduationCap, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube, ArrowRight, Heart } from 'lucide-react';

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Admissions', path: '/admissions' },
  { name: 'Notice Board', path: '/notices' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact Us', path: '/contact' },
];

const programLinks = [
  { name: 'Pre-Primary (Nursery-KG)', path: '/admissions' },
  { name: 'Primary School (1-5)', path: '/admissions' },
  { name: 'Middle School (6-8)', path: '/admissions' },
  { name: 'Secondary School (9-10)', path: '/admissions' },
  { name: 'Senior Secondary (11-12)', path: '/admissions' },
  { name: 'Download Prospectus', path: '/admissions' },
];

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      {/* Newsletter Banner */}
      <div className="bg-gradient-to-r from-primary to-secondary py-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-heading text-2xl font-bold text-white">Stay Updated with School News</h3>
            <p className="text-white/80 font-body mt-1">Subscribe to receive latest updates, event notifications & more</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 md:w-72 px-4 py-3 rounded-xl border-0 text-dark font-body focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button className="bg-white text-primary px-6 py-3 rounded-xl font-semibold font-body hover:bg-blue-50 transition-colors flex items-center gap-2">
              Subscribe <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <GraduationCap size={24} className="text-white" />
              </div>
              <div>
                <div className="font-heading font-bold text-white text-base">Green Valley</div>
                <div className="font-body text-primary-300 text-xs font-medium">International School</div>
              </div>
            </div>
            <p className="text-slate-400 font-body text-sm leading-relaxed mb-5">
              Building future leaders through quality education, innovation, and holistic development since 1998.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Facebook, href: '#', color: 'hover:bg-blue-600' },
                { icon: Twitter, href: '#', color: 'hover:bg-sky-500' },
                { icon: Instagram, href: '#', color: 'hover:bg-pink-600' },
                { icon: Youtube, href: '#', color: 'hover:bg-red-600' },
              ].map(({ icon: Icon, href, color }) => (
                <a key={href + color} href={href} className={`w-9 h-9 rounded-lg bg-slate-800 ${color} flex items-center justify-center transition-all duration-200 hover:-translate-y-1`}>
                  <Icon size={16} className="text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-white text-lg mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="flex items-center gap-2 text-slate-400 hover:text-white text-sm font-body transition-colors group">
                    <ArrowRight size={12} className="text-primary group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-heading font-bold text-white text-lg mb-5">Programs</h4>
            <ul className="space-y-3">
              {programLinks.map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="flex items-center gap-2 text-slate-400 hover:text-white text-sm font-body transition-colors group">
                    <ArrowRight size={12} className="text-secondary group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-bold text-white text-lg mb-5">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin size={18} className="text-primary flex-shrink-0 mt-0.5" />
                <p className="text-slate-400 text-sm font-body">123 Education Boulevard, Green Valley Campus, Bengaluru, Karnataka - 560001</p>
              </div>
              <div className="flex gap-3">
                <Phone size={18} className="text-primary flex-shrink-0" />
                <div className="text-slate-400 text-sm font-body">
                  <div>+91 123 456 7890</div>
                  <div>+91 987 654 3210</div>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail size={18} className="text-primary flex-shrink-0" />
                <div className="text-slate-400 text-sm font-body">
                  <div>info@greenvalleyschool.edu</div>
                  <div>admissions@greenvalleyschool.edu</div>
                </div>
              </div>
            </div>
            <div className="mt-5 p-3 bg-slate-800 rounded-xl">
              <p className="text-xs font-body text-slate-400 mb-1">School Hours</p>
              <p className="text-white text-sm font-semibold font-body">Mon–Fri: 8:00 AM – 3:30 PM</p>
              <p className="text-white text-sm font-semibold font-body">Saturday: 8:00 AM – 12:30 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-sm font-body text-slate-500">
          <p>© {new Date().getFullYear()} Green Valley International School. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart size={13} className="text-red-500 fill-red-500" /> for quality education
          </p>
          <div className="flex items-center gap-4">
            <Link to="/" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/" className="hover:text-white transition-colors">Terms of Use</Link>
            <Link to="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
