import { Link } from 'react-router-dom';
import { GraduationCap, Home, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
          <GraduationCap size={48} className="text-white" />
        </div>
        <h1 className="font-heading text-8xl font-bold text-primary mb-2">404</h1>
        <h2 className="font-heading text-2xl font-bold text-dark mb-3">Page Not Found</h2>
        <p className="font-body text-slate-500 mb-8">Oops! The page you're looking for seems to have gone on a field trip. Let's get you back on track.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/" className="btn-primary">
            <Home size={18} /> Back to Home
          </Link>
          <Link to="/contact" className="btn-outline">
            Contact Us <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
