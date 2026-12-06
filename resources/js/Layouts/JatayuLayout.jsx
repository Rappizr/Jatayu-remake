import React, { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import {
    LayoutDashboard,
    Tags,
    Server,
    Router,
    ClipboardList,
    Star,
    FileText,
    Menu,
    X,
    LogOut,
    UserCircle,
} from "lucide-react";

export default function JatayuLayout({ title, children }) {
    const { url } = usePage();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navigation = [
        { name: "Dashboard", href: "/", icon: LayoutDashboard },
        { name: "Kategori", href: "/kategori", icon: Tags },
        { name: "Perangkat", href: "/perangkat", icon: Server },
        { name: "Perangkat Aktif", href: "/perangkat-aktif", icon: Router },
        { name: "Pemakaian", href: "/pemakaian", icon: ClipboardList },
        { name: "Ulasan", href: "/ulasan", icon: Star },
        { name: "Laporan", href: "/laporan", icon: FileText },
    ];

    const isActive = (href) => {
        if (href === "/") return url === "/";
        return url.startsWith(href);
    };

    return (
        <div className="min-h-screen bg-slate-100 flex">
            {/* Backdrop mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-20 bg-black/50 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white transform transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
                    sidebarOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                {/* Bagian Logo */}
                <div className="flex items-center justify-between h-16 px-5 bg-slate-950 border-b border-slate-800">
                    <Link href="/" className="flex items-center">
                        <img
                            src="/images/logo.png"
                            alt="Jatayu.id Logo"
                            className="h-10 w-auto object-contain"
                        />
                    </Link>
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden text-slate-400 hover:text-white"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <nav className="p-4 space-y-1">
                    <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Menu Utama
                    </div>
                    {navigation.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.href);
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                    active
                                        ? "bg-blue-600 text-white shadow-sm"
                                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                                }`}
                            >
                                <Icon className="w-5 h-5 shrink-0" />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="absolute bottom-0 w-full p-4 border-t border-slate-800">
                    <button
                        type="button"
                        onClick={() => alert("Simulasi Logout (UI Mode)")}
                        className="flex items-center gap-3 w-full px-3 py-2.5 text-sm font-medium text-red-400 rounded-lg hover:bg-slate-800 transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        Keluar
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Topbar */}
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-10">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden p-2 rounded-md text-slate-600 hover:bg-slate-100"
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                        <h1 className="text-lg font-semibold text-slate-800">
                            {title || "Dashboard"}
                        </h1>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium text-slate-700">
                                Helpdesk
                            </p>
                            <p className="text-xs text-slate-500 capitalize">
                                Petugas
                            </p>
                        </div>
                        <UserCircle className="w-9 h-9 text-slate-400" />
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-4 lg:p-8">{children}</main>
            </div>
        </div>
    );
}
