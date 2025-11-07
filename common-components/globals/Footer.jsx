import React from "react";

export default function Footer() {
  const navLinks = [
    { name: "About", href: "#" },
    { name: "Features", href: "#" },
    { name: "Pricing", href: "#" },
    { name: "Contact", href: "#" },
    { name: "Changelog", href: "#" },
    { name: "Blogs", href: "#" },
  ];

  return (
    <footer className="bg-black text-white border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
          {/* Left - Logo and Description */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/brand/Nowa logo horizonatal.svg"
                alt="Nowa Logo"
                width={160}
                height={40}
                className="object-contain"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              The world's first hybrid protocol combining AI prediction models with smart-contract-based leveraged trading.
            </p>
          </div>

          {/* Right - Social Icons with Terms */}
          <div className="flex flex-col items-end gap-6 mt-8">
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-12 h-12 rounded-lg border border-emerald-500/30 flex items-center justify-center hover:border-emerald-500 hover:bg-emerald-500/10 transition-colors"
              >
                <svg
                  className="w-6 h-6 text-emerald-400"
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
                className="w-12 h-12 rounded-lg border border-emerald-500/30 flex items-center justify-center hover:border-emerald-500 hover:bg-emerald-500/10 transition-colors"
              >
                <svg
                  className="w-6 h-6 text-emerald-400"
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
                className="w-12 h-12 rounded-lg border border-emerald-500/30 flex items-center justify-center hover:border-emerald-500 hover:bg-emerald-500/10 transition-colors"
              >
                <svg className="w-6 h-6 text-emerald-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>

            {/* Terms and Conditions */}
            <a href="#" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">
              Terms and Conditions
            </a>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap gap-x-8 gap-y-3 mb-8 pb-8 border-b border-gray-900">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="text-gray-400 hover:text-emerald-400 text-sm transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Bottom Section - Copyright */}
        <div className="text-sm text-gray-500">
          <p>All copyrights are reserved @Nowa</p>
        </div>
      </div>
    </footer>
  );
}