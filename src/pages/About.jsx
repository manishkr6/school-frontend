import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Award, Users, BookOpen, Target, Eye, Heart, Shield, Lightbulb, Globe, ArrowRight, CheckCircle2, Quote } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { facultyAPI } from '../utils/api';

function RevealSection({ children, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

const facilities = [
  { icon: '📚', title: 'Library', desc: '25,000+ books, digital catalogs, dedicated reading rooms and research zones.' },
  { icon: '🔬', title: 'Science Labs', desc: '3 advanced labs — Physics, Chemistry, Biology — with latest equipment and safety standards.' },
  { icon: '💻', title: 'Computer Lab', desc: '60 high-performance systems with AI-powered learning software and high-speed fiber internet.' },
  { icon: '⚽', title: 'Sports Complex', desc: 'Cricket ground, basketball courts, swimming pool, gym, and indoor sports facilities.' },
  { icon: '🎨', title: 'Arts & Music', desc: 'Dedicated studio for visual arts, music rooms with instruments, and a 400-seat auditorium.' },
  { icon: '🚌', title: 'Transportation', desc: 'GPS-tracked fleet covering 50+ routes with trained drivers and attendants.' },
  { icon: '🍽️', title: 'Cafeteria', desc: 'Hygienic, nutritious meals prepared fresh daily with choices for all dietary needs.' },
  { icon: '🏥', title: 'Medical Center', desc: 'Full-time nurse, visiting doctor, and emergency first-aid facilities on campus.' },
];

const values = [
  { icon: Shield, title: 'Integrity', desc: 'We uphold the highest standards of honesty and ethical behavior in everything we do.', color: 'from-blue-500 to-blue-700' },
  { icon: Lightbulb, title: 'Innovation', desc: 'We embrace new ideas, creative thinking, and modern approaches to education.', color: 'from-amber-500 to-orange-600' },
  { icon: Heart, title: 'Compassion', desc: 'We foster empathy, kindness, and a genuine concern for the well-being of others.', color: 'from-rose-500 to-pink-600' },
  { icon: Globe, title: 'Excellence', desc: 'We pursue the highest standards of academic and personal achievement in all endeavors.', color: 'from-green-500 to-emerald-600' },
];

const milestones = [
  { year: '1998', title: 'School Founded', desc: 'Established with 200 students and a vision to transform education.' },
  { year: '2003', title: 'CBSE Affiliation', desc: 'Received full CBSE affiliation and expanded to Classes 1–12.' },
  { year: '2008', title: 'New Campus', desc: 'Moved to 25-acre green campus with state-of-the-art infrastructure.' },
  { year: '2012', title: 'Smart Classrooms', desc: 'Pioneered digital learning with interactive whiteboards in all classrooms.' },
  { year: '2018', title: '1000+ Alumni', desc: 'Celebrated 1,000 alumni milestone with notable achievers across fields.' },
  { year: '2024', title: 'Green Campus Award', desc: 'Recognized nationally for eco-friendly campus and sustainability initiatives.' },
];

export default function About() {
  const [faculty, setFaculty] = useState([]);

  useEffect(() => {
    facultyAPI.getAll().then(r => setFaculty(r.data)).catch(() => {});
  }, []);

  const demoFaculty = [
    { id:1, name:'Dr. Meera Krishnamurthy', designation:'Principal', qualification:'Ph.D. Education Management', experience:'28 years', image:'https://www.teachermagazine.com/assets/images/teacher/Retracing-the-story-of-schoolteachers.jpg', department:'Administration' },
    { id:2, name:'Mr. Arun Verma', designation:'Vice Principal', qualification:'M.Sc. Physics, B.Ed.', experience:'20 years', image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRX_yIdq_vFlG_6izPsBzObt4LxYEeQQDQMPw&s', department:'Science' },
    { id:3, name:'Ms. Sunita Rao', designation:'Mathematics Teacher', qualification:'M.Sc. Mathematics', experience:'15 years', image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ92Yj98sLRKAD55tpKOxD79X2q-dxm7omzUA&s', department:'Mathematics' },
    { id:4, name:'Mr. Deepak Joshi', designation:'Head of English', qualification:'M.A. English Literature', experience:'18 years', image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL_wFQ_aTpsWNsC4j2ektCOoZPRzDE3UymFw&s', department:'Languages' },
    { id:5, name:'Ms. Anita Gupta', designation:'Computer Science', qualification:'M.Tech Computer Science', experience:'12 years', image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT96PPdulrrgOi9vc5pV83Nfy4rmDSyd6Sdzg&s', department:'Technology' },
    { id:6, name:'Mr. Vijay Singh', designation:'P.E. Director', qualification:'M.P.Ed.', experience:'16 years', image:'https://media.istockphoto.com/id/1205280070/photo/man-in-front-of-blackboard-at-school.jpg?s=612x612&w=0&k=20&c=vo8t_rz87SK6fDIHK4t6ry9J-hcQvWcS7R1iQY3oEqw=', department:'Sports' },
  ];

  const displayFaculty = faculty.length > 0 ? faculty : demoFaculty;

  return (
    <div>
      <PageBanner
        title="About Green Valley"
        subtitle="Our Story"
        breadcrumbs={[{ label: 'About Us' }]}
        bgImage="https://images.unsplash.com/photo-1562774053-701939374585?w=1920&q=80"
      />

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <RevealSection>
              <div className="card p-8 h-full border-t-4 border-primary hover-lift">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5">
                  <Target size={24} className="text-primary" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-dark mb-4">Our Mission</h3>
                <p className="font-body text-slate-600 leading-relaxed">
                  To provide a world-class education that ignites curiosity, fosters critical thinking, and nurtures character. We empower every student to discover their unique potential and become compassionate, responsible global citizens who contribute positively to society.
                </p>
              </div>
            </RevealSection>
            <RevealSection>
              <div className="card p-8 h-full border-t-4 border-secondary hover-lift">
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-5">
                  <Eye size={24} className="text-secondary" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-dark mb-4">Our Vision</h3>
                <p className="font-body text-slate-600 leading-relaxed">
                  To be the most trusted and transformative educational institution in the region — one that combines academic excellence with holistic development, creating future-ready leaders who are equipped to navigate and shape an ever-changing world with confidence and integrity.
                </p>
              </div>
            </RevealSection>
          </div>

          {/* School Story */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <RevealSection>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1562774053-701939374585?w=700&q=80" alt="School Building" className="w-full object-cover aspect-[4/3]" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
                <div className="absolute bottom-5 left-5 bg-white rounded-xl px-4 py-3 shadow-lg">
                  <p className="font-body text-xs text-slate-500">Established</p>
                  <p className="font-heading font-bold text-2xl text-primary">1998</p>
                </div>
              </div>
            </RevealSection>
            <RevealSection>
              <span className="section-subtitle">Our History</span>
              <h2 className="section-title mt-2 mb-5">26 Years of Shaping Tomorrow's Leaders</h2>
              <p className="font-body text-slate-600 leading-relaxed mb-4">
                Green Valley International School was founded in 1998 by visionary educators who believed that quality education should be accessible, engaging, and transformative. Starting with just 200 students and 15 teachers in a modest building, we have grown into one of the region's most respected educational institutions.
              </p>
              <p className="font-body text-slate-600 leading-relaxed mb-6">
                Today, our 25-acre green campus houses over 3,500 students from diverse backgrounds, guided by 180+ dedicated educators. Our commitment to excellence has remained unwavering across every decade of growth.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Students Enrolled', value: '3,500+' },
                  { label: 'Expert Teachers', value: '180+' },
                  { label: 'Board Pass Rate', value: '100%' },
                  { label: 'Awards Won', value: '50+' },
                ].map(s => (
                  <div key={s.label} className="bg-primary/5 rounded-xl p-4 text-center">
                    <div className="font-heading font-bold text-2xl text-primary">{s.value}</div>
                    <div className="font-body text-slate-500 text-xs mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* School Values */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <RevealSection className="text-center mb-12">
            <span className="section-subtitle">What We Stand For</span>
            <h2 className="section-title mt-2 mb-4">Our Core Values</h2>
          </RevealSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(v => (
              <RevealSection key={v.title}>
                <div className="card p-6 hover-lift text-center group">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${v.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                    <v.icon size={24} className="text-white" />
                  </div>
                  <h3 className="font-heading font-bold text-dark text-xl mb-2">{v.title}</h3>
                  <p className="font-body text-slate-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <RevealSection className="text-center mb-12">
            <span className="section-subtitle">Milestones</span>
            <h2 className="section-title mt-2 mb-4">Our Journey Through the Years</h2>
          </RevealSection>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-secondary -translate-x-1/2 hidden md:block" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <RevealSection key={m.year}>
                  <div className={`relative flex flex-col md:flex-row gap-6 items-center ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <div className="card p-5 hover-lift inline-block w-full md:max-w-xs">
                        <span className="font-body text-xs font-bold text-primary uppercase tracking-wide">{m.year}</span>
                        <h3 className="font-heading font-bold text-dark mt-1 text-lg">{m.title}</h3>
                        <p className="font-body text-slate-500 text-sm mt-1">{m.desc}</p>
                      </div>
                    </div>
                    <div className="hidden md:flex w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary items-center justify-center shadow-md flex-shrink-0 z-10 text-white font-bold text-xs font-body">
                      {m.year.slice(2)}
                    </div>
                    <div className="flex-1 hidden md:block" />
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Faculty */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <RevealSection className="text-center mb-12">
            <span className="section-subtitle">Our People</span>
            <h2 className="section-title mt-2 mb-4">Meet Our Expert Faculty</h2>
            <p className="section-desc max-w-xl mx-auto">Our 180+ dedicated educators bring passion, expertise, and innovation to every classroom.</p>
          </RevealSection>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {displayFaculty.map(f => (
              <RevealSection key={f.id}>
                <div className="card hover-lift overflow-hidden group">
                  <div className="relative img-zoom h-48">
                    <img src={f.image} alt={f.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-5">
                    <span className="tag bg-primary/10 text-primary text-xs mb-2">{f.department}</span>
                    <h3 className="font-heading font-bold text-dark text-lg">{f.name}</h3>
                    <p className="font-body text-primary text-sm font-semibold">{f.designation}</p>
                    <p className="font-body text-slate-400 text-xs mt-1">{f.qualification}</p>
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
                      <BookOpen size={13} className="text-slate-400" />
                      <span className="font-body text-slate-500 text-xs">{f.experience} Experience</span>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Facilities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <RevealSection className="text-center mb-12">
            <span className="section-subtitle">Infrastructure</span>
            <h2 className="section-title mt-2 mb-4">World-Class Campus Facilities</h2>
            <p className="section-desc max-w-xl mx-auto">Our 25-acre campus is designed to provide every resource students need to learn, grow, and thrive.</p>
          </RevealSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {facilities.map(f => (
              <RevealSection key={f.title}>
                <div className="card p-5 hover-lift group text-center">
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform inline-block">{f.icon}</div>
                  <h3 className="font-heading font-bold text-dark mb-2">{f.title}</h3>
                  <p className="font-body text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Principal Message Full */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-4xl mx-auto px-4">
          <RevealSection>
            <div className="card p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full translate-x-1/2 -translate-y-1/2" />
              <div className="relative">
                <Quote size={56} className="text-primary/15 mb-4" />
                <p className="font-body text-slate-600 text-lg leading-relaxed mb-4 italic">
                  "Education is not merely the acquisition of knowledge; it is the development of a whole person — intellectually curious, emotionally resilient, morally grounded, and socially responsible."
                </p>
                <p className="font-body text-slate-600 leading-relaxed mb-4">
                  At Green Valley, we are more than a school. We are a community of lifelong learners committed to each student's journey. Our faculty goes beyond textbooks to inspire wonder, build confidence, and develop the life skills that truly matter.
                </p>
                <p className="font-body text-slate-600 leading-relaxed mb-8">
                  I invite every family to experience what makes Green Valley unique — not just our infrastructure or results, but the warm, inclusive culture where every child is known by name and every achievement is celebrated.
                </p>
                <div className="flex items-center gap-5">
                  <img src="https://randomuser.me/api/portraits/women/55.jpg" className="w-16 h-16 rounded-2xl object-cover border-2 border-primary/20" alt="" />
                  <div>
                    <p className="font-heading font-bold text-dark text-xl">Dr. Meera Krishnamurthy</p>
                    <p className="font-body text-primary font-semibold text-sm">Principal, Green Valley International School</p>
                    <p className="font-body text-slate-400 text-xs mt-0.5">Ph.D. in Education Management | 28 Years in Education</p>
                  </div>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">Come Visit Our Campus</h2>
          <p className="font-body text-white/80 mb-6">Experience the Green Valley difference in person. Schedule a campus tour today.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="bg-white text-primary font-bold font-body px-8 py-3.5 rounded-xl hover:-translate-y-1 transition-all">Book a Visit</Link>
            <Link to="/admissions" className="border-2 border-white/40 text-white font-bold font-body px-8 py-3.5 rounded-xl hover:bg-white/15 transition-all">Apply Now</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
