'use client';

import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';

const COLORS = [
  '#FFD700', '#208596', '#FF6B6B', '#2D5016', '#9D4EDD', '#FFC300', '#B91C1C', '#FFFFFF',
  '#F5F5F5', '#4B5563', '#1A1A1A', '#F97316', '#10B981', '#3B82F6', '#EF4444', '#EC4899',
  '#8B5CF6', '#6366F1', '#14B8A6', '#84CC16', '#EAB308', '#F59E0B', '#D97706', '#78350F',
  '#9CA3AF', '#6B7280', '#374151', '#1F2937', '#111827', '#000000', '#7F1D1D', '#7C2D12',
  '#78350F', '#713F12', '#365314', '#14532D', '#064E3B', '#134E4A', '#164E63', '#0C4A6E'
];

export function ColorPicker() {
  const { selectedPart, setSelectedPart, setPartColor, colors } = useStore();

  if (!selectedPart) return null;

  const currentColor = colors[selectedPart];

  return (
    <div className="absolute top-24 right-6 bg-white rounded-xl shadow-xl p-4 w-64 animate-in slide-in-from-right-10 fade-in duration-300">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-dark-gray">
          Painting: <span className="text-teal capitalize">{selectedPart}</span>
        </h3>
        <button 
          onClick={() => setSelectedPart(null)}
          className="p-1 hover:bg-light-gray rounded-full transition-colors"
        >
          <X size={20} className="text-dark-gray" />
        </button>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {COLORS.slice(0, 20).map((color) => (
          <button
            key={color}
            className={cn(
              "w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-teal",
              currentColor === color ? "border-black scale-110" : "border-transparent"
            )}
            style={{ backgroundColor: color }}
            onClick={() => setPartColor(selectedPart, color)}
            aria-label={`Select color ${color}`}
          />
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-light-gray">
        <p className="text-xs text-center text-dark-gray/60">
           More colors coming soon!
        </p>
      </div>
    </div>
  );
}
