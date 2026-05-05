import { useState, useRef, useCallback } from 'react';
import { PDFDocument } from 'pdf-lib';
import {
  Download, Trash2, GripVertical, ChevronLeft, ChevronRight,
  Image as ImageIcon, FileText, Loader2, Plus, RotateCw, RotateCcw,
  Maximize2, X, MoveUp, MoveDown, Sparkles, Info
} from 'lucide-react';
import toast from 'react-hot-toast';

interface ImageItem {
  id: string;
  file: File;
  preview: string;
  name: string;
  size: string;
  rotation: number;
}

const PAGE_SIZES = [
  { id: 'a4', label: 'A4', width: 595.28, height: 841.89, desc: '210 × 297 mm' },
  { id: 'letter', label: 'Letter', width: 612, height: 792, desc: '8.5 × 11 inch' },
  { id: 'legal', label: 'Legal', width: 612, height: 1008, desc: '8.5 × 14 inch' },
  { id: 'fit', label: 'Fit to Image', width: 0, height: 0, desc: 'Image size' },
];

const QUALITY_OPTIONS = [
  { id: 'low', label: 'Low', value: 0.5, desc: 'Smallest file' },
  { id: 'medium', label: 'Medium', value: 0.75, desc: 'Balanced' },
  { id: 'high', label: 'High', value: 0.92, desc: 'Best quality' },
];

export default function ImageToPDF() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [pageSize, setPageSize] = useState('a4');
  const [quality, setQuality] = useState(0.92);
  const [margin, setMargin] = useState(20);
  const [dragActive, setDragActive] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const [resultSize, setResultSize] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const addImages = useCallback((files: FileList | File[]) => {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/bmp', 'image/gif'];
    const newImages: ImageItem[] = [];

    Array.from(files).forEach(file => {
      if (validTypes.includes(file.type)) {
        newImages.push({
          id: `${Date.now()}-${Math.random()}`,
          file,
          preview: URL.createObjectURL(file),
          name: file.name,
          size: formatSize(file.size),
          rotation: 0,
        });
      }
    });

    if (newImages.length === 0) {
      toast.error('Please select valid image files (JPG, PNG, WebP)');
      return;
    }

    setImages(prev => [...prev, ...newImages]);
    toast.success(`${newImages.length} image${newImages.length > 1 ? 's' : ''} added!`);
  }, []);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.length) addImages(e.dataTransfer.files);
  }, [addImages]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) addImages(e.target.files);
    e.target.value = '';
  };

  const removeImage = (id: string) => {
    setImages(prev => {
      const img = prev.find(i => i.id === id);
      if (img) URL.revokeObjectURL(img.preview);
      return prev.filter(i => i.id !== id);
    });
  };

  const rotateImage = (id: string, direction: 'cw' | 'ccw') => {
    setImages(prev => prev.map(img =>
      img.id === id ? { ...img, rotation: (img.rotation + (direction === 'cw' ? 90 : -90) + 360) % 360 } : img
    ));
  };

  const moveImage = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= images.length) return;
    setImages(prev => {
      const arr = [...prev];
      [arr[index], arr[newIndex]] = [arr[newIndex], arr[index]];
      return arr;
    });
  };

  const clearAll = () => {
    images.forEach(img => URL.revokeObjectURL(img.preview));
    setImages([]);
    setResultSize(null);
  };

  const loadImage = (file: File): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = new window.Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = URL.createObjectURL(file);
    });
  };

  const imageToCanvas = async (item: ImageItem, q: number): Promise<{ bytes: Uint8Array; width: number; height: number; isJpg: boolean }> => {
    const img = await loadImage(item.file);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;

    const isRotated = item.rotation === 90 || item.rotation === 270;
    const w = isRotated ? img.height : img.width;
    const h = isRotated ? img.width : img.height;

    canvas.width = w;
    canvas.height = h;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    ctx.translate(w / 2, h / 2);
    ctx.rotate((item.rotation * Math.PI) / 180);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);

    const isPng = item.file.type === 'image/png';
    const mimeType = isPng ? 'image/png' : 'image/jpeg';
    const blob: Blob = await new Promise(resolve => canvas.toBlob(resolve as BlobCallback, mimeType, q));
    const bytes = new Uint8Array(await blob.arrayBuffer());
    return { bytes, width: w, height: h, isJpg: !isPng };
  };

  const generatePDF = async () => {
    if (images.length === 0) return;
    setIsProcessing(true);
    setProgress(5);
    setResultSize(null);

    try {
      const pdfDoc = await PDFDocument.create();
      const selectedSize = PAGE_SIZES.find(s => s.id === pageSize)!;

      for (let i = 0; i < images.length; i++) {
        setProgress(Math.round(((i + 1) / images.length) * 90));
        const item = images[i];
        const { bytes, width: imgW, height: imgH, isJpg } = await imageToCanvas(item, quality);

        let embeddedImage;
        if (isJpg) {
          embeddedImage = await pdfDoc.embedJpg(bytes);
        } else {
          embeddedImage = await pdfDoc.embedPng(bytes);
        }

        let pageW: number, pageH: number;
        if (selectedSize.id === 'fit') {
          pageW = imgW;
          pageH = imgH;
        } else {
          pageW = selectedSize.width;
          pageH = selectedSize.height;
        }

        const page = pdfDoc.addPage([pageW, pageH]);

        if (selectedSize.id === 'fit') {
          page.drawImage(embeddedImage, { x: 0, y: 0, width: pageW, height: pageH });
        } else {
          const availW = pageW - margin * 2;
          const availH = pageH - margin * 2;
          const imgAspect = imgW / imgH;
          const availAspect = availW / availH;

          let drawW: number, drawH: number;
          if (imgAspect > availAspect) {
            drawW = availW;
            drawH = availW / imgAspect;
          } else {
            drawH = availH;
            drawW = availH * imgAspect;
          }

          const drawX = (pageW - drawW) / 2;
          const drawY = (pageH - drawH) / 2;

          page.drawImage(embeddedImage, { x: drawX, y: drawY, width: drawW, height: drawH });
        }
      }

      setProgress(95);
      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes as unknown as BlobPart], { type: 'application/pdf' });

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `images-to-pdf-${Date.now()}.pdf`;
      a.click();
      URL.revokeObjectURL(url);

      setResultSize(blob.size);
      setProgress(100);
      toast.success(`✅ PDF created! ${images.length} images converted.`);
    } catch (err) {
      console.error(err);
      toast.error('Failed to create PDF. Please check your images.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="inline-flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-sky-50 to-cyan-100 rounded-xl mb-8">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-sky-500 to-cyan-500 flex items-center justify-center">
          <ImageIcon className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900">Image to PDF</h3>
          <p className="text-sm text-slate-600">Convert JPG, PNG, WebP images to PDF document</p>
        </div>
      </div>

      {/* Upload Area */}
      {images.length === 0 && !isProcessing && (
        <div
          onDragEnter={handleDrag} onDragLeave={handleDrag}
          onDragOver={handleDrag} onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`upload-zone relative border-2 border-dashed rounded-2xl p-16 text-center cursor-pointer transition-all duration-300 ${
            dragActive ? 'border-sky-500 bg-sky-50 shadow-lg shadow-sky-100' : 'border-sky-200 hover:border-sky-400 hover:bg-sky-50/50'
          }`}
        >
          <input
            ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp,image/bmp,image/gif"
            multiple onChange={handleFileInput} className="hidden"
          />
          <div className="flex flex-col items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-sky-400 to-cyan-500 flex items-center justify-center shadow-xl shadow-sky-200 animate-float">
                <ImageIcon className="w-12 h-12 text-white" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center shadow-lg">
                <FileText className="w-4 h-4 text-white" />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 mb-2">Drop your images here</p>
              <p className="text-slate-500 mb-4">or <span className="text-sky-600 font-semibold">click to browse</span></p>
              <div className="flex flex-wrap justify-center gap-2">
                {['JPG', 'PNG', 'WebP', 'BMP', 'GIF'].map(f => (
                  <span key={f} className="px-3 py-1 bg-sky-100 text-sky-700 text-xs font-semibold rounded-full">{f}</span>
                ))}
              </div>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Multiple images supported • Drag to reorder • Free forever
            </p>
          </div>
        </div>
      )}

      {/* Images List */}
      {images.length > 0 && !isProcessing && (
        <div className="space-y-6">
          {/* Add More Button */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-lg font-bold text-slate-900">{images.length} Image{images.length > 1 ? 's' : ''}</span>
              <span className="px-2 py-0.5 bg-sky-100 text-sky-700 text-xs font-semibold rounded-full">
                Total: {formatSize(images.reduce((a, b) => a + b.file.size, 0))}
              </span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-4 py-2 bg-sky-100 text-sky-700 rounded-xl font-medium hover:bg-sky-200 transition-all text-sm">
                <Plus className="w-4 h-4" /> Add More
              </button>
              <button onClick={clearAll}
                className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl font-medium hover:bg-red-100 transition-all text-sm">
                <Trash2 className="w-4 h-4" /> Clear All
              </button>
            </div>
            <input ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp,image/bmp,image/gif"
              multiple onChange={handleFileInput} className="hidden" />
          </div>

          {/* Image Cards */}
          <div className="space-y-3">
            {images.map((img, idx) => (
              <div key={img.id}
                draggable
                onDragStart={() => setDragIndex(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragIndex === null || dragIndex === idx) return;
                  setImages(prev => {
                    const arr = [...prev];
                    const [item] = arr.splice(dragIndex, 1);
                    arr.splice(idx, 0, item);
                    return arr;
                  });
                  setDragIndex(null);
                }}
                className={`group flex items-center gap-4 p-4 bg-white rounded-xl border transition-all duration-200 hover:shadow-md ${
                  dragIndex === idx ? 'border-sky-400 bg-sky-50 shadow-lg' : 'border-slate-200 hover:border-sky-200'
                }`}
              >
                {/* Drag Handle */}
                <div className="cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500">
                  <GripVertical className="w-5 h-5" />
                </div>

                {/* Page Number */}
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-cyan-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {idx + 1}
                </div>

                {/* Thumbnail */}
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200 cursor-pointer"
                  onClick={() => setPreviewIndex(idx)}>
                  <img src={img.preview} alt={img.name} className="w-full h-full object-cover"
                    style={{ transform: `rotate(${img.rotation}deg)` }} />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">{img.name}</p>
                  <p className="text-xs text-slate-500">{img.size} • {img.file.type.split('/')[1].toUpperCase()}</p>
                  {img.rotation !== 0 && (
                    <span className="text-xs text-sky-600 font-medium">{img.rotation}° rotated</span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => moveImage(idx, 'up')} disabled={idx === 0}
                    className="p-1.5 rounded-lg hover:bg-slate-100 disabled:opacity-30 transition-colors" title="Move Up">
                    <MoveUp className="w-4 h-4 text-slate-600" />
                  </button>
                  <button onClick={() => moveImage(idx, 'down')} disabled={idx === images.length - 1}
                    className="p-1.5 rounded-lg hover:bg-slate-100 disabled:opacity-30 transition-colors" title="Move Down">
                    <MoveDown className="w-4 h-4 text-slate-600" />
                  </button>
                  <button onClick={() => rotateImage(img.id, 'ccw')}
                    className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors" title="Rotate Left">
                    <RotateCcw className="w-4 h-4 text-slate-600" />
                  </button>
                  <button onClick={() => rotateImage(img.id, 'cw')}
                    className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors" title="Rotate Right">
                    <RotateCw className="w-4 h-4 text-slate-600" />
                  </button>
                  <button onClick={() => removeImage(img.id)}
                    className="p-1.5 rounded-lg hover:bg-red-50 transition-colors" title="Remove">
                    <X className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Settings */}
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-6 border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Maximize2 className="w-5 h-5 text-sky-600" /> PDF Settings
            </h4>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Page Size */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Page Size</label>
                <div className="grid grid-cols-2 gap-2">
                  {PAGE_SIZES.map(s => (
                    <button key={s.id} onClick={() => setPageSize(s.id)}
                      className={`p-3 rounded-xl text-left transition-all ${
                        pageSize === s.id ? 'bg-sky-500 text-white shadow-lg shadow-sky-200' : 'bg-white border border-slate-200 hover:border-sky-300'
                      }`}>
                      <div className="text-sm font-bold">{s.label}</div>
                      <div className={`text-xs ${pageSize === s.id ? 'text-sky-100' : 'text-slate-400'}`}>{s.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quality */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Image Quality</label>
                <div className="space-y-2">
                  {QUALITY_OPTIONS.map(q => (
                    <button key={q.id} onClick={() => setQuality(q.value)}
                      className={`w-full p-3 rounded-xl text-left flex items-center justify-between transition-all ${
                        quality === q.value ? 'bg-sky-500 text-white shadow-lg shadow-sky-200' : 'bg-white border border-slate-200 hover:border-sky-300'
                      }`}>
                      <div>
                        <div className="text-sm font-bold">{q.label}</div>
                        <div className={`text-xs ${quality === q.value ? 'text-sky-100' : 'text-slate-400'}`}>{q.desc}</div>
                      </div>
                      <div className={`text-xs font-mono ${quality === q.value ? 'text-sky-100' : 'text-slate-400'}`}>
                        {Math.round(q.value * 100)}%
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Margin */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Page Margin: {margin}px
                </label>
                <input type="range" min="0" max="60" step="5" value={margin}
                  onChange={e => setMargin(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-500 mt-3" />
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>No margin</span>
                  <span>Large margin</span>
                </div>

                <div className="mt-4 p-3 bg-sky-50 rounded-xl border border-sky-100">
                  <div className="flex items-start gap-2">
                    <Info className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-sky-700">
                      <strong>Tip:</strong> Use "Fit to Image" for borderless PDF. Use A4 for printing.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Convert Button */}
          <button onClick={generatePDF} disabled={images.length === 0}
            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-sky-500 to-cyan-500 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-sky-200 hover:shadow-sky-300 transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed">
            <FileText className="w-6 h-6" />
            Convert {images.length} Image{images.length > 1 ? 's' : ''} to PDF
            <Download className="w-5 h-5" />
          </button>

          {/* Result */}
          {resultSize !== null && (
            <div className="p-4 bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-xl animate-scale-in">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <Download className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="font-bold text-emerald-900">PDF Created Successfully! 🎉</p>
                  <p className="text-sm text-emerald-700">
                    {images.length} images → PDF ({formatSize(resultSize)})
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Processing */}
      {isProcessing && (
        <div className="text-center py-16">
          <Loader2 className="w-16 h-16 text-sky-600 animate-spin mx-auto mb-6" />
          <h3 className="text-xl font-bold text-slate-900 mb-2">Creating your PDF...</h3>
          <p className="text-slate-500 mb-6">Processing {images.length} image{images.length > 1 ? 's' : ''}</p>
          <div className="w-64 h-3 bg-slate-200 rounded-full mx-auto overflow-hidden">
            <div className="progress-bar h-full rounded-full" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-sm text-slate-400 mt-3">{progress}%</p>
        </div>
      )}

      {/* Image Preview Modal */}
      {previewIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewIndex(null)}>
          <div className="relative max-w-4xl max-h-[90vh] animate-scale-in" onClick={e => e.stopPropagation()}>
            <button onClick={() => setPreviewIndex(null)}
              className="absolute -top-12 right-0 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-4 absolute -top-12 left-0">
              <button onClick={() => setPreviewIndex(Math.max(0, previewIndex - 1))}
                disabled={previewIndex === 0}
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 disabled:opacity-30 transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-white font-medium">{previewIndex + 1} / {images.length}</span>
              <button onClick={() => setPreviewIndex(Math.min(images.length - 1, previewIndex + 1))}
                disabled={previewIndex === images.length - 1}
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 disabled:opacity-30 transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <img src={images[previewIndex].preview} alt=""
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
              style={{ transform: `rotate(${images[previewIndex].rotation}deg)` }} />
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="mt-8 p-5 bg-gradient-to-r from-sky-50 to-cyan-50 rounded-xl border border-sky-200">
        <p className="text-sm font-semibold text-slate-900 mb-3">💡 Pro Tips:</p>
        <ul className="space-y-2 text-sm text-slate-600">
          <li className="flex items-start gap-2">
            <span className="text-sky-500 mt-0.5">•</span>
            <span>Drag images to reorder pages in your PDF</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-sky-500 mt-0.5">•</span>
            <span>Use "Fit to Image" for borderless PDF, A4 for printing</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-sky-500 mt-0.5">•</span>
            <span>Rotate images before converting if needed</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-sky-500 mt-0.5">•</span>
            <span>Supports JPG, PNG, WebP, BMP, and GIF formats</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-sky-500 mt-0.5">•</span>
            <span>Lower quality = smaller file size (good for email)</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
