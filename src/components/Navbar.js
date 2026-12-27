"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Home,
  ArrowRight,
  PhoneCall,
  Sparkles,
  ChevronRight,
  Globe,
  Layers,
  GraduationCap,
  Users,
  Image as ImageIcon,
  FileText,
  Mail
} from "@/lib/icons";
import AuditModal from "./AuditModal";
import { useEarlyClick } from "@/lib/useEarlyClick";

export default function Navbar({ lightTheme = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const pathname = usePathname();

  // The mobile menu is a native <details>, so it opens on the first tap even while the
  // page's JavaScript is still loading. globals.css locks page scroll while it is open.
  const mobileMenuRef = useRef(null);
  const closeMobileMenu = () => {
    if (mobileMenuRef.current) mobileMenuRef.current.open = false;
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEarlyClick("nav-audit", () => {
    closeMobileMenu();
    setAuditModalOpen(true);
  });

  // Close mobile drawer on route change (not on first load: it may already be open)
  const lastPathname = useRef(pathname);
  useEffect(() => {
    if (lastPathname.current === pathname) return;
    lastPathname.current = pathname;
    closeMobileMenu();
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/", icon: Home },
    { name: "Services", href: "/services", icon: Layers },
    { name: "Courses", href: "/courses", icon: GraduationCap },
    { name: "Our Team", href: "/our-team", icon: Users },
    { name: "Gallery", href: "/gallery", icon: ImageIcon },
    { name: "Blog", href: "/blog", icon: FileText },
    { name: "Contact", href: "/contact", icon: Mail },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[100] px-3 sm:px-6 py-3 sm:py-4 transition-all duration-300">
        <div
          className={`max-w-7xl mx-auto rounded-full px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 flex items-center justify-between shadow-lg transition-all duration-500 ${lightTheme
              ? scrolled
                ? "bg-white/95 border border-slate-200 shadow-[0_10px_30px_rgba(15,23,42,0.12)] backdrop-blur-xl"
                : "bg-white/90 border border-slate-200 shadow-[0_4px_25px_rgba(15,23,42,0.08)] backdrop-blur-xl"
              : scrolled
                ? "bg-[#070D1E]/95 border border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
                : "bg-[#070D1E]/95 lg:bg-[#070D1E]/80 border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-md"
            }`}
        >
          {/* Brand Logo */}
          <Link href="/" className="flex items-center hover:scale-105 transition-transform duration-300">
            <div
              className={`p-1 sm:p-1.5 rounded-xl transition-shadow ${lightTheme
                  ? "bg-transparent"
                  : "bg-white shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(234,0,122,0.4)]"
                }`}
            >
              <Image
                src="/logo.webp"
                alt="Digital ORRA Logo"
                title="Digital ORRA Logo"
                width={140}
                height={44}
                style={{ width: "auto", height: "auto" }}
                className="object-contain max-h-[35px] sm:max-h-[46px]"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation Links (Large Screens) */}
          <div className={`hidden lg:flex items-center gap-6 xl:gap-8 text-[15px] xl:text-[16px] font-semibold ${lightTheme ? "text-slate-700" : "text-gray-200"
            }`}>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`transition-all duration-300 relative py-1 ${lightTheme
                      ? isActive
                        ? "text-[#FF007A] font-bold"
                        : "text-slate-800 hover:text-[#FF007A] hover:scale-105"
                      : isActive
                        ? "text-cyan-300 font-bold"
                        : "text-gray-300 hover:text-white hover:scale-105"
                    }`}
                >
                  {link.name}
                  {isActive && (
                    <span className={`absolute bottom-0 left-0 w-full h-[2px] rounded-full ${lightTheme
                        ? "bg-[#FF007A]"
                        : "bg-gradient-to-r from-cyan-400 to-pink-500"
                      }`} />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Action + Mobile Menu Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Google Preferences Source Button */}
            <a
              href="https://www.google.com/preferences/source?q=digitalorra.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Source"
              className={`p-1.5 sm:p-2 rounded-full border transition-all duration-300 flex items-center justify-center hover:scale-110 shadow-sm ${
                lightTheme
                  ? "bg-slate-50 hover:bg-white border-slate-200 hover:shadow-md"
                  : "bg-white/10 hover:bg-white/20 border-white/15 hover:border-white/30"
              }`}
              title="Digital ORRA on Google"
            >
              <Image
                src="/Logo_google.png"
                alt="Google"
                width={24}
                height={24}
                className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
              />
            </a>

            <button
              type="button"
              data-early-click="nav-audit"
              onClick={() => setAuditModalOpen(true)}
              className="hidden sm:inline-flex btn-glow-pink px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-[14px] font-bold items-center gap-1.5 shadow-[0_0_20px_rgba(255,51,153,0.35)] cursor-pointer"
            >
              <span>Free Audit</span>
              <ArrowRight className="w-3.5 h-3.5 hidden sm:inline-block" />
            </button>

            {/* Mobile / Tablet menu: works without JavaScript */}
            <details ref={mobileMenuRef} className="mobile-menu group/menu lg:hidden">
              {/* Sits above the drawer when open, so the same button closes it */}
              <summary
                className={`relative group-open/menu:z-[160] list-none [&::-webkit-details-marker]:hidden p-2 sm:p-2.5 rounded-full border transition-colors flex items-center justify-center cursor-pointer touch-manipulation group-open/menu:bg-white/10 group-open/menu:border-white/15 ${lightTheme
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800"
                    : "bg-white/10 hover:bg-white/20 border-white/15 text-white"
                  }`}
                aria-label="Toggle Navigation Menu"
              >
                <X className="w-5 h-5 text-pink-400 hidden group-open/menu:block" />
                <Menu className={`w-5 h-5 group-open/menu:hidden ${lightTheme ? "text-slate-800" : "text-white"}`} />
              </summary>

              <div className="fixed inset-0 z-[150] animate-fade-in">
                {/* Backdrop Blur Overlay */}
                <div
                  className="absolute inset-0 bg-black/85 backdrop-blur-2xl transition-opacity"
                  onClick={closeMobileMenu}
                />

                {/* Drawer Content */}
                <div className="relative h-full w-full max-w-md ml-auto bg-gradient-to-b from-[#0B132B] via-[#070D1E] to-[#040814] border-l border-white/15 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
                  {/* Top Drawer Header */}
                  <div>
                    <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-8">
                      <Link href="/" onClick={closeMobileMenu} className="flex items-center">
                        <div className="p-1.5 sm:p-2 rounded-xl bg-white shadow-md">
                          <Image
                            src="/logo.webp"
                            alt="Digital ORRA Logo"
                            title="Digital ORRA Logo"
                            width={150}
                            height={48}
                            style={{ width: "auto", height: "auto" }}
                            className="object-contain max-h-[38px] sm:max-h-[46px]"
                          />
                        </div>
                      </Link>
                    </div>

                    {/* Navigation Links in Mobile */}
                    <div className="space-y-2">
                      {navLinks.map((link, idx) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;
                        return (
                          <Link
                            key={link.name}
                            href={link.href}
                            onClick={closeMobileMenu}
                            className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${isActive
                                ? "bg-gradient-to-r from-pink-500/20 to-purple-600/20 border-pink-500/40 text-white font-black shadow-lg"
                                : "bg-white/[0.03] hover:bg-white/[0.08] border-white/5 text-gray-200 hover:text-white"
                              }`}
                          >
                            <div className="flex items-center gap-3.5">
                              <div
                                className={`w-9 h-9 rounded-xl flex items-center justify-center ${isActive
                                    ? "bg-pink-500 text-white shadow-[0_0_15px_rgba(255,51,153,0.5)]"
                                    : "bg-white/5 text-cyan-400 border border-white/10"
                                  }`}
                              >
                                <Icon className="w-4 h-4" />
                              </div>
                              <span className="text-base font-bold tracking-tight">{link.name}</span>
                            </div>

                            <ChevronRight className={`w-4 h-4 ${isActive ? "text-pink-400" : "text-gray-500"}`} />
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Bottom Drawer Actions */}
                  <div className="pt-8 border-t border-white/10 mt-8 space-y-3">
                    <button
                      type="button"
                      data-early-click="nav-audit"
                      onClick={() => {
                        closeMobileMenu();
                        setAuditModalOpen(true);
                      }}
                      className="btn-glow-pink w-full py-3.5 text-center text-sm font-black flex items-center justify-center gap-2 rounded-2xl shadow-xl cursor-pointer"
                    >
                      <span>Free Audit</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <a
                      href="https://www.google.com/preferences/source?q=digitalorra.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2.5 transition-all"
                    >
                      <Image
                        src="/Logo_google.png"
                        alt="Google"
                        width={20}
                        height={20}
                        className="w-5 h-5 object-contain"
                      />
                      <span>Follow on Google Source</span>
                    </a>

                    <a
                      href="https://wa.me/916280458005?text=Hi%20Digital%20ORRA,%20I%20want%20to%20discuss%20a%20project."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span>Chat on WhatsApp (+91 62804 58005)</span>
                    </a>

                    <p className="text-[11px] text-center text-gray-500 font-light pt-2">
                      Digital ORRA • Architects of Modern Digital Growth
                    </p>
                  </div>
                </div>
              </div>
            </details>
          </div>
        </div>
      </nav>

      {/* Free Audit Form Modal */}
      <AuditModal
        isOpen={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
      />
    </>
  );
}
