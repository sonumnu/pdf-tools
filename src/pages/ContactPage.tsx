import { useState } from 'react';
import { Mail, Globe, MapPin, MessageSquare, Send, CheckCircle, Clock, Phone } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSent(true);
    }
  };

  return (
    <div>
      <section className="relative pt-28 pb-16 px-4 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-600 overflow-hidden">
        <div className="absolute inset-0"><div className="absolute top-10 right-10 w-64 h-64 bg-white/10 rounded-full filter blur-3xl" /></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-black text-white mb-4">Contact Us</h1>
          <p className="text-xl text-blue-100">Have a question, suggestion, or just want to say hi? We'd love to hear from you!</p>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: Mail, title: 'Email Us', info: 'support@pdfcompress.pro', sub: 'Reply within 24 hours', color: 'from-blue-500 to-blue-600' },
              { icon: Globe, title: 'Website', info: 'www.pdfcompress.pro', sub: 'Browse all tools', color: 'from-purple-500 to-purple-600' },
              { icon: MapPin, title: 'Location', info: 'India', sub: 'Serving worldwide', color: 'from-emerald-500 to-emerald-600' },
            ].map((item, i) => (
              <div key={i} className="p-6 bg-white rounded-2xl shadow-lg border border-slate-100 text-center hover:-translate-y-1 hover:shadow-xl transition-all">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-slate-900">{item.title}</h3>
                <p className="text-blue-600 font-medium text-sm mt-1">{item.info}</p>
                <p className="text-slate-400 text-xs mt-1">{item.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Form */}
            <div className="md:col-span-2 bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <MessageSquare className="w-6 h-6 text-blue-600" /> Send a Message
              </h2>

              {sent ? (
                <div className="text-center py-12 animate-scale-in">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent! 🎉</h3>
                  <p className="text-slate-500">Thank you for reaching out. We'll reply within 24 hours.</p>
                  <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                    className="mt-6 text-blue-600 font-medium hover:underline">Send another message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Your Name *</label>
                      <input type="text" required value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                        placeholder="Enter your name" className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Email Address *</label>
                      <input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                        placeholder="your@email.com" className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                    <input type="text" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}
                      placeholder="What's this about?" className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Message *</label>
                    <textarea required rows={5} value={form.message} onChange={e => setForm({...form, message: e.target.value})}
                      placeholder="Tell us how we can help..." className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none" />
                  </div>
                  <button type="submit" className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all hover:scale-105">
                    <Send className="w-4 h-4" /> Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6">
                <h3 className="font-bold text-slate-900 mb-4">Quick Info</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">Response Time</p>
                      <p className="text-xs text-slate-500">Within 24 hours on business days</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">Support Hours</p>
                      <p className="text-xs text-slate-500">Mon-Fri, 9AM-6PM IST</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">Email</p>
                      <p className="text-xs text-slate-500">support@pdfcompress.pro</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
                <h3 className="font-bold text-slate-900 mb-2">💡 Common Questions</h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• Is this tool really free? <strong>Yes, 100%!</strong></li>
                  <li>• Are my files safe? <strong>Yes, processed locally!</strong></li>
                  <li>• Is there a file size limit? <strong>No limits!</strong></li>
                  <li>• Do I need to register? <strong>No signup needed!</strong></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
