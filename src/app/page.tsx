import { Scene } from '@/components/canvas/Scene';
import { ColorPicker } from '@/components/ui/ColorPicker';
import { Toolbar } from '@/components/ui/Toolbar';

export default function Home() {
  return (
    <main className="h-screen w-full relative overflow-hidden bg-light-gray select-none">
      {/* 3D Canvas Layer */}
      <div className="absolute inset-0 z-0 cursor-grab active:cursor-grabbing">
        <Scene />
      </div>

      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 z-10 p-6 flex justify-between items-start pointer-events-none">
        <header className="pointer-events-auto bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-sm border-2 border-white/50">
          <h1 className="text-3xl font-extrabold text-coral tracking-tight">
            Jeepney<span className="text-teal">Designer</span>
          </h1>
        </header>
        
        <div className="pointer-events-auto">
          <Toolbar />
        </div>
      </div>

      {/* Floating UI Elements */}
      <div className="absolute inset-0 z-10 pointer-events-none">
         {/* Color Picker positions itself absolutely */}
         <div className="pointer-events-auto">
            <ColorPicker />
         </div>
      </div>

      {/* Bottom Footer */}
      <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none">
        <p className="inline-block bg-white/60 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold text-dark-gray/70 shadow-sm">
          ✨ Drag to rotate • Click parts to paint ✨
        </p>
      </div>
    </main>
  );
}
