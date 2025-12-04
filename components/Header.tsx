import { Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-white/50 backdrop-blur-md">
      <div className="flex items-center gap-2">
        {/* Logo Icon */}
        <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white font-bold text-xs">
          N
        </div>
        <span className="text-xl font-bold tracking-tight">Neura</span>
      </div>

      <button className="p-2 hover:bg-gray-100 rounded-full transition-colors" aria-label="Menu">
        <Menu className="w-6 h-6" />
      </button>
    </header>
  );
}
