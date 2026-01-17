"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowRight, User, Calendar, Clock, Download, FileText, CheckCircle, AlertCircle, Phone, MessageSquare, Bell, MoreHorizontal, LayoutDashboard, Flag, Image as ImageIcon, Activity, DollarSign, LogOut, Menu, X } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";

// --- Sub-Components ---
const HeroProgress = ({ value }: { value: number }) => (
    <div className="flex flex-col items-center justify-center py-8">
        <div className="relative w-56 h-56 flex items-center justify-center">
            <svg className="absolute w-full h-full transform -rotate-90">
                <circle cx="112" cy="112" r="90" stroke="#1f2937" strokeWidth="12" fill="transparent" />
                <circle
                    cx="112" cy="112" r="90"
                    stroke="#f97316" strokeWidth="12" fill="transparent"
                    strokeDasharray={2 * Math.PI * 90}
                    strokeDashoffset={2 * Math.PI * 90 * (1 - value / 100)}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                />
            </svg>
            <div className="text-center">
                <span className="text-5xl font-bold text-white block tracking-tighter">{value}%</span>
                <span className="text-[10px] text-gray-400 tracking-[0.2em] uppercase mt-1 font-medium">Progreso</span>
            </div>
        </div>
    </div>
);

const TimelineCard = ({ task, isLast, index }: any) => {
    const getBorderColor = () => {
        if (task.status === 'completed') return 'border-industrial-orange';
        if (task.status === 'in_progress') return 'border-industrial-orange';
        return 'border-gray-700';
    };

    return (
        <div className="flex gap-4 relative group">
            {!isLast && <div className="absolute left-[15px] top-8 bottom-0 w-[2px] bg-gray-800 group-hover:bg-gray-700 transition-colors" />}

            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 shrink-0 z-10 bg-[#0a0a0a] ${getBorderColor()} ${task.status === 'completed' ? 'bg-industrial-orange text-black' : 'text-gray-500'}`}>
                {task.status === 'completed' ? <CheckCircle className="w-4 h-4" /> : task.status === 'in_progress' ? <Loader2 className="w-4 h-4 animate-spin text-industrial-orange" /> : <div className="w-1.5 h-1.5 rounded-full bg-gray-600" />}
            </div>

            <div className={`flex-1 mb-6 bg-[#0F0F0F] border border-white/5 rounded-xl p-4 hover:border-white/10 transition-colors ${task.status === 'pending' ? 'opacity-60' : 'opacity-100'}`}>
                <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-white text-sm">Fase {index + 1}: {task.name}</h4>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded uppercase font-bold tracking-wider ${task.status === 'completed' ? 'bg-industrial-orange/20 text-industrial-orange' : 'bg-gray-800 text-gray-500'}`}>
                        {task.status === 'completed' ? 'Listo' : task.status === 'in_progress' ? 'En Curso' : 'Pendiente'}
                    </span>
                </div>
                <p className="text-gray-400 text-xs mb-3">{task.description || "Hito de construcción programado."}</p>
                <div className="flex gap-4 text-[10px] text-gray-500 border-t border-white/5 pt-2">
                    {task.start_date && <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(task.start_date).toLocaleDateString()}</span>}
                    {task.end_date && <span className="flex items-center gap-1"><Flag className="w-3 h-3" /> {new Date(task.end_date).toLocaleDateString()}</span>}
                </div>
            </div>
        </div>
    );
};

const KPICard = ({ title, value, subtext, icon: Icon }: any) => (
    <div className="bg-[#0F0F0F] border border-white/5 p-4 rounded-xl flex items-start justify-between hover:border-industrial-orange/30 transition-all hover:bg-white/5">
        <div>
            <p className="text-[9px] text-gray-500 uppercase tracking-widest mb-1">{title}</p>
            <h3 className="text-lg font-bold text-white tracking-tight">{value}</h3>
            <p className="text-[9px] text-gray-400 mt-1">{subtext}</p>
        </div>
        <div className="p-1.5 bg-white/5 rounded-lg border border-white/5">
            <Icon className="w-4 h-4 text-gray-300" />
        </div>
    </div>
);

export default function ClientDashboardPage() {
    const [loading, setLoading] = useState(true);
    const [project, setProject] = useState<any>(null);
    const [tasks, setTasks] = useState<any[]>([]);
    const [assets, setAssets] = useState<any[]>([]);
    const [updates, setUpdates] = useState<any[]>([]);
    const [activeTab, setActiveTab] = useState('resumen');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Mobile toggle

    // --- LIGHTBOX STATE ---
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

    const openLightbox = (index: number) => {
        setCurrentPhotoIndex(index);
        setLightboxOpen(true);
    };

    const closeLightbox = () => setLightboxOpen(false);

    const nextPhoto = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        setCurrentPhotoIndex((prev) => (prev + 1) % projectPhotos.length);
    };

    const prevPhoto = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        setCurrentPhotoIndex((prev) => (prev - 1 + projectPhotos.length) % projectPhotos.length);
    };

    // Keyboard Navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!lightboxOpen) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') nextPhoto();
            if (e.key === 'ArrowLeft') prevPhoto();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [lightboxOpen]);

    useEffect(() => {
        const verifyUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) return;
            const { data: pData } = await supabase.from('projects').select('*').eq('client_email', session.user.email).single();
            if (pData) {
                setProject(pData);
                const { data: t } = await supabase.from('project_tasks').select('*').eq('project_id', pData.id).order('created_at', { ascending: true });
                setTasks(t || []);
                const { data: a } = await supabase.from('project_assets').select('*').eq('project_id', pData.id).eq('visible_to_client', true).order('uploaded_at', { ascending: false });
                setAssets(a || []);
                const { data: u } = await supabase.from('project_updates').select('*').eq('project_id', pData.id).order('created_at', { ascending: false }).limit(5);
                setUpdates(u || []);
            }
            setLoading(false);
        };
        verifyUser();
    }, []);

    // --- LOGOUT LOGIC --- 
    const handleLogout = async () => {
        await supabase.auth.signOut();
        window.location.href = "/portal-cliente";
    };

    if (loading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white"><Loader2 className="animate-spin" /></div>;

    // --- DEMO / UNASSIGNED MODE ---
    // If no project is found, we use this "Demo Project" to render the UI
    const EffectiveProject = project || {
        name: "Proyecto Pendiente de Asignación",
        client_email: "nuevo_usuario",
        status: "pending_assignment",
        deadline: new Date(new Date().setDate(new Date().getDate() + 30)).toISOString(), // Mock 30 days
        budget_total: 0,
        budget_executed: 0,
        progress: 0,
        manager_name: "Por Asignar",
        manager_photo_url: null
    };

    const isDemo = !project;

    // Use Demo Tasks/Assets if demo
    const displayTasks = isDemo ? [
        { id: 'd1', name: "Asignación de Obra", status: 'in_progress', description: "Esperando asignación por parte de administración.", start_date: new Date().toISOString() },
        { id: 'd2', name: "Inicio de Faena", status: 'pending', description: "Programado una vez se confirme el proyecto." }
    ] : tasks;

    const displayAssets = isDemo ? [] : assets;
    const displayUpdates = isDemo ? [{ id: 'u1', title: 'Cuenta Creada', description: 'Bienvenido a ByL. Tu panel se activará pronto.', created_at: new Date().toISOString(), update_type: 'milestone' }] : updates;

    // Helper to switch context variables
    const currentProject = EffectiveProject;
    const currentTasks = displayTasks;
    const currentAssets = displayAssets;
    const currentUpdates = displayUpdates;


    // Re-map internal logic to use 'currentProject' instead of 'project'
    const nextMilestone = currentTasks.find((t: any) => t.status === 'pending') || { name: "Finalizado", start_date: null };
    const daysToDeadline = currentProject.deadline ? Math.ceil((new Date(currentProject.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) : 0;
    const projectPhotos = currentAssets.filter((a: any) => a.asset_type === 'photo');

    const navItems = [
        { id: 'resumen', label: 'Resumen', icon: LayoutDashboard },
        { id: 'cronograma', label: 'Cronograma', icon: Calendar },
        { id: 'presupuesto', label: 'Presupuesto', icon: DollarSign },
        { id: 'documentos', label: 'Documentos', icon: FileText },
    ];



    return (
        <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-industrial-orange/30 flex flex-col">
            <Navbar />

            <div className="flex-1 pt-24 pb-12 px-4 md:px-8">

                {/* --- BOXED CONTAINER --- */}
                <div className="max-w-7xl mx-auto bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden shadow-2xl shadow-black/50 min-h-[800px] flex flex-col md:flex-row relative">

                    {/* MOBILE TOGGLE HEADER */}
                    <div className="md:hidden border-b border-white/5 p-4 flex justify-between items-center bg-[#0F0F0F]">
                        <span className="font-bold text-white tracking-widest uppercase text-sm">Menú Dashboard</span>
                        <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                            {isSidebarOpen ? <X /> : <Menu />}
                        </Button>
                    </div>

                    {/* SIDEBAR (Responsive) */}
                    <aside className={`md:w-64 bg-[#0F0F0F]/80 backdrop-blur border-r border-white/5 flex flex-col transition-all duration-300 absolute md:relative z-20 h-full w-64 ${isSidebarOpen ? 'left-0' : '-left-64 md:left-0'}`}>
                        <div className="p-8 border-b border-white/5">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-industrial-orange to-red-600 rounded-lg flex items-center justify-center shadow-lg shadow-orange-900/40">
                                    <span className="font-bold text-black text-lg">P</span>
                                </div>
                                <div>
                                    <h2 className="text-white font-bold leading-none text-sm">{currentProject.name.split(' ').slice(0, 2).join(' ')}</h2>
                                    <p className="text-[9px] text-gray-500 mt-1 uppercase tracking-wider">Portal Cliente</p>
                                </div>
                            </div>
                        </div>

                        <nav className="flex-1 p-4 space-y-1">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false); }}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group relative overflow-hidden ${activeTab === item.id
                                        ? 'bg-white/5 text-white'
                                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                        }`}
                                >
                                    {activeTab === item.id && <div className="absolute left-0 top-0 bottom-0 w-1 bg-industrial-orange shadow-[0_0_10px_2px_rgba(249,115,22,0.5)]" />}
                                    <item.icon className={`w-4 h-4 ${activeTab === item.id ? 'text-industrial-orange' : 'text-gray-500 group-hover:text-white'}`} />
                                    {item.label}
                                </button>
                            ))}
                        </nav>

                        {/* User Profile & Logout */}
                        <div className="p-6 border-t border-white/5">
                            <div className="flex items-center gap-3 bg-black/20 p-3 rounded-xl border border-white/5 backdrop-blur-sm mb-3">
                                <img src={`https://ui-avatars.com/api/?name=${currentProject.client_email}&background=random`} alt="User" className="w-8 h-8 rounded-full ring-2 ring-black" />
                                <div className="overflow-hidden">
                                    <p className="text-xs font-bold text-white truncate">{currentProject.client_email.split('@')[0]}</p>
                                    <p className="text-[9px] text-gray-500 truncate">{isDemo ? 'Pendiente' : 'Sesión Activa'}</p>
                                </div>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                            >
                                <LogOut className="w-4 h-4" /> Cerrar Sesión
                            </button>
                        </div>
                    </aside>

                    {/* MAIN CONTENT AREA */}
                    <main className="flex-1 bg-gradient-to-br from-[#0a0a0a] to-[#050505] relative overflow-y-auto h-full scrollbar-hide">
                        {/* Content Header */}
                        <div className="border-b border-white/5 px-8 py-6 flex flex-col md:flex-row md:justify-between md:items-center gap-4 sticky top-0 bg-[#0a0a0a]/80 backdrop-blur z-10">
                            <div>
                                <h1 className="text-2xl font-bold text-white capitalize flex items-center gap-2">
                                    {activeTab}
                                    <span className="text-gray-600 text-lg font-normal">/ {currentProject.name}</span>
                                </h1>
                            </div>
                            <Badge variant="outline" className={`border-0 bg-white/5 ${currentProject.status === 'in_progress' ? 'text-green-400' : 'text-gray-400'}`}>
                                {currentProject.status === 'in_progress' ? '● En Ejecución' : currentProject.status === 'pending_assignment' ? '● Pendiente' : '● Detenido'}
                            </Badge>
                        </div>

                        <div className="p-8 space-y-8">
                            {/* VIEW: RESUMEN */}
                            {activeTab === 'resumen' && (
                                <div className="grid lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                                    <div className="lg:col-span-2 space-y-6">
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                            <KPICard title="Estado" value="En Curso" icon={Activity} subtext="100% Operativo" />
                                            <KPICard title="Hito Actual" value={nextMilestone.name} icon={Flag} subtext="Fase Activa" />
                                            <KPICard title="Entrega" value={`${daysToDeadline} Días`} icon={Clock} subtext="Fecha Límite" />
                                        </div>

                                        <div className="bg-[#0F0F0F] border border-white/5 rounded-2xl p-6">
                                            <div className="flex justify-between items-center mb-6">
                                                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                                                    <ImageIcon className="w-4 h-4 text-industrial-orange" /> Galería Reciente
                                                </h3>
                                                <button onClick={() => setActiveTab('documentos')} className="text-[10px] uppercase font-bold text-industrial-orange hover:underline tracking-wider">Ver Todo</button>
                                            </div>
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                                {projectPhotos.slice(0, 4).map((photo, index) => (
                                                    <div key={photo.id} onClick={() => openLightbox(index)} className="aspect-square bg-gray-900 rounded-lg overflow-hidden border border-white/5 relative group cursor-pointer">
                                                        <img src={photo.file_url} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt={photo.title} />
                                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                            <ImageIcon className="text-white w-5 h-5" />
                                                        </div>
                                                    </div>
                                                ))}
                                                {projectPhotos.length === 0 && <p className="text-xs text-gray-500 col-span-4 text-center py-6 bg-white/5 rounded-lg border border-dashed border-white/5">Sin fotos disponibles.</p>}
                                            </div>
                                        </div>

                                        <div className="bg-[#0F0F0F] border border-white/5 rounded-2xl p-6">
                                            <h3 className="font-bold text-white mb-4 text-sm">Bitácora de Proyecto</h3>
                                            <div className="space-y-4">
                                                {currentUpdates.length > 0 ? currentUpdates.map((u: any) => (
                                                    <div key={u.id} className="flex gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                                                        <div className={`w-1.5 h-1.5 mt-2 rounded-full shrink-0 ${u.update_type === 'milestone' ? 'bg-industrial-orange' : 'bg-blue-500'}`} />
                                                        <div>
                                                            <p className="text-sm font-medium text-white">{u.title}</p>
                                                            <p className="text-xs text-gray-400 mt-0.5">{u.description}</p>
                                                            <p className="text-[9px] text-gray-600 mt-2">{new Date(u.created_at).toLocaleDateString()}</p>
                                                        </div>
                                                    </div>
                                                )) : <p className="text-xs text-gray-500">Sin actividad reciente.</p>}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="bg-[#0F0F0F]/50 border border-white/5 rounded-2xl p-8 flex flex-col items-center justify-center relative overflow-hidden">
                                            <div className="absolute inset-0 bg-gradient-to-b from-industrial-orange/5 to-transparent pointer-events-none" />
                                            {isDemo && <div className="absolute inset-0 flex items-center justify-center bg-black/60 z-10 p-4 text-center">
                                                <p className="text-xs text-gray-400">Progreso no disponible hasta asignación de obra.</p>
                                            </div>}
                                            <HeroProgress value={currentProject.progress || 0} />
                                        </div>

                                        <div className="bg-[#0F0F0F] border border-white/5 rounded-2xl p-6">
                                            <div className="flex items-center gap-4 mb-6">
                                                <div className="relative">
                                                    <img src={currentProject.manager_photo_url || "https://ui-avatars.com/api/?name=Admin&background=random"} className="w-12 h-12 rounded-full border border-white/10" />
                                                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#0F0F0F] rounded-full" />
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-bold text-white">{currentProject.manager_name || "Administración"}</h4>
                                                    <p className="text-xs text-gray-500">Jefe de Proyecto</p>
                                                </div>
                                            </div>
                                            <Button variant="outline" className="w-full border-white/10 text-white hover:bg-white/5 text-xs h-9">
                                                <Phone className="w-3 h-3 mr-2" /> Contactar Whatsapp
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* VIEW: CRONOGRAMA */}
                            {activeTab === 'cronograma' && (
                                <div className="max-w-3xl animate-in fade-in duration-500">
                                    <div className="bg-[#0F0F0F] border border-white/5 rounded-2xl p-8 min-h-[500px]">
                                        <h3 className="text-lg font-bold text-white mb-6 pl-2 border-l-2 border-industrial-orange">Línea de Tiempo</h3>
                                        <div className="space-y-2">
                                            {currentTasks.map((task: any, idx: number) => (
                                                <TimelineCard key={task.id} task={task} index={idx} isLast={idx === currentTasks.length - 1} />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* VIEW: PRESUPUESTO */}
                            {activeTab === 'presupuesto' && (
                                <div className="grid md:grid-cols-2 gap-8 animate-in fade-in duration-500">
                                    <div className="bg-[#0F0F0F] border border-white/5 rounded-2xl p-8 flex flex-col items-center justify-center">
                                        <div className="relative w-48 h-48 mb-6">
                                            <svg className="w-full h-full transform -rotate-90">
                                                <circle cx="96" cy="96" r="80" stroke="#1f2937" strokeWidth="12" fill="transparent" />
                                                <circle
                                                    cx="96" cy="96" r="80"
                                                    stroke="#f97316" strokeWidth="12" fill="transparent"
                                                    strokeDasharray={2 * Math.PI * 80}
                                                    strokeDashoffset={2 * Math.PI * 80 * (1 - (currentProject.budget_executed / (currentProject.budget_total || 1)))}
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                                <span className="text-3xl font-bold text-white">{Math.round((currentProject.budget_executed / (currentProject.budget_total || 1)) * 100)}%</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-8 text-center">
                                            <div>
                                                <p className="text-[9px] text-gray-500 uppercase tracking-widest mb-1">Total</p>
                                                <p className="text-lg font-mono text-white">${currentProject.budget_total?.toLocaleString()}</p>
                                            </div>
                                            <div>
                                                <p className="text-[9px] text-industrial-orange uppercase tracking-widest mb-1">Ejecutado</p>
                                                <p className="text-lg font-mono text-industrial-orange">${currentProject.budget_executed?.toLocaleString()}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-[#0F0F0F] border border-white/5 rounded-2xl p-6 h-fit">
                                        <h3 className="font-bold text-white mb-4 text-sm">Registro de Pagos</h3>
                                        <div className="space-y-3">
                                            {currentUpdates.filter((u: any) => u.update_type === 'payment').length > 0 ? currentUpdates.filter((u: any) => u.update_type === 'payment').map((u: any) => (
                                                <div key={u.id} className="flex gap-4 p-3 bg-black/20 rounded-lg border border-white/5">
                                                    <div className="p-1.5 bg-green-500/10 rounded-full h-fit"><DollarSign className="w-3 h-3 text-green-500" /></div>
                                                    <div>
                                                        <p className="font-bold text-white text-xs">{u.title}</p>
                                                        <p className="text-[10px] text-gray-400">{u.description}</p>
                                                        <span className="text-[9px] text-gray-600 block mt-1">{new Date(u.created_at).toLocaleDateString()}</span>
                                                    </div>
                                                </div>
                                            )) : <div className="text-center py-8 text-gray-500 text-xs">Sin registros de pagos.</div>}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* VIEW: DOCUMENTOS */}
                            {activeTab === 'documentos' && (
                                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 animate-in fade-in duration-500">
                                    {isDemo && <p className="col-span-2 text-xs text-gray-500">Documentación pendiente de proyecto.</p>}
                                    {currentAssets.map((asset: any) => {
                                        const isPhoto = asset.asset_type === 'photo';
                                        const photoIndex = isPhoto ? projectPhotos.findIndex(p => p.id === asset.id) : -1;

                                        return (
                                            <div
                                                key={asset.id}
                                                onClick={() => isPhoto ? openLightbox(photoIndex) : window.open(asset.file_url, '_blank')}
                                                className="bg-[#0F0F0F] border border-white/5 p-4 rounded-xl hover:border-industrial-orange/50 transition-colors group flex flex-col items-center text-center cursor-pointer relative overflow-hidden"
                                            >
                                                <div className="p-3 bg-black/40 rounded-full mb-3 group-hover:bg-industrial-orange/10 transition-colors">
                                                    {isPhoto ? <ImageIcon className="w-6 h-6 text-gray-400 group-hover:text-industrial-orange" /> : <FileText className="w-6 h-6 text-gray-400 group-hover:text-industrial-orange" />}
                                                </div>
                                                <h4 className="font-bold text-white text-xs truncate w-full">{asset.title}</h4>
                                                <p className="text-[9px] text-gray-500 mt-1">{new Date(asset.uploaded_at).toLocaleDateString()}</p>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </main>
                </div>
            </div>

            {/* --- LIGHTBOX OVERLAY --- */}
            {lightboxOpen && projectPhotos.length > 0 && (
                <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center animate-in fade-in duration-200" onClick={closeLightbox}>
                    {/* Controls */}
                    <button onClick={closeLightbox} className="absolute top-6 right-6 p-2 text-gray-400 hover:text-white bg-black/50 rounded-full transition-colors z-50">
                        <X className="w-8 h-8" />
                    </button>

                    <button onClick={prevPhoto} className="absolute left-6 p-4 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors z-50 hidden md:block">
                        <ArrowRight className="w-8 h-8 rotate-180" />
                    </button>

                    <button onClick={nextPhoto} className="absolute right-6 p-4 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors z-50 hidden md:block">
                        <ArrowRight className="w-8 h-8" />
                    </button>

                    {/* Main Image */}
                    <div className="relative max-w-7xl max-h-[90vh] w-full p-4 flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
                        <img
                            src={projectPhotos[currentPhotoIndex].file_url}
                            alt={projectPhotos[currentPhotoIndex].title}
                            className="max-h-[85vh] w-auto object-contain rounded-lg shadow-2xl"
                        />
                        <div className="mt-4 text-center">
                            <h3 className="text-white font-bold text-lg">{projectPhotos[currentPhotoIndex].title}</h3>
                            <p className="text-gray-500 text-sm">
                                {currentPhotoIndex + 1} / {projectPhotos.length}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
}
