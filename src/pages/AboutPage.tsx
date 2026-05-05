import { Link } from 'react-router-dom';
import { Shield, Zap, Globe, Heart, CheckCircle, ArrowRight, Target, Eye, Lightbulb } from 'lucide-react';

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative pt-28 pb-16 px-4 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-600 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-64 h-64 bg-white/10 rounded-full filter blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-black text-white mb-4">About PDFCompress Pro</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">Making PDF tools accessible to everyone, for free. Because document processing shouldn't cost money.</p>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Mission */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center"><Target className="w-6 h-6 text-blue-600" /></div>
              <h2 className="text-2xl font-bold text-slate-900">Our Mission</h2>
            </div>
            <p className="text-slate-600 leading-relaxed">PDFCompress Pro was created with a simple mission: make professional PDF tools accessible to everyone, for free. We noticed that most PDF tools either charge expensive subscriptions or add watermarks to your files. We believe basic document processing should be free, secure, and available to all — regardless of budget or location.</p>
          </div>

          {/* Vision */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center"><Eye className="w-6 h-6 text-purple-600" /></div>
              <h2 className="text-2xl font-bold text-slate-900">Our Vision</h2>
            </div>
            <p className="text-slate-600 leading-relaxed">We envision a world where anyone can process documents professionally without barriers. Whether you're a student in India submitting assignments, a freelancer sending proposals, or a business owner managing contracts — our tools are built for you. We're building the most comprehensive free PDF toolkit on the internet.</p>
          </div>

          {/* Values */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center"><Lightbulb className="w-6 h-6 text-emerald-600" /></div>
              <h2 className="text-2xl font-bold text-slate-900">Our Values</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: Shield, title: 'Privacy First', desc: 'Your files never leave your browser. We don\'t store, collect, or access any of your documents.', color: 'text-blue-600 bg-blue-50' },
                { icon: Heart, title: 'Truly Free', desc: 'No premium plans, no hidden charges, no watermarks. Free today, free tomorrow, free forever.', color: 'text-rose-600 bg-rose-50' },
                { icon: Zap, title: 'Performance', desc: 'Lightning-fast processing that happens locally. No upload/download wait times.', color: 'text-amber-600 bg-amber-50' },
                { icon: Globe, title: 'Accessibility', desc: 'Works on every device, every browser, every country. No barriers, no restrictions.', color: 'text-emerald-600 bg-emerald-50' },
              ].map((v, i) => (
                <div key={i} className="p-5 rounded-xl border border-slate-100 hover:shadow-md transition-all">
                  <div className={`w-10 h-10 rounded-lg ${v.color} flex items-center justify-center mb-3`}>
                    <v.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1">{v.title}</h3>
                  <p className="text-sm text-slate-600">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { num: '50K+', label: 'Monthly Users' },
              { num: '10M+', label: 'Files Processed' },
              { num: '190+', label: 'Countries' },
              { num: '4.9★', label: 'User Rating' },
            ].map((s, i) => (
              <div key={i} className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl text-center border border-blue-100">
                <div className="text-3xl font-black gradient-text">{s.num}</div>
                <div className="text-sm text-slate-600 mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* What We Offer */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">What We Offer</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                'PDF Compression — Reduce file size up to 80%',
                'PDF to Word — Convert to editable documents',
                'Word to PDF — Create professional PDFs',
                'Image to PDF — Convert JPG, PNG, WebP to PDF',
                'PDF OCR — Extract text from scanned documents',
                'Watermark — Add text watermarks to PDFs',
                '100% Browser-based — No server uploads',
                'Mobile Friendly — Works on all devices',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 p-3 bg-slate-50 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center p-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl">
            <h2 className="text-2xl font-bold text-white mb-3">Ready to Get Started?</h2>
            <p className="text-blue-100 mb-6">Try our free PDF tools right now. No signup needed.</p>
            <Link to="/compress-pdf" className="inline-flex items-center gap-2 bg-white text-blue-700 px-8 py-3 rounded-xl font-bold hover:scale-105 transition-all">
              Start Using Free <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
