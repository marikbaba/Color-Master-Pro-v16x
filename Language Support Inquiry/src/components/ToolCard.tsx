import { LucideIcon } from 'lucide-react';

interface ToolCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  badge: string | null;
  onClick: () => void;
}

export function ToolCard({ icon: Icon, title, description, badge, onClick }: ToolCardProps) {
  return (
    <div
      onClick={onClick}
      className="group relative bg-slate-900 border border-slate-800 rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:border-pink-400/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-500/20 overflow-hidden"
    >
      {/* Gradient Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

      {/* Content */}
      <div className="relative z-10">
        {badge && (
          <span className="inline-block mb-3 px-2 py-1 text-xs bg-pink-500/20 text-pink-400 rounded border border-pink-500/30">
            {badge}
          </span>
        )}
        
        <div className="mb-4">
          <Icon className="w-8 h-8 text-purple-400 group-hover:text-pink-400 transition-colors" />
        </div>

        <h3 className="text-lg mb-2 text-slate-100 group-hover:text-pink-400 transition-colors">
          {title}
        </h3>

        <p className="text-sm text-slate-400 mb-4 leading-relaxed">
          {description}
        </p>

        <button className="w-full py-2 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300">
          Başla
        </button>
      </div>

      {/* Background Glow */}
      <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
  );
}
