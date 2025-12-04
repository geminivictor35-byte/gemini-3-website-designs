import { Plus } from "lucide-react";

export default function FeatureCard() {
  return (
    <div className="w-full max-w-5xl mx-auto px-6 mb-20 relative">
        {/* Background Shapes behind the card */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-48 h-48 bg-orange-300 rounded-full blur-2xl -z-10 opacity-80" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-blue-300 rounded-full blur-2xl -z-10 opacity-80" />

        {/* The Main Card */}
        <div className="bg-[var(--color-neura-purple)] rounded-3xl p-8 md:p-12 text-white overflow-hidden relative shadow-2xl">
            {/* Content Container */}
            <div className="relative z-10 flex flex-col md:flex-row items-start justify-between gap-8">

                {/* Left Side: Stats */}
                <div>
                    <div className="flex -space-x-3 mb-4">
                         {/* Avatars - Placeholders */}
                         <div className="w-10 h-10 rounded-full bg-yellow-200 border-2 border-purple-600" />
                         <div className="w-10 h-10 rounded-full bg-green-200 border-2 border-purple-600" />
                         <div className="w-10 h-10 rounded-full bg-blue-200 border-2 border-purple-600" />
                         <div className="w-10 h-10 rounded-full bg-white text-purple-700 flex items-center justify-center border-2 border-purple-600 font-bold text-xs">
                            <Plus size={16} />
                         </div>
                    </div>
                    <div className="text-3xl font-bold mb-1">More 20K users</div>
                    <div className="text-purple-200 text-sm">Join the AI community and unleash your creative spirit.</div>
                </div>

                {/* Right Side: Label */}
                <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                    <span className="font-medium">AI Community</span>
                </div>
            </div>

            {/* Decorative Grid/Lines overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30 pointer-events-none" />
        </div>
    </div>
  );
}
