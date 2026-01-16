"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, Mail, MessageSquare, Phone, Calendar, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";

interface Lead {
    id: string;
    full_name: string;
    email: string;
    phone: string | null;
    message: string;
    status: 'new' | 'contacted' | 'qualified' | 'converted';
    source: 'web_form' | 'chatbot' | 'referral';
    created_at: string;
}

export default function LeadsPage() {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        fetchLeads();
    }, []);

    const fetchLeads = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('leads')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) console.error("Error fetching leads:", error);
        else setLeads(data || []);
        setLoading(false);
    };

    const handleStatusUpdate = async (id: string, newStatus: string) => {
        const { error } = await supabase
            .from('leads')
            .update({ status: newStatus })
            .eq('id', id);

        if (!error) {
            fetchLeads(); // Refresh
        }
    };

    const filteredLeads = leads.filter(lead =>
        lead.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email?.toLowerCase().includes(searchTerm.toLowerCase())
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
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">Prospectos (CRM)</h1>
                    <p className="text-gray-400">Gestión de contactos provenientes de Web y Chatbot.</p>
                </div>
                <div className="flex gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                        <Input
                            placeholder="Buscar contacto..."
                            className="pl-10 bg-surface border-white/10 text-white w-64"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Leads Table */}
            <div className="bg-surface border border-white/10 rounded-xl overflow-hidden">
                <Table>
                    <TableHeader className="bg-white/5">
                        <TableRow className="border-white/10 hover:bg-transparent">
                            <TableHead className="text-gray-300">Fecha</TableHead>
                            <TableHead className="text-gray-300">Nombre / Email</TableHead>
                            <TableHead className="text-gray-300">Origen</TableHead>
                            <TableHead className="text-gray-300">Mensaje</TableHead>
                            <TableHead className="text-gray-300">Estado</TableHead>
                            <TableHead className="text-gray-300 text-right">Acciones</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredLeads.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                                    No hay leads registrados aún.
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredLeads.map((lead) => (
                                <TableRow key={lead.id} className="border-white/5 hover:bg-white/5">
                                    <TableCell className="text-gray-400 align-top">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4" />
                                            {new Date(lead.created_at).toLocaleDateString()}
                                            <span className="text-xs text-gray-600 block">{new Date(lead.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="align-top">
                                        <div className="font-medium text-white">{lead.full_name}</div>
                                        <div className="text-sm text-gray-400 flex items-center gap-1 mt-1">
                                            <Mail className="w-3 h-3" /> {lead.email}
                                        </div>
                                        {lead.phone && (
                                            <div className="text-sm text-gray-400 flex items-center gap-1 mt-1">
                                                <Phone className="w-3 h-3" /> {lead.phone}
                                            </div>
                                        )}
                                    </TableCell>
                                    <TableCell className="align-top">
                                        <Badge variant="outline" className={`
                                            ${lead.source === 'chatbot' ? 'border-purple-500 text-purple-400 bg-purple-500/10' :
                                                lead.source === 'referral' ? 'border-green-500 text-green-400 bg-green-500/10' :
                                                    'border-blue-500 text-blue-400 bg-blue-500/10'}
                                        `}>
                                            {lead.source === 'chatbot' ? <MessageSquare className="w-3 h-3 mr-1" /> : null}
                                            {lead.source.toUpperCase().replace('_', ' ')}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="max-w-md align-top">
                                        <div className="text-sm text-gray-300 whitespace-pre-wrap bg-black/20 p-2 rounded border border-white/5">
                                            {lead.message}
                                        </div>
                                    </TableCell>
                                    <TableCell className="align-top">
                                        <Badge className={`
                                            ${lead.status === 'new' ? 'bg-industrial-orange text-black font-bold' :
                                                lead.status === 'contacted' ? 'bg-blue-600 text-white' :
                                                    lead.status === 'qualified' ? 'bg-green-600 text-white' :
                                                        'bg-gray-600'}
                                        `}>
                                            {lead.status.toUpperCase()}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right align-top space-y-2">
                                        {lead.status === 'new' && (
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => handleStatusUpdate(lead.id, 'contacted')}
                                                className="w-full text-blue-400 border-blue-400/30 hover:bg-blue-400/10"
                                            >
                                                Marcar Contactado
                                            </Button>
                                        )}
                                        <a href={`mailto:${lead.email}?subject=Contacto ByL Construcciones&body=Estimado ${lead.full_name}, recibimos su solicitud...`} target="_blank">
                                            <Button size="sm" variant="ghost" className="w-full text-gray-400 hover:text-white">
                                                <Mail className="w-4 h-4 mr-2" /> Responder
                                            </Button>
                                        </a>
                                        {lead.phone && (
                                            <a href={`https://wa.me/${lead.phone.replace(/\D/g, '')}`} target="_blank">
                                                <Button size="sm" variant="ghost" className="w-full text-green-400 hover:text-green-300 hover:bg-green-500/10">
                                                    <MessageSquare className="w-4 h-4 mr-2" /> WhatsApp
                                                </Button>
                                            </a>
                                        )}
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
