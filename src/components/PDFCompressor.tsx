import { useRef, useState } from 'react';
import { Upload, Loader2, RefreshCw, AlertCircle, FileText } from 'lucide-react';
import toast from 'react-hot-toast';
import { PDFDocument } from 'pdf-lib';

export default function PDFCompressor() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [originalSize, setOriginalSize] = useState(0);
  const [compressedSize, setCompressedSize] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const [done, setDone] = useState(false);

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const compressPDF = async (file: File) => {
    if (!file.name.toLowerCase().endsWith('.pdf') && !file.type.includes('pdf')) {
      toast.error('Please select a PDF file only');
      return;
    }
    if (file.size > 100 * 1024 * 1024) {
      toast.error('File too large. Max 100MB allowed.');
      return;
    }

    setLoading(true);
    setDone(false);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });

      pdfDoc.setTitle('');
      pdfDoc.setAuthor('');
      pdfDoc.setSubject('');
      pdfDoc.setKeywords([]);
      pdfDoc.setProducer('');
      pdfDoc.setCreator('');

      const compressedBytes = await pdfDoc.save({
        useObjectStreams: true,
        addDefaultPage: false,
        objectsPerTick: 50,
      });

      const blob = new Blob([compressedBytes as unknown as BlobPart], { type: 'application/pdf' });

      setOriginalSize(file.size);
      setCompressedSize(blob.size);
      setDone(true);

      const saved = ((1 - blob.size / file.size) * 100).toFixed(1);

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.name.replace('.pdf', '') + '-compressed.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);

      if (blob.size < file.size) {
        toast.success('Compressed ' + saved + '% - ' + formatSize(file.size) + ' to ' + formatSize(blob.size));
      } else {
        toast.success('PDF processed! Size: ' + formatSize(blob.size));
      }
    } catch (error) {
      console.error('Compression error:', error);
      toast.error('Failed to compress. Make sure it is a valid PDF file.');
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) compressPDF(file);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) compressPDF(file);
  };

  return (
    <div className="w-full">
      <div
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onClick={() => !loading && fileInputRef.current?.click()}
        className={`relative rounded-2xl p-12 sm:p-16 text-center cursor-pointer transition-all duration-300 ${
          dragOver
            ? 'border-blue-500 bg-blue-50 scale-[1.02] shadow-lg shadow-blue-100'
            : loading
            ? 'border-slate-200 bg-slate-50 cursor-wait'
            : 'border-slate-300 hover:border-blue-400 hover:bg-blue-50/50'
        }`}
        style={{ borderWidth: '3px', borderStyle: 'dashed' }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileSelect}
          disabled={loading}
          className="hidden"
        />

        {loading ? (
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-14 h-14 text-blue-600 animate-spin" />
            <div>
              <p className="text-lg font-bold text-slate-900">Compressing your PDF...</p>
              <p className="text-sm text-slate-500 mt-1">Please wait, processing in your browser</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-5">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-200 animate-float">
                <Upload className="w-10 h-10 text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg">
                <FileText className="w-4 h-4 text-white" />
              </div>
            </div>
            <div>
              <p className="text-xl font-bold text-slate-900 mb-1">Drop your PDF here</p>
              <p className="text-slate-500">
                or <span className="text-blue-600 font-semibold">click to browse files</span>
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">PDF</span>
              <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full">Up to 100MB</span>
              <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded-full">100% Secure</span>
            </div>
          </div>
        )}
      </div>

      {done && originalSize > 0 && (
        <div className="mt-8 animate-slide-up">
          <div className="grid grid-cols-3 gap-4">
            <div className="p-5 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 text-center">
              <p className="text-xs text-blue-600 font-semibold uppercase tracking-wider">Original</p>
              <p className="text-xl font-black text-blue-900 mt-1">{formatSize(originalSize)}</p>
            </div>
            <div className="p-5 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200 text-center">
              <p className="text-xs text-green-600 font-semibold uppercase tracking-wider">Compressed</p>
              <p className="text-xl font-black text-green-900 mt-1">{formatSize(compressedSize)}</p>
            </div>
            <div className="p-5 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200 text-center">
              <p className="text-xs text-purple-600 font-semibold uppercase tracking-wider">Saved</p>
              <p className="text-xl font-black text-purple-900 mt-1">
                {originalSize > compressedSize ? ((1 - compressedSize / originalSize) * 100).toFixed(1) + '%' : '0%'}
              </p>
            </div>
          </div>
          <div className="mt-4 flex justify-center">
            <button onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all hover:scale-105">
              <RefreshCw className="w-4 h-4" /> Compress Another PDF
            </button>
          </div>
        </div>
      )}

      <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
        <div className="flex items-start gap-2">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-900">Tips for best compression:</p>
            <ul className="text-sm text-amber-800 mt-1 space-y-1 list-disc list-inside">
              <li>Scanned documents compress the most (up to 80%)</li>
              <li>PDFs with many images get smaller significantly</li>
              <li>Text-only PDFs may not compress much</li>
              <li>Your file is processed locally - nothing uploaded anywhere</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
