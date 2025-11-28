import { ModalType } from '../App';
import { ToolCard } from './ToolCard';
import { Palette, Image, Layout, Code2, TrendingUp, Contrast, Pipette, Bot } from 'lucide-react';

interface ToolsSectionProps {
  onOpenModal: (modal: ModalType) => void;
}

export function ToolsSection({ onOpenModal }: ToolsSectionProps) {
  const tools = [
    {
      id: 'palette' as ModalType,
      icon: Palette,
      title: 'Palet Oluşturucu v2',
      description: 'Ton, Doygunluk, Parlaklık, Sıcaklık kontrolleri + İleri Dışa Aktarım',
      badge: null,
    },
    {
      id: 'image' as ModalType,
      icon: Image,
      title: 'Görüntü Seçici v2',
      description: '5 mercekle fotoğraftan renk seç - JPG, PNG, WebP, TIFF, BMP, GIF',
      badge: 'PREMIUM',
    },
    {
      id: 'visualizer' as ModalType,
      icon: Layout,
      title: 'Palet Görselleştirici v2',
      description: '3 hazır şablon + Renk değiştirme',
      badge: 'PREMIUM',
    },
    {
      id: 'tailwind' as ModalType,
      icon: Code2,
      title: 'Tailwind CSS',
      description: 'Özelleştir, önizle, kopyala/indir',
      badge: null,
    },
    {
      id: 'trend' as ModalType,
      icon: TrendingUp,
      title: '2025 Trend Renkler',
      description: '30+ popüler renk isim ve detaylarıyla',
      badge: null,
    },
    {
      id: 'contrast' as ModalType,
      icon: Contrast,
      title: 'Renk Kontrastı',
      description: 'WCAG 2.1 standartlarına uygun kontrol',
      badge: null,
    },
    {
      id: 'picker' as ModalType,
      icon: Pipette,
      title: 'Renk Seçici',
      description: 'Görüntüden renk seç, HEX/RGB/HSL al',
      badge: 'PREMIUM',
    },
    {
      id: 'colbot' as ModalType,
      icon: Bot,
      title: 'COLBOT AI',
      description: 'Yapay zeka renk asistanı, soru sor',
      badge: 'PREMIUM',
    },
  ];

  return (
    <div>
      <h2 className="text-3xl mb-8 text-slate-100">🛠️ Araçlar</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {tools.map((tool) => (
          <ToolCard
            key={tool.id}
            icon={tool.icon}
            title={tool.title}
            description={tool.description}
            badge={tool.badge}
            onClick={() => onOpenModal(tool.id)}
          />
        ))}
      </div>
    </div>
  );
}
