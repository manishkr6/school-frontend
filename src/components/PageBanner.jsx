import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function PageBanner({ title, subtitle, breadcrumbs = [], bgImage }) {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: bgImage ? `url(${bgImage})` : 'none' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-navy/85 to-primary/70" />
      </div>

      {/* Decorative Shapes */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/20 rounded-full translate-y-1/2 -translate-x-1/4" />
      <div className="absolute inset-0 opacity-10" 
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} 
      />

      <div className="relative max-w-7xl mx-auto px-4 text-center">
        {/* Breadcrumb */}
        <nav className="flex items-center justify-center gap-2 text-white/70 text-sm font-body mb-5">
          <Link to="/" className="flex items-center gap-1 hover:text-white transition-colors">
            <Home size={14} />
            Home
          </Link>
          {breadcrumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-2">
              <ChevronRight size={14} />
              {crumb.path ? (
                <Link to={crumb.path} className="hover:text-white transition-colors">{crumb.label}</Link>
              ) : (
                <span className="text-white font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        {subtitle && (
          <div className="inline-block px-4 py-1.5 bg-white/15 rounded-full text-white/90 text-sm font-semibold font-body mb-4 border border-white/20">
            {subtitle}
          </div>
        )}
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
          {title}
        </h1>
      </div>
    </section>
  );
}
