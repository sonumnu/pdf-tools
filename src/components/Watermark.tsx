import { useRef, useState } from 'react';
import { Loader, Download, Droplets } from 'lucide-react';
import toast from 'react-hot-toast';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export default function Watermark() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [watermarkText, setWatermarkText] = useState('CONFIDENTIAL');
  const [opacity, setOpacity] = useState(30);
  const [result, setResult] = useState<{ size: number } | null>(null);

  const handleAddWatermark = async (file: File) => {
    if (!file.type.includes('pdf')) {
      toast.error('Please select a PDF file');
      return;
    }

    if (!watermarkText.trim()) {
      toast.error('Please enter watermark text');
      return;
    }

    setLoading(true);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

      const pages = pdfDoc.getPages();
      for (const page of pages) {
        const { width, height } = page.getSize();
        
        // Add diagonal watermark text
        const textWidth = font.widthOfTextAtSize(watermarkText, 40);
        const x = (width - textWidth) / 2;
        const y = height / 2;

        page.drawText(watermarkText, {
          x,
          y,
          size: 40,
          font,
          color: rgb(0.5, 0.5, 0.5),
          opacity: opacity / 100,
          rotate: { angle: -45, type: 'degrees' } as any,
        });
      }

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
      
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${file.name.replace('.pdf', '')}-watermarked.pdf`;
      a.click();
      URL.revokeObjectURL(url);

      setResult({ size: blob.size });
      toast.success(`✅ Watermark added successfully!`);
    } catch (error) {
      console.error('Watermark error:', error);
      toast.error('Failed to add watermark');
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleAddWatermark(file);
  };

  return (
    <div>
      {/* Mode Header */}
      <div className="inline-flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-rose-50 to-rose-100 rounded-xl mb-8">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-rose-500 to-rose-600 flex items-center justify-center">
          <Droplets className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900">Watermark</h3>
          <p className="text-sm text-slate-600">Add custom watermark to your PDF documents</p>
        </div>
      </div>

      {/* Watermark Settings */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Watermark Text
          </label>
          <input
            type="text"
            value={watermarkText}
            onChange={(e) => setWatermarkText(e.target.value)}
            placeholder="Enter watermark text..."
            className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Opacity: {opacity}%
          </label>
          <input
            type="range"
            min="10"
            max="100"
            value={opacity}
            onChange={(e) => setOpacity(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-500"
          />
          <div className="flex justify-between text-xs text-slate-400 mt-1">
            <span>Subtle</span>
            <span>Bold</span>
          </div>
        </div>
      </div>

      {/* Upload Area */}
      <div
        onClick={() => fileInputRef.current?.click()}
        className="upload-zone relative border-2 border-dashed border-rose-200 rounded-2xl p-16 text-center cursor-pointer transition-all duration-300"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,0.5))'
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          onChange={handleFileSelect}
          disabled={loading}
          className="hidden"
        />

        {loading ? (
          <div className="flex flex-col items-center gap-4">
            <Loader className="w-12 h-12 text-rose-600 animate-spin" />
            <p className="text-lg font-semibold text-slate-900">Adding watermark...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-rose-500 to-rose-600 bg-opacity-10 flex items-center justify-center animate-float">
              <Droplets className="w-10 h-10 text-white" />
            </div>
            <div>
              <p className="text-xl font-semibold text-slate-900 mb-2">
                Drop your PDF here
              </p>
              <p className="text-slate-500">
                or <span className="text-rose-600 font-medium">click to browse</span>
              </p>
            </div>
            <p className="text-sm text-slate-400">
              Supported: .pdf files
            </p>
          </div>
        )}
      </div>

      {/* Result */}
      {result && (
        <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-rose-50 to-rose-100 border border-rose-200">
          <div className="flex items-center gap-2">
            <Download className="w-5 h-5 text-rose-700" />
            <span className="font-medium text-slate-900">Watermark added!</span>
          </div>
          <p className="text-sm text-slate-600 mt-1">
            File size: {(result.size / 1024).toFixed(2)} KB
          </p>
        </div>
      )}

      {/* Tips */}
      <div className="mt-8 p-5 bg-gradient-to-r from-rose-50 to-rose-100 rounded-xl border border-rose-200">
        <p className="text-sm font-semibold text-slate-900 mb-3">💡 Pro Tips:</p>
        <ul className="space-y-2 text-sm text-slate-600">
          <li>• Use "CONFIDENTIAL" or "DRAFT" for professional documents</li>
          <li>• Adjust opacity for desired visibility</li>
          <li>• Watermark is placed diagonally across all pages</li>
        </ul>
      </div>
    </div>
  );
}
