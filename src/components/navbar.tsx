"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ShieldCheck, Terminal, Github } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
    const pathname = usePathname();

    const navItems = [
        { name: "Mission Control", href: "/dashboard" },
        { name: "Documentation", href: "/docs" },
    ];

    return (
        <header className="fixed top-0 w-full z-50 px-4 pt-4">
            <div className="max-w-7xl mx-auto">
                <div className="glass-panel rounded-full px-6 py-3 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors border border-primary/20">
                            <ShieldCheck className="w-6 h-6 text-primary" />
                            <div className="absolute inset-0 rounded-full bg-primary/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <span className="font-bold text-xl tracking-tight">
                            Gradient<span className="text-primary">Guard</span>
                        </span>
                    </Link>

                    {/* Nav Items */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-primary relative",
                                    pathname === item.href ? "text-primary" : "text-muted-foreground"
                                )}
                            >
                                {item.name}
                                {pathname === item.href && (
                                    <motion.div
                                        layoutId="navbar-indicator"
                                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full shadow-[0_0_8px_rgba(0,255,157,0.5)]"
                                    />
                                )}
                            </Link>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <Link
                            href="https://github.com"
                            target="_blank"
                            className="p-2 rounded-full hover:bg-white/5 transition-colors text-muted-foreground hover:text-white"
                        >
                            <Github className="w-5 h-5" />
                        </Link>
                        <Link href="/dashboard">
                            <button className="relative px-5 py-2 rounded-full overflow-hidden group bg-primary/10 border border-primary/50 text-primary font-semibold text-sm transition-all hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_20px_rgba(0,255,157,0.3)]">
                                <span className="relative z-10 flex items-center gap-2">
                                    Launch Agent <Terminal className="w-4 h-4" />
                                </span>
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
