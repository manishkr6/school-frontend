import { useState, useRef, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Phone, Mail, MapPin, Clock, Send, Facebook, Twitter, Instagram, Youtube, CheckCircle2 } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { contactAPI } from '../utils/api';

function RevealSection({ children, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await contactAPI.send(form);
      setSubmitted(true);
      toast.success(res.message || 'Message sent successfully!');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      toast.error(err.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin, title: 'Visit Us',
      lines: ['123 Education Boulevard', 'Green Valley Campus, Bengaluru', 'Karnataka – 560001, India'],
      color: 'bg-blue-50 text-blue-600',
    },
    {
      icon: Phone, title: 'Call Us',
      lines: ['+91 123 456 7890 (Main Office)', '+91 987 654 3210 (Admissions)', '+91 111 222 3333 (Principal Office)'],
      color: 'bg-green-50 text-green-600',
    },
    {
      icon: Mail, title: 'Email Us',
      lines: ['info@greenvalleyschool.edu', 'admissions@greenvalleyschool.edu', 'principal@greenvalleyschool.edu'],
      color: 'bg-purple-50 text-purple-600',
    },
    {
      icon: Clock, title: 'Working Hours',
      lines: ['Mon – Fri: 8:00 AM – 4:00 PM', 'Saturday: 8:00 AM – 1:00 PM', 'Sunday: Closed'],
      color: 'bg-amber-50 text-amber-600',
    },
  ];

  const subjects = ['General Inquiry', 'Admission Inquiry', 'Fee Related', 'Campus Visit Request', 'Academic Query', 'Transport Inquiry', 'Complaint / Feedback', 'Other'];

  return (
    <div>
      <PageBanner
        title="Contact Us"
        subtitle="Get in Touch"
        breadcrumbs={[{ label: 'Contact' }]}
        bgImage="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
      />

      {/* Contact Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {contactInfo.map(item => (
              <RevealSection key={item.title}>
                <div className="card p-6 hover-lift h-full">
                  <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-4`}>
                    <item.icon size={22} />
                  </div>
                  <h3 className="font-heading font-bold text-dark text-lg mb-3">{item.title}</h3>
                  {item.lines.map((line, i) => (
                    <p key={i} className="font-body text-slate-500 text-sm mb-1">{line}</p>
                  ))}
                </div>
              </RevealSection>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid lg:grid-cols-2 gap-10">
            <RevealSection>
              {submitted ? (
                <div className="card p-10 text-center h-full flex flex-col items-center justify-center">
                  <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 size={40} className="text-secondary" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-dark mb-2">Message Sent!</h3>
                  <p className="font-body text-slate-600 mb-6">Thank you for contacting us. We'll get back to you within 24 hours.</p>
                  <button onClick={() => setSubmitted(false)} className="btn-primary">Send Another Message</button>
                </div>
              ) : (
                <div className="card p-8">
                  <h3 className="font-heading text-2xl font-bold text-dark mb-6">Send Us a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="form-label">Your Name *</label>
                        <input name="name" value={form.name} onChange={handleChange} required placeholder="Full name" className="form-input" />
                      </div>
                      <div>
                        <label className="form-label">Email Address *</label>
                        <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="your@email.com" className="form-input" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="form-label">Phone Number</label>
                        <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" className="form-input" />
                      </div>
                      <div>
                        <label className="form-label">Subject *</label>
                        <select name="subject" value={form.subject} onChange={handleChange} required className="form-input">
                          <option value="">Select Subject</option>
                          {subjects.map(s => <option key={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="form-label">Message *</label>
                      <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Write your message here..." className="form-input resize-none" />
                    </div>
                    <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-4 text-base disabled:opacity-60">
                      {loading ? (
                        <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                      ) : (
                        <><Send size={18} /> Send Message</>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </RevealSection>

            <RevealSection>
              <div className="space-y-5 h-full">
                {/* Map */}
                <div className="card overflow-hidden flex-1" style={{ minHeight: '350px' }}>
                  <iframe
                    title="Green Valley School Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0060476978635!2d77.59456001534166!3d12.971598490852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka%2C%20India!5e0!3m2!1sen!2sin!4v1640000000000!5m2!1sen!2sin"
                    className="w-full h-full"
                    style={{ minHeight: '350px', border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                {/* Social Media */}
                <div className="card p-6">
                  <h3 className="font-heading font-bold text-dark mb-4">Follow Us on Social Media</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { icon: Facebook, name: 'Facebook', handle: '@GreenValleySchool', color: 'bg-blue-600', href: '#' },
                      { icon: Twitter, name: 'Twitter / X', handle: '@GVSchool_BLR', color: 'bg-sky-500', href: '#' },
                      { icon: Instagram, name: 'Instagram', handle: '@greenvalley.school', color: 'bg-gradient-to-br from-purple-500 to-pink-500', href: '#' },
                      { icon: Youtube, name: 'YouTube', handle: 'GV School Official', color: 'bg-red-600', href: '#' },
                    ].map(s => (
                      <a key={s.name} href={s.href} className={`flex items-center gap-3 p-3 rounded-xl text-white ${s.color} hover:opacity-90 transition-opacity`}>
                        <s.icon size={20} />
                        <div>
                          <p className="font-body font-semibold text-xs leading-none">{s.name}</p>
                          <p className="font-body text-white/80 text-xs mt-0.5">{s.handle}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>
    </div>
  );
}
