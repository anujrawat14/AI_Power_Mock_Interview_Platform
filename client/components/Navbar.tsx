"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useEffect, useState } from 'react'


const Navbar = () => {

    const pathname = usePathname()
    const [mobileOpen, setMobileOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    const user = {
        userName: "ANUJ",
        email: "john@doe.in",
        createdAt: "2024-01-08",
        updatedAt: "2024-901-10-1",
        _id: "1213121"
    }

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    useEffect(() => {
        setMobileOpen(true)
    }, [pathname])

    const isActive = (path: string) => pathname === path

    const isLoggedIn = true  //authentication login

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

    const initial = user?.userName?.charAt(0)?.toUpperCase() || "U"
    const firstName = user?.userName?.split(" ")[0] || "user"

    return (
        <nav
            className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled
                ? "bg-background/80 backdrop-blur-xl border-b border-border/60 shadow-sm"
                : "bg-transparent border-b border-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* ── Logo ── */}
                    <Link
                        href="/"
                        className="flex items-center gap-2.5 group flex-shrink-0"
                    >
                        <div className="relative w-9 h-9">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-xl rotate-6 opacity-40 group-hover:rotate-12 transition-transform duration-300" />
                            <div className="relative w-9 h-9 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-md">
                                <span className="text-white font-black text-sm tracking-tight">
                                    AI
                                </span>
                            </div>
                        </div>
                        <div className="flex flex-col leading-none">
                            <span className="text-base font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent tracking-tight">
                                MockInterview
                            </span>
                            <span className="text-[10px] text-muted-foreground font-medium tracking-widest uppercase">
                                AI Powered
                            </span>
                        </div>
                    </Link>

                    {/* ── Desktop Nav Links ── */}
                    <div className="hidden md:flex items-center gap-1">
                        {
                            navLinks.map((link) => (

                                <Link key={link.href} href={link.href}>
                                    <button
                                        className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${isActive(link.href)
                                            ? "text-primary bg-primary/10"
                                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                                            }`}
                                    >
                                        <span className="flex items-center gap-1.5">
                                            <span className="text-xs">{link.icon}</span>
                                            {link.label}
                                        </span>
                                        {isActive(link.href) && (
                                            <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                                        )}
                                    </button>
                                </Link>
                            ))
                        }
                    </div>
                </div>
                <div>
                </div>
            </div>


        </nav>
    )
}

export default Navbar