import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CheckCircle2, Download, ArrowRight, FileText, Users, ClipboardList, CreditCard, UserCheck, ChevronRight, AlertCircle } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { admissionsAPI } from '../utils/api';

function RevealSection({ children, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

const steps = [
  { step: '01', icon: FileText, title: 'Download & Fill Form', desc: 'Download the admission form or fill the online inquiry form with student and parent details.', color: 'bg-blue-50 text-blue-600' },
  { step: '02', icon: ClipboardList, title: 'Submit Documents', desc: 'Submit required documents along with the completed form at the admission office or online portal.', color: 'bg-green-50 text-green-600' },
  { step: '03', icon: UserCheck, title: 'Assessment / Interview', desc: 'Student undergoes a brief academic assessment or interaction session with the admission team.', color: 'bg-amber-50 text-amber-600' },
  { step: '04', icon: CreditCard, title: 'Fee Payment & Enrollment', desc: 'Upon selection, complete fee payment and submit all original documents to confirm enrollment.', color: 'bg-purple-50 text-purple-600' },
];

const eligibility = [
  { grade: 'Nursery', age: '3 – 4 years', criteria: 'Age criteria only; parent interaction' },
  { grade: 'LKG / UKG', age: '4 – 6 years', criteria: 'Age criteria; basic interaction' },
  { grade: 'Class 1 – 5', age: 'As per CBSE norms', criteria: 'Informal assessment + interaction' },
  { grade: 'Class 6 – 8', age: 'As per grade', criteria: 'Written test in Math & English + Interview' },
  { grade: 'Class 9 – 10', age: 'As per grade', criteria: 'Entrance test + Previous marksheet' },
  { grade: 'Class 11 – 12', age: 'As per grade', criteria: 'Merit in Class 10; subject counseling' },
];

const documents = [
  'Birth Certificate (original + photocopy)',
  'Aadhaar Card of student and parents',
  'Previous school Transfer Certificate (TC)',
  'Last 2 years academic report cards',
  '4 recent passport-size photographs',
  'Proof of residence (utility bill / Aadhaar)',
  'Caste / Category certificate (if applicable)',
  'Medical fitness certificate',
];

const feeStructure = [
  { category: 'Admission Fee (One-time)', amount: '₹15,000' },
  { category: 'Annual Tuition Fee (Nursery – V)', amount: '₹45,000 – ₹65,000' },
  { category: 'Annual Tuition Fee (VI – X)', amount: '₹70,000 – ₹90,000' },
  { category: 'Annual Tuition Fee (XI – XII)', amount: '₹95,000 – ₹1,10,000' },
  { category: 'Transport Fee (Annual)', amount: '₹18,000 – ₹24,000' },
  { category: 'Hostel Fee (Annual)', amount: '₹1,20,000 – ₹1,50,000' },
];

const grades = ['Nursery', 'LKG', 'UKG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11 (Science)', 'Class 11 (Commerce)', 'Class 11 (Arts)', 'Class 12 (Science)', 'Class 12 (Commerce)', 'Class 12 (Arts)'];

export default function Admissions() {
  const [form, setForm] = useState({
    studentName: '', dateOfBirth: '', gender: '', gradeApplying: '',
    parentName: '', relationship: 'Parent', email: '', phone: '',
    address: '', previousSchool: '', previousClass: '', reason: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(null);
  const [trackId, setTrackId] = useState('');
  const [trackResult, setTrackResult] = useState(null);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await admissionsAPI.apply(form);
      setSubmitted(res.data);
      toast.success(res.message || 'Application submitted successfully!');
      setForm({ studentName:'', dateOfBirth:'', gender:'', gradeApplying:'', parentName:'', relationship:'Parent', email:'', phone:'', address:'', previousSchool:'', previousClass:'', reason:'' });
    } catch (err) {
      toast.error(err.message || 'Failed to submit. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!trackId.trim()) return toast.error('Please enter your Application ID');
    try {
      const res = await admissionsAPI.track(trackId.trim());
      setTrackResult(res.data);
    } catch (err) {
      toast.error(err.message || 'Application not found');
      setTrackResult(null);
    }
  };

  return (
    <div>
      <PageBanner
        title="Admissions 2025-26"
        subtitle="Apply Now"
        breadcrumbs={[{ label: 'Admissions' }]}
        bgImage="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&q=80"
      />

      {/* Admission Banner */}
      <section className="py-6 bg-secondary/10 border-b border-secondary/20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertCircle size={20} className="text-white" />
            </div>
            <p className="font-body font-semibold text-dark">
              🎉 Admissions Open for Academic Year 2025-26. <span className="text-secondary">Limited seats available!</span> Apply early to secure your child's spot.
            </p>
          </div>
          <a href="#apply-form" className="btn-secondary text-sm py-2.5 flex-shrink-0">
            Apply Now <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <RevealSection className="text-center mb-12">
            <span className="section-subtitle">How to Apply</span>
            <h2 className="section-title mt-2 mb-4">Simple 4-Step Admission Process</h2>
          </RevealSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <RevealSection key={s.step}>
                <div className="relative card p-6 hover-lift text-center">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold font-body">{s.step}</div>
                  <div className={`w-14 h-14 rounded-2xl ${s.color} flex items-center justify-center mx-auto mb-4 mt-2`}>
                    <s.icon size={22} />
                  </div>
                  <h3 className="font-heading font-bold text-dark text-lg mb-2">{s.title}</h3>
                  <p className="font-body text-slate-500 text-sm leading-relaxed">{s.desc}</p>
                  {i < steps.length - 1 && (
                    <div className="hidden lg:flex absolute top-1/2 -right-3 z-10">
                      <ChevronRight size={20} className="text-primary" />
                    </div>
                  )}
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility & Documents */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10">
          <RevealSection>
            <div className="card p-8 h-full">
              <span className="section-subtitle">Eligibility</span>
              <h3 className="section-title text-2xl mt-2 mb-6">Age & Grade Criteria</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm font-body">
                  <thead>
                    <tr className="bg-primary/5 rounded-xl">
                      <th className="text-left px-4 py-3 text-dark font-semibold rounded-l-xl">Grade</th>
                      <th className="text-left px-4 py-3 text-dark font-semibold">Age</th>
                      <th className="text-left px-4 py-3 text-dark font-semibold rounded-r-xl">Criteria</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {eligibility.map(e => (
                      <tr key={e.grade} className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3 font-semibold text-primary">{e.grade}</td>
                        <td className="px-4 py-3 text-slate-600">{e.age}</td>
                        <td className="px-4 py-3 text-slate-500">{e.criteria}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </RevealSection>

          <div className="space-y-8">
            <RevealSection>
              <div className="card p-8">
                <span className="section-subtitle">Required Documents</span>
                <h3 className="font-heading text-2xl font-bold text-dark mt-2 mb-5">Documents Checklist</h3>
                <ul className="space-y-3">
                  {documents.map((doc, i) => (
                    <li key={i} className="flex items-start gap-3 font-body text-slate-600 text-sm">
                      <CheckCircle2 size={16} className="text-secondary flex-shrink-0 mt-0.5" />
                      {doc}
                    </li>
                  ))}
                </ul>
                <button className="btn-outline w-full justify-center mt-5 text-sm">
                  <Download size={16} /> Download Documents Checklist
                </button>
              </div>
            </RevealSection>

            <RevealSection>
              <div className="card p-8">
                <span className="section-subtitle">Fee Structure</span>
                <h3 className="font-heading text-2xl font-bold text-dark mt-2 mb-5">2025-26 Fee Overview</h3>
                <div className="space-y-3">
                  {feeStructure.map((f, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                      <span className="font-body text-slate-600 text-sm">{f.category}</span>
                      <span className="font-heading font-bold text-primary">{f.amount}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-400 font-body mt-3">* Fees are subject to annual revision. Contact admission office for detailed fee structure and scholarship information.</p>
                <button className="btn-primary w-full justify-center mt-4 text-sm">
                  <Download size={16} /> Download Full Prospectus
                </button>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply-form" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <RevealSection className="text-center mb-10">
            <span className="section-subtitle">Apply Online</span>
            <h2 className="section-title mt-2 mb-4">Online Admission Inquiry Form</h2>
            <p className="section-desc">Fill in the details below and our admission team will contact you within 24 hours.</p>
          </RevealSection>

          {submitted ? (
            <RevealSection>
              <div className="card p-10 text-center">
                <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 size={40} className="text-secondary" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-dark mb-2">Application Submitted!</h3>
                <p className="font-body text-slate-600 mb-4">Your application has been received successfully.</p>
                <div className="bg-primary/5 rounded-xl p-5 inline-block mb-6">
                  <p className="font-body text-sm text-slate-500 mb-1">Your Application ID</p>
                  <p className="font-heading text-3xl font-bold text-primary">{submitted.applicationId}</p>
                  <p className="font-body text-xs text-slate-400 mt-1">Save this ID to track your application status</p>
                </div>
                <p className="font-body text-slate-600 mb-6">Our admission team will contact you within 3-5 business days.</p>
                <button onClick={() => setSubmitted(null)} className="btn-primary">Submit Another Application</button>
              </div>
            </RevealSection>
          ) : (
            <RevealSection>
              <form onSubmit={handleSubmit} className="card p-8 space-y-6">
                <div>
                  <h3 className="font-heading font-bold text-dark text-xl mb-4 pb-3 border-b border-slate-100">Student Information</h3>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="form-label">Student's Full Name *</label>
                      <input name="studentName" value={form.studentName} onChange={handleChange} required placeholder="Enter full name" className="form-input" />
                    </div>
                    <div>
                      <label className="form-label">Date of Birth *</label>
                      <input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange} required className="form-input" />
                    </div>
                    <div>
                      <label className="form-label">Gender *</label>
                      <select name="gender" value={form.gender} onChange={handleChange} required className="form-input">
                        <option value="">Select Gender</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="form-label">Applying for Grade *</label>
                      <select name="gradeApplying" value={form.gradeApplying} onChange={handleChange} required className="form-input">
                        <option value="">Select Grade</option>
                        {grades.map(g => <option key={g}>{g}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="form-label">Previous School</label>
                      <input name="previousSchool" value={form.previousSchool} onChange={handleChange} placeholder="Name of previous school" className="form-input" />
                    </div>
                    <div>
                      <label className="form-label">Previous Class</label>
                      <input name="previousClass" value={form.previousClass} onChange={handleChange} placeholder="Last class attended" className="form-input" />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-heading font-bold text-dark text-xl mb-4 pb-3 border-b border-slate-100">Parent / Guardian Information</h3>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="form-label">Parent/Guardian Name *</label>
                      <input name="parentName" value={form.parentName} onChange={handleChange} required placeholder="Full name" className="form-input" />
                    </div>
                    <div>
                      <label className="form-label">Relationship</label>
                      <select name="relationship" value={form.relationship} onChange={handleChange} className="form-input">
                        <option>Parent</option>
                        <option>Father</option>
                        <option>Mother</option>
                        <option>Guardian</option>
                      </select>
                    </div>
                    <div>
                      <label className="form-label">Email Address *</label>
                      <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="your@email.com" className="form-input" />
                    </div>
                    <div>
                      <label className="form-label">Phone Number *</label>
                      <input type="tel" name="phone" value={form.phone} onChange={handleChange} required placeholder="+91 XXXXX XXXXX" className="form-input" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="form-label">Residential Address</label>
                      <textarea name="address" value={form.address} onChange={handleChange} rows={2} placeholder="Full address" className="form-input resize-none" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="form-label">Why do you want to join Green Valley? (Optional)</label>
                  <textarea name="reason" value={form.reason} onChange={handleChange} rows={3} placeholder="Tell us what attracted you to our school..." className="form-input resize-none" />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center py-4 text-base disabled:opacity-60">
                    {loading ? (
                      <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Submitting...</>
                    ) : (
                      <><CheckCircle2 size={18} /> Submit Application</>
                    )}
                  </button>
                  <a href="#" className="btn-outline flex-1 justify-center py-4 text-base">
                    <Download size={18} /> Download Form
                  </a>
                </div>
              </form>
            </RevealSection>
          )}

          {/* Track Application */}
          <RevealSection className="mt-10">
            <div className="card p-8">
              <h3 className="font-heading text-xl font-bold text-dark mb-5">Track Your Application</h3>
              <form onSubmit={handleTrack} className="flex gap-3">
                <input value={trackId} onChange={e => setTrackId(e.target.value)} placeholder="Enter Application ID (e.g. GV2025001)" className="form-input flex-1" />
                <button type="submit" className="btn-primary px-6 py-3 flex-shrink-0">Track</button>
              </form>
              {trackResult && (
                <div className="mt-5 p-5 bg-secondary/5 rounded-xl border border-secondary/20">
                  <h4 className="font-heading font-bold text-dark mb-3">Application Status</h4>
                  <div className="grid sm:grid-cols-2 gap-3 text-sm font-body">
                    <div><span className="text-slate-400">Application ID:</span> <strong className="text-primary">{trackResult.applicationId}</strong></div>
                    <div><span className="text-slate-400">Student Name:</span> <strong>{trackResult.studentName}</strong></div>
                    <div><span className="text-slate-400">Grade Applied:</span> <strong>{trackResult.gradeApplying}</strong></div>
                    <div><span className="text-slate-400">Status:</span> <span className="tag bg-amber-100 text-amber-700">{trackResult.status}</span></div>
                  </div>
                </div>
              )}
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
