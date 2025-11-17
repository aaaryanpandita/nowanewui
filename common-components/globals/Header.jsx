"use client";
import { IconMenu2, IconX } from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

const NavbarStyled = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="w-full bg-black py-6">
      <div className="max-w-4xl mx-auto bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-full flex justify-between items-center px-6 h-14">
        {/* Logo */}
        <Link href={"/"} className="flex items-center">
          <img
            src="/brand/Nowa logo horizonatal.svg"
            alt="Nowa Logo"
            className="object-contain h-10 cursor-pointer"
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
            href="#"
            className="text-gray-400 hover:text-white transition-colors text-sm"
          >
            Dapps
          </Link>
          <Link
            href="#"
            className="text-gray-400 hover:text-white transition-colors text-sm"
          >
            Claim & Stake
          </Link>
          <Link
            href="#"
            className="text-gray-400 hover:text-white transition-colors text-sm"
          >
            Referral Dashboard
          </Link>

          <button className="bg-gray-800 hover:bg-gray-700 text-white font-medium px-4 py-1.5 rounded-full text-sm transition-colors cursor-pointer ml-2">
            Get Started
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
        <div className="md:hidden bg-black border-t border-gray-800">
          <div className="flex flex-col p-6 gap-4">
            <Link
              href="#"
              onClick={() => setMenuOpen(false)}
              className="text-gray-300 hover:text-white transition-colors py-2"
            >
              Dapps
            </Link>
            <Link
              href="#"
              onClick={() => setMenuOpen(false)}
              className="text-gray-300 hover:text-white transition-colors py-2"
            >
              Claim & Stake
            </Link>
            <Link
              href="#"
              onClick={() => setMenuOpen(false)}
              className="text-gray-300 hover:text-white transition-colors py-2"
            >
              Referral Dashboard
            </Link>

            <button className="bg-gray-800 hover:bg-gray-700 text-white font-medium px-5 py-3 rounded-md transition-colors cursor-pointer mt-2">
              Get Started
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavbarStyled;