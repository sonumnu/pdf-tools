import { Link } from 'react-router-dom';
import { Heart, Shield, Zap, Globe, ChevronRight } from 'lucide-react';

export default function PageFooter() {
  return (
    <footer className="relative bg-slate-900 text-slate-300 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
        <div className="absolute top-20 left-20 w-40 h-40 bg-blue-500/5 rounded-full filter blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-purple-500/5 rounded-full filter blur-3xl" />
      </div>

      <div className="relative px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link to="/" className="flex items-center gap-3 mb-5 group">
                <div className="w-11 h-11 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">P</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl">PDFCompress <span className="text-blue-400">Pro</span></h3>
                </div>
              </Link>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
                The most comprehensive free PDF toolkit online. Compress, convert, OCR, watermark — all in your browser. 100% secure, no signup needed.
              </p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { num: '50K+', label: 'Users' },
                  { num: '10M+', label: 'Files' },
                  { num: '4.9★', label: 'Rating' },
                ].map((s, i) => (
                  <div key={i} className="p-3 bg-slate-800/50 rounded-xl border border-slate-700/50 text-center">
                    <div className="text-white font-bold text-sm">{s.num}</div>
                    <div className="text-slate-500 text-[10px]">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div>
              <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Tools</h4>
              <ul className="space-y-2.5">
                {[
                  { name: 'Compress PDF', path: '/compress-pdf' },
                  { name: 'PDF to Word', path: '/pdf-to-word' },
                  { name: 'Word to PDF', path: '/word-to-pdf' },
                  { name: 'Image to PDF', path: '/image-to-pdf' },
                  { name: 'PDF to OCR', path: '/pdf-to-ocr' },
                  { name: 'Watermark PDF', path: '/watermark-pdf' },
                ].map((link, idx) => (
                  <li key={idx}>
                    <Link to={link.path} className="group flex items-center gap-1 text-slate-400 hover:text-white transition-colors text-sm">
                      <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Company</h4>
              <ul className="space-y-2.5">
                {[
                  { name: 'About Us', path: '/about' },
                  { name: 'Blog', path: '/blog' },
                  { name: 'Contact', path: '/contact' },
                ].map((link, idx) => (
                  <li key={idx}>
                    <Link to={link.path} className="group flex items-center gap-1 text-slate-400 hover:text-white transition-colors text-sm">
                      <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <h4 className="text-white font-semibold mt-8 mb-5 text-sm uppercase tracking-wider">Legal</h4>
              <ul className="space-y-2.5">
                {[
                  { name: 'Privacy Policy', path: '/privacy-policy' },
                  { name: 'Terms of Service', path: '/terms' },
                  { name: 'Disclaimer', path: '/disclaimer' },
                ].map((link, idx) => (
                  <li key={idx}>
                    <Link to={link.path} className="group flex items-center gap-1 text-slate-400 hover:text-white transition-colors text-sm">
                      <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Trust */}
            <div>
              <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Trust & Security</h4>
              <div className="space-y-3">
                {[
                  { icon: Shield, text: 'SSL Encrypted', sub: '256-bit security' },
                  { icon: Zap, text: 'Browser Processing', sub: 'No server uploads' },
                  { icon: Globe, text: 'Global CDN', sub: 'Fast worldwide' },
                ].map((badge, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-xl border border-slate-700/30">
                    <badge.icon className="w-5 h-5 text-blue-400 flex-shrink-0" />
                    <div>
                      <div className="text-sm font-medium text-slate-300">{badge.text}</div>
                      <div className="text-[10px] text-slate-500">{badge.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500 flex items-center gap-1">
              © {new Date().getFullYear()} PDFCompress Pro. Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for everyone.
            </p>
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy</Link>
              <span>•</span>
              <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
              <span>•</span>
              <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
