"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, Edit, CheckCircle, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import Link from "next/link";

interface Project {
    id: string;
    name: string;
    client_email: string;
    progress: number;
    status: string;
    location: string;
}

export default function AdminProjectsPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('projects')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) console.error("Error fetching projects:", error);
        else setProjects(data || []);
        setLoading(false);
    };

    const filteredProjects = projects.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.client_email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen bg-obsidian">
                <Loader2 className="w-10 h-10 text-industrial-orange animate-spin" />
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">Gestión Manifold</h1>
                    <p className="text-gray-400">Control de Proyectos y Portal de Clientes.</p>
                </div>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                    <Input
                        placeholder="Buscar proyecto o cliente..."
                        className="pl-10 bg-surface border-white/10 text-white w-64"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="bg-surface border border-white/10 rounded-xl overflow-hidden">
                <Table>
                    <TableHeader className="bg-white/5">
                        <TableRow className="border-white/10 hover:bg-transparent">
                            <TableHead className="text-gray-300">Proyecto</TableHead>
                            <TableHead className="text-gray-300">Cliente</TableHead>
                            <TableHead className="text-gray-300">Ubicación</TableHead>
                            <TableHead className="text-gray-300">Avance Real</TableHead>
                            <TableHead className="text-gray-300">Estado</TableHead>
                            <TableHead className="text-gray-300 text-right">Acciones</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredProjects.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                                    No se encontraron proyectos.
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredProjects.map((project) => (
                                <TableRow key={project.id} className="border-white/5 hover:bg-white/5">
                                    <TableCell className="font-medium text-white">
                                        {project.name}
                                        <span className="block text-xs text-gray-500 font-mono mt-0.5">{project.id}</span>
                                    </TableCell>
                                    <TableCell className="text-gray-400">
                                        {project.client_email || "Sin asignar"}
                                    </TableCell>
                                    <TableCell className="text-gray-400">
                                        {project.location}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className="w-24 bg-gray-700 h-2 rounded-full overflow-hidden">
                                                <div
                                                    className="bg-industrial-orange h-full"
                                                    style={{ width: `${project.progress}%` }}
                                                />
                                            </div>
                                            <span className="text-sm font-bold text-white">{project.progress}%</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge className={`
                                            ${project.status === 'in_progress' ? 'bg-blue-600 text-white' :
                                                project.status === 'completed' ? 'bg-green-600 text-white' :
                                                    'bg-gray-600'}
                                        `}>
                                            {project.status === 'in_progress' ? 'EN EJECUCIÓN' :
                                                project.status === 'completed' ? 'TERMINADO' : project.status.toUpperCase()}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Link href={`/admin/proyectos/${project.id}`}>
                                            <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                                                <Edit className="w-4 h-4 mr-2" /> Gestionar
                                            </Button>
                                        </Link>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
