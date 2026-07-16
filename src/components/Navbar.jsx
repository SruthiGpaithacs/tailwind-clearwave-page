import { Menu } from "lucide-react";

function Navbar() {
  return (
    <header className="w-full bg-[#EAF8F5]">
      <nav className="max-w-7xl mx-auto flex items-center justify-between py-6 px-8 bg-white/70 backdrop-blur-lg rounded-full mt-5 shadow-lg">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold">
            C
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Clearwave
          </h1>
        </div>

        {/* Menu */}
        <ul className="hidden lg:flex items-center gap-10 font-medium text-slate-700">
          <li className="hover:text-teal-600 cursor-pointer">Features</li>
          <li className="hover:text-teal-600 cursor-pointer">Pricing</li>
          <li className="hover:text-teal-600 cursor-pointer">Resources</li>
          <li className="hover:text-teal-600 cursor-pointer">Company</li>
        </ul>

        {/* Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <button className="text-slate-700 font-medium">
            Sign In
          </button>

          <button className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-full transition">
            Start Free
          </button>
        </div>

        {/* Mobile Icon */}
        <button className="lg:hidden">
          <Menu size={28} />
        </button>

      </nav>
    </header>
  );
}

export default Navbar;