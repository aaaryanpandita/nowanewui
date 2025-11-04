"use client";
import { IconWallet, IconMenu2, IconX, IconRocket } from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

const NavbarStyled = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="w-full bg-black border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 h-20">
        {/* Logo */}
        <Link href={"/"} className="flex items-center">
            <img
            src="/brand/Nowa logo horizonatal.svg"
            alt="Nowa Logo"
            className="object-contain h-16 cursor-pointer"
          />
          {/* Fallback logo if image doesn't load */}
          <div className="hidden items-center gap-2">
            <div className="w-7 h-7 bg-emerald-500 rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-xs">N</span>
            </div>
            <span className="text-white font-semibold text-lg">NOWA</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            href="/claim"
            className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
          >
            Claim & Stake
          </Link>
          <Link
            href="/dashboard"
            className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
          >
            Referral Dashboard
          </Link>

          <button className="bg-[#161d26] hover:bg-[#1f2937] text-white font-medium px-6 py-2.5 rounded-full transition-colors flex items-center gap-2 cursor-pointer">
            <IconRocket size={16} />
            <span>Dapps</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 text-white hover:text-emerald-500 transition-colors"
          >
            {menuOpen ? <IconX size={24} /> : <IconMenu2 size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-black border-t border-gray-800 cursor-pointer">
          <div className="flex flex-col p-6 gap-4">
            <Link
              href="/claim"
              onClick={() => setMenuOpen(false)}
              className="text-gray-300 hover:text-white transition-colors py-2"
            >
              Claim & Stake
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setMenuOpen(false)}
              className="text-gray-300 hover:text-white transition-colors py-2"
            >
              Referral Dashboard
            </Link>

            <button className="bg-gray-700 hover:bg-gray-600 text-white font-medium px-6 py-3 rounded-full transition-colors flex items-center justify-center gap-2 mt-2 cursor-pointer">
              <IconRocket size={16} />
              <span>Dapps</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavbarStyled;
