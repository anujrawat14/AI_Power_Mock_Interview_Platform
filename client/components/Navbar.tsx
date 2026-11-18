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
        <div>
            <div className=''>
                <Link href="/" className=''>
                    <div>
                        <div>
                            <span className=''>
                                AI
                            </span>
                        </div>
                        <div>
                            <span>
                                Mock Interview
                            </span>
                            <span>
                                AI Powered
                            </span>
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    )
}

export default Navbar