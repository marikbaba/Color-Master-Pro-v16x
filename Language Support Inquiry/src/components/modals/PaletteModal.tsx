import { useState, useEffect } from 'react';
import { Modal } from '../Modal';
import { Lock, Unlock, RefreshCw, Link2, FileText, Image, Code, Download } from 'lucide-react';

interface PaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ColorInfo {
  hex: string;
  rgb: string;
  hsl: string;
  locked: boolean;
}

export function PaletteModal({ isOpen, onClose }: PaletteModalProps) {
  const [hue, setHue] = useState(235);
  const [saturation, setSaturation] = useState(67);
  const [lightness, setLightness] = useState(66);
  const [warmth, setWarmth] = useState(0);
  const [palette, setPalette] = useState<ColorInfo[]>([]);

  useEffect(() => {
    if (isOpen) {
      generatePalette();
    }
  }, [isOpen]);

  useEffect(() => {
    updatePalette();
  }, [hue, saturation, lightness, warmth]);

  const hslToHex = (h: number, s: number, l: number): string => {
    s /= 100;
    l /= 100;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0,
      g = 0,
      b = 0;

    if (h >= 0 && h < 60) {
      r = c;
      g = x;
      b = 0;
    } else if (h >= 60 && h < 120) {
      r = x;
      g = c;
      b = 0;
    } else if (h >= 120 && h < 180) {
      r = 0;
      g = c;
      b = x;
    } else if (h >= 180 && h < 240) {
      r = 0;
      g = x;
      b = c;
    } else if (h >= 240 && h < 300) {
      r = x;
      g = 0;
      b = c;
    } else {
      r = c;
      g = 0;
      b = x;
    }

    const toHex = (n: number) =>
      Math.round((n + m) * 255)
        .toString(16)
        .padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
  };

  const hexToRgb = (hex: string) => {
    const num = parseInt(hex.slice(1), 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255,
    };
  };

  const updatePalette = () => {
    let adjustedHue = hue + warmth * 0.5;
    if (adjustedHue < 0) adjustedHue += 360;
    if (adjustedHue >= 360) adjustedHue -= 360;

    const newPalette: ColorInfo[] = [
      { hex: hslToHex(adjustedHue, saturation, lightness), rgb: '', hsl: '', locked: palette[0]?.locked || false },
      { hex: hslToHex((adjustedHue + 72) % 360, saturation - 10, lightness + 5), rgb: '', hsl: '', locked: palette[1]?.locked || false },
      { hex: hslToHex((adjustedHue + 144) % 360, saturation - 20, lightness - 10), rgb: '', hsl: '', locked: palette[2]?.locked || false },
      { hex: hslToHex((adjustedHue + 216) % 360, saturation - 15, lightness + 10), rgb: '', hsl: '', locked: palette[3]?.locked || false },
      { hex: hslToHex((adjustedHue + 288) % 360, saturation - 5, lightness - 5), rgb: '', hsl: '', locked: palette[4]?.locked || false },
    ];

    setPalette(
      newPalette.map((color) => {
        const rgb = hexToRgb(color.hex);
        return {
          ...color,
          rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
          hsl: `hsl(${hue}, ${saturation}%, ${lightness}%)`,
        };
      })
    );
  };

  const generatePalette = () => {
    setHue(Math.floor(Math.random() * 360));
    setSaturation(60 + Math.floor(Math.random() * 40));
    setLightness(50 + Math.floor(Math.random() * 30));
    setWarmth(0);
  };

  const toggleLock = (index: number) => {
    setPalette((prev) =>
      prev.map((color, i) => (i === index ? { ...color, locked: !color.locked } : color))
    );
  };

  const exportAsCss = () => {
    const css = `:root {
  --palette-primary: ${palette[0]?.hex};
  --palette-secondary: ${palette[1]?.hex};
  --palette-tertiary: ${palette[2]?.hex};
  --palette-accent: ${palette[3]?.hex};
  --palette-dark: ${palette[4]?.hex};
}`;
    const blob = new Blob([css], { type: 'text/css' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `palette-${Date.now()}.css`;
    link.click();
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('✅ Kopyalandı!');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="🎨 Palet Oluşturucu v2" maxWidth="4xl">
      <div className="space-y-6">
        {/* Info */}
        <p className="text-sm text-slate-400">
          💡 <strong>Space</strong> tuşu: Yeni palet | <strong>🔒 Kilitle</strong>: Renk sabitle
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="space-y-6">
            <div>
              <label className="block mb-3 text-sm text-slate-300">Temel Renk Seç</label>
              <input
                type="color"
                value={palette[0]?.hex || '#667eea'}
                onChange={(e) => {
                  const hex = e.target.value;
                  // Simple color picker - you could enhance this
                  setPalette((prev) => [{ ...prev[0], hex }, ...prev.slice(1)]);
                }}
                className="w-full h-24 rounded-xl border-2 border-slate-700 cursor-pointer"
              />
            </div>

            {/* Sliders */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-slate-300">🎯 Ton (Hue)</span>
                  <span className="text-sm text-pink-400 font-mono">{hue}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={hue}
                  onChange={(e) => setHue(Number(e.target.value))}
                  className="w-full h-2 bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500 rounded-full appearance-none cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-slate-300">💧 Doygunluk</span>
                  <span className="text-sm text-pink-400 font-mono">{saturation}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={saturation}
                  onChange={(e) => setSaturation(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-slate-300">☀️ Parlaklık</span>
                  <span className="text-sm text-pink-400 font-mono">{lightness}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={lightness}
                  onChange={(e) => setLightness(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-slate-300">🔥 Sıcaklık</span>
                  <span className="text-sm text-pink-400 font-mono">{warmth}</span>
                </div>
                <input
                  type="range"
                  min="-50"
                  max="50"
                  value={warmth}
                  onChange={(e) => setWarmth(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            <button
              onClick={generatePalette}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
            >
              <RefreshCw className="w-4 h-4" />
              ✨ Yeni Palet Oluştur
            </button>
          </div>

          {/* Palette Preview */}
          <div>
            <h3 className="mb-4 text-pink-400">📊 Palet Önizlemesi (5 Renk)</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {palette.map((color, index) => (
                <div key={index} className="rounded-xl border-2 border-slate-700 overflow-hidden">
                  <div className="h-24" style={{ background: color.hex }}></div>
                  <div className="p-3 bg-slate-800 space-y-1">
                    <p className="text-xs font-mono text-slate-300">{color.hex}</p>
                    <p className="text-[10px] font-mono text-slate-400">{color.rgb}</p>
                    <button
                      onClick={() => toggleLock(index)}
                      className={`w-full mt-2 py-1 px-2 rounded text-xs flex items-center justify-center gap-1 transition-all ${
                        color.locked
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-slate-700 text-slate-400 border border-slate-600'
                      }`}
                    >
                      {color.locked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                      {color.locked ? 'Kilitli' : 'Kilitle'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Export Section */}
        <div className="border-t border-slate-800 pt-6">
          <h3 className="mb-4 text-pink-400">📤 Dışa Aktarma</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button
              onClick={() => copyToClipboard(window.location.href)}
              className="flex items-center justify-center gap-2 py-2 px-3 bg-purple-500/10 border border-purple-500/30 text-purple-400 rounded-lg hover:bg-purple-500/20 transition-all text-sm"
            >
              <Link2 className="w-4 h-4" />
              URL
            </button>
            <button
              onClick={exportAsCss}
              className="flex items-center justify-center gap-2 py-2 px-3 bg-purple-500/10 border border-purple-500/30 text-purple-400 rounded-lg hover:bg-purple-500/20 transition-all text-sm"
            >
              <Code className="w-4 h-4" />
              CSS
            </button>
            <button
              onClick={exportAsCss}
              className="flex items-center justify-center gap-2 py-2 px-3 bg-purple-500/10 border border-purple-500/30 text-purple-400 rounded-lg hover:bg-purple-500/20 transition-all text-sm"
            >
              <FileText className="w-4 h-4" />
              PDF
            </button>
            <button
              onClick={exportAsCss}
              className="flex items-center justify-center gap-2 py-2 px-3 bg-purple-500/10 border border-purple-500/30 text-purple-400 rounded-lg hover:bg-purple-500/20 transition-all text-sm"
            >
              <Image className="w-4 h-4" />
              JPG
            </button>
          </div>
        </div>

        {/* Save Button */}
        <button className="w-full py-3 px-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300">
          💾 COLOR MASTER Hesabına Kaydet
        </button>
      </div>
    </Modal>
  );
}
