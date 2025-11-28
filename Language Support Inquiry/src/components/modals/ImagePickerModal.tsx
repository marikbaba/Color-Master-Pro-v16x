import { useState } from 'react';
import { Modal } from '../Modal';
import { Upload, X } from 'lucide-react';

interface PickedColor {
  hex: string;
  rgb: string;
}

interface ImagePickerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ImagePickerModal({ isOpen, onClose }: ImagePickerModalProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [pickedColors, setPickedColors] = useState<PickedColor[]>([]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      setImageUrl(ev.target?.result as string);
      setPickedColors([]);
    };
    reader.readAsDataURL(file);
  };

  const handleImageClick = (e: React.MouseEvent<HTMLImageElement>) => {
    if (pickedColors.length >= 5) return;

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
    const rgb = `rgb(${data[0]}, ${data[1]}, ${data[2]})`;

    setPickedColors([...pickedColors, { hex, rgb }]);
  };

  const removeColor = (index: number) => {
    setPickedColors(pickedColors.filter((_, i) => i !== index));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="📸 Görüntü Seçici v2" maxWidth="4xl">
      <div className="space-y-6">
        <p className="text-sm text-slate-400">
          🎯 Fotoğrafı yükleyin, üzerine tıklayarak 5 mercekle renkleri seçin
        </p>

        {/* File Input */}
        <div className="flex items-center justify-center w-full">
          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-700 rounded-xl cursor-pointer bg-slate-800/50 hover:bg-slate-800 transition-all">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Upload className="w-10 h-10 mb-3 text-slate-400" />
              <p className="mb-2 text-sm text-slate-400">
                <span className="font-semibold">Dosya yüklemek için tıklayın</span>
              </p>
              <p className="text-xs text-slate-500">JPG, PNG, WebP, TIFF, BMP, GIF</p>
            </div>
            <input
              type="file"
              className="hidden"
              accept=".jpg,.jpeg,.png,.webp,.tiff,.bmp,.gif,image/*"
              onChange={handleImageUpload}
            />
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
              {pickedColors.length < 5 && (
                <div className="absolute top-4 right-4 bg-black/70 text-white text-sm px-3 py-2 rounded-lg">
                  {pickedColors.length}/5 renk seçildi
                </div>
              )}
            </div>

            {/* Picked Colors */}
            {pickedColors.length > 0 && (
              <div>
                <h3 className="mb-3 text-pink-400">Seçilen Renkler</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {pickedColors.map((color, index) => (
                    <div key={index} className="rounded-xl border-2 border-slate-700 overflow-hidden">
                      <div className="h-16" style={{ background: color.hex }}></div>
                      <div className="p-3 bg-slate-800 space-y-1">
                        <p className="text-xs font-mono text-slate-300">{color.hex}</p>
                        <button
                          onClick={() => removeColor(index)}
                          className="w-full mt-2 py-1 px-2 bg-red-500/20 border border-red-500/30 text-red-400 rounded text-xs flex items-center justify-center gap-1 hover:bg-red-500/30 transition-all"
                        >
                          <X className="w-3 h-3" />
                          Sil
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}
