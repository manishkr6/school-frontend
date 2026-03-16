import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Play, Award, Users, BookOpen, Building2,
  Star, ChevronLeft, ChevronRight, Quote, Calendar,
  Bell, Monitor, Trophy, Music, FlaskConical, Bus,
  CheckCircle2, ExternalLink, Sparkles, TrendingUp, Globe
} from 'lucide-react';
import { newsAPI, eventsAPI, testimonialsAPI } from '../utils/api';

// ─── Animated Counter ──────────────────────────────────────────────────────
function Counter({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          let start = 0;
          const step = Math.ceil(end / (duration / 16));
          const timer = setInterval(() => {
            start += step;
            if (start >= end) { setCount(end); clearInterval(timer); }
            else setCount(start);
          }, 16);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ─── Section Wrapper with Reveal ───────────────────────────────────────────
function RevealSection({ children, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

export default function Home() {
  const [news, setNews] = useState([]);
  const [events, setEvents] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    newsAPI.getAll({ limit: 4 }).then(r => setNews(r.data)).catch(() => {});
    eventsAPI.getAll({ limit: 6 }).then(r => setEvents(r.data)).catch(() => {});
    testimonialsAPI.getAll().then(r => setTestimonials(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    if (testimonials.length === 0) return;
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, [testimonials.length]);

  const stats = [
    { label: 'Years of Excellence', value: 26, suffix: '+', icon: Award, color: 'from-blue-500 to-blue-700' },
    { label: 'Students Enrolled', value: 3500, suffix: '+', icon: Users, color: 'from-green-500 to-green-700' },
    { label: 'Expert Teachers', value: 180, suffix: '+', icon: BookOpen, color: 'from-purple-500 to-purple-700' },
    { label: 'Acres Campus', value: 25, suffix: ' Acres', icon: Building2, color: 'from-amber-500 to-orange-600' },
  ];

  const features = [
    { icon: Monitor, title: 'Smart Classrooms', desc: 'Every classroom equipped with interactive whiteboards, projectors, and high-speed internet for immersive digital learning experiences.', color: 'text-blue-600 bg-blue-50' },
    { icon: FlaskConical, title: 'Advanced Laboratories', desc: 'State-of-the-art Physics, Chemistry, Biology, and Computer Science labs with the latest equipment and safety standards.', color: 'text-green-600 bg-green-50' },
    { icon: Trophy, title: 'Sports Excellence', desc: 'Olympic-sized swimming pool, basketball courts, cricket ground, and indoor sports facility with certified coaches.', color: 'text-amber-600 bg-amber-50' },
    { icon: Globe, title: 'Global Curriculum', desc: 'CBSE curriculum enhanced with global exposure, international exchange programs, and 21st-century skill development.', color: 'text-purple-600 bg-purple-50' },
    { icon: Music, title: 'Arts & Culture', desc: 'Dedicated music rooms, dance studios, art galleries, and drama theater nurturing every student\'s creative potential.', color: 'text-pink-600 bg-pink-50' },
    { icon: Bus, title: 'Safe Transportation', desc: 'GPS-tracked fleet covering 50+ routes with trained drivers and attendants ensuring student safety door-to-door.', color: 'text-teal-600 bg-teal-50' },
  ];

  const achievements = [
    { year: '2024', title: 'National Science Olympiad', detail: '3 Gold, 2 Silver Medals', icon: '🥇' },
    { year: '2024', title: 'Green Campus Award', detail: 'Environmental Excellence', icon: '🌿' },
    { year: '2024', title: 'Board Exam Results', detail: '100% Pass | 85% above 90%', icon: '📊' },
    { year: '2023', title: 'CBSE Affiliation', detail: 'Excellence Certificate', icon: '🏛️' },
    { year: '2023', title: 'Inter-School Debate', detail: 'State Championship Winners', icon: '🏆' },
    { year: '2023', title: 'Best Sports School', detail: 'District Award', icon: '⚽' },
  ];

  const faqs = [
    { q: 'What is the admission process?', a: 'The admission process involves submitting an online application, followed by an entrance test/interview for Classes 1-12. For Nursery to KG, admission is based on age criteria and interaction.' },
    { q: 'What board does Green Valley follow?', a: 'Green Valley International School follows the CBSE (Central Board of Secondary Education) curriculum from Classes 1-12, with a global perspective added through international programs.' },
    { q: 'What facilities are available for students?', a: 'We offer smart classrooms, advanced science labs, computer lab with 60+ systems, library, sports complex, swimming pool, music rooms, art studio, cafeteria, and GPS-tracked transport.' },
    { q: 'Is there a hostel facility?', a: 'Yes, we have separate well-secured hostel facilities for boys and girls with all modern amenities, nutritious meals, and 24/7 supervision.' },
    { q: 'What extracurricular activities are available?', a: 'We offer 30+ extracurricular activities including music, dance, art, drama, robotics, debate, cricket, football, basketball, swimming, yoga, and various cultural clubs.' },
    { q: 'How can I track my child\'s progress?', a: 'Parents can track academic progress, attendance, and school updates through our Parent Portal app available on iOS and Android, with real-time notifications.' },
  ];

  const galleryPreviews = [
    { img: 'https://3.imimg.com/data3/AJ/LV/MY-8045672/school-college-events-photography.jpg', label: 'Smart Classroom' },
    { img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_NaYLPyMhryWaDty-D4nxL71XgQPEconEzg&s', label: 'Sports Day' },
    { img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNz8GwYbdmTLr_a4CbXAD3MmWKBOEJu8i0qg&s', label: 'Science Lab' },
    { img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShTyYGDEKFs37NJfhUFB58zVDxQXuYQSOHqg&s', label: 'Cultural Fest' },
    { img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlcPf9mWQKVevqPoSF1Qv4wUMSymITceLapw&s', label: 'Library' },
    { img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQlvEFoWeCZQt2URA_JLOfXRohUlTk4MMdnw&s', label: 'Music Room' },
  ];

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div>
      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://schoolarchitects.in/wp-content/uploads/2023/06/MIS_FRONT_2.png)' }}
        />
        <div className="absolute inset-0 hero-overlay" />
        {/* Dot Pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)', backgroundSize: '40px 40px' }}
        />
        {/* Floating Shapes */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-white/5 rounded-full animate-pulse-slow hidden lg:block" />
        <div className="absolute bottom-20 left-10 w-32 h-32 bg-secondary/20 rounded-full animate-float hidden lg:block" />

        <div className="relative max-w-7xl mx-auto px-4 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-2 text-sm font-semibold font-body mb-6">
              <Sparkles size={14} className="text-yellow-300" />
              <span>Admissions Open for 2025-26</span>
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Building Future Leaders Through{' '}
              <span className="relative">
                <span className="text-yellow-300">Quality Education</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 10" preserveAspectRatio="none">
                  <path d="M0,5 Q150,0 300,5" stroke="rgba(253,224,71,0.6)" strokeWidth="3" fill="none"/>
                </svg>
              </span>
            </h1>
            <p className="font-body text-lg text-white/85 leading-relaxed mb-8 max-w-lg">
              A premier CBSE institution delivering world-class education with state-of-the-art facilities, experienced faculty, and a nurturing environment for over 26 years.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/admissions" className="bg-white text-primary font-semibold font-body px-8 py-4 rounded-xl hover:bg-blue-50 hover:shadow-glow-blue transition-all duration-300 hover:-translate-y-1 flex items-center gap-2 text-base">
                Apply Now <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="bg-white/15 border border-white/30 text-white font-semibold font-body px-8 py-4 rounded-xl hover:bg-white/25 transition-all duration-300 flex items-center gap-2 text-base">
                <Play size={18} fill="white" /> Explore Campus
              </Link>
            </div>
            {/* Mini Badges */}
            <div className="flex flex-wrap gap-3 mt-8">
              {['CBSE Affiliated', '100% Board Results', 'ISO Certified', 'Award Winning'].map(b => (
                <span key={b} className="flex items-center gap-1.5 bg-white/10 border border-white/20 rounded-full px-3 py-1.5 text-xs font-semibold font-body text-white">
                  <CheckCircle2 size={12} className="text-green-300" /> {b}
                </span>
              ))}
            </div>
          </div>

          {/* Hero Right – Floating Cards */}
          <div className="hidden lg:flex flex-col gap-4 items-end animate-slide-in-right">
            <div className="glass rounded-2xl p-5 w-64 shadow-xl border border-white/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <TrendingUp size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-body text-xs text-slate-500">Board Results 2024</p>
                  <p className="font-heading font-bold text-xl text-dark">100% Pass</p>
                </div>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full" style={{ width: '85%' }} />
              </div>
              <p className="text-xs text-slate-500 mt-1.5 font-body">85% students scored above 90%</p>
            </div>
            <div className="glass rounded-2xl p-5 w-64 shadow-xl border border-white/20">
              <div className="flex -space-x-2 mb-2">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://randomuser.me/api/portraits/${i%2===0?'women':'men'}/${i*11}.jpg`} className="w-9 h-9 rounded-full border-2 border-white object-cover" alt="" />
                ))}
                <div className="w-9 h-9 rounded-full bg-primary border-2 border-white flex items-center justify-center text-white text-xs font-bold">+3K</div>
              </div>
              <p className="font-body font-semibold text-dark text-sm">3,500+ Happy Students</p>
              <div className="flex mt-1">
                {[1,2,3,4,5].map(i => <Star key={i} size={12} className="text-amber-400 fill-amber-400" />)}
                <span className="text-xs text-slate-500 ml-1 font-body">4.9 / 5</span>
              </div>
            </div>
            <div className="glass rounded-2xl p-5 w-64 shadow-xl border border-white/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
                  <Award size={20} className="text-secondary" />
                </div>
                <div>
                  <p className="font-body text-xs text-slate-500">Latest Award</p>
                  <p className="font-heading font-bold text-sm text-dark">Green Campus Award 2024</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 animate-bounce-slow">
          <span className="text-xs font-body">Scroll Down</span>
          <div className="w-5 h-8 border border-white/30 rounded-full flex justify-center pt-1">
            <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ── TICKER ────────────────────────────────────────────────────────── */}
      <div className="bg-primary py-3 overflow-hidden">
        <div className="ticker-container">
          <div className="ticker-content font-body text-sm text-white font-medium whitespace-nowrap">
            🎉 Admissions Open for 2025-26 &nbsp;|&nbsp; 📅 Annual Sports Day – January 25, 2025 &nbsp;|&nbsp; 🏆 Students Win National Science Olympiad – 3 Gold Medals &nbsp;|&nbsp; 📢 Parent-Teacher Meeting – February 14, 2025 &nbsp;|&nbsp; 🌟 100% Board Results 2024 – 85% Students Score Above 90% &nbsp;|&nbsp; 📚 Science Fair Registration Open &nbsp;|&nbsp; 🎭 Annual Cultural Fest 'Utsav 2025' – March 1, 2025 &nbsp;&nbsp;&nbsp;
          </div>
        </div>
      </div>

      {/* ── STATS ─────────────────────────────────────────────────────────── */}
      <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map(({ label, value, suffix, icon: Icon, color }) => (
              <RevealSection key={label}>
                <div className="card p-6 text-center hover-lift group">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon size={26} className="text-white" />
                  </div>
                  <div className="font-heading text-3xl md:text-4xl font-bold text-dark mb-1">
                    <Counter end={value} suffix={suffix} />
                  </div>
                  <p className="font-body text-slate-500 text-sm">{label}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <RevealSection className="text-center mb-14">
            <span className="section-subtitle">Why Choose Us</span>
            <h2 className="section-title mt-2 mb-4">A Complete Learning Ecosystem</h2>
            <p className="section-desc max-w-2xl mx-auto">
              We blend academic rigor with innovative teaching methodologies, world-class infrastructure, and dedicated mentorship to shape well-rounded individuals.
            </p>
          </RevealSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <RevealSection key={f.title}>
                <div className="card p-6 hover-lift group cursor-default border border-transparent hover:border-primary/10">
                  <div className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <f.icon size={22} />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-dark mb-2">{f.title}</h3>
                  <p className="font-body text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRINCIPAL'S MESSAGE ──────────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-white to-secondary/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <RevealSection>
              <div className="relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGwtYA6fiYp65HOiAbfG80gZVEsrknJB0zfw&s"
                    alt="Principal Dr. Meera Krishnamurthy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent" />
                </div>
                {/* Badge */}
                <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl p-4 shadow-card border border-slate-100">
                  <p className="font-body text-xs text-slate-500">Principal</p>
                  <p className="font-heading font-bold text-dark">Dr. Meera Krishnamurthy</p>
                  <div className="flex mt-1">
                    {[1,2,3,4,5].map(i => <Star key={i} size={11} className="text-amber-400 fill-amber-400" />)}
                  </div>
                </div>
              </div>
            </RevealSection>
            <RevealSection>
              <span className="section-subtitle">Principal's Message</span>
              <h2 className="section-title mt-2 mb-5">
                Nurturing Excellence,<br />
                <span className="text-gradient">Inspiring Futures</span>
              </h2>
              <div className="relative">
                <Quote size={48} className="text-primary/15 absolute -top-3 -left-2" />
                <p className="font-body text-slate-600 leading-relaxed mb-4 pl-4 italic">
                  "At Green Valley International School, we believe every child is unique and deserves an education that celebrates their individuality while preparing them for the challenges of tomorrow."
                </p>
              </div>
              <p className="font-body text-slate-600 leading-relaxed mb-4">
                Our dedicated team of 180+ expert educators work tirelessly to create a learning environment where curiosity thrives, innovation is celebrated, and every student is empowered to reach their full potential.
              </p>
              <p className="font-body text-slate-600 leading-relaxed mb-6">
                With cutting-edge infrastructure, a holistic curriculum, and a strong value system, we are committed to building not just academic achievers, but compassionate global citizens.
              </p>
              <div className="flex items-center gap-4">
                <img src="https://randomuser.me/api/portraits/women/55.jpg" className="w-14 h-14 rounded-2xl object-cover border-2 border-primary/20" alt="" />
                <div>
                  <p className="font-heading font-bold text-dark">Dr. Meera Krishnamurthy</p>
                  <p className="font-body text-slate-500 text-sm">Principal, Green Valley International School</p>
                  <p className="font-body text-primary text-xs font-semibold mt-0.5">Ph.D. Education | 28 Years Experience</p>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* ── NEWS & EVENTS ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Latest News */}
            <div className="lg:col-span-2">
              <RevealSection>
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <span className="section-subtitle">Latest Updates</span>
                    <h2 className="section-title mt-1">News & Announcements</h2>
                  </div>
                  <Link to="/notices" className="text-primary font-semibold font-body text-sm flex items-center gap-1 hover:gap-2 transition-all">
                    View All <ArrowRight size={16} />
                  </Link>
                </div>
              </RevealSection>
              <div className="space-y-4">
                {(news.length > 0 ? news : [
                  { id:1, title:'Students Win National Science Olympiad', date:'2024-12-08', category:'Achievement', image:'https://static.vecteezy.com/system/resources/thumbnails/050/616/687/small/back-to-school-modern-social-media-post-design-banner-vector.jpg', excerpt:'Our students brought pride by winning 3 gold medals at the National Science Olympiad held in New Delhi.' },
                  { id:2, title:'New Computer Lab Inaugurated with AI Tools', date:'2024-12-01', category:'Infrastructure', image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4uSlAvEA28o4cq0UKlCiA1ZatfM3s_6qK9w&s', excerpt:'State-of-the-art computer lab with 60 systems and AI-powered learning software inaugurated.' },
                  { id:3, title:"School Receives 'Green Campus Award 2024'", date:'2024-11-20', category:'Award', image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5erqaQ6uQ-gFAhKFyeS1IhUPy1Acjz3YxVA&s', excerpt:'Awarded the prestigious Green Campus Award for eco-friendly initiatives and sustainability.' },
                  { id:4, title:'Board Exam 2024: 100% Pass Rate Achieved', date:'2024-11-10', category:'Academic', image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpBC1jY7n6Ua11ObFNmkFI_cglQIHkAflQsw&s', excerpt:'85% of students scored above 90% in board examinations — a historic milestone for our school.' },
                ]).map(item => (
                  <RevealSection key={item.id}>
                    <div className="card hover-lift flex gap-4 p-4 group">
                      <div className="img-zoom w-24 h-20 rounded-xl overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="tag bg-primary/10 text-primary text-xs">{item.category}</span>
                          <span className="text-slate-400 text-xs font-body">{formatDate(item.date)}</span>
                        </div>
                        <h3 className="font-heading font-bold text-dark text-sm leading-tight mb-1 group-hover:text-primary transition-colors line-clamp-1">{item.title}</h3>
                        <p className="font-body text-slate-500 text-xs leading-relaxed line-clamp-2">{item.excerpt}</p>
                      </div>
                    </div>
                  </RevealSection>
                ))}
              </div>
            </div>

            {/* Upcoming Events */}
            <div>
              <RevealSection>
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <span className="section-subtitle">Schedule</span>
                    <h2 className="font-heading text-2xl font-bold text-dark mt-1">Upcoming Events</h2>
                  </div>
                </div>
              </RevealSection>
              <div className="space-y-3">
                {(events.length > 0 ? events : [
                  { id:1, title:'Annual Sports Day', date:'2025-01-25', time:'8:00 AM', category:'Sports', color:'green' },
                  { id:2, title:'Republic Day Celebration', date:'2025-01-26', time:'9:00 AM', category:'National', color:'blue' },
                  { id:3, title:'Science & Innovation Fair', date:'2025-02-10', time:'10:00 AM', category:'Academic', color:'purple' },
                  { id:4, title:'Parent-Teacher Meeting', date:'2025-02-14', time:'9:00 AM', category:'Meeting', color:'orange' },
                  { id:5, title:"Cultural Fest 'Utsav 2025'", date:'2025-03-01', time:'5:00 PM', category:'Cultural', color:'red' },
                ]).slice(0, 5).map(ev => {
                  const d = new Date(ev.date);
                  const colorMap = { green:'bg-green-100 text-green-700', blue:'bg-blue-100 text-blue-700', purple:'bg-purple-100 text-purple-700', orange:'bg-orange-100 text-orange-700', red:'bg-red-100 text-red-700', teal:'bg-teal-100 text-teal-700' };
                  const cls = colorMap[ev.color] || 'bg-blue-100 text-blue-700';
                  return (
                    <RevealSection key={ev.id}>
                      <div className={`card p-4 flex gap-3 hover-lift border-l-4 ${ev.color === 'green' ? 'border-green-400' : ev.color === 'orange' ? 'border-orange-400' : ev.color === 'purple' ? 'border-purple-400' : ev.color === 'red' ? 'border-red-400' : 'border-blue-400'}`}>
                        <div className="flex-shrink-0 w-12 h-12 bg-slate-50 rounded-xl flex flex-col items-center justify-center border border-slate-100">
                          <span className="font-heading font-bold text-dark text-lg leading-none">{d.getDate()}</span>
                          <span className="font-body text-slate-400 text-xs">{d.toLocaleString('en', { month: 'short' })}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-heading font-bold text-dark text-sm leading-tight line-clamp-1">{ev.title}</p>
                          <p className="font-body text-slate-400 text-xs mt-0.5">{ev.time} · {ev.venue || ev.category}</p>
                          <span className={`tag text-xs mt-1 ${cls}`}>{ev.category}</span>
                        </div>
                      </div>
                    </RevealSection>
                  );
                })}
                <Link to="/notices" className="block text-center text-primary font-semibold font-body text-sm py-3 hover:bg-primary/5 rounded-xl transition-colors">
                  View Full Calendar →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ACHIEVEMENTS ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50/30">
        <div className="max-w-7xl mx-auto px-4">
          <RevealSection className="text-center mb-12">
            <span className="section-subtitle">Our Pride</span>
            <h2 className="section-title mt-2 mb-4">Student Achievements</h2>
            <p className="section-desc max-w-xl mx-auto">Our students consistently excel in academics, sports, arts, and competitions at state, national, and international levels.</p>
          </RevealSection>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {achievements.map((a, i) => (
              <RevealSection key={i}>
                <div className="card p-5 hover-lift text-center group">
                  <div className="text-4xl mb-3">{a.icon}</div>
                  <span className="tag bg-primary/10 text-primary text-xs mb-2">{a.year}</span>
                  <h3 className="font-heading font-bold text-dark text-base mb-1">{a.title}</h3>
                  <p className="font-body text-slate-500 text-sm">{a.detail}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY PREVIEW ────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="section-subtitle">Visual Tour</span>
              <h2 className="section-title mt-2">Life at Green Valley</h2>
            </div>
            <Link to="/gallery" className="btn-outline text-sm py-2.5 px-5 self-start md:self-auto">
              View Full Gallery <ArrowRight size={16} />
            </Link>
          </RevealSection>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryPreviews.map((item, i) => (
              <RevealSection key={i}>
                <Link to="/gallery" className={`img-zoom block rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 group ${i === 0 ? 'md:row-span-2' : ''}`}>
                  <div className="relative" style={{ aspectRatio: i === 0 ? '4/5' : '4/3' }}>
                    <img src={item.img} alt={item.label} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="text-white font-heading font-semibold text-sm">{item.label}</span>
                    </div>
                  </div>
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4">
          <RevealSection className="text-center mb-12">
            <span className="section-subtitle">Testimonials</span>
            <h2 className="section-title mt-2 mb-4">What Our Community Says</h2>
          </RevealSection>
          <div className="max-w-3xl mx-auto">
            {(testimonials.length > 0 ? testimonials : [
              { id:1, name:'Priya Sharma', role:'Parent of Class 8 Student', image:'https://randomuser.me/api/portraits/women/44.jpg', rating:5, text:"Green Valley has transformed my daughter completely. The teachers here are not just educators but mentors who genuinely care about each student's growth." },
              { id:2, name:'Rajesh Kumar', role:'Parent of Class 11 Student', image:'https://randomuser.me/api/portraits/men/32.jpg', rating:5, text:"The academic excellence combined with extracurricular activities at Green Valley is outstanding. My son has grown into a confident, well-rounded individual." },
              { id:3, name:'Ananya Patel', role:'Alumni - Class of 2023', image:'https://randomuser.me/api/portraits/women/65.jpg', rating:5, text:"Green Valley gave me the foundation to get into my dream college. The teachers pushed me to achieve my best while making learning fun and engaging." },
            ])[activeTestimonial % Math.max(testimonials.length, 3)] && (
              <RevealSection>
                <div className="card p-8 md:p-10 text-center relative">
                  <Quote size={48} className="text-primary/15 mx-auto mb-4" />
                  <p className="font-body text-slate-600 text-lg leading-relaxed italic mb-8">
                    "{(testimonials.length > 0 ? testimonials : [
                      { text:"Green Valley has transformed my daughter completely. The teachers here are not just educators but mentors who genuinely care about each student's growth." },
                      { text:"The academic excellence combined with extracurricular activities at Green Valley is outstanding. My son has grown into a confident, well-rounded individual." },
                      { text:"Green Valley gave me the foundation to get into my dream college. The teachers pushed me to achieve my best while making learning fun and engaging." },
                    ])[activeTestimonial % 3].text}"
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <img
                      src={(testimonials.length > 0 ? testimonials : [
                        {image:'https://randomuser.me/api/portraits/women/44.jpg'},
                        {image:'https://randomuser.me/api/portraits/men/32.jpg'},
                        {image:'https://randomuser.me/api/portraits/women/65.jpg'},
                      ])[activeTestimonial % 3].image}
                      className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
                      alt=""
                    />
                    <div className="text-left">
                      <p className="font-heading font-bold text-dark">
                        {(testimonials.length > 0 ? testimonials : [
                          {name:'Priya Sharma'},{name:'Rajesh Kumar'},{name:'Ananya Patel'}
                        ])[activeTestimonial % 3].name}
                      </p>
                      <p className="font-body text-slate-500 text-sm">
                        {(testimonials.length > 0 ? testimonials : [
                          {role:'Parent of Class 8 Student'},{role:'Parent of Class 11 Student'},{role:'Alumni - Class of 2023'}
                        ])[activeTestimonial % 3].role}
                      </p>
                    </div>
                  </div>
                  {/* Nav Dots */}
                  <div className="flex justify-center gap-2 mt-6">
                    {[0,1,2].map(i => (
                      <button
                        key={i}
                        onClick={() => setActiveTestimonial(i)}
                        className={`transition-all duration-300 rounded-full h-2 ${activeTestimonial % 3 === i ? 'bg-primary w-6' : 'bg-slate-300 w-2'}`}
                      />
                    ))}
                  </div>
                </div>
              </RevealSection>
            )}
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <RevealSection className="text-center mb-12">
            <span className="section-subtitle">FAQ</span>
            <h2 className="section-title mt-2 mb-4">Frequently Asked Questions</h2>
            <p className="section-desc">Have questions? We have answers. Reach out to us if you need more information.</p>
          </RevealSection>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <RevealSection key={i}>
                <div className="card overflow-visible">
                  <button
                    className="w-full flex items-center justify-between p-5 text-left"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="font-heading font-bold text-dark text-base pr-4">{faq.q}</span>
                    <ChevronRight size={20} className={`text-primary flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-90' : ''}`} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-40' : 'max-h-0'}`}>
                    <p className="px-5 pb-5 font-body text-slate-500 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── ADMISSION CTA ─────────────────────────────────────────────────── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary-700 to-secondary" />
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}
        />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <RevealSection>
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-2 text-sm font-semibold font-body text-white mb-6">
              <Bell size={14} className="animate-bounce-slow" /> Admissions Now Open!
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
              Secure Your Child's Future<br />at Green Valley
            </h2>
            <p className="font-body text-white/85 text-lg mb-8 max-w-2xl mx-auto">
              Limited seats available for 2025-26. Join our family of 3,500+ students and give your child the best education they deserve.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/admissions" className="bg-white text-primary font-bold font-body px-8 py-4 rounded-xl hover:shadow-glow-blue hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 text-base">
                Apply Now – It's Free <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="bg-white/15 border-2 border-white/30 text-white font-bold font-body px-8 py-4 rounded-xl hover:bg-white/25 transition-all duration-300 text-base">
                Schedule a Campus Visit
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-6 mt-10">
              {['No Application Fee', 'Quick Response', 'Merit Scholarships', 'Flexible Fee Plans'].map(b => (
                <div key={b} className="flex items-center gap-2 text-white/80 font-body text-sm">
                  <CheckCircle2 size={16} className="text-green-300" /> {b}
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}