import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ToolsSection } from './components/ToolsSection';
import { PaletteModal } from './components/modals/PaletteModal';
import { ImagePickerModal } from './components/modals/ImagePickerModal';
import { VisualizerModal } from './components/modals/VisualizerModal';
import { TailwindModal } from './components/modals/TailwindModal';
import { TrendColorsModal } from './components/modals/TrendColorsModal';
import { ContrastModal } from './components/modals/ContrastModal';
import { ColorPickerModal } from './components/modals/ColorPickerModal';
import { ColbotModal } from './components/modals/ColbotModal';

export type TabType = 'tools' | 'discover' | 'premium';
export type ModalType = 'palette' | 'image' | 'visualizer' | 'tailwind' | 'trend' | 'contrast' | 'picker' | 'colbot' | null;

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('tools');
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      <Hero />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {activeTab === 'tools' && <ToolsSection onOpenModal={setActiveModal} />}
        
        {activeTab === 'discover' && (
          <div className="text-center py-20">
            <p className="text-slate-400 text-lg">Yakında daha fazla araç eklenecek...</p>
          </div>
        )}
        
        {activeTab === 'premium' && (
          <div className="text-center py-20">
            <h2 className="text-4xl mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              ⭐ Premium Hesap
            </h2>
            <p className="text-slate-400 text-lg">Tüm Premium özellikleri keşfet - ₺49/ay</p>
          </div>
        )}
      </main>

      {/* Modals */}
      <PaletteModal isOpen={activeModal === 'palette'} onClose={() => setActiveModal(null)} />
      <ImagePickerModal isOpen={activeModal === 'image'} onClose={() => setActiveModal(null)} />
      <VisualizerModal isOpen={activeModal === 'visualizer'} onClose={() => setActiveModal(null)} />
      <TailwindModal isOpen={activeModal === 'tailwind'} onClose={() => setActiveModal(null)} />
      <TrendColorsModal isOpen={activeModal === 'trend'} onClose={() => setActiveModal(null)} />
      <ContrastModal isOpen={activeModal === 'contrast'} onClose={() => setActiveModal(null)} />
      <ColorPickerModal isOpen={activeModal === 'picker'} onClose={() => setActiveModal(null)} />
      <ColbotModal isOpen={activeModal === 'colbot'} onClose={() => setActiveModal(null)} />
    </div>
  );
}
