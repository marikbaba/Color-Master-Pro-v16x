import { Modal } from '../Modal';

interface TrendColorsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TrendColorsModal({ isOpen, onClose }: TrendColorsModalProps) {
  const trendColors = [
    { name: 'Viva Magenta', hex: '#B81D13' },
    { name: 'Sky Blue', hex: '#0080FF' },
    { name: 'Olive Green', hex: '#808000' },
    { name: 'Coral Pink', hex: '#FF7F50' },
    { name: 'Deep Purple', hex: '#4B0082' },
    { name: 'Gold', hex: '#FFD700' },
    { name: 'Teal', hex: '#008080' },
    { name: 'Burnt Orange', hex: '#CC5500' },
    { name: 'Sage Green', hex: '#9CAF88' },
    { name: 'Steel Blue', hex: '#4682B4' },
    { name: 'Mauve', hex: '#E0B0FF' },
    { name: 'Terracotta', hex: '#E2725B' },
    { name: 'Navy', hex: '#000080' },
    { name: 'Cream', hex: '#FFFDD0' },
    { name: 'Plum', hex: '#DDA0DD' },
    { name: 'Ochre', hex: '#CC7000' },
    { name: 'Charcoal', hex: '#36454F' },
    { name: 'Blush Pink', hex: '#FFB6C1' },
    { name: 'Emerald', hex: '#50C878' },
    { name: 'Bronze', hex: '#CD7F32' },
    { name: 'Lavender', hex: '#E6E6FA' },
    { name: 'Rust', hex: '#B7410E' },
    { name: 'Seafoam', hex: '#93E9BE' },
    { name: 'Slate', hex: '#708090' },
    { name: 'Peach', hex: '#FFDAB9' },
    { name: 'Cyan', hex: '#00FFFF' },
    { name: 'Maroon', hex: '#800000' },
    { name: 'Mint', hex: '#98FF98' },
    { name: 'Indigo', hex: '#4B0082' },
    { name: 'Champagne', hex: '#F7E7CE' },
  ];

  const copyColor = (hex: string, name: string) => {
    navigator.clipboard.writeText(hex);
    alert(`✅ ${name} (${hex}) kopyalandı!`);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="📈 2025 Trend Renkler" maxWidth="4xl">
      <div className="space-y-6">
        <p className="text-sm text-slate-400">
          30+ popüler renk isim ve detaylarıyla - Renklere tıklayarak HEX kodunu kopyalayın
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {trendColors.map((color, index) => (
            <button
              key={index}
              onClick={() => copyColor(color.hex, color.name)}
              className="group text-center cursor-pointer rounded-xl border-2 border-slate-700 overflow-hidden hover:border-pink-400 hover:scale-105 transition-all duration-300"
            >
              <div
                className="w-full aspect-square group-hover:scale-110 transition-transform duration-300"
                style={{ background: color.hex }}
              ></div>
              <div className="p-3 bg-slate-800">
                <p className="text-sm text-slate-100 mb-1">{color.name}</p>
                <p className="text-xs text-slate-400 font-mono">{color.hex}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </Modal>
  );
}
