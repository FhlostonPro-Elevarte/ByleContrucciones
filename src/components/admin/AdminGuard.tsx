"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation"; // Added usePathname
import { supabase } from "@/lib/supabase";

export function AdminGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [loading, setLoading] = useState(true);
    const [authorized, setAuthorized] = useState(false);

    useEffect(() => {
        const checkAccess = async () => {
            const { data: { session } } = await supabase.auth.getSession();

            if (!session) {
                router.push("/portal-cliente"); // Login page
                return;
            }

            // Check Profile Role
            const { data: profile, error } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', session.user.id)
                .single();

            if (error || !profile) {
                console.warn("Access Denied: No profile found.");
                router.push("/portal-cliente");
                return;
            }

            // RBAC LOGIC
            // 1. Admin: Access All
            if (profile.role === 'admin') {
                setAuthorized(true);
            }
            // 2. Worker: Restricted Access
            else if (profile.role === 'worker') {
                // List of allowed routes for workers
                const allowedRoutes = ['/admin']; // Currently only dashboard

                // Check if current path starts with allowed routes (simple prefix check)
                // or strict equality if we want to be stricter.
                // However, /admin matches /admin/settings if we use startsWith.
                // We need strict check for restricted areas.

                // Allow /admin (Dashboard)
                if (pathname === '/admin') {
                    setAuthorized(true);
                } else {
                    // Start strict blacklist
                    const restrictedPaths = ['/admin/finanzas', '/admin/settings', '/admin/leads', '/admin/proyectos'];
                    // If pathname starts with any restricted path, Deny.
                    const isRestricted = restrictedPaths.some(path => pathname?.startsWith(path));

                    if (isRestricted) {
                        console.warn(`Access Denied: Worker tried to access ${pathname}`);
                        router.push("/admin"); // Kick back to safe zone
                        return;
                    } else {
                        // Potentially allow other sub-routes if we add them later (e.g. /admin/my-assignments)
                        setAuthorized(true);
                    }
                }
            }
            // 3. Client or Other: Kick out
            else {
                console.warn(`Access Denied: Role ${profile.role} is not authorized for Admin Area.`);
                router.push("/portal-cliente/dashboard");
                return;
            }

            setLoading(false);
        };

        checkAccess();
    }, [router, pathname]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen bg-obsidian">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-industrial-orange"></div>
            </div>
        );
    }

    if (!authorized) {
        return null;
    }

    return <>{children}</>;
}
