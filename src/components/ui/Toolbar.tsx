'use client';

import { Download, Share2, Menu } from 'lucide-react';
// Button import removed

export function Toolbar() {
  const handleExport = () => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const link = document.createElement('a');
      link.download = 'my-jeepney.png';
      link.href = canvas.toDataURL('image/png').replace('image/png', 'image/octet-stream');
      link.click();
    }
  };

  return (
    <div className="flex gap-2">
      <button 
        onClick={handleExport}
        className="flex items-center gap-2 px-4 py-2 bg-gold hover:bg-yellow text-dark-gray font-bold rounded-lg shadow-sm transition-all active:scale-95"
      >
        <Download size={18} />
        Save Image
      </button>
      {/* Share button placeholder for Phase 2 */}
      {/* <button className="...">Share</button> */}
    </div>
  );
}
