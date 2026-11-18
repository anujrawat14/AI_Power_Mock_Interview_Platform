//it is just second type of nav bar

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

const Navbar = ({ children }: { children: ReactNode }) => {
    const pathname = usePathname();

    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Temporary user data
    const user = {
        userName: "ANUJ",
        email: "john@doe.in",
        _id: "1213121",
    };

    // Track page scroll
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);

        window.addEventListener("scroll", onScroll, { passive: true });

        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    const isActive = (path: string) => pathname === path;

    // Temporary authentication state
    const isLoggedIn = true;

    const navLinks = isLoggedIn
        ? [
            { href: "/dashboard", label: "Dashboard", icon: "⚡" },
            { href: "/practice", label: "Practice", icon: "🎯" },
            { href: "/history", label: "My Sessions", icon: "📊" },
        ]
        : [
            { href: "/#features", label: "Features", icon: "✨" },
            { href: "/#how-it-works", label: "How It Works", icon: "🔍" },
            { href: "/#domains", label: "Domains", icon: "🧩" },
        ];

    const initial = user.userName.charAt(0).toUpperCase();

    return (
        <>
            <header
                className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${scrolled
                    ? "border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl"
                    : "border-slate-100 bg-white"
                    }`}
            >
                <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

                    {/* Logo */}
                    <Link
                        href="/"
                        className="flex items-center gap-3"
                    >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white shadow-md shadow-indigo-200">
                            AI
                        </div>

                        <div className="flex flex-col">
                            <span className="text-base font-bold tracking-tight text-slate-900">
                                Mock Interview
                            </span>
                            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-indigo-500">
                                AI Powered
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden items-center gap-2 md:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`relative flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 ${isActive(link.href)
                                    ? "bg-indigo-50 text-indigo-700"
                                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                                    }`}
                            >
                                <span>{link.icon}</span>
                                {link.label}

                                {isActive(link.href) && (
                                    <span className="absolute bottom-0 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-indigo-600" />
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* User Profile */}
                    {isLoggedIn && (
                        <div className="hidden items-center gap-3 md:flex">
                            <div className="h-9 w-px bg-slate-200" />

                            <div className="flex items-center gap-2.5">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                                    {initial}
                                </div>

                                <div className="flex flex-col">
                                    <span className="text-sm font-semibold text-slate-800">
                                        {user.userName}
                                    </span>
                                    <span className="text-xs text-slate-500">
                                        {user.email}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-100 md:hidden"
                        aria-label="Toggle navigation menu"
                        aria-expanded={mobileOpen}
                    >
                        {mobileOpen ? (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </nav>

                {/* Mobile Navigation */}
                {mobileOpen && (
                    <div className="border-t border-slate-100 bg-white px-5 py-4 shadow-lg md:hidden">
                        <div className="mx-auto flex max-w-7xl flex-col gap-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${isActive(link.href)
                                        ? "bg-indigo-50 text-indigo-700"
                                        : "text-slate-600 hover:bg-slate-100"
                                        }`}
                                >
                                    <span>{link.icon}</span>
                                    {link.label}
                                </Link>
                            ))}

                            {isLoggedIn && (
                                <div className="mt-3 flex items-center gap-3 border-t border-slate-100 px-4 pt-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                                        {initial}
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-slate-800">
                                            {user.userName}
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            {user.email}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </header>

            {/* Page Content */}
            <main className="flex-1">
                {children}
            </main>
        </>
    );
};

export default Navbar;