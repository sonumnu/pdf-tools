import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import PageFooter from './components/PageFooter';
import HomePage from './pages/HomePage';
import ToolPage from './pages/ToolPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import LegalPage from './pages/LegalPage';
import { Toaster } from 'react-hot-toast';

function ScrollToTop() {
  return null;
}

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            borderRadius: '16px',
            background: '#1e293b',
            color: '#f1f5f9',
            padding: '14px 24px',
            fontSize: '14px',
          },
        }}
      />
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-white to-blue-50">
        <Navbar />
        <main className="flex-1">
          <Routes>
            {/* Home */}
            <Route path="/" element={<HomePage />} />

            {/* Tool Pages */}
            <Route path="/compress-pdf" element={<ToolPage toolId="compress-pdf" />} />
            <Route path="/pdf-to-word" element={<ToolPage toolId="pdf-to-word" />} />
            <Route path="/word-to-pdf" element={<ToolPage toolId="word-to-pdf" />} />
            <Route path="/image-to-pdf" element={<ToolPage toolId="image-to-pdf" />} />
            <Route path="/pdf-to-ocr" element={<ToolPage toolId="pdf-to-ocr" />} />
            <Route path="/watermark-pdf" element={<ToolPage toolId="watermark-pdf" />} />

            {/* Content Pages */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/blog" element={<BlogPage />} />

            {/* Legal Pages */}
            <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
            <Route path="/terms" element={<LegalPage type="terms" />} />
            <Route path="/disclaimer" element={<LegalPage type="disclaimer" />} />

            {/* 404 */}
            <Route path="*" element={
              <div className="min-h-screen flex items-center justify-center pt-20">
                <div className="text-center">
                  <span className="text-8xl block mb-4">🔍</span>
                  <h1 className="text-4xl font-black text-slate-900 mb-3">Page Not Found</h1>
                  <p className="text-slate-500 mb-6">The page you're looking for doesn't exist.</p>
                  <a href="#/" className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-bold hover:scale-105 transition-all">
                    ← Back to Home
                  </a>
                </div>
              </div>
            } />
          </Routes>
        </main>
        <PageFooter />
      </div>
    </HashRouter>
  );
}

export default App;
