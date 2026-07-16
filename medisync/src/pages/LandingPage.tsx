import React, { useState } from 'react';
import {
  Heart, ArrowRight, Play, Stethoscope, Activity, Pill,
  Video, BarChart2, Shield, X, Check, Menu
} from 'lucide-react';
import { Screen } from '../types';

interface Props { onNavigate: (s: Screen) => void; }

const features = [
  { Icon: Stethoscope, color: 'bg-blue-50 text-blue-600', title: 'Doctor Workspace', screen: 'doctor-workspace' as Screen, desc: 'AI-assisted consultation notes, prescription builder, and lab request panel in one unified view.' },
  { Icon: Activity, color: 'bg-teal-50 text-teal-600', title: 'Lab & Diagnostics', screen: 'laboratory' as Screen, desc: 'Real-time test tracking, automated results publishing, and seamless EMR integration.' },
  { Icon: Pill, color: 'bg-purple-50 text-purple-600', title: 'Pharmacy Management', screen: 'pharmacy' as Screen, desc: 'Prescription queue, inventory alerts, and dispensing history with automated stock reordering.' },
  { Icon: Video, color: 'bg-amber-50 text-amber-600', title: 'Telemedicine', screen: 'telemedicine' as Screen, desc: 'HD video consultations with built-in prescription tools, file sharing, and session recordings.' },
  { Icon: BarChart2, color: 'bg-green-50 text-green-600', title: 'Analytics & Reporting', screen: 'analytics' as Screen, desc: 'Executive dashboards with patient growth, revenue forecasts, and occupancy trends.' },
  { Icon: Shield, color: 'bg-red-50 text-red-600', title: 'Security & Compliance', screen: 'command-center' as Screen, desc: 'HIPAA-compliant end-to-end encryption, audit logs, and role-based access controls.' },
];

const plans = [
  { name: 'Starter', price: '₦150K', period: '/month', desc: 'Perfect for small clinics', features: ['Up to 5 doctors', 'Patient portal', 'Basic EMR', 'Appointment booking', 'Email support'], cta: 'Get Started', highlight: false },
  { name: 'Professional', price: '₦450K', period: '/month', desc: 'For growing hospitals', features: ['Up to 50 doctors', 'All Starter features', 'Laboratory module', 'Pharmacy management', 'Telemedicine', 'Analytics dashboard', 'Priority support'], cta: 'Get Started', highlight: true },
  { name: 'Enterprise', price: 'Custom', period: '', desc: 'Large hospital networks', features: ['Unlimited doctors', 'All Professional features', 'Multi-branch support', 'Custom integrations', 'Dedicated account manager', 'SLA guarantee', '24/7 support'], cta: 'Contact Sales', highlight: false },
];

const navLinks = [
  { label: 'Product', anchor: 'features' },
  { label: 'Solutions', anchor: 'solutions' },
  { label: 'Pricing', anchor: 'pricing' },
  { label: 'Resources', anchor: 'trust' },
];

type ModalType = 'signin' | 'demo' | 'contact' | null;

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

export const LandingPage: React.FC<Props> = ({ onNavigate }) => {
  const [modal, setModal] = useState<ModalType>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoStep, setDemoStep] = useState(1);
  const [demoForm, setDemoForm] = useState({ name: '', hospital: '', email: '', phone: '', role: '', size: '' });
  const [signInForm, setSignInForm] = useState({ email: '', password: '', role: 'doctor' });
  const [contactForm, setContactForm] = useState({ name: '', email: '', hospital: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const closeModal = () => { setModal(null); setDemoStep(1); setSubmitted(false); };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (demoStep === 1) { setDemoStep(2); return; }
    setSubmitted(true);
    setTimeout(() => { closeModal(); onNavigate('command-center'); }, 1800);
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const roleMap: Record<string, Screen> = {
      doctor: 'doctor-workspace', nurse: 'nurse-station', patient: 'patient-dashboard',
      admin: 'command-center', lab: 'laboratory', pharmacy: 'pharmacy',
    };
    onNavigate(roleMap[signInForm.role] || 'command-center');
  };

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => closeModal(), 2000);
  };

  return (
    <div className="min-h-screen bg-white">

      {/* ── MODAL BACKDROP ── */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={closeModal}>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md relative" onClick={e => e.stopPropagation()}>
            <button onClick={closeModal} className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-xl transition-colors">
              <X size={18} className="text-slate-500" />
            </button>

            {/* ── SIGN IN MODAL ── */}
            {modal === 'signin' && (
              <div className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                    <Heart size={18} className="text-white fill-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Welcome back</h2>
                    <p className="text-sm text-slate-500">Sign in to your MediSync account</p>
                  </div>
                </div>
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email address</label>
                    <input type="email" required placeholder="you@hospital.com"
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={signInForm.email} onChange={e => setSignInForm(f => ({ ...f, email: e.target.value }))} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
                    <input type="password" required placeholder="••••••••"
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={signInForm.password} onChange={e => setSignInForm(f => ({ ...f, password: e.target.value }))} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Your role</label>
                    <select className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      value={signInForm.role} onChange={e => setSignInForm(f => ({ ...f, role: e.target.value }))}>
                      <option value="admin">Hospital Administrator</option>
                      <option value="doctor">Doctor</option>
                      <option value="nurse">Nurse</option>
                      <option value="patient">Patient</option>
                      <option value="lab">Lab Technician</option>
                      <option value="pharmacy">Pharmacist</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 accent-blue-600" /> Remember me
                    </label>
                    <button type="button" className="text-sm text-blue-600 font-medium hover:underline">Forgot password?</button>
                  </div>
                  <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-colors mt-2">
                    Sign In to MediSync
                  </button>
                  <p className="text-center text-sm text-slate-500">
                    Don't have an account?{' '}
                    <button type="button" onClick={() => setModal('demo')} className="text-blue-600 font-semibold hover:underline">Request access</button>
                  </p>
                </form>
              </div>
            )}

            {/* ── REQUEST DEMO MODAL ── */}
            {modal === 'demo' && (
              <div className="p-8">
                {submitted ? (
                  <div className="text-center py-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check size={28} className="text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">You're all set!</h3>
                    <p className="text-slate-500 text-sm">Taking you to the platform demo…</p>
                  </div>
                ) : (
                  <>
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="flex gap-1.5">
                          {[1, 2].map(s => (
                            <div key={s} className={`h-1.5 rounded-full transition-all ${s <= demoStep ? 'bg-blue-600 w-8' : 'bg-slate-200 w-4'}`} />
                          ))}
                        </div>
                        <span className="text-xs text-slate-400 ml-1">Step {demoStep} of 2</span>
                      </div>
                      <h2 className="text-xl font-bold text-slate-900">
                        {demoStep === 1 ? 'Request a demo' : 'Almost there!'}
                      </h2>
                      <p className="text-sm text-slate-500 mt-1">
                        {demoStep === 1 ? 'Tell us about your hospital' : 'A few more details'}
                      </p>
                    </div>

                    <form onSubmit={handleDemoSubmit} className="space-y-4">
                      {demoStep === 1 ? (
                        <>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full name</label>
                              <input required placeholder="Dr. Amara Taiwo"
                                className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                value={demoForm.name} onChange={e => setDemoForm(f => ({ ...f, name: e.target.value }))} />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Your role</label>
                              <select required className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                                value={demoForm.role} onChange={e => setDemoForm(f => ({ ...f, role: e.target.value }))}>
                                <option value="">Select…</option>
                                <option>Medical Director</option>
                                <option>Hospital Administrator</option>
                                <option>IT Manager</option>
                                <option>Doctor</option>
                                <option>Other</option>
                              </select>
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Hospital / Organisation</label>
                            <input required placeholder="Lagos General Hospital"
                              className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                              value={demoForm.hospital} onChange={e => setDemoForm(f => ({ ...f, hospital: e.target.value }))} />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Hospital size</label>
                            <select required className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                              value={demoForm.size} onChange={e => setDemoForm(f => ({ ...f, size: e.target.value }))}>
                              <option value="">Select bed count…</option>
                              <option>Under 50 beds</option>
                              <option>50 – 200 beds</option>
                              <option>200 – 500 beds</option>
                              <option>500+ beds</option>
                            </select>
                          </div>
                        </>
                      ) : (
                        <>
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Work email</label>
                            <input type="email" required placeholder="you@hospital.com"
                              className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                              value={demoForm.email} onChange={e => setDemoForm(f => ({ ...f, email: e.target.value }))} />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone number</label>
                            <input type="tel" required placeholder="+234 800 000 0000"
                              className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                              value={demoForm.phone} onChange={e => setDemoForm(f => ({ ...f, phone: e.target.value }))} />
                          </div>
                          <div className="bg-blue-50 rounded-2xl p-4 text-sm text-blue-700">
                            <p className="font-semibold mb-1">What happens next?</p>
                            <ul className="space-y-1 text-blue-600">
                              <li className="flex items-center gap-2"><Check size={13} /> You'll get instant access to the platform demo</li>
                              <li className="flex items-center gap-2"><Check size={13} /> Our team will contact you within 24 hours</li>
                              <li className="flex items-center gap-2"><Check size={13} /> We'll customise the platform for your hospital</li>
                            </ul>
                          </div>
                        </>
                      )}
                      <div className="flex gap-3 pt-1">
                        {demoStep === 2 && (
                          <button type="button" onClick={() => setDemoStep(1)} className="flex-1 border border-slate-200 text-slate-700 font-semibold py-3 rounded-xl hover:bg-slate-50 transition-colors text-sm">
                            Back
                          </button>
                        )}
                        <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm">
                          {demoStep === 1 ? 'Continue' : 'Launch Demo'} <ArrowRight size={15} />
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </div>
            )}

            {/* ── CONTACT SALES MODAL ── */}
            {modal === 'contact' && (
              <div className="p-8">
                {submitted ? (
                  <div className="text-center py-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check size={28} className="text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Message sent!</h3>
                    <p className="text-slate-500 text-sm">Our sales team will reach out within 24 hours.</p>
                  </div>
                ) : (
                  <>
                    <div className="mb-6">
                      <h2 className="text-xl font-bold text-slate-900">Contact Sales</h2>
                      <p className="text-sm text-slate-500 mt-1">Tell us about your needs and we'll get back to you</p>
                    </div>
                    <form onSubmit={handleContact} className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full name</label>
                          <input required placeholder="Your name"
                            className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={contactForm.name} onChange={e => setContactForm(f => ({ ...f, name: e.target.value }))} />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Work email</label>
                          <input type="email" required placeholder="you@hospital.com"
                            className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={contactForm.email} onChange={e => setContactForm(f => ({ ...f, email: e.target.value }))} />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Hospital / Organisation</label>
                        <input required placeholder="Hospital name"
                          className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                          value={contactForm.hospital} onChange={e => setContactForm(f => ({ ...f, hospital: e.target.value }))} />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Message</label>
                        <textarea required rows={4} placeholder="Tell us about your hospital's needs…"
                          className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                          value={contactForm.message} onChange={e => setContactForm(f => ({ ...f, message: e.target.value }))} />
                      </div>
                      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-colors">
                        Send Message
                      </button>
                    </form>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── NAVBAR ── */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <Heart size={20} className="text-white fill-white" />
            </div>
            <span className="font-bold text-slate-900 text-lg">MediSync</span>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ label, anchor }) => (
              <button key={label} onClick={() => scrollTo(anchor)}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => setModal('signin')}
              className="text-sm font-semibold text-slate-700 hover:text-slate-900 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors hidden sm:block">
              Sign In
            </button>
            <button onClick={() => setModal('demo')}
              className="btn-primary flex items-center gap-2">
              Request Demo
            </button>
            {/* Mobile hamburger */}
            <button className="md:hidden p-2 hover:bg-slate-100 rounded-lg" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <Menu size={20} className="text-slate-700" />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white px-6 py-4 space-y-1">
            {navLinks.map(({ label, anchor }) => (
              <button key={label} onClick={() => { scrollTo(anchor); setMobileMenuOpen(false); }}
                className="block w-full text-left py-2.5 text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors">
                {label}
              </button>
            ))}
            <div className="pt-3 border-t border-slate-100 mt-3">
              <button onClick={() => { setModal('signin'); setMobileMenuOpen(false); }}
                className="w-full text-sm font-semibold text-slate-700 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                Sign In
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="solutions" className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-white pt-20 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white border border-blue-100 rounded-full px-4 py-2 mb-8 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              <span className="text-sm text-blue-700 font-medium">Trusted by 400+ Hospitals Worldwide</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.05] mb-6 tracking-tight">
              Healthcare,<br />
              <span className="text-blue-600">Connected.</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-10 max-w-xl">
              A unified platform that streamlines patient care, communication, and operations — connecting every role in your hospital, in real time.
            </p>
            <div className="flex flex-wrap gap-4 mb-14">
              <button onClick={() => setModal('demo')}
                className="flex items-center gap-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-2xl transition-colors text-base shadow-lg shadow-blue-200">
                Request Demo <ArrowRight size={18} />
              </button>
              <button onClick={() => onNavigate('command-center')}
                className="flex items-center gap-2.5 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-8 py-4 rounded-2xl transition-colors text-base border border-slate-200 shadow-sm">
                <Play size={16} className="text-blue-600" /> Watch Product Tour
              </button>
            </div>
            <div className="flex gap-10">
              {[['400+', 'Hospitals'], ['2.4M+', 'Patients'], ['18K+', 'Doctors']].map(([num, label]) => (
                <div key={label}>
                  <div className="text-3xl font-black text-slate-900">{num}</div>
                  <div className="text-sm text-slate-500 font-medium mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Everything your hospital needs</h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">From patient intake to discharge, MediSync keeps every department synchronized and informed.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ Icon, color, title, desc, screen }) => (
              <div key={title} onClick={() => onNavigate(screen)}
                className="section-card hover:shadow-lg transition-all hover:-translate-y-0.5 group cursor-pointer border border-slate-100">
                <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center mb-5`}>
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{desc}</p>
                <span className="text-blue-600 text-sm font-semibold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore module <ArrowRight size={13} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST ── */}
      <section id="trust" className="py-14 px-6 bg-slate-50 border-y border-slate-100">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-8">Trusted by leading healthcare institutions</p>
          <div className="flex flex-wrap justify-center gap-8 items-center">
            {['Lagos General Hospital', 'Abuja National Medical', 'Eko Hospital Group', 'Luth Medical Centre', 'LASUTH'].map(name => (
              <div key={name} className="text-slate-400 font-semibold text-sm hover:text-slate-600 transition-colors cursor-default">{name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Simple, transparent pricing</h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">Choose the plan that fits your hospital. Upgrade or downgrade at any time.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map(({ name, price, period, desc, features: planFeatures, cta, highlight }) => (
              <div key={name} className={`rounded-3xl p-8 border-2 transition-all ${highlight ? 'border-blue-600 bg-blue-600 text-white shadow-2xl shadow-blue-200 scale-105' : 'border-slate-200 bg-white hover:border-blue-300 hover:shadow-md'}`}>
                {highlight && (
                  <div className="inline-flex items-center bg-white/20 rounded-full px-3 py-1 text-xs font-bold text-white mb-4">Most Popular</div>
                )}
                <h3 className={`text-xl font-bold mb-1 ${highlight ? 'text-white' : 'text-slate-900'}`}>{name}</h3>
                <p className={`text-sm mb-5 ${highlight ? 'text-blue-200' : 'text-slate-500'}`}>{desc}</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className={`text-4xl font-black ${highlight ? 'text-white' : 'text-slate-900'}`}>{price}</span>
                  <span className={`text-sm ${highlight ? 'text-blue-200' : 'text-slate-500'}`}>{period}</span>
                </div>
                <ul className="space-y-2.5 mb-8">
                  {planFeatures.map(f => (
                    <li key={f} className={`flex items-center gap-2.5 text-sm ${highlight ? 'text-blue-100' : 'text-slate-600'}`}>
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${highlight ? 'bg-white/25' : 'bg-blue-100'}`}>
                        <Check size={10} className={highlight ? 'text-white' : 'text-blue-600'} />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => cta === 'Contact Sales' ? setModal('contact') : setModal('demo')}
                  className={`w-full font-bold py-3.5 rounded-2xl transition-colors ${highlight ? 'bg-white text-blue-700 hover:bg-blue-50' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                  {cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6 bg-blue-600">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-black text-white mb-4">Ready to transform your hospital?</h2>
          <p className="text-blue-200 text-lg mb-10">Join 400+ healthcare institutions already using MediSync.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button onClick={() => setModal('demo')}
              className="bg-white text-blue-700 font-bold px-8 py-4 rounded-2xl hover:bg-blue-50 transition-colors">
              View Platform Demo
            </button>
            <button onClick={() => setModal('contact')}
              className="border-2 border-white/40 text-white font-bold px-8 py-4 rounded-2xl hover:bg-white/10 transition-colors">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-10 px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Heart size={14} className="text-white fill-white" />
            </div>
            <span className="font-bold text-white">MediSync</span>
          </div>
          <p className="text-slate-400 text-sm">© {new Date().getFullYear()} MediSync Healthcare Platform. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Security'].map(item => (
              <button key={item} type="button" className="text-slate-400 hover:text-white text-sm transition-colors">{item}</button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};