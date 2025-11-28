import { useState, useEffect } from 'react';
import { Modal } from '../Modal';
import { Copy, Download, RefreshCw } from 'lucide-react';

interface TailwindModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ColorShade {
  name: string;
  hex: string;
}

export function TailwindModal({ isOpen, onClose }: TailwindModalProps) {
  const [palette, setPalette] = useState<ColorShade[]>([]);

  useEffect(() => {
    if (isOpen && palette.length === 0) {
      generatePalette();
    }
  }, [isOpen]);

  const hslToHex = (h: number, s: number, l: number): string => {
    s /= 100;
    l /= 100;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;

    if (h >= 0 && h < 60) { r = c; g = x; b = 0; }
    else if (h >= 60 && h < 120) { r = x; g = c; b = 0; }
    else if (h >= 120 && h < 180) { r = 0; g = c; b = x; }
    else if (h >= 180 && h < 240) { r = 0; g = x; b = c; }
    else if (h >= 240 && h < 300) { r = x; g = 0; b = c; }
    else { r = c; g = 0; b = x; }

    const toHex = (n: number) => Math.round((n + m) * 255).toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
  };

  const generatePalette = () => {
    const baseHue = Math.random() * 360;
    const baseSat = 70 + Math.random() * 30;
    const shades: ColorShade[] = [];

    const shadeNames = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];
    
    for (let i = 0; i < 11; i++) {
      const lightness = 95 - (i * 7.5);
      shades.push({
        name: shadeNames[i],
        hex: hslToHex(baseHue, baseSat, Math.max(lightness, 5))
      });
    }

    setPalette(shades);
  };

  const generateTailwindConfig = () => {
    return `module.exports = {
  theme: {
    extend: {
      colors: {
        'primary': {
${palette.map(color => `          '${color.name}': '${color.hex}',`).join('\n')}
        }
      }
    }
  }
}`;
  };

  const generateCss = () => {
    return `:root {
${palette.map(color => `  --color-primary-${color.name}: ${color.hex};`).join('\n')}
}

/* Tailwind CSS Utility Classes */
${palette.map(color => `.text-primary-${color.name} { color: var(--color-primary-${color.name}); }`).join('\n')}

${palette.map(color => `.bg-primary-${color.name} { background-color: var(--color-primary-${color.name}); }`).join('\n')}

${palette.map(color => `.border-primary-${color.name} { border-color: var(--color-primary-${color.name}); }`).join('\n')}`;
  };

  const copyCode = () => {
    navigator.clipboard.writeText(generateTailwindConfig());
    alert('✅ Tailwind CSS kodu kopyalandı!');
  };

  const downloadCss = () => {
    const css = generateCss();
    const blob = new Blob([css], { type: 'text/css' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tailwind-colors-${Date.now()}.css`;
    link.click();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="🔷 Tailwind CSS" maxWidth="4xl">
      <div className="space-y-6">
        <p className="text-sm text-slate-400">
          11 Renk Gradien Paleti - Tailwind CSS için optimize edilmiş
        </p>

        {/* Color Grid */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-pink-400">🎨 Otomatik Palet Oluşturucu</h3>
            <button
              onClick={generatePalette}
              className="flex items-center gap-2 px-3 py-2 bg-purple-500/10 border border-purple-500/30 text-purple-400 rounded-lg hover:bg-purple-500/20 transition-all text-sm"
            >
              <RefreshCw className="w-4 h-4" />
              Yeni Palet
            </button>
          </div>
          <div className="grid grid-cols-11 gap-2 p-4 bg-slate-800/50 rounded-xl border border-slate-700 max-h-40 overflow-y-auto">
            {palette.map((color, i) => (
              <div key={i} className="text-center">
                <div
                  className="w-full h-16 rounded-lg border border-slate-600 mb-2"
                  style={{ background: color.hex }}
                ></div>
                <div className="text-[10px] text-slate-400 mb-1">{color.name}</div>
                <div className="text-[8px] text-slate-500 font-mono break-all">{color.hex}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tailwind Config */}
        <div>
          <h3 className="mb-3 text-slate-300">📋 Tailwind CSS Kodu</h3>
          <textarea
            value={generateTailwindConfig()}
            readOnly
            className="w-full h-64 p-4 bg-slate-800 border border-slate-700 rounded-xl text-slate-300 font-mono text-xs resize-none"
          />
          <div className="grid grid-cols-2 gap-3 mt-3">
            <button
              onClick={copyCode}
              className="flex items-center justify-center gap-2 py-2 px-4 bg-purple-500/10 border border-purple-500/30 text-purple-400 rounded-lg hover:bg-purple-500/20 transition-all"
            >
              <Copy className="w-4 h-4" />
              Kodu Kopyala
            </button>
            <button
              onClick={downloadCss}
              className="flex items-center justify-center gap-2 py-2 px-4 bg-purple-500/10 border border-purple-500/30 text-purple-400 rounded-lg hover:bg-purple-500/20 transition-all"
            >
              <Download className="w-4 h-4" />
              CSS Dosyasını İndir
            </button>
          </div>
        </div>

        {/* CSS Preview */}
        <div>
          <h3 className="mb-3 text-slate-300">👁️ CSS Dosyası Önizlemesi</h3>
          <div className="p-4 bg-slate-800 border border-slate-700 rounded-xl max-h-64 overflow-y-auto">
            <pre className="text-xs text-slate-300 whitespace-pre-wrap">{generateCss()}</pre>
          </div>
        </div>
      </div>
    </Modal>
  );
}
