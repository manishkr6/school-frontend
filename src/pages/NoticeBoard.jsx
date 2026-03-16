import { useState, useEffect, useRef } from 'react';
import { Bell, Download, Search, Filter, Calendar, Tag, ChevronRight, AlertCircle } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { noticesAPI, eventsAPI } from '../utils/api';

function RevealSection({ children, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

const categoryColors = {
  Examination: 'bg-red-100 text-red-700',
  Holiday: 'bg-green-100 text-green-700',
  Event: 'bg-blue-100 text-blue-700',
  Meeting: 'bg-purple-100 text-purple-700',
  Academic: 'bg-amber-100 text-amber-700',
  Library: 'bg-teal-100 text-teal-700',
  Admission: 'bg-pink-100 text-pink-700',
  General: 'bg-slate-100 text-slate-700',
};

const demoNotices = [
  { id:1, title:'Annual Examination Schedule 2024-25', category:'Examination', date:'2024-12-10', description:'The annual examination for all classes will commence from January 15, 2025. Students are advised to prepare accordingly. Admit cards will be distributed one week prior.', important:true },
  { id:2, title:'Winter Vacation Notice', category:'Holiday', date:'2024-12-05', description:'School will remain closed for Winter Vacation from December 25, 2024 to January 5, 2025. Classes will resume on January 6, 2025.', important:true },
  { id:3, title:'Annual Sports Day Registration', category:'Event', date:'2024-12-01', description:'Registrations are open for Annual Sports Day 2025. Students should register with their class teachers by December 20, 2024.', important:false },
  { id:4, title:'Parent-Teacher Meeting - December 2024', category:'Meeting', date:'2024-11-28', description:'Parent-Teacher Meeting scheduled for December 14, 2024. Parents are requested to attend and discuss their ward\'s academic progress.', important:true },
  { id:5, title:'Science Fair 2025 - Submission Guidelines', category:'Academic', date:'2024-11-25', description:'Annual Science Fair on February 10, 2025. Students from Classes 6-12 can submit project proposals by January 10, 2025.', important:false },
  { id:6, title:'New Library Books Arrival', category:'Library', date:'2024-11-20', description:'The school library has received 500+ new books. Students can borrow books starting December 1, 2024.', important:false },
  { id:7, title:'Admission Open for 2025-26 Academic Year', category:'Admission', date:'2024-11-15', description:'Admissions are now open for 2025-26. Limited seats available. Apply early to secure admission.', important:true },
  { id:8, title:'Revised School Timing from January 2025', category:'General', date:'2024-11-10', description:'New timings from January 2025: Mon-Fri 8:00 AM – 3:30 PM, Saturday 8:00 AM – 12:30 PM.', important:true },
];

const demoEvents = [
  { id:1, title:'Annual Sports Day', date:'2025-01-25', time:'8:00 AM', venue:'School Ground', category:'Sports', color:'green' },
  { id:2, title:'Republic Day Celebration', date:'2025-01-26', time:'9:00 AM', venue:'School Auditorium', category:'National', color:'blue' },
  { id:3, title:'Science & Innovation Fair', date:'2025-02-10', time:'10:00 AM', venue:'Science Block', category:'Academic', color:'purple' },
  { id:4, title:'Parent-Teacher Meeting', date:'2025-02-14', time:'9:00 AM', venue:'Classrooms', category:'Meeting', color:'orange' },
  { id:5, title:"Cultural Fest 'Utsav 2025'", date:'2025-03-01', time:'5:00 PM', venue:'Auditorium', category:'Cultural', color:'red' },
  { id:6, title:'Inter-School Debate Competition', date:'2025-03-15', time:'10:00 AM', venue:'Conference Hall', category:'Competition', color:'teal' },
];

export default function NoticeBoard() {
  const [notices, setNotices] = useState([]);
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      noticesAPI.getAll().catch(() => ({ data: demoNotices })),
      eventsAPI.getAll().catch(() => ({ data: demoEvents }))
    ]).then(([n, e]) => {
      setNotices(n.data.length ? n.data : demoNotices);
      setEvents(e.data.length ? e.data : demoEvents);
      setLoading(false);
    });
  }, []);

  const categories = ['All', ...new Set(notices.map(n => n.category))];

  const filtered = notices.filter(n => {
    const matchSearch = n.title.toLowerCase().includes(search.toLowerCase()) || n.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'All' || n.category === activeCategory;
    return matchSearch && matchCat;
  });

  const important = filtered.filter(n => n.important);
  const regular = filtered.filter(n => !n.important);

  const formatDate = d => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div>
      <PageBanner
        title="Notice Board"
        subtitle="Stay Informed"
        breadcrumbs={[{ label: 'Notice Board' }]}
        bgImage="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1920&q=80"
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Notices */}
            <div className="lg:col-span-2">
              {/* Search & Filter */}
              <RevealSection className="mb-6">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search notices..."
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      className="form-input pl-11"
                    />
                  </div>
                  <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
                    {categories.map(cat => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold font-body transition-all ${activeCategory === cat ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </RevealSection>

              {loading ? (
                <div className="flex justify-center py-20">
                  <div className="loader" />
                </div>
              ) : filtered.length === 0 ? (
                <div className="text-center py-16 text-slate-400 font-body">
                  <Bell size={48} className="mx-auto mb-3 opacity-30" />
                  <p>No notices found for your search.</p>
                </div>
              ) : (
                <>
                  {/* Important Notices */}
                  {important.length > 0 && (
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-4">
                        <AlertCircle size={18} className="text-red-500" />
                        <h3 className="font-heading font-bold text-dark">Important Notices</h3>
                      </div>
                      <div className="space-y-3">
                        {important.map(n => (
                          <RevealSection key={n.id}>
                            <div className="card p-5 border-l-4 border-red-400 hover-lift">
                              <div className="flex items-start justify-between gap-3 flex-wrap">
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                                    <span className={`tag text-xs ${categoryColors[n.category] || 'bg-slate-100 text-slate-600'}`}>{n.category}</span>
                                    <span className="tag bg-red-100 text-red-600 text-xs">Important</span>
                                    <span className="flex items-center gap-1 text-xs text-slate-400 font-body"><Calendar size={11} />{formatDate(n.date)}</span>
                                  </div>
                                  <h3 className="font-heading font-bold text-dark text-base mb-1">{n.title}</h3>
                                  <p className="font-body text-slate-500 text-sm leading-relaxed">{n.description}</p>
                                </div>
                                {n.downloadUrl && (
                                  <button className="flex items-center gap-1.5 text-primary text-xs font-semibold font-body hover:underline flex-shrink-0">
                                    <Download size={14} /> Download
                                  </button>
                                )}
                              </div>
                            </div>
                          </RevealSection>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Regular Notices */}
                  {regular.length > 0 && (
                    <div>
                      <h3 className="font-heading font-bold text-dark mb-4">All Notices</h3>
                      <div className="space-y-3">
                        {regular.map(n => (
                          <RevealSection key={n.id}>
                            <div className="card p-5 hover-lift border border-transparent hover:border-primary/10">
                              <div className="flex items-start justify-between gap-3 flex-wrap">
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                                    <span className={`tag text-xs ${categoryColors[n.category] || 'bg-slate-100 text-slate-600'}`}>{n.category}</span>
                                    <span className="flex items-center gap-1 text-xs text-slate-400 font-body"><Calendar size={11} />{formatDate(n.date)}</span>
                                  </div>
                                  <h3 className="font-heading font-bold text-dark text-base mb-1">{n.title}</h3>
                                  <p className="font-body text-slate-500 text-sm leading-relaxed">{n.description}</p>
                                </div>
                                <button className="flex items-center gap-1.5 text-primary text-xs font-semibold font-body hover:underline flex-shrink-0">
                                  <Download size={14} /> PDF
                                </button>
                              </div>
                            </div>
                          </RevealSection>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Sidebar: Events */}
            <div>
              <RevealSection>
                <div className="card p-6 sticky top-24">
                  <div className="flex items-center gap-2 mb-5">
                    <Calendar size={18} className="text-primary" />
                    <h3 className="font-heading font-bold text-dark text-lg">Event Calendar</h3>
                  </div>
                  <div className="space-y-3">
                    {events.map(ev => {
                      const d = new Date(ev.date);
                      const colorBorder = { green:'border-green-400', blue:'border-blue-400', purple:'border-purple-400', orange:'border-orange-400', red:'border-red-400', teal:'border-teal-400' };
                      const colorBg = { green:'bg-green-50', blue:'bg-blue-50', purple:'bg-purple-50', orange:'bg-orange-50', red:'bg-red-50', teal:'bg-teal-50' };
                      return (
                        <div key={ev.id} className={`flex gap-3 p-3 rounded-xl border-l-4 ${colorBorder[ev.color] || 'border-blue-400'} ${colorBg[ev.color] || 'bg-blue-50'}`}>
                          <div className="flex-shrink-0 w-11 h-11 bg-white rounded-xl shadow-sm flex flex-col items-center justify-center">
                            <span className="font-heading font-bold text-dark text-base leading-none">{d.getDate()}</span>
                            <span className="font-body text-slate-400 text-xs">{d.toLocaleString('en', { month: 'short' })}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-heading font-bold text-dark text-sm leading-tight line-clamp-1">{ev.title}</p>
                            <p className="font-body text-slate-500 text-xs mt-0.5">{ev.time} · {ev.venue}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </RevealSection>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
