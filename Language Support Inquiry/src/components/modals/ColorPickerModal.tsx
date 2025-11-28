import { useState } from 'react';
import { Modal } from '../Modal';
import { Upload } from 'lucide-react';

interface ColorPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ColorPickerModal({ isOpen, onClose }: ColorPickerModalProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<{
    hex: string;
    rgb: string;
    hsl: string;
  } | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      setImageUrl(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const hexToRgb = (hex: string) => {
    const num = parseInt(hex.slice(1), 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255,
    };
  };

  const rgbToHsl = (r: number, g: number, b: number) => {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0,
      s = 0,
      l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      else if (max === g) h = ((b - r) / d + 2) / 6;
      else h = ((r - g) / d + 4) / 6;
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    };
  };

  const handleImageClick = (e: React.MouseEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    const rect = img.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);

    const scaleX = img.naturalWidth / rect.width;
    const scaleY = img.naturalHeight / rect.height;
    const imageX = Math.floor(x * scaleX);
    const imageY = Math.floor(y * scaleY);

    const imageData = ctx.getImageData(imageX, imageY, 1, 1);
    const data = imageData.data;
    const hex = '#' + [data[0], data[1], data[2]].map((x) => x.toString(16).padStart(2, '0')).join('').toUpperCase();
    const rgb = hexToRgb(hex);
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);

    setSelectedColor({
      hex,
      rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
      hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
    });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('✅ Kopyalandı!');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="🎯 Renk Seçici" maxWidth="xl">
      <div className="space-y-6">
        <p className="text-sm text-slate-400">
          Görüntüden renk seçin ve HEX, RGB, HSL formatlarında alın
        </p>

        {/* File Input */}
        <div className="flex items-center justify-center w-full">
          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-700 rounded-xl cursor-pointer bg-slate-800/50 hover:bg-slate-800 transition-all">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Upload className="w-10 h-10 mb-3 text-slate-400" />
              <p className="mb-2 text-sm text-slate-400">
                <span className="font-semibold">Dosya yüklemek için tıklayın</span>
              </p>
              <p className="text-xs text-slate-500">PNG, JPG, GIF, WebP</p>
            </div>
            <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
          </label>
        </div>

        {/* Image Preview */}
        {imageUrl && (
          <div className="space-y-4">
            <div className="relative rounded-xl overflow-hidden border-2 border-slate-700">
              <img
                src={imageUrl}
                alt="Preview"
                className="w-full cursor-crosshair"
                onClick={handleImageClick}
              />
              <div className="absolute top-4 right-4 bg-black/70 text-white text-sm px-3 py-2 rounded-lg">
                Renk seçmek için tıklayın
              </div>
            </div>

            {/* Color Info */}
            {selectedColor && (
              <div>
                <h3 className="mb-3 text-pink-400">Renk Bilgisi</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div
                    className="h-32 rounded-xl border-2 border-slate-700"
                    style={{ background: selectedColor.hex }}
                  ></div>
                  <div className="space-y-2">
                    <div
                      onClick={() => copyToClipboard(selectedColor.hex)}
                      className="p-3 bg-slate-800 border border-slate-700 rounded-lg cursor-pointer hover:border-pink-400 transition-all"
                    >
                      <p className="text-xs text-slate-400 mb-1">HEX</p>
                      <p className="font-mono text-slate-200">{selectedColor.hex}</p>
                    </div>
                    <div
                      onClick={() => copyToClipboard(selectedColor.rgb)}
                      className="p-3 bg-slate-800 border border-slate-700 rounded-lg cursor-pointer hover:border-pink-400 transition-all"
                    >
                      <p className="text-xs text-slate-400 mb-1">RGB</p>
                      <p className="font-mono text-slate-200">{selectedColor.rgb}</p>
                    </div>
                    <div
                      onClick={() => copyToClipboard(selectedColor.hsl)}
                      className="p-3 bg-slate-800 border border-slate-700 rounded-lg cursor-pointer hover:border-pink-400 transition-all"
                    >
                      <p className="text-xs text-slate-400 mb-1">HSL</p>
                      <p className="font-mono text-slate-200">{selectedColor.hsl}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}
