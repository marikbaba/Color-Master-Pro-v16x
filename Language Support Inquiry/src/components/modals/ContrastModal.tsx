import { useState } from 'react';
import { Modal } from '../Modal';
import { Check, X } from 'lucide-react';

interface ContrastModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContrastModal({ isOpen, onClose }: ContrastModalProps) {
  const [bgColor, setBgColor] = useState('#ffffff');
  const [textColor, setTextColor] = useState('#000000');
  const [result, setResult] = useState<{
    ratio: number;
    aa: boolean;
    aaa: boolean;
    aaLarge: boolean;
    aaaLarge: boolean;
  } | null>(null);

  const hexToLuminance = (hex: string): number => {
    const rgb = parseInt(hex.slice(1), 16);
    const r = (rgb >> 16) & 255;
    const g = (rgb >> 8) & 255;
    const b = rgb & 255;

    const srgb = [r, g, b].map((val) => {
      const s = val / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });

    return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
  };

  const getContrastRatio = (hex1: string, hex2: string): number => {
    const l1 = hexToLuminance(hex1);
    const l2 = hexToLuminance(hex2);
    const light = Math.max(l1, l2);
    const dark = Math.min(l1, l2);
    return (light + 0.05) / (dark + 0.05);
  };

  const checkContrast = () => {
    const ratio = getContrastRatio(bgColor, textColor);
    setResult({
      ratio,
      aa: ratio >= 4.5,
      aaa: ratio >= 7,
      aaLarge: ratio >= 3,
      aaaLarge: ratio >= 4.5,
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="⚖️ Renk Kontrastı" maxWidth="xl">
      <div className="space-y-6">
        <p className="text-sm text-slate-400">WCAG 2.1 standartlarına uygun kontrast kontrolü</p>

        {/* Color Inputs */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-2 text-sm text-slate-300">Arka Plan Rengi</label>
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="w-full h-24 rounded-xl border-2 border-slate-700 cursor-pointer"
            />
            <p className="mt-2 text-xs text-slate-400 font-mono text-center">{bgColor}</p>
          </div>
          <div>
            <label className="block mb-2 text-sm text-slate-300">Metin Rengi</label>
            <input
              type="color"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
              className="w-full h-24 rounded-xl border-2 border-slate-700 cursor-pointer"
            />
            <p className="mt-2 text-xs text-slate-400 font-mono text-center">{textColor}</p>
          </div>
        </div>

        {/* Preview */}
        <div className="p-8 rounded-xl border-2 border-slate-700" style={{ background: bgColor }}>
          <p className="text-2xl mb-2" style={{ color: textColor }}>
            Örnek Başlık Metni
          </p>
          <p className="text-base" style={{ color: textColor }}>
            Bu metin, seçtiğiniz renk kombinasyonunun okunabilirliğini test etmek için kullanılır.
            WCAG standartlarına uygunluğu kontrol edebilirsiniz.
          </p>
        </div>

        {/* Check Button */}
        <button
          onClick={checkContrast}
          className="w-full py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
        >
          🔍 Kontrastı Kontrol Et
        </button>

        {/* Results */}
        {result && (
          <div className="p-6 bg-slate-800 rounded-xl border border-slate-700 space-y-4">
            <div className="text-center mb-4">
              <p className="text-sm text-slate-400 mb-2">Kontrast Oranı</p>
              <p className="text-4xl text-pink-400">{result.ratio.toFixed(2)}:1</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className={`p-4 rounded-lg border-2 ${result.aa ? 'border-green-500 bg-green-500/10' : 'border-red-500 bg-red-500/10'}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-300">WCAG AA (Normal)</span>
                  {result.aa ? (
                    <Check className="w-5 h-5 text-green-500" />
                  ) : (
                    <X className="w-5 h-5 text-red-500" />
                  )}
                </div>
                <p className="text-xs text-slate-400">Min. 4.5:1 gerekli</p>
              </div>

              <div className={`p-4 rounded-lg border-2 ${result.aaa ? 'border-green-500 bg-green-500/10' : 'border-red-500 bg-red-500/10'}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-300">WCAG AAA (Normal)</span>
                  {result.aaa ? (
                    <Check className="w-5 h-5 text-green-500" />
                  ) : (
                    <X className="w-5 h-5 text-red-500" />
                  )}
                </div>
                <p className="text-xs text-slate-400">Min. 7:1 gerekli</p>
              </div>

              <div className={`p-4 rounded-lg border-2 ${result.aaLarge ? 'border-green-500 bg-green-500/10' : 'border-red-500 bg-red-500/10'}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-300">WCAG AA (Büyük)</span>
                  {result.aaLarge ? (
                    <Check className="w-5 h-5 text-green-500" />
                  ) : (
                    <X className="w-5 h-5 text-red-500" />
                  )}
                </div>
                <p className="text-xs text-slate-400">Min. 3:1 gerekli</p>
              </div>

              <div className={`p-4 rounded-lg border-2 ${result.aaaLarge ? 'border-green-500 bg-green-500/10' : 'border-red-500 bg-red-500/10'}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-300">WCAG AAA (Büyük)</span>
                  {result.aaaLarge ? (
                    <Check className="w-5 h-5 text-green-500" />
                  ) : (
                    <X className="w-5 h-5 text-red-500" />
                  )}
                </div>
                <p className="text-xs text-slate-400">Min. 4.5:1 gerekli</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-700">
              <p className="text-xs text-slate-400 leading-relaxed">
                <strong>Not:</strong> "Büyük metin" 18pt veya 14pt bold ve üzeri metinleri ifade eder.
                WCAG AA minimum gereksinim, AAA ise geliştirilmiş erişilebilirlik standardıdır.
              </p>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
