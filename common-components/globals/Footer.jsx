import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="border-t border-white/10"></div>
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-30 mb-16">
          {/* Left - Logo and Social Icons */}
          <div>
            <div className="mb-2 ">
              <img
                src="/brand/Nowa logo horizonatal.svg"
                alt="Nowa Logo"
                width={160}
                height={40}
                className="object-contain"
              />
            </div>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-lg border border-emerald-500/30 flex items-center justify-center hover:border-emerald-500 hover:bg-emerald-500/10 transition-colors"
              >
                <svg
                  className="w-5 h-5 text-emerald-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg border border-emerald-500/30 flex items-center justify-center hover:border-emerald-500 hover:bg-emerald-500/10 transition-colors"
              >
                <svg
                  className="w-5 h-5 text-emerald-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg border border-emerald-500/30 flex items-center justify-center hover:border-emerald-500 hover:bg-emerald-500/10 transition-colors"
              >
                <svg className="w-5 h-5 text-emerald-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Product Column */}
          <div>
            <h3 className="text-white font-semibold mb-4">Product</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">Features</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">Pricing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">Benefits</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">Changelog</a></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">Waitlist</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">Testimonials</a></li>
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">Contact</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">FAQ's</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-sm text-[#D8E7F2]">
            <p>© 2025 NOWA. All Rights Reserved.</p>
            <p>Powered by decentralized trading technology.</p>
            <p className="text-emerald-400">NOWA</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
