import { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Search, Grid, List } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { galleryAPI } from '../utils/api';

function RevealSection({ children, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

const demoGallery = [
  { id:1, category:'Campus', title:'School Main Building', image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEIDhsqdb8n3CLm9WhItX-_NuAYYoh-zuRiw&s' },
  { id:2, category:'Classroom', title:'Smart Classroom in Action', image:'https://akshara.org.in/wp-content/uploads/2023/06/Picture-1.jpg' },
  { id:3, category:'Sports', title:'Annual Sports Day', image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeb5lmuOFfu3a0bOel5D_YDO9lAhuprd9R1w&s' },
  { id:4, category:'Cultural', title:'Cultural Festival Utsav', image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi3llAdCCbei41xhySgsJ2rFty6pvOp_32Vg&s' },
  { id:5, category:'Lab', title:'Science Lab Experiments', image:'https://theindianschool.in/uploads/Report%20Picture/1712562900865-class-7-attends-jal-itihaas-certification-ceremony-7.jpg' },
  { id:6, category:'Library', title:'School Library', image:'https://indianhighschoolcbse.com/indianSchool/uploads/GalleryDetails/infra1.png' },
  { id:7, category:'Sports', title:'Basketball Court', image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmRovlc8tX3gAzKR5Pu0lCnG6L1UuURpzDyA&s' },
  { id:8, category:'Cultural', title:'Music & Arts', image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE3krX9pF3WY7GKHlB8Rjehav9lzxVHh2kag&s' },
  { id:9, category:'Campus', title:'School Garden', image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMPvKpfewvohzu1BAdwYZjP8aX2L2houWdrw&s' },
  { id:10, category:'Classroom', title:'Computer Lab', image:'https://d3bat55ebwjhsf.cloudfront.net/schools/gallery/user_generic-school-user/WhatsApp-Image-2020-09-10-at-3.06.25-PM.jpeg' },
  { id:11, category:'Achievement', title:'Award Ceremony', image:'https://www.shutterstock.com/image-photo/children-raising-their-fingers-class-260nw-2563387409.jpg' },
  { id:12, category:'Cultural', title:'Art Exhibition', image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRngT2keiULX--ppiLn2fe149-cvH2L7rMvoA&s' },
  { id:13, category:'Campus', title:'School Auditorium', image:'https://t3.ftcdn.net/jpg/04/89/48/42/360_F_489484297_dp0REVGxmKccYRPHPAXbj40vZztYpAwa.jpg' },
  { id:14, category:'Sports', title:'Swimming Pool', image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR32nuLA9047HSz-0wbRueMmNNwajANg09Amg&s' },
  { id:15, category:'Achievement', title:'Science Olympiad Winners', image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStaQBrYyfLSqOcib6hEhUr1F263dv3319bWQ&s' },
  { id:16, category:'Classroom', title:'Group Study Session', image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4CwxfG8oRy4LwA892vWwCl3X7u3qohXF8Aw&s' },
];

export default function Gallery() {
  const [gallery, setGallery] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    galleryAPI.getAll()
      .then(r => {
        setGallery(r.data.length ? r.data : demoGallery);
        setCategories(r.categories || ['All', ...new Set(demoGallery.map(g => g.category))]);
      })
      .catch(() => {
        setGallery(demoGallery);
        setCategories(['All', ...new Set(demoGallery.map(g => g.category))]);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (!lightbox) return;
      const filtered = active === 'All' ? gallery : gallery.filter(g => g.category === active);
      const idx = filtered.findIndex(g => g.id === lightbox.id);
      if (e.key === 'ArrowRight') setLightbox(filtered[(idx + 1) % filtered.length]);
      if (e.key === 'ArrowLeft') setLightbox(filtered[(idx - 1 + filtered.length) % filtered.length]);
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightbox, gallery, active]);

  const filtered = active === 'All' ? gallery : gallery.filter(g => g.category === active);

  const navigate = (dir) => {
    const idx = filtered.findIndex(g => g.id === lightbox.id);
    const next = (idx + dir + filtered.length) % filtered.length;
    setLightbox(filtered[next]);
  };

  return (
    <div>
      <PageBanner
        title="Photo Gallery"
        subtitle="Campus Life"
        breadcrumbs={[{ label: 'Gallery' }]}
        bgImage="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1920&q=80"
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          {/* Filter Tabs */}
          <RevealSection className="flex flex-wrap gap-3 justify-center mb-10">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold font-body transition-all duration-300 ${
                  active === cat
                    ? 'bg-primary text-white shadow-glow-blue'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
                <span className="ml-2 text-xs opacity-60">
                  ({cat === 'All' ? gallery.length : gallery.filter(g => g.category === cat).length})
                </span>
              </button>
            ))}
          </RevealSection>

          {loading ? (
            <div className="flex justify-center py-20"><div className="loader" /></div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filtered.map((item, i) => (
                <RevealSection key={item.id}>
                  <div
                    className="img-zoom cursor-pointer rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 group"
                    onClick={() => setLightbox(item)}
                    style={{ aspectRatio: i % 7 === 0 ? '1/1.3' : '4/3' }}
                  >
                    <div className="relative w-full h-full">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <div>
                          <span className="tag bg-primary/80 text-white text-xs mb-1">{item.category}</span>
                          <p className="text-white font-heading font-semibold text-sm leading-tight">{item.title}</p>
                        </div>
                      </div>
                      <div className="absolute top-3 right-3 w-8 h-8 bg-white/80 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Search size={14} className="text-dark" />
                      </div>
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark/95 p-4"
          onClick={e => e.target === e.currentTarget && setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white transition-colors z-10"
          >
            <X size={20} />
          </button>

          <button
            onClick={() => navigate(-1)}
            className="absolute left-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white transition-colors z-10"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="max-w-4xl w-full">
            <img
              src={lightbox.image}
              alt={lightbox.title}
              className="w-full max-h-[75vh] object-contain rounded-2xl"
            />
            <div className="text-center mt-4">
              <span className="tag bg-primary/80 text-white text-xs mr-2">{lightbox.category}</span>
              <span className="font-heading font-semibold text-white text-lg">{lightbox.title}</span>
            </div>
          </div>

          <button
            onClick={() => navigate(1)}
            className="absolute right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white transition-colors z-10"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
