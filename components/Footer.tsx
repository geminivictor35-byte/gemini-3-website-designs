export default function Footer() {
  return (
    <footer className="bg-[var(--color-neura-dark)] text-white pt-20 pb-10 px-6 rounded-t-[40px] mt-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

        {/* Brand Column */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black font-bold text-xs">
              N
            </div>
            <span className="text-xl font-bold tracking-tight">Neura</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Crafting intelligent solutions that turn your wildest tech dreams into reality.
          </p>
          <a href="mailto:support@neura.ai" className="text-gray-300 hover:text-white transition-colors">
            support@neura.ai
          </a>
        </div>

        {/* Links Column 1 */}
        <div>
          <h3 className="font-bold mb-6">Company</h3>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact us</a></li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div>
          <h3 className="font-bold mb-6">Legal</h3>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="lg:col-span-1">
            <h3 className="font-bold mb-6">Stay up to date</h3>
            <form className="flex flex-col gap-3">
                <input
                    type="email"
                    placeholder="jane@framer.com"
                    className="bg-[#2a2a2a] border-none rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-500 outline-none"
                />
                <button
                    type="submit"
                    className="bg-[var(--color-neura-coral)] text-white font-medium px-4 py-3 rounded-lg hover:brightness-110 transition-all"
                >
                    Submit
                </button>
            </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-6xl mx-auto pt-8 border-t border-gray-800 text-center md:text-left text-gray-500 text-sm">
        &copy; 2025. All rights reserved. Neura
      </div>
    </footer>
  );
}
