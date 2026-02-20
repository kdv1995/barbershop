"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, Settings, LogOut } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    const links = [
        { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
        { name: "Leads", href: "/dashboard/leads", icon: Users },
        { name: "Settings", href: "/dashboard/settings", icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-black flex flex-col md:flex-row">
            {/* Sidebar */}
            <aside className="w-full md:w-64 glass-panel border-r border-white/10 p-6 flex flex-col gap-8 md:min-h-screen">
                <div>
                    <Link href="/" className="text-2xl font-black tracking-tighter text-gradient-nano block mb-1">
                        NANO
                    </Link>
                    <div className="text-xs text-white/40 uppercase tracking-widest font-bold">Admin Panel</div>
                </div>

                <nav className="flex-1 flex flex-col gap-2">
                    {links.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;

                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium ${isActive
                                        ? "bg-[#FFE600] text-black shadow-[0_0_15px_rgba(255,230,0,0.3)]"
                                        : "text-white/60 hover:text-white hover:bg-white/5"
                                    }`}
                            >
                                <Icon className="w-5 h-5" />
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>

                <Link
                    href="/"
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-500/80 hover:text-red-500 hover:bg-red-500/10 transition-all font-medium"
                >
                    <LogOut className="w-5 h-5" />
                    Back to Site
                </Link>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 p-6 md:p-12 overflow-y-auto max-h-screen">
                <div className="max-w-6xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
