import { useState } from 'react';
import { Modal } from '../Modal';

interface VisualizerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type TemplateType = 'web' | 'uiux' | 'print';

export function VisualizerModal({ isOpen, onClose }: VisualizerModalProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>('web');
  const [colors, setColors] = useState({
    primary: '#667eea',
    secondary: '#764ba2',
    accent: '#f093fb',
    success: '#10b981',
    error: '#ef4444',
  });

  const templates = [
    { id: 'web' as TemplateType, name: '🌐 Web Tasarımı' },
    { id: 'uiux' as TemplateType, name: '🎨 UI/UX' },
    { id: 'print' as TemplateType, name: '📄 Basım' },
  ];

  const renderTemplate = () => {
    switch (selectedTemplate) {
      case 'web':
        return (
          <div
            className="p-8 rounded-xl text-white"
            style={{ background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)` }}
          >
            <h2 className="text-3xl mb-3">Web Tasarımı</h2>
            <p className="mb-6 opacity-90">Profesyonel web tasarımı şablonu</p>
            <div className="flex gap-3">
              <button
                className="px-6 py-2 rounded-lg text-white transition-all hover:scale-105"
                style={{ background: colors.accent }}
              >
                Primary Button
              </button>
              <button
                className="px-6 py-2 rounded-lg text-white transition-all hover:scale-105"
                style={{ background: colors.success }}
              >
                Success Button
              </button>
            </div>
          </div>
        );
      case 'uiux':
        return (
          <div className="grid grid-cols-3 gap-4">
            <div
              className="p-6 rounded-xl text-white text-center"
              style={{ background: colors.primary }}
            >
              <h3 className="text-xl">Card 1</h3>
            </div>
            <div
              className="p-6 rounded-xl text-white text-center"
              style={{ background: colors.secondary }}
            >
              <h3 className="text-xl">Card 2</h3>
            </div>
            <div
              className="p-6 rounded-xl text-white text-center"
              style={{ background: colors.accent }}
            >
              <h3 className="text-xl">Card 3</h3>
            </div>
          </div>
        );
      case 'print':
        return (
          <div className="grid grid-cols-5 gap-0 rounded-xl overflow-hidden">
            {Object.values(colors).map((color, i) => (
              <div
                key={i}
                className="py-12 text-white text-center"
                style={{ background: color }}
              >
                C{i + 1}
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="🖼️ Palet Görselleştirici v2" maxWidth="4xl">
      <div className="space-y-6">
        {/* Template Selection */}
        <div>
          <h3 className="mb-3 text-slate-300">Şablonları Seçin</h3>
          <div className="grid grid-cols-3 gap-3">
            {templates.map((template) => (
              <button
                key={template.id}
                onClick={() => setSelectedTemplate(template.id)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedTemplate === template.id
                    ? 'border-pink-400 bg-pink-500/10'
                    : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                }`}
              >
                <div className="text-sm">{template.name}</div>
                <div className="flex gap-1 mt-3 justify-center">
                  {Object.values(colors).map((color, i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded-full border border-slate-600"
                      style={{ background: color }}
                    ></div>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Color Controls */}
        <div>
          <h3 className="mb-3 text-slate-300">Renkleri Özelleştir</h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {Object.entries(colors).map(([key, value]) => (
              <div key={key} className="space-y-2">
                <label className="block text-xs text-slate-400 capitalize">{key}</label>
                <input
                  type="color"
                  value={value}
                  onChange={(e) => setColors({ ...colors, [key]: e.target.value })}
                  className="w-full h-12 rounded-lg border-2 border-slate-700 cursor-pointer"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Preview */}
        <div>
          <h3 className="mb-3 text-pink-400">Önizleme</h3>
          <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-700">
            {renderTemplate()}
          </div>
        </div>

        {/* Export Button */}
        <button className="w-full py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300">
          📥 Şablonu İndir
        </button>
      </div>
    </Modal>
  );
}
