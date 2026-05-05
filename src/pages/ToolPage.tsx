import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Shield, Zap, Lock } from 'lucide-react';
import PDFCompressor from '../components/PDFCompressor';
import PDFToWord from '../components/PDFToWord';
import Watermark from '../components/Watermark';
import ImageToPDF from '../components/ImageToPDF';

interface ToolPageProps {
  toolId: string;
}

const toolConfig: Record<string, {
  title: string;
  description: string;
  icon: string;
  gradient: string;
  component: React.ReactNode;
  relatedTools: { name: string; path: string; icon: string }[];
}> = {
  'compress-pdf': {
    title: 'Compress PDF',
    description: 'Reduce your PDF file size up to 80% while maintaining quality. Perfect for email attachments, web uploads, and saving storage space.',
    icon: '📦',
    gradient: 'from-blue-500 to-blue-600',
    component: <PDFCompressor />,
    relatedTools: [
      { name: 'PDF to Word', path: '/pdf-to-word', icon: '📄' },
      { name: 'Image to PDF', path: '/image-to-pdf', icon: '🖼️' },
      { name: 'Watermark PDF', path: '/watermark-pdf', icon: '💧' },
    ],
  },
  'pdf-to-word': {
    title: 'PDF to Word',
    description: 'Convert your PDF files to editable Word documents. Extract text and formatting from PDFs for easy editing.',
    icon: '📄',
    gradient: 'from-purple-500 to-purple-600',
    component: <PDFToWord mode="pdftoword" />,
    relatedTools: [
      { name: 'Word to PDF', path: '/word-to-pdf', icon: '📝' },
      { name: 'PDF to OCR', path: '/pdf-to-ocr', icon: '🔍' },
      { name: 'Compress PDF', path: '/compress-pdf', icon: '📦' },
    ],
  },
  'word-to-pdf': {
    title: 'Word to PDF',
    description: 'Convert Word documents (.doc, .docx) to professional PDF format. Preserve formatting and layout perfectly.',
    icon: '📝',
    gradient: 'from-emerald-500 to-emerald-600',
    component: <PDFToWord mode="wordtopdf" />,
    relatedTools: [
      { name: 'PDF to Word', path: '/pdf-to-word', icon: '📄' },
      { name: 'Image to PDF', path: '/image-to-pdf', icon: '🖼️' },
      { name: 'Compress PDF', path: '/compress-pdf', icon: '📦' },
    ],
  },
  'image-to-pdf': {
    title: 'Image to PDF',
    description: 'Convert JPG, PNG, WebP images to PDF documents. Combine multiple images into a single PDF file.',
    icon: '🖼️',
    gradient: 'from-sky-500 to-cyan-600',
    component: <ImageToPDF />,
    relatedTools: [
      { name: 'Compress PDF', path: '/compress-pdf', icon: '📦' },
      { name: 'PDF to Word', path: '/pdf-to-word', icon: '📄' },
      { name: 'Watermark PDF', path: '/watermark-pdf', icon: '💧' },
    ],
  },
  'pdf-to-ocr': {
    title: 'PDF to OCR',
    description: 'Extract text from scanned PDF documents using AI-powered Optical Character Recognition (OCR) technology.',
    icon: '🔍',
    gradient: 'from-orange-500 to-orange-600',
    component: <PDFToWord mode="imagetoocr" />,
    relatedTools: [
      { name: 'PDF to Word', path: '/pdf-to-word', icon: '📄' },
      { name: 'Compress PDF', path: '/compress-pdf', icon: '📦' },
      { name: 'Image to PDF', path: '/image-to-pdf', icon: '🖼️' },
    ],
  },
  'watermark-pdf': {
    title: 'Watermark PDF',
    description: 'Add custom text watermarks to your PDF documents. Protect your content with CONFIDENTIAL, DRAFT, or custom watermarks.',
    icon: '💧',
    gradient: 'from-rose-500 to-rose-600',
    component: <Watermark />,
    relatedTools: [
      { name: 'Compress PDF', path: '/compress-pdf', icon: '📦' },
      { name: 'Image to PDF', path: '/image-to-pdf', icon: '🖼️' },
      { name: 'Word to PDF', path: '/word-to-pdf', icon: '📝' },
    ],
  },
};

export default function ToolPage({ toolId }: ToolPageProps) {
  const config = toolConfig[toolId];
  if (!config) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Tool Not Found</h1>
          <Link to="/" className="text-blue-600 hover:underline">← Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Tool Header */}
      <section className={`relative pt-28 pb-12 px-4 bg-gradient-to-br ${config.gradient} overflow-hidden`}>
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full filter blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 text-sm font-medium transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to All Tools
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">{config.icon}</span>
            <div>
              <h1 className="text-4xl sm:text-5xl font-black text-white">{config.title}</h1>
              <p className="text-white/80 mt-2 max-w-2xl">{config.description}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 mt-6">
            {[
              { icon: Shield, text: '100% Secure' },
              { icon: Zap, text: 'Instant Results' },
              { icon: Lock, text: 'No Upload' },
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-white/15 backdrop-blur-sm rounded-full text-white text-sm">
                <badge.icon className="w-4 h-4" /> {badge.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ad Banner */}
      <div className="max-w-4xl mx-auto px-4 mt-6">
        <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl p-4 text-center">
          <p className="text-slate-400 text-sm">📢 Google AdSense Ad Space — 728×90</p>
        </div>
      </div>

      {/* Tool Component */}
      <section className="px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 p-8 sm:p-10">
            {config.component}
          </div>
        </div>
      </section>

      {/* Ad Banner */}
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl p-6 text-center">
          <p className="text-slate-400 text-sm">📢 Google AdSense Ad Space — 336×280</p>
        </div>
      </div>

      {/* Related Tools */}
      <section className="px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Try Our Other Free Tools</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {config.relatedTools.map((tool) => (
              <Link key={tool.path} to={tool.path}
                className="group flex items-center gap-4 p-5 bg-white rounded-xl border border-slate-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <span className="text-3xl">{tool.icon}</span>
                <div>
                  <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">{tool.name}</h3>
                  <span className="text-xs text-blue-600 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    Use Tool <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section className="px-4 py-12 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">About {config.title}</h2>
            <div className="prose prose-slate max-w-none text-slate-600 space-y-3">
              <p>{config.description} Our {config.title.toLowerCase()} tool is completely free to use with no registration required.</p>
              <p>All processing happens directly in your web browser. Your files are never uploaded to any server, ensuring complete privacy and security. This makes our tool one of the safest {config.title.toLowerCase()} solutions available online.</p>
              <h3 className="text-lg font-bold text-slate-900 mt-6">Key Features:</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>100% free with no hidden charges or subscriptions</li>
                <li>No registration or account creation required</li>
                <li>Files processed locally in your browser — complete privacy</li>
                <li>Works on all devices — Windows, Mac, Linux, Android, iOS</li>
                <li>No file size limits — process files of any size</li>
                <li>High-quality output with professional results</li>
                <li>Instant processing with no upload/download wait times</li>
              </ul>
              <h3 className="text-lg font-bold text-slate-900 mt-6">How to use {config.title}:</h3>
              <ol className="list-decimal pl-6 space-y-1">
                <li>Click on the upload area or drag & drop your file</li>
                <li>Select the options you need (if applicable)</li>
                <li>Click the process/convert button</li>
                <li>Download your processed file instantly</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
