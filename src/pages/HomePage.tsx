import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Shield, Zap, Smartphone, Lock, Download, Users, TrendingUp, Award, CheckCircle, Globe, Layers, Crown } from 'lucide-react';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';

const tools = [
  { name: 'Compress PDF', desc: 'Reduce PDF file size up to 80% while keeping quality', path: '/compress-pdf', icon: '📦', gradient: 'from-blue-500 to-blue-600', bg: 'from-blue-50 to-blue-100' },
  { name: 'PDF to Word', desc: 'Convert PDF files to editable Word documents instantly', path: '/pdf-to-word', icon: '📄', gradient: 'from-purple-500 to-purple-600', bg: 'from-purple-50 to-purple-100' },
  { name: 'Word to PDF', desc: 'Convert Word documents to professional PDF format', path: '/word-to-pdf', icon: '📝', gradient: 'from-emerald-500 to-emerald-600', bg: 'from-emerald-50 to-emerald-100' },
  { name: 'Image to PDF', desc: 'Convert JPG, PNG, WebP images to PDF documents', path: '/image-to-pdf', icon: '🖼️', gradient: 'from-sky-500 to-cyan-600', bg: 'from-sky-50 to-cyan-100' },
  { name: 'PDF to OCR', desc: 'Extract text from scanned PDFs using AI-powered OCR', path: '/pdf-to-ocr', icon: '🔍', gradient: 'from-orange-500 to-orange-600', bg: 'from-orange-50 to-orange-100' },
  { name: 'Watermark PDF', desc: 'Add custom text watermark to protect your PDFs', path: '/watermark-pdf', icon: '💧', gradient: 'from-rose-500 to-rose-600', bg: 'from-rose-50 to-rose-100' },
];

const features = [
  { icon: Zap, title: 'Lightning Fast', desc: 'All processing happens in your browser. No upload wait times.', gradient: 'from-amber-400 to-orange-500' },
  { icon: Shield, title: '100% Secure', desc: 'Files never leave your device. Complete privacy guaranteed.', gradient: 'from-emerald-400 to-teal-500' },
  { icon: Smartphone, title: 'Works Everywhere', desc: 'Windows, Mac, Linux, Android, iOS — any device, any browser.', gradient: 'from-blue-400 to-indigo-500' },
  { icon: Lock, title: 'No Registration', desc: 'Start using immediately. No account, no email, no signup.', gradient: 'from-purple-400 to-violet-500' },
  { icon: Download, title: 'Instant Download', desc: 'Get your processed files immediately with one click.', gradient: 'from-rose-400 to-pink-500' },
  { icon: Globe, title: 'Multi-Language', desc: 'Supports Hindi, English, Arabic, Chinese and all languages.', gradient: 'from-cyan-400 to-sky-500' },
  { icon: Layers, title: 'Batch Processing', desc: 'Process multiple files at once. Save time with bulk operations.', gradient: 'from-fuchsia-400 to-purple-500' },
  { icon: Crown, title: 'Premium Quality', desc: 'Enterprise-grade tools. No watermarks, no file size limits.', gradient: 'from-amber-400 to-yellow-500' },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-delayed" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full text-sm font-semibold shadow-xl shadow-blue-200 mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4" /> 🔥 All-in-One Free PDF Toolkit — No Signup Required
          </div>

          <h1 className="text-5xl sm:text-7xl font-black mb-6 animate-slide-up">
            <span className="text-slate-900">Your Complete</span><br />
            <span className="gradient-text">PDF Powerhouse</span>
          </h1>

          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-10 animate-slide-up-delayed">
            Compress, convert, edit, and secure your PDFs with premium free tools.
            <span className="block text-slate-400 mt-2">No registration. No limits. Instant results in your browser.</span>
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-14 animate-slide-up-delayed-2">
            <Link to="/compress-pdf"
              className="flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-blue-200 hover:shadow-blue-300 transition-all duration-300 hover:scale-105 animate-pulse-glow">
              <Zap className="w-5 h-5" /> Start Compressing Free <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/image-to-pdf"
              className="flex items-center gap-3 bg-white text-slate-800 px-8 py-4 rounded-2xl font-bold text-lg shadow-xl border border-slate-200 hover:border-blue-300 transition-all duration-300 hover:scale-105">
              🖼️ Image to PDF
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-4 mb-14">
            {[
              { icon: Shield, text: '100% Secure' },
              { icon: Zap, text: 'Lightning Fast' },
              { icon: Smartphone, text: 'Mobile Ready' },
              { icon: Lock, text: 'No Signup' },
              { icon: Download, text: 'Instant Download' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-slate-200 shadow-sm">
                <item.icon className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-slate-700">{item.text}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto">
            {[
              { num: '50K+', label: 'Monthly Users', icon: Users },
              { num: '10M+', label: 'PDFs Processed', icon: TrendingUp },
              { num: '4.9★', label: 'User Rating', icon: Award },
            ].map((s, i) => (
              <div key={i} className="p-5 bg-white rounded-2xl shadow-lg border border-slate-100 hover:border-blue-200 transition-all hover:-translate-y-1 hover:shadow-xl">
                <s.icon className="w-5 h-5 text-blue-600 mx-auto mb-2" />
                <div className="number-counter text-2xl">{s.num}</div>
                <div className="text-xs text-slate-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="px-4 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-4">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-semibold text-blue-600">6 Powerful Tools</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4">
              All PDF Tools <span className="gradient-text">In One Place</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Professional-grade PDF tools that work directly in your browser. 100% free forever.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <Link key={tool.path} to={tool.path}
                className="group relative bg-white p-8 rounded-2xl border border-slate-100 hover:border-transparent transition-all duration-500 hover:shadow-2xl hover:shadow-blue-100 hover:-translate-y-2 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${tool.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${tool.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    <span className="text-3xl">{tool.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:translate-x-1 transition-transform">{tool.name}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{tool.desc}</p>
                  <div className="flex items-center gap-2 text-blue-600 font-semibold text-sm">
                    Use Tool <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </div>
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${tool.gradient} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-full`} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Ad Banner */}
      <section className="px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-slate-50 via-white to-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center">
            <p className="text-slate-500 font-medium text-sm">📢 Google AdSense Ad Space — 728×90</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative px-4 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4">
              Why Choose <span className="gradient-text">PDFCompress Pro</span>?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Trusted by 50,000+ users monthly</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, idx) => (
              <div key={idx} className="group p-6 bg-white rounded-2xl border border-slate-100 hover:border-transparent hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${f.gradient} p-0.5 mb-4 group-hover:scale-110 transition-transform`}>
                  <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                    <f.icon className="w-6 h-6 text-slate-700" />
                  </div>
                </div>
                <h3 className="font-bold text-slate-900 mb-1">{f.title}</h3>
                <p className="text-sm text-slate-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-4 py-20 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-slate-900 mb-4">How It Works</h2>
            <p className="text-lg text-slate-600">3 Simple Steps</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Upload File', desc: 'Drag & drop or click to browse. Supports PDF, Word, images.', emoji: '📤' },
              { step: '02', title: 'Process', desc: 'Advanced tools process your file instantly in the browser.', emoji: '⚡' },
              { step: '03', title: 'Download', desc: 'Get your file immediately. No email or signup needed.', emoji: '📥' },
            ].map((item, idx) => (
              <div key={idx} className="relative p-8 bg-white rounded-2xl shadow-lg border border-slate-100 text-center hover:-translate-y-1 hover:shadow-xl transition-all">
                <div className="absolute -top-4 -right-4 w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">{item.step}</div>
                <span className="text-5xl mb-4 block">{item.emoji}</span>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* FAQ */}
      <FAQ />

      {/* CTA */}
      <section className="relative px-4 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 animate-gradient" />
        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-6">Ready to Process Your PDFs?</h2>
          <p className="text-xl text-blue-100 mb-10">Join 50,000+ happy users. Start now — it's 100% free!</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/compress-pdf" className="bg-white text-blue-700 px-10 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:scale-105 transition-all">
              Start Now — Free! 🚀
            </Link>
            <Link to="/image-to-pdf" className="border-2 border-white/30 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all">
              🖼️ Image to PDF
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-blue-200">
            <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4" /> No signup</span>
            <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4" /> No watermarks</span>
            <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4" /> Unlimited use</span>
          </div>
        </div>
      </section>
    </div>
  );
}
