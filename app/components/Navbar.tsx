"use client";

import type { MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";

const productLinks = [
    { label: "Features", href: "/passgen#features" },
    { label: "Interface", href: "/passgen#tour" },
    { label: "Plans", href: "/passgen/pricing" },
    { label: "Let's Pray", href: "/lets-pray" },
];

function closeMobileMenu(event: MouseEvent<HTMLAnchorElement>) {
    event.currentTarget.closest("details")?.removeAttribute("open");
}

export function Navbar() {
    return (
        <header className="pg-header">
            <nav className="pg-shell pg-header-inner" aria-label="Main navigation">
                <Link href="/passgen" className="pg-brand" aria-label="PassGen home">
                    <Image src="/passgen-logo.png" alt="" width={38} height={38} priority />
                    <span>PassGen</span>
                </Link>

                <div className="pg-desktop-links">
                    {productLinks.map((link) => (
                        <Link href={link.href} key={link.href} onClick={closeMobileMenu}>
                            {link.label}
                        </Link>
                    ))}
                </div>

                <Link href="/passgen#download" className="pg-header-cta">
                    Get PassGen <ArrowUpRight size={16} aria-hidden="true" />
                </Link>

                <details className="pg-mobile-menu">
                    <summary aria-label="Open navigation menu">
                        <Menu size={20} aria-hidden="true" />
                    </summary>
                    <div className="pg-mobile-menu-panel">
                        {productLinks.map((link) => (
                            <Link href={link.href} key={link.href} onClick={closeMobileMenu}>
                                {link.label}
                            </Link>
                        ))}
                        <Link href="/passgen#download" className="pg-mobile-menu-cta">Get PassGen <ArrowUpRight size={16} aria-hidden="true" /></Link>
                    </div>
                </details>
            </nav>
        </header>
    );
}
