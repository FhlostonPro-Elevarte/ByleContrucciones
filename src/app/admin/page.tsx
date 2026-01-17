"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, HardHat, AlertTriangle, CheckCircle, Search, MapPin, MoreHorizontal, ArrowRight, Plus, Briefcase, Phone, Mail, FileText, User } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

interface Worker {
    id: string;
    first_name: string;
    last_name: string;
    rut: string;
    email: string;
    phone: string;
    specialty: string; // Cargo
    role: string;
    status: string;
    project_id: string;
    projects?: { name: string };
    compliance_status: string;
}

interface DashboardMetrics {
    total_active_workers: number;
    active_projects_count: number;
    global_compliance: number;
    total_incidents: number;
}

export default function AdminWorkforcePage() {
    const [loading, setLoading] = useState(true);
    const [workers, setWorkers] = useState<Worker[]>([]);
    const [metrics, setMetrics] = useState<DashboardMetrics>({
        total_active_workers: 0,
        active_projects_count: 0,
        global_compliance: 0,
        total_incidents: 0
    });

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newWorker, setNewWorker] = useState({
        first_name: "",
        last_name: "",
        rut: "",
        email: "",
        phone: "",
        specialty: "Obrero",
        role: "worker"
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [
                { data: employeesData },
                { count: projectsCount },
                { count: incidentsCount }
            ] = await Promise.all([
                supabase.from('employees').select('*, projects(name)'),
                supabase.from('projects').select('*', { count: 'exact', head: true }).eq('status', 'in_progress'),
                supabase.from('incidents').select('*', { count: 'exact', head: true }).eq('status', 'open')
            ]);

            setWorkers(employeesData || []);

            const activeWorkers = employeesData?.filter(e => e.status === 'active') || [];

            // Compliance Mock Calc
            const compliantCount = activeWorkers.filter(e => e.compliance_status === 'ok').length;
            const complianceRate = activeWorkers.length > 0 ? Math.round((compliantCount / activeWorkers.length) * 100) : 100;

            setMetrics({
                total_active_workers: activeWorkers.length,
                active_projects_count: projectsCount || 0,
                global_compliance: complianceRate,
                total_incidents: incidentsCount || 0
            });

        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddWorker = async () => {
        if (!newWorker.first_name || !newWorker.rut) {
            alert("Nombre y RUT son obligatorios.");
            return;
        }

        const { error } = await supabase.from('employees').insert({
            first_name: newWorker.first_name,
            last_name: newWorker.last_name,
            rut: newWorker.rut,
            email: newWorker.email,
            phone: newWorker.phone,
            specialty: newWorker.specialty,
            role: newWorker.role, // This is 'worker' role for now
            status: 'active',
            compliance_status: 'ok'
        });

        if (error) {
            alert("Error al crear trabajador: " + error.message);
        } else {
            alert("Trabajador añadido correctamente.");
            setIsModalOpen(false);
            setNewWorker({
                first_name: "", last_name: "", rut: "", email: "", phone: "", specialty: "Obrero", role: "worker"
            });
            fetchData();
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="animate-spin text-industrial-orange w-8 h-8" />
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">Gestión de Fuerza Laboral</h1>
                    <p className="text-gray-400">Control de trabajadores, roles y asignaciones.</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)} className="bg-industrial-orange hover:bg-orange-600 text-white">
                    <Plus className="w-4 h-4 mr-2" /> Añadir Trabajador
                </Button>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-surface border border-white/10 p-6 rounded-xl">
                    <div className="flex items-center gap-3 mb-2">
                        <Users className="text-industrial-orange w-5 h-5" />
                        <span className="text-sm text-gray-400">Activos</span>
                    </div>
                    <div className="text-3xl font-bold text-white">{metrics.total_active_workers}</div>
                </div>
                <div className="bg-surface border border-white/10 p-6 rounded-xl">
                    <div className="flex items-center gap-3 mb-2">
                        <HardHat className="text-blue-500 w-5 h-5" />
                        <span className="text-sm text-gray-400">Obras</span>
                    </div>
                    <div className="text-3xl font-bold text-white">{metrics.active_projects_count}</div>
                </div>
                <div className="bg-surface border border-white/10 p-6 rounded-xl">
                    <div className="flex items-center gap-3 mb-2">
                        <CheckCircle className="text-green-500 w-5 h-5" />
                        <span className="text-sm text-gray-400">Compliance</span>
                    </div>
                    <div className="text-3xl font-bold text-white">{metrics.global_compliance}%</div>
                </div>
                <Link href="/admin/settings" className="bg-surface border border-white/10 p-6 rounded-xl hover:border-industrial-orange/50 transition-colors group cursor-pointer">
                    <div className="flex items-center gap-3 mb-2">
                        <User className="text-industrial-orange w-5 h-5 group-hover:scale-110 transition-transform" />
                        <span className="text-sm text-gray-400 group-hover:text-white transition-colors">Clientes Nuevos</span>
                    </div>
                    <div className="text-3xl font-bold text-white flex items-end gap-2">
                        {/* Placeholder for now, or could fetch real count */}
                        <span>Rev.</span>
                        <span className="text-xs text-industrial-orange font-normal mb-1">Ver en Configuración →</span>
                    </div>
                </Link>
            </div>

            {/* WORKERS TABLE */}
            <div className="bg-surface border border-white/10 rounded-xl overflow-hidden">
                <div className="p-6 border-b border-white/10 flex flex-col md:flex-row justify-between gap-4">
                    <h3 className="text-xl font-bold text-white">Nómina de Trabajadores</h3>
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                        <Input placeholder="Buscar por nombre o RUT..." className="pl-10 bg-obsidian border-white/10 text-white" />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white/5 text-gray-400 text-xs uppercase tracking-wider border-b border-white/10">
                                <th className="p-4">Trabajador</th>
                                <th className="p-4">RUT</th>
                                <th className="p-4">Cargo / Email</th>
                                <th className="p-4">Obra Actual</th>
                                <th className="p-4">Estado</th>
                                <th className="p-4 text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {workers.map((worker) => (
                                <tr key={worker.id} className="border-b border-white/5 hover:bg-white/5 transition-colors text-sm">
                                    <td className="p-4">
                                        <div className="font-bold text-white">{worker.first_name} {worker.last_name}</div>
                                        <div className="text-xs text-gray-500 flex items-center gap-1"><Phone className="w-3 h-3" /> {worker.phone || '-'}</div>
                                    </td>
                                    <td className="p-4 text-gray-300 font-mono">{worker.rut || '-'}</td>
                                    <td className="p-4">
                                        <Badge variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-500/20 mb-1 block w-fit">
                                            {worker.specialty || 'General'}
                                        </Badge>
                                        <div className="text-xs text-gray-500">{worker.email}</div>
                                    </td>
                                    <td className="p-4 text-gray-300">
                                        {worker.projects?.name || <span className="text-gray-600 italic">Sin asignar</span>}
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded text-xs font-bold ${worker.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                            {worker.status === 'active' ? 'Activo' : 'Inactivo'}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                                            <MoreHorizontal className="w-4 h-4" />
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                            {workers.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="p-8 text-center text-gray-500">No hay trabajadores registrados.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ADD WORKER MODAL */}
            {
                isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                        <div className="bg-surface border border-white/10 rounded-2xl w-full max-w-lg p-6 shadow-2xl animate-in zoom-in-95 duration-200">
                            <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                                <h2 className="text-2xl font-bold text-white">Nuevo Trabajador</h2>
                                <Button variant="ghost" onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white">✕</Button>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs text-gray-400">Nombres *</label>
                                    <Input
                                        value={newWorker.first_name}
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewWorker({ ...newWorker, first_name: e.target.value })}
                                        className="bg-obsidian border-white/10 text-white"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs text-gray-400">Apellidos</label>
                                    <Input
                                        value={newWorker.last_name}
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewWorker({ ...newWorker, last_name: e.target.value })}
                                        className="bg-obsidian border-white/10 text-white"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs text-gray-400">RUT (Con guión) *</label>
                                    <Input
                                        value={newWorker.rut}
                                        placeholder="12.345.678-9"
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewWorker({ ...newWorker, rut: e.target.value })}
                                        className="bg-obsidian border-white/10 text-white font-mono"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs text-gray-400">Cargo / Especialidad</label>
                                    <select
                                        value={newWorker.specialty}
                                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setNewWorker({ ...newWorker, specialty: e.target.value })}
                                        className="w-full h-10 rounded-md border border-white/10 bg-obsidian px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-industrial-orange"
                                    >
                                        <option value="Jefe de Terreno">Jefe de Terreno</option>
                                        <option value="Soldador">Soldador</option>
                                        <option value="Electricista">Electricista</option>
                                        <option value="Obrero">Obrero</option>
                                        <option value="Supervisor">Supervisor</option>
                                        <option value="Administrativo">Administrativo</option>
                                    </select>
                                </div>

                                <div className="space-y-2 col-span-2">
                                    <label className="text-xs text-gray-400">Email (Para acceso al sistema)</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                                        <Input
                                            value={newWorker.email}
                                            placeholder="trabajador@byl.cl"
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewWorker({ ...newWorker, email: e.target.value })}
                                            className="pl-10 bg-obsidian border-white/10 text-white"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2 col-span-2">
                                    <label className="text-xs text-gray-400">Teléfono</label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                                        <Input
                                            value={newWorker.phone}
                                            placeholder="+56 9 ..."
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewWorker({ ...newWorker, phone: e.target.value })}
                                            className="pl-10 bg-obsidian border-white/10 text-white"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 flex gap-3 justify-end">
                                <Button variant="ghost" onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white">Cancelar</Button>
                                <Button onClick={handleAddWorker} className="bg-industrial-orange text-white hover:bg-orange-600">
                                    Guardar Trabajador
                                </Button>
                            </div>
                        </div>
                    </div>
                )
            }
        </div >
    );
}

function Loader2({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </svg>
    )
}
