import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { GraduationCap, Eye, EyeOff, LogIn, Users, BookOpen, Shield, Info, CheckCircle2, LogOut, Bell, BookMarked, Calendar, TrendingUp, Star } from 'lucide-react';
import { authAPI } from '../utils/api';

const roles = [
  { id: 'student', label: 'Student', icon: GraduationCap, color: 'from-blue-500 to-blue-700', desc: 'Access your grades, timetable & resources' },
  { id: 'parent', label: 'Parent', icon: Users, color: 'from-green-500 to-green-700', desc: 'Track your child\'s progress & attendance' },
  { id: 'teacher', label: 'Teacher', icon: BookOpen, color: 'from-purple-500 to-purple-700', desc: 'Manage classes, grades & assignments' },
  { id: 'admin', label: 'Admin', icon: Shield, color: 'from-red-500 to-red-700', desc: 'Full access to school management' },
];

const demoCredentials = [
  { role: 'Student', username: 'student001', password: 'Student@123' },
  { role: 'Parent', username: 'parent001', password: 'Parent@123' },
  { role: 'Teacher', username: 'teacher001', password: 'Teacher@123' },
  { role: 'Admin', username: 'admin', password: 'Admin@123' },
];

export default function Portal() {
  const [selectedRole, setSelectedRole] = useState('student');
  const [form, setForm] = useState({ username: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [showDemo, setShowDemo] = useState(true);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authAPI.login({ ...form, role: selectedRole });
      setUser(res.data.user);
      localStorage.setItem('gv_token', res.data.token);
      localStorage.setItem('gv_user', JSON.stringify(res.data.user));
      toast.success(res.message);
    } catch (err) {
      toast.error(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('gv_token');
    localStorage.removeItem('gv_user');
    setForm({ username: '', password: '' });
    toast.success('Logged out successfully');
  };

  const useDemoCredential = (cred) => {
    setSelectedRole(cred.role.toLowerCase());
    setForm({ username: cred.username, password: cred.password });
  };

  if (user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 py-10">
        <div className="max-w-5xl mx-auto px-4">
          {/* Dashboard Header */}
          <div className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-6 md:p-8 text-white mb-6 shadow-xl">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-2xl">
                  {user.role === 'student' ? '🎓' : user.role === 'parent' ? '👨‍👩‍👦' : user.role === 'teacher' ? '📚' : '🛡️'}
                </div>
                <div>
                  <p className="font-body text-white/70 text-sm capitalize">{user.role} Dashboard</p>
                  <h2 className="font-heading text-2xl font-bold text-white">{user.name}</h2>
                  {user.class && <p className="font-body text-white/80 text-sm">Class: {user.class} | Roll No: {user.rollNo}</p>}
                  {user.department && <p className="font-body text-white/80 text-sm">Dept: {user.department} | Subject: {user.subject}</p>}
                  {user.childName && <p className="font-body text-white/80 text-sm">Ward: {user.childName} ({user.class})</p>}
                </div>
              </div>
              <button onClick={handleLogout} className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2.5 rounded-xl font-body font-semibold text-sm transition-all">
                <LogOut size={16} /> Logout
              </button>
            </div>
          </div>

          {/* Demo Dashboard Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
            {[
              { label: 'Attendance', value: '94%', sub: 'This Month', icon: '✅', color: 'bg-green-50 border-green-200' },
              { label: 'Overall Grade', value: 'A+', sub: 'Current Term', icon: '📊', color: 'bg-blue-50 border-blue-200' },
              { label: 'Assignments', value: '3 Due', sub: 'This Week', icon: '📝', color: 'bg-amber-50 border-amber-200' },
              { label: 'Next Exam', value: 'Jan 15', sub: 'Math Test', icon: '📅', color: 'bg-purple-50 border-purple-200' },
            ].map(c => (
              <div key={c.label} className={`card p-5 border ${c.color} hover-lift`}>
                <div className="text-3xl mb-2">{c.icon}</div>
                <div className="font-heading font-bold text-2xl text-dark">{c.value}</div>
                <div className="font-body font-semibold text-slate-700 text-sm">{c.label}</div>
                <div className="font-body text-slate-400 text-xs mt-0.5">{c.sub}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-5">
            {/* Recent Activity */}
            <div className="lg:col-span-2 card p-6">
              <h3 className="font-heading font-bold text-dark text-lg mb-5">Recent Activity</h3>
              <div className="space-y-4">
                {[
                  { icon: '📊', title: 'Mathematics Test Score', desc: 'You scored 94/100 in Unit 3 Assessment', time: '2 hours ago', color: 'bg-blue-50' },
                  { icon: '📢', title: 'Science Project Submission', desc: 'Project report submitted successfully', time: 'Yesterday', color: 'bg-green-50' },
                  { icon: '📅', title: 'Parent Meeting Reminder', desc: 'PTM scheduled for February 14, 2025', time: '2 days ago', color: 'bg-amber-50' },
                  { icon: '🏆', title: 'Sports Day Registration', desc: 'Registered for 100m sprint and long jump', time: '3 days ago', color: 'bg-purple-50' },
                ].map((a, i) => (
                  <div key={i} className={`flex gap-3 p-3 rounded-xl ${a.color}`}>
                    <div className="text-2xl">{a.icon}</div>
                    <div className="flex-1">
                      <p className="font-body font-semibold text-dark text-sm">{a.title}</p>
                      <p className="font-body text-slate-500 text-xs">{a.desc}</p>
                    </div>
                    <span className="font-body text-slate-400 text-xs whitespace-nowrap">{a.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Timetable Preview */}
            <div className="card p-6">
              <h3 className="font-heading font-bold text-dark text-lg mb-5">Today's Timetable</h3>
              <div className="space-y-3">
                {[
                  { time: '8:00', subject: 'Mathematics', teacher: 'Ms. Sunita Rao', color: 'border-blue-400' },
                  { time: '9:00', subject: 'English', teacher: 'Mr. Deepak Joshi', color: 'border-green-400' },
                  { time: '10:00', subject: 'Physics', teacher: 'Mr. Arun Verma', color: 'border-purple-400' },
                  { time: '11:00', subject: 'Computer Sci.', teacher: 'Ms. Anita Gupta', color: 'border-amber-400' },
                  { time: '1:00', subject: 'P.T. / Sports', teacher: 'Mr. Vijay Singh', color: 'border-red-400' },
                ].map((t, i) => (
                  <div key={i} className={`flex gap-3 p-3 bg-slate-50 rounded-xl border-l-4 ${t.color}`}>
                    <div className="w-12 text-center">
                      <p className="font-body font-bold text-dark text-sm">{t.time}</p>
                    </div>
                    <div>
                      <p className="font-body font-semibold text-dark text-sm">{t.subject}</p>
                      <p className="font-body text-slate-400 text-xs">{t.teacher}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="text-center font-body text-slate-400 text-sm mt-6">
            🚀 This is a demo portal. Connect to your backend for full functionality.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/8 via-white to-secondary/5 flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
              <GraduationCap size={24} className="text-white" />
            </div>
            <div className="text-left">
              <div className="font-heading font-bold text-dark text-lg leading-tight">Green Valley</div>
              <div className="font-body text-primary text-xs font-semibold">International School</div>
            </div>
          </Link>
          <h1 className="font-heading text-2xl font-bold text-dark">School Portal</h1>
          <p className="font-body text-slate-500 text-sm mt-1">Login to access your dashboard</p>
        </div>

        {/* Role Selector */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {roles.map(r => (
            <button
              key={r.id}
              onClick={() => setSelectedRole(r.id)}
              className={`p-4 rounded-2xl border-2 text-left transition-all duration-200 ${
                selectedRole === r.id
                  ? 'border-primary bg-primary/5 shadow-md'
                  : 'border-slate-200 bg-white hover:border-primary/30'
              }`}
            >
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${r.color} flex items-center justify-center mb-2`}>
                <r.icon size={18} className="text-white" />
              </div>
              <p className="font-body font-bold text-dark text-sm">{r.label}</p>
              <p className="font-body text-slate-400 text-xs mt-0.5 leading-tight">{r.desc}</p>
            </button>
          ))}
        </div>

        {/* Login Form */}
        <div className="card p-8 shadow-xl">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="form-label">Username / ID</label>
              <input name="username" value={form.username} onChange={handleChange} required placeholder="Enter your username" className="form-input" autoComplete="username" />
            </div>
            <div>
              <label className="form-label">Password</label>
              <div className="relative">
                <input
                  name="password"
                  type={showPw ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  required
                  placeholder="Enter your password"
                  className="form-input pr-12"
                  autoComplete="current-password"
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm font-body">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded text-primary" />
                <span className="text-slate-600">Remember me</span>
              </label>
              <button type="button" className="text-primary font-semibold hover:underline">Forgot password?</button>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5 text-base mt-2 disabled:opacity-60">
              {loading
                ? <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Signing In...</>
                : <><LogIn size={18} /> Sign In to Portal</>
              }
            </button>
          </form>
        </div>

        {/* Demo Credentials */}
        {showDemo && (
          <div className="card p-5 mt-4 border border-blue-200 bg-blue-50/50">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Info size={15} className="text-blue-600" />
                <p className="font-body font-semibold text-blue-700 text-sm">Demo Credentials</p>
              </div>
              <button onClick={() => setShowDemo(false)} className="text-slate-400 text-xs font-body hover:text-slate-600">Hide</button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {demoCredentials.map(c => (
                <button
                  key={c.role}
                  onClick={() => useDemoCredential(c)}
                  className="text-left p-2.5 bg-white rounded-xl border border-blue-200 hover:border-primary hover:shadow-sm transition-all"
                >
                  <p className="font-body font-semibold text-dark text-xs">{c.role}</p>
                  <p className="font-body text-slate-400 text-xs">{c.username}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        <p className="text-center font-body text-slate-400 text-xs mt-5">
          Having trouble? <a href="mailto:support@greenvalleyschool.edu" className="text-primary hover:underline">Contact Support</a>
        </p>
      </div>
    </div>
  );
}
