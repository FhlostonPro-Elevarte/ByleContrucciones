"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { TrendingUp, AlertTriangle, FileText, Download, Briefcase, Plus, Activity, PieChart } from "lucide-react";

interface FinanceMetric {
    kpi_key: string;
    value: number;
    trend: number;
}

interface ProjectStatus {
    id: string;
    name: string;
    category: string;
    progress: number;
    deadline: string;
}

export default function FinanceDashboardPage() {
    const [loading, setLoading] = useState(true);
    const [metrics, setMetrics] = useState<any>({});
    const [projects, setProjects] = useState<ProjectStatus[]>([]);

    useEffect(() => {
        const loadData = async () => {
            // Mock fetching real data from Supabase (or use the data we can assume exists)
            // For now, we'll hardcode the structure to match the Design (Image 1 & 3) 
            // but pulling from the 'projects' table for the list.
            const { data: projectsData } = await supabase.from('projects').select('*');

            // Transform project data
            const transformedProjects = projectsData?.map(p => ({
                id: p.id,
                name: p.name,
                category: p.category,
                progress: p.progress,
                deadline: 'Nov 2026' // Mock deadline for now
            })) || [];

            setProjects(transformedProjects);
            setLoading(false);
        };
        loadData();
    }, []);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">Resumen Operativo & Financiero</h1>
                    <p className="text-gray-400">Visión general del estado de la empresa al fecha actual.</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" className="text-white border-white/20 hover:bg-white/10 gap-2">
                        <Download className="w-4 h-4" /> Exportar Reporte
                    </Button>
                    <Button variant="default" className="bg-industrial-orange hover:bg-industrial-orange/90 text-white gap-2">
                        <Plus className="w-4 h-4" /> Nuevo Proyecto
                    </Button>
                </div>
            </div>

            {/* KPI Row (Burn Rate, Alerts, etc.) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Burn Rate */}
                <div className="bg-surface border border-white/10 p-6 rounded-xl hover:border-industrial-orange/50 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-red-500/10 rounded-lg text-red-500">
                            <Activity className="w-6 h-6" />
                        </div>
                        <span className="text-xs text-gray-500">Monthly Burn Rate</span>
                    </div>
                    <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-3xl font-bold text-white">$14.2M</span>
                        <span className="text-xs text-red-500 font-bold">↑ 12%</span>
                    </div>
                    <div className="w-full bg-gray-800 h-1.5 rounded-full mt-2 overflow-hidden">
                        <div className="bg-red-500 h-full w-[65%]" />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">vs. mes anterior ($12.6M)</p>
                </div>

                {/* Inventory Alerts */}
                <div className="bg-surface border border-white/10 p-6 rounded-xl hover:border-yellow-500/50 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-yellow-500/10 rounded-lg text-yellow-500">
                            <AlertTriangle className="w-6 h-6" />
                        </div>
                        <span className="text-xs text-gray-500">Inventario</span>
                    </div>
                    <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-3xl font-bold text-white">3</span>
                        <span className="text-xs text-yellow-500 font-bold">Críticos</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">Cemento, Fierro 12mm, Yeso</p>
                    <Button variant="ghost" className="w-full mt-2 h-6 text-xs text-yellow-500 hover:text-yellow-400 p-0 justify-start">Ver inventario →</Button>
                </div>

                {/* Budget Executed */}
                <div className="bg-surface border border-white/10 p-6 rounded-xl hover:border-blue-500/50 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                            <PieChart className="w-6 h-6" />
                        </div>
                        <span className="text-xs text-gray-500">Presupuesto Ejecutado</span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">78%</div>
                    <div className="w-full bg-gray-800 h-1.5 rounded-full mt-2 overflow-hidden">
                        <div className="bg-blue-500 h-full w-[78%]" />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">En cronograma (Semana 12/16)</p>
                </div>

                {/* Quick Actions / Active Projects Stat */}
                <div className="bg-surface border border-white/10 p-6 rounded-xl hover:border-white/20 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-industrial-orange/10 rounded-lg text-industrial-orange">
                            <Briefcase className="w-6 h-6" />
                        </div>
                        <span className="text-xs text-green-500">+2 este mes</span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{projects.length}</div>
                    <p className="text-sm text-gray-500">Proyectos Activos</p>
                    <div className="flex gap-2 mt-4">
                        <Button variant="outline" className="flex-1 text-xs h-8 border-white/10 hover:bg-white/5">Ver Todos</Button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content: Emblematic Projects Status */}
                <div className="lg:col-span-2 bg-surface border border-white/10 rounded-xl p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-white">Estado de Obras Emblemáticas</h3>
                        <Button variant="ghost" className="text-industrial-orange hover:text-white text-sm">Ver todas</Button>
                    </div>

                    <div className="space-y-8">
                        {projects.slice(0, 3).map((project) => (
                            <div key={project.id}>
                                <div className="flex justify-between items-end mb-2">
                                    <div>
                                        <h4 className="font-semibold text-white">{project.name}</h4>
                                        <p className="text-xs text-gray-500">{project.category}</p>
                                    </div>
                                    <span className="font-bold text-white">{project.progress}%</span>
                                </div>
                                <div className="w-full bg-gray-800 h-3 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${project.progress > 80 ? 'bg-industrial-orange' :
                                                project.progress > 50 ? 'bg-blue-500' : 'bg-yellow-500'
                                            }`}
                                        style={{ width: `${project.progress}%` }}
                                    />
                                </div>
                                <div className="flex justify-end mt-1">
                                    <span className="text-xs text-gray-600">Entrega: {project.deadline}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sidebar: Recent Documentation */}
                <div className="bg-surface border border-white/10 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-white mb-6">Documentación Reciente</h3>
                    <div className="space-y-4">
                        {/* Static examples since we don't have the docs table fetched here yet, 
                            bu in a real implementation we would fetch 'project_documents' sorted by date */}
                        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group">
                            <div className="p-2 bg-red-500/10 rounded text-red-500">
                                <FileText className="w-5 h-5" />
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <p className="text-sm font-medium text-white truncate">Estado de Pago #03.pdf</p>
                                <p className="text-xs text-gray-500 truncate">Hospital Sótero del Río</p>
                            </div>
                            <span className="text-green-500 text-xs bg-green-500/10 px-2 py-1 rounded">Aprobado</span>
                        </div>

                        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group">
                            <div className="p-2 bg-blue-500/10 rounded text-blue-500">
                                <FileText className="w-5 h-5" />
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <p className="text-sm font-medium text-white truncate">RDI-014-Estructura.docx</p>
                                <p className="text-xs text-gray-500 truncate">Torre Las Condes</p>
                            </div>
                            <span className="text-yellow-500 text-xs bg-yellow-500/10 px-2 py-1 rounded">Pendiente</span>
                        </div>

                        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group">
                            <div className="p-2 bg-green-500/10 rounded text-green-500">
                                <FileText className="w-5 h-5" />
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <p className="text-sm font-medium text-white truncate">Presupuesto_V2_Final.xlsx</p>
                                <p className="text-xs text-gray-500 truncate">Centro Lo Espejo</p>
                            </div>
                            <span className="text-blue-500 text-xs bg-blue-500/10 px-2 py-1 rounded">Revisión</span>
                        </div>

                        <Button variant="ghost" className="w-full text-xs text-gray-400 mt-2">Ver todo el historial</Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
