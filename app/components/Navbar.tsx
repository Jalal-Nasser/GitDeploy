"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
    { name: "PassGen", href: "/passgen" },
    { name: "Lets Pray", href: "/lets-pray" },
];

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 z-50 w-full transition-all duration-300 ${
                scrolled
                    ? "bg-gradient-to-r from-slate-950 via-purple-950 to-slate-950 backdrop-blur-md border-b border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.1)]"
                    : "bg-transparent"
            }`}
        >
            <nav
                aria-label="Main navigation"
                className="container mx-auto flex h-16 items-center justify-center gap-4 px-4 md:gap-8 md:px-6"
            >
                {navLinks.map((link) => {
                    const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);

                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            aria-current={isActive ? "page" : undefined}
                            className={`rounded-md px-3 py-3 text-sm font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f959ca] ${
                                isActive
                                    ? "text-[#f959ca]"
                                    : "text-slate-300 hover:text-[#f959ca]"
                            }`}
                        >
                            {link.name}
                        </Link>
                    );
                })}
            </nav>
        </header>
    );
}
