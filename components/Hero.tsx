export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 flex flex-col items-center text-center overflow-hidden">
      {/* Background Gradients - Abstract simulation of the image blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] -z-10 opacity-60 pointer-events-none">
        <div className="absolute top-0 left-[20%] w-[300px] h-[300px] bg-purple-200 rounded-full blur-[100px] mix-blend-multiply animate-blob" />
        <div className="absolute top-0 right-[20%] w-[300px] h-[300px] bg-pink-200 rounded-full blur-[100px] mix-blend-multiply animate-blob animation-delay-2000" />
        <div className="absolute top-20 left-[40%] w-[300px] h-[300px] bg-blue-100 rounded-full blur-[100px] mix-blend-multiply animate-blob animation-delay-4000" />
      </div>

      <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-gray-900 max-w-4xl mx-auto mb-6 leading-[1.1]">
        AI Reimagined,<br className="hidden md:block" /> Possibilities Amplified
      </h1>

      <p className="text-lg md:text-xl text-gray-600 max-w-xl mx-auto mb-10 leading-relaxed">
        Crafting intelligent solutions that turn your wildest tech dreams into reality.
      </p>

      <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:scale-105 transition-transform duration-300">
        Get started
      </button>
    </section>
  );
}
