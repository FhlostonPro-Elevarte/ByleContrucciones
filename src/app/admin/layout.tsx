"use client";

import { AdminGuard } from "@/components/admin/AdminGuard";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, DollarSign, Settings, LogOut, HardHat, FileText, Menu, X, MessageSquare } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Mobile state
    const pathname = usePathname();
    const router = useRouter();

    const [profile, setProfile] = useState<any>(null);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
            const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
            setProfile(data);
        }
    };

    const navigation = [
        { name: 'Fuerza Laboral', href: '/admin', icon: Users, roles: ['admin', 'worker'] },
        { name: 'Prospectos (CRM)', href: '/admin/leads', icon: MessageSquare, roles: ['admin'] },
        { name: 'Finanzas & Operaciones', href: '/admin/finanzas', icon: DollarSign, roles: ['admin'] },
        { name: 'Gestión Manifold', href: '/admin/proyectos', icon: LayoutDashboard, roles: ['admin'] }, // Projects Management is Admin Only
        { name: 'Configuración', href: '/admin/settings', icon: Settings, roles: ['admin'] },
    ];

    // Filter items based on role
    const filteredNavigation = navigation.filter(item =>
        profile?.role && item.roles.includes(profile.role)
    );

    const handleLogout = async () => {
        try {
            await supabase.auth.signOut();
            localStorage.clear();
            sessionStorage.clear();

            // Nuclear Option V2: Manually kill all cookies
            const cookies = document.cookie.split(";");
            for (let i = 0; i < cookies.length; i++) {
                const cookie = cookies[i];
                const eqPos = cookie.indexOf("=");
                const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
                document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
            }
        } catch (error) {
            console.error("Error signing out:", error);
        } finally {
            window.location.href = "/portal-cliente";
        }
    };

    return (
        <AdminGuard>
            <div className="min-h-screen bg-obsidian flex">
                {/* Mobile Sidebar Toggle */}
                {/* ... */}

                {/* Sidebar */}
                <aside className={`
                    fixed md:sticky top-0 left-0 z-40 h-screen w-64 bg-surface border-r border-white/10 transition-transform duration-200 ease-in-out
                    ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
                `}>
                    <div className="flex flex-col h-full">
                        {/* Logo */}
                        <div className="h-20 flex items-center px-6 border-b border-white/10">
                            <img src="/assets/LogoSINFONDO.png" alt="ByL Admin" className="h-10 w-auto" />
                            <span className="ml-2 font-bold text-white tracking-wider">ADMIN</span>
                        </div>

                        {/* Nav */}
                        <nav className="flex-1 px-4 py-6 space-y-2">
                            {filteredNavigation.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className={`
                                            flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors
                                            ${isActive
                                                ? 'bg-industrial-orange text-white'
                                                : 'text-gray-400 hover:text-white hover:bg-white/5'}
                                        `}
                                    >
                                        <item.icon size={20} />
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </nav>

                        {/* User Profile */}
                        <div className="p-4 border-t border-white/10">
                            <div className="flex items-center gap-3 mb-4 px-2">
                                <div className="w-8 h-8 rounded-full bg-industrial-orange/20 flex items-center justify-center text-industrial-orange overflow-hidden border border-white/10">
                                    {profile?.avatar_url ? (
                                        <img src={profile.avatar_url} alt="Profile" className="w-full h-full object-cover" />
                                    ) : (
                                        <HardHat size={16} />
                                    )}
                                </div>
                                <div className="text-sm">
                                    <p className="text-white font-medium truncate w-32">{profile?.full_name || 'Cargando...'}</p>
                                    <p className="text-xs text-gray-500 truncate w-32">{profile?.role || 'Admin'}</p>
                                </div>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                            >
                                <LogOut size={16} /> Cerrar Sesión
                            </button>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-x-hidden">
                    <div className="p-8">
                        {children}
                    </div>
                </main>

                {/* Mobile Overlay */}
                {isSidebarOpen && (
                    <div
                        className="fixed inset-0 bg-black/50 z-30 md:hidden"
                        onClick={() => setIsSidebarOpen(false)}
                    />
                )}
            </div>
        </AdminGuard>
    );
}
