export default function LogoTicker() {
  const logos = [
    "Degrees",
    "Acme Corp",
    "AlphaWave",
    "Alt+Shift",
    "Biosynt"
  ];

  return (
    <section className="py-12 border-t border-gray-100 bg-white">
      <div className="container mx-auto px-6 text-center">
        <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-8">As Featured In</p>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {logos.map((logo) => (
            <span key={logo} className="text-xl font-bold font-serif text-gray-800">
                {/* Placeholder for actual logo SVGs, using text for now to match prompt requirements of no lorem ipsum but real content */}
                {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
