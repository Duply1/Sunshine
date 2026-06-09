import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🌻</span>
              <span className="text-xl font-bold text-white">Sunshine Kids</span>
            </Link>
            <p className="text-sm leading-relaxed">
              Nurturing curious minds and joyful hearts since 2009. Licensed, accredited, and beloved by hundreds of families.
            </p>
            <div className="flex gap-3 mt-2">
              {["📘", "📸", "▶️"].map((icon, i) => (
                <button key={i} className="w-9 h-9 bg-gray-800 hover:bg-amber-500 rounded-lg flex items-center justify-center text-sm transition-colors">
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-bold mb-4">Programs</h4>
            <ul className="flex flex-col gap-2 text-sm">
              {["Infant Care", "Toddler Program", "Preschool", "Pre-K Program"].map((item) => (
                <li key={item}>
                  <Link href="#programs" className="hover:text-amber-400 transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="flex flex-col gap-2 text-sm">
              {["About Us", "Our Team", "Careers", "Blog", "Contact"].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-amber-400 transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-4">Stay in the Loop</h4>
            <p className="text-sm mb-4">Get parenting tips, activity ideas, and center updates in your inbox.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-gray-800 border border-gray-700 text-white text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:border-amber-400 min-w-0"
              />
              <button className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap">
                Join
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p>© 2025 Sunshine Kids Daycare. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-amber-400 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
