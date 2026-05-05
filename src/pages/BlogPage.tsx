import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, Search, Tag, BookOpen } from 'lucide-react';
import { useState } from 'react';

const blogPosts = [
  {
    id: 'compress-pdf-guide',
    title: 'How to Compress PDF Files Online — Complete Guide 2025',
    excerpt: 'Learn how to reduce PDF file size up to 80% without losing quality. Perfect for email attachments, web uploads, and saving storage space.',
    category: 'Tutorial',
    date: 'Jan 15, 2025',
    readTime: '5 min read',
    emoji: '📦',
    content: `PDF compression is essential for anyone who works with documents regularly. Whether you're a student submitting assignments, a professional sending reports, or someone sharing photos as PDFs, file size matters.

Why Compress PDFs?
• Email providers have attachment limits (usually 25MB)
• Websites have upload size restrictions
• Smaller files load faster and save bandwidth
• Save storage space on your device

How Our Tool Works:
1. Upload your PDF file
2. Our tool processes it in your browser
3. Download the compressed version
4. Enjoy up to 80% size reduction!

Tips for Best Results:
• Use "High Quality" for documents with images
• Use "Maximum Compression" for text-only PDFs
• Check the output before sharing
• Original quality is preserved for text content`
  },
  {
    id: 'pdf-to-word-converter',
    title: 'Convert PDF to Word Online — Free & Easy Method',
    excerpt: 'Step-by-step guide to converting PDF files to editable Word documents. No software installation needed.',
    category: 'Tutorial',
    date: 'Jan 12, 2025',
    readTime: '4 min read',
    emoji: '📄',
    content: `Converting PDF to Word is one of the most searched document operations online. Here's how to do it for free.

Why Convert PDF to Word?
• Edit text content easily
• Update formatting and layout
• Reuse content in other documents
• Make annotations and comments

Best Practices:
• Use text-based PDFs for best results
• Scanned PDFs may need OCR first
• Check formatting after conversion
• Complex layouts may need manual adjustment`
  },
  {
    id: 'image-to-pdf-guide',
    title: 'Convert Images to PDF — JPG, PNG to PDF Online Free',
    excerpt: 'Learn how to convert multiple images into a single PDF document. Supports JPG, PNG, WebP formats.',
    category: 'Tutorial',
    date: 'Jan 10, 2025',
    readTime: '4 min read',
    emoji: '🖼️',
    content: `Converting images to PDF is useful for creating professional documents from photos, scans, and screenshots.

Use Cases:
• Create portfolios from photos
• Combine scanned documents
• Convert screenshots to shareable PDFs
• Make ID card copies

Features of Our Tool:
• Multiple image support
• Drag to reorder pages
• Choose page size (A4, Letter, Fit)
• Adjust image quality
• Add margins for printing`
  },
  {
    id: 'best-free-pdf-tools',
    title: 'Best Free PDF Tools in 2025 — Complete Comparison',
    excerpt: 'We compare the top free PDF tools available online. Find out which one is best for your needs.',
    category: 'Comparison',
    date: 'Jan 8, 2025',
    readTime: '7 min read',
    emoji: '🏆',
    content: `There are many PDF tools available online. Here's our honest comparison.

What to Look For:
• Privacy — Does it process files locally?
• Features — How many tools are available?
• Speed — How fast is the processing?
• Limits — Are there file size restrictions?
• Cost — Is it truly free?

PDFCompress Pro Advantages:
✅ 100% browser-based processing
✅ No file uploads to servers
✅ 6 professional tools
✅ No registration required
✅ No file size limits
✅ Works on all devices`
  },
  {
    id: 'pdf-security-guide',
    title: 'PDF Security: How to Keep Your Documents Safe Online',
    excerpt: 'Essential tips for protecting your PDF documents and personal information when using online PDF tools.',
    category: 'Security',
    date: 'Jan 5, 2025',
    readTime: '6 min read',
    emoji: '🔒',
    content: `Online security is crucial when working with sensitive documents.

Security Tips:
• Use tools that process files in your browser
• Never upload sensitive documents to unknown servers
• Check for HTTPS in the URL
• Read the privacy policy before using any tool
• Use watermarking for confidential documents

How PDFCompress Pro Protects You:
• All processing happens in YOUR browser
• No files are uploaded anywhere
• No data is stored on our servers
• SSL encrypted connection
• No tracking of your documents`
  },
  {
    id: 'ocr-guide',
    title: 'What is OCR? Extract Text from Scanned PDFs Easily',
    excerpt: 'Learn about Optical Character Recognition (OCR) technology and how to extract text from scanned documents.',
    category: 'Guide',
    date: 'Jan 2, 2025',
    readTime: '5 min read',
    emoji: '🔍',
    content: `OCR (Optical Character Recognition) converts images of text into editable, searchable text.

What is OCR?
OCR technology reads the shapes of characters in scanned documents and converts them into digital text.

When to Use OCR:
• Scanned paper documents
• Photo-based PDFs
• Image-only documents
• Historical document digitization

Tips for Best OCR Results:
• Use high-resolution scans (300 DPI+)
• Ensure good contrast
• Keep documents flat while scanning
• Clean the scanner glass
• Use straight, aligned scans`
  },
];

const categories = ['All', 'Tutorial', 'Guide', 'Comparison', 'Security'];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<string | null>(null);

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const currentPost = blogPosts.find(p => p.id === selectedPost);

  if (currentPost) {
    return (
      <div>
        <section className="relative pt-28 pb-12 px-4 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-600">
          <div className="relative max-w-3xl mx-auto">
            <button onClick={() => setSelectedPost(null)} className="text-white/80 hover:text-white text-sm mb-4 flex items-center gap-1">
              ← Back to Blog
            </button>
            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 bg-white/20 rounded-full text-white text-xs font-medium">{currentPost.category}</span>
              <span className="text-white/60 text-xs">{currentPost.date}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white mb-4">{currentPost.title}</h1>
            <div className="flex items-center gap-4 text-white/70 text-sm">
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {currentPost.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {currentPost.readTime}</span>
            </div>
          </div>
        </section>
        <section className="px-4 py-12">
          <div className="max-w-3xl mx-auto">
            <article className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 sm:p-12">
              <div className="prose prose-slate max-w-none">
                {currentPost.content.split('\n\n').map((para, i) => (
                  <p key={i} className="text-slate-600 leading-relaxed mb-4 whitespace-pre-line">{para}</p>
                ))}
              </div>
            </article>
            <div className="mt-8 text-center">
              <Link to="/compress-pdf" className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-bold hover:scale-105 transition-all">
                Try Our Free PDF Tools <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <section className="relative pt-28 pb-16 px-4 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-600 overflow-hidden">
        <div className="absolute inset-0"><div className="absolute top-10 right-10 w-64 h-64 bg-white/10 rounded-full filter blur-3xl" /></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/15 rounded-full mb-4">
            <BookOpen className="w-4 h-4 text-white" />
            <span className="text-sm font-medium text-white">PDF Tips & Tutorials</span>
          </div>
          <h1 className="text-5xl font-black text-white mb-4">Blog</h1>
          <p className="text-xl text-blue-100 mb-8">Expert tips, tutorials, and guides for working with PDFs</p>
          <div className="relative max-w-lg mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search articles..." className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/95 backdrop-blur-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-white/50 shadow-xl" />
          </div>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="max-w-5xl mx-auto">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map(cat => (
              <button key={cat} onClick={() => setSelectedCategory(cat)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat ? 'bg-blue-600 text-white shadow-lg' : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300'
                }`}>
                <Tag className="w-3.5 h-3.5" /> {cat}
              </button>
            ))}
          </div>

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map(post => (
              <article key={post.id} onClick={() => setSelectedPost(post.id)}
                className="group bg-white rounded-2xl border border-slate-100 overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="h-40 bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
                  <span className="text-6xl group-hover:scale-125 transition-transform duration-300">{post.emoji}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">{post.category}</span>
                    <span className="text-xs text-slate-400">{post.readTime}</span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">{post.title}</h2>
                  <p className="text-sm text-slate-500 line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400 flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                    <span className="text-blue-600 text-sm font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      Read More <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-6xl mb-4">🔍</p>
              <h3 className="text-xl font-bold text-slate-900 mb-2">No articles found</h3>
              <p className="text-slate-500">Try a different search term or category</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
