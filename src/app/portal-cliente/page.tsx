"use client";

import { useState, useEffect } from "react";
import { Loader2, Eye, EyeOff, Lock, Construction, UserPlus, LogIn, CheckCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";

export default function PortalClientePage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);

    // Modes
    const [isSignUp, setIsSignUp] = useState(false);
    const [isStaff, setIsStaff] = useState(false);

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const router = useRouter();

    // Check existing session
    useEffect(() => {
        const checkSession = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (session) {
                const userEmail = session.user.email?.toLowerCase();

                // Dynamic check for admin
                const { data: adminRecord } = await supabase
                    .from('admin_users')
                    .select('email')
                    .eq('email', userEmail)
                    .single();

                if (adminRecord) {
                    router.push("/admin");
                } else {
                    router.push("/portal-cliente/dashboard");
                }
            }
        }
        checkSession();
    }, [router]);

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        try {
            let error;
            let data;

            if (isSignUp) {
                // REGISTER FLOW
                console.log("Attempting sign up with:", email);
                const res = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        emailRedirectTo: `${window.location.origin}/portal-cliente/dashboard`,
                        data: {
                            role: 'client',
                        }
                    }
                });

                console.log("Supabase Sign Up Response:", res);

                error = res.error;
                data = res.data;

                if (!error && data.user) {
                    setMessage({
                        type: 'success',
                        text: '¡Cuenta creada con éxito! Revisa tu correo para confirmar tu cuenta antes de iniciar sesión.'
                    });
                    setIsSignUp(false);
                }

            } else {
                // LOGIN FLOW
                // 1. First, check if trying to enter through STAFF portal
                if (isStaff) {
                    const { data: adminCheck } = await supabase
                        .from('admin_users')
                        .select('email')
                        .eq('email', email.toLowerCase())
                        .single();

                    if (!adminCheck) {
                        throw new Error("Acceso denegado: Este correo no está autorizado como personal administrativo.");
                    }
                } else {
                    // 2. If entering through CLIENT portal, warn if they are admin
                    const { data: adminCheck } = await supabase
                        .from('admin_users')
                        .select('email')
                        .eq('email', email.toLowerCase())
                        .single();

                    if (adminCheck) {
                        throw new Error("Por favor, usa el Switch de 'Personal Autorizado' para acceder con esta cuenta.");
                    }
                }

                // 3. Attempt actual login
                const res = await supabase.auth.signInWithPassword({
                    email,
                    password
                });
                error = res.error;

                if (!error) {
                    const { data: adminRecord } = await supabase
                        .from('admin_users')
                        .select('email')
                        .eq('email', email.toLowerCase())
                        .single();

                    if (adminRecord) {
                        router.push("/admin");
                    } else {
                        router.push("/portal-cliente/dashboard");
                    }
                }
            }

            if (error) {
                if (error.message.includes("Invalid login credentials")) {
                    throw new Error("Credenciales incorrectas. Verifica tu correo y contraseña.");
                }
                if (error.message.includes("User already registered")) {
                    throw new Error("Este correo ya está registrado. Intenta iniciar sesión.");
                }
                throw error;
            }

        } catch (error: any) {
            setMessage({
                type: 'error',
                text: error.message || 'Ocurrió un error en el proceso.'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-obsidian flex flex-col relative overflow-hidden">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-industrial-orange/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-900/5 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />
                <div className="absolute inset-0 bg-[url('/assets/grid_pattern.svg')] opacity-[0.03]" />
            </div>

            <Navbar />

            {/* 
               CRITICAL FIX: 
               - pt-32 (128px) top padding to clear Navbar
               - justify-start to prevent vertical centering overlap on small screens
               - min-h-[calc(100vh_-_80px)] to ensure footer pushes down
            */}
            <div className="flex-1 flex flex-col items-center justify-start p-4 sm:p-8 relative z-10 pt-32 pb-12">

                {/* Spacer div for extra safety on very small screens if needed, usually pt-32 is enough but margin helps visual rhythm */}
                <div className="mt-8 w-full max-w-lg bg-surface/50 backdrop-blur-xl border border-white/10 p-8 sm:p-10 rounded-2xl shadow-2xl relative group">
                    {/* Glow Effect on Hover */}
                    <div className="absolute -inset-px bg-gradient-to-br from-white/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                    {/* Header */}
                    <div className="text-center mb-8 relative">
                        <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-xl mb-4 border border-white/5 shadow-inner">
                            <img src="/assets/LogoSINFONDO.png" alt="ByL Logo" className="h-12 w-auto opacity-90" />
                        </div>

                        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">
                            {isSignUp ? "Crear Nueva Cuenta" : "Portal de Acceso"}
                        </h1>
                        <p className="text-gray-400 text-sm">
                            {isSignUp
                                ? "Regístrate para monitorear tu proyecto en tiempo real."
                                : "Tu obra, tus documentos y tu avance, en un solo lugar."}
                        </p>
                    </div>

                    {/* Mode Toggle Tabs */}
                    {!isStaff && (
                        <div className="grid grid-cols-2 gap-2 p-1 bg-black/40 rounded-lg mb-8 border border-white/5">
                            <button
                                onClick={() => { setIsSignUp(false); setMessage(null); }}
                                className={`text-sm font-medium py-2 rounded-md transition-all ${!isSignUp
                                    ? "bg-industrial-orange text-white shadow-lg"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                                    }`}
                            >
                                Iniciar Sesión
                            </button>
                            <button
                                onClick={() => { setIsSignUp(true); setMessage(null); }}
                                className={`text-sm font-medium py-2 rounded-md transition-all ${isSignUp
                                    ? "bg-industrial-orange text-white shadow-lg"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                                    }`}
                            >
                                Crear Cuenta
                            </button>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleAuth} className="space-y-6 relative">

                        <div className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-300 ml-1 uppercase tracking-wider">Correo Corporativo</label>
                                <Input
                                    type="email"
                                    placeholder="nombre@empresa.com"
                                    className="bg-black/20 border-white/10 text-white placeholder:text-gray-600 focus-visible:ring-industrial-orange focus-visible:border-industrial-orange/50 h-12 transition-all"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-300 ml-1 uppercase tracking-wider">Contraseña</label>
                                <div className="relative">
                                    <Input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="••••••••"
                                        className="bg-black/20 border-white/10 text-white placeholder:text-gray-600 focus-visible:ring-industrial-orange focus-visible:border-industrial-orange/50 h-12 pr-10 transition-all font-mono"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        minLength={6}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors p-1"
                                    >
                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                                {isSignUp && <p className="text-[10px] text-gray-500 text-right pr-1">Mínimo 6 caracteres</p>}
                            </div>

                            {/* Remember Me Checkbox */}
                            {!isSignUp && (
                                <div className="flex items-center space-x-2 ml-1">
                                    <input
                                        type="checkbox"
                                        id="remember"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                        className="w-4 h-4 rounded border-gray-600 bg-black/20 text-industrial-orange focus:ring-industrial-orange focus:ring-offset-0 cursor-pointer accent-industrial-orange"
                                    />
                                    <label
                                        htmlFor="remember"
                                        className="text-sm text-gray-400 cursor-pointer hover:text-white transition-colors select-none"
                                    >
                                        Recordar mis datos
                                    </label>
                                </div>
                            )}

                        </div>

                        {message && (
                            <div className={`p-4 rounded-xl text-sm border flex items-start gap-3 animate-in fade-in slide-in-from-top-1 ${message.type === 'success'
                                ? 'bg-green-500/10 text-green-400 border-green-500/20'
                                : 'bg-red-500/10 text-red-400 border-red-500/20'
                                }`}>
                                {message.type === 'success' ? <CheckCircle className="w-5 h-5 shrink-0" /> : <Lock className="w-5 h-5 shrink-0" />}
                                <span className="leading-snug">{message.text}</span>
                            </div>
                        )}

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full h-12 text-base font-bold tracking-wide uppercase transition-all bg-industrial-orange hover:bg-industrial-orange/90 text-white shadow-lg hover:shadow-industrial-orange/20"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                                isSignUp ? (
                                    <span className="flex items-center gap-2"><UserPlus className="w-5 h-5" /> Registrarse</span>
                                ) : (
                                    <span className="flex items-center gap-2"><LogIn className="w-5 h-5" /> Ingresar</span>
                                )
                            )}
                        </Button>

                    </form>

                    {/* Footer / Toggle Staff */}
                    <div className="mt-8 pt-6 border-t border-white/5 flex justify-center">
                        <button
                            type="button"
                            onClick={() => { setIsStaff(!isStaff); setIsSignUp(false); setMessage(null); }}
                            className="group flex items-center gap-2 text-xs font-medium text-gray-500 hover:text-industrial-orange transition-colors py-2 px-3 rounded-md hover:bg-white/5"
                        >
                            {isStaff ? (
                                <>
                                    <UserPlus className="w-3 h-3" />
                                    Volver al Acceso de Clientes
                                </>
                            ) : (
                                <>
                                    <Construction className="w-3 h-3" />
                                    Acceso Restringido / Staff
                                </>
                            )}
                        </button>
                    </div>

                </div>
            </div>

            <Footer />
        </main>
    );
}
