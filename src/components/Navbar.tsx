import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FileText, Menu, X, ChevronDown, Sparkles, Zap } from 'lucide-react';

const tools = [
  { name: 'Compress PDF', path: '/compress-pdf', icon: '📦', desc: 'Reduce PDF size' },
  { name: 'PDF to Word', path: '/pdf-to-word', icon: '📄', desc: 'Convert to editable Word' },
  { name: 'Word to PDF', path: '/word-to-pdf', icon: '📝', desc: 'Create PDF from Word' },
  { name: 'Image to PDF', path: '/image-to-pdf', icon: '🖼️', desc: 'JPG/PNG to PDF' },
  { name: 'PDF to OCR', path: '/pdf-to-ocr', icon: '🔍', desc: 'Extract text from scans' },
  { name: 'Watermark PDF', path: '/watermark-pdf', icon: '💧', desc: 'Add watermark' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setToolsOpen(false);
  }, [location]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white/90 backdrop-blur-xl shadow-lg shadow-slate-200/50' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200 group-hover:shadow-blue-300 transition-all duration-300 group-hover:scale-110">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                <span className="text-[7px] font-black text-white">PRO</span>
              </div>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-extrabold gradient-text leading-tight">PDFCompress</h1>
              <p className="text-[10px] text-slate-400 tracking-[0.2em] uppercase font-semibold">Premium Tools</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link to="/" className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
              isActive('/') ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}>Home</Link>

            {/* Tools Dropdown */}
            <div className="relative" onMouseEnter={() => setToolsOpen(true)} onMouseLeave={() => setToolsOpen(false)}>
              <button className={`flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                location.pathname.startsWith('/') && !isActive('/') ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}>
                Tools <ChevronDown className={`w-4 h-4 transition-transform ${toolsOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {toolsOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[420px] bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-slate-200/80 border border-slate-100 p-3 grid grid-cols-2 gap-1 animate-scale-in">
                  {tools.map(t => (
                    <Link key={t.path} to={t.path}
                      className={`flex items-start gap-3 p-3 rounded-xl transition-all duration-200 ${
                        isActive(t.path) ? 'bg-blue-50 border border-blue-200' : 'hover:bg-slate-50 border border-transparent'
                      }`}>
                      <span className="text-2xl mt-0.5">{t.icon}</span>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">{t.name}</div>
                        <div className="text-xs text-slate-500">{t.desc}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/blog" className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
              isActive('/blog') ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}>Blog</Link>
            <Link to="/about" className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
              isActive('/about') ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}>About</Link>
            <Link to="/contact" className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
              isActive('/contact') ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}>Contact</Link>
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-full">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="text-sm font-semibold text-amber-700">100% Free</span>
            </div>
            <Link to="/compress-pdf"
              className="hidden lg:flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:shadow-xl hover:shadow-blue-300/50 transition-all duration-300 hover:scale-105">
              <Zap className="w-4 h-4" /> Start Now
            </Link>
            <button onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2.5 rounded-xl hover:bg-slate-100 transition-colors">
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-slate-100 shadow-xl animate-slide-up">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            <Link to="/" className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${isActive('/') ? 'bg-blue-50 text-blue-700' : 'text-slate-600'}`}>
              🏠 Home
            </Link>
            <div className="px-4 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider">PDF Tools</div>
            {tools.map(t => (
              <Link key={t.path} to={t.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${isActive(t.path) ? 'bg-blue-50 text-blue-700' : 'text-slate-600'}`}>
                <span className="text-xl">{t.icon}</span> {t.name}
              </Link>
            ))}
            <div className="px-4 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider">More</div>
            <Link to="/blog" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-600">📝 Blog</Link>
            <Link to="/about" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-600">ℹ️ About</Link>
            <Link to="/contact" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-600">📧 Contact</Link>
          </div>
        </div>
      )}
    </header>
  );
}
