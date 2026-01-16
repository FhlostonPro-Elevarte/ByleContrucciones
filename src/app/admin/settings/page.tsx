"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Save } from "lucide-react";

export default function AdminSettingsPage() {
    // State for Profile & Clients
    const [userProfile, setUserProfile] = useState<any>(null);
    const [clients, setClients] = useState<any[]>([]);
    const [uploadingAvatar, setUploadingAvatar] = useState(false);

    // Client Edit State
    const [editingClient, setEditingClient] = useState<any>(null);
    const [isClientModalOpen, setIsClientModalOpen] = useState(false);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchUserProfile();
        fetchClients();
        setLoading(false);
    }, []);

    const fetchUserProfile = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
            const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
            setUserProfile(data || { id: user.id, email: user.email, full_name: '', role: 'admin' });
        }
    };

    const fetchClients = async () => {
        const { data } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
        setClients(data || []);
    };

    // (Removed fetchConfig and handleSave as requested)

    const handleSaveProfile = async () => {
        if (!userProfile) return;
        setSaving(true);
        const { error } = await supabase.from('profiles').upsert({
            id: userProfile.id,
            email: userProfile.email,
            full_name: userProfile.full_name,
            role: userProfile.role,
            avatar_url: userProfile.avatar_url,
            phone: userProfile.phone
        });
        if (error) alert("Error al actualizar perfil");
        else alert("Perfil actualizado correctamente");
        setSaving(false);
    };

    const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0 || !userProfile) return;
        const file = e.target.files[0];
        const filePath = `avatars/${userProfile.id}_${Date.now()}`;
        setUploadingAvatar(true);
        const { error } = await supabase.storage.from('project-assets').upload(filePath, file);
        if (error) { alert("Error subiendo avatar: " + error.message); setUploadingAvatar(false); return; }

        const { data: { publicUrl } } = supabase.storage.from('project-assets').getPublicUrl(filePath);
        setUserProfile({ ...userProfile, avatar_url: publicUrl });
        setUploadingAvatar(false);
    };

    const handleSaveClient = async () => {
        if (!editingClient) return;
        const { error } = await supabase.from('profiles').update({
            full_name: editingClient.full_name,
            phone: editingClient.phone,
            role: editingClient.role
        }).eq('id', editingClient.id);

        if (error) alert("Error actualizando cliente");
        else {
            alert("Cliente actualizado");
            setIsClientModalOpen(false);
            fetchClients();
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-full min-h-[400px]">
                <Loader2 className="w-8 h-8 text-industrial-orange animate-spin" />
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
            <div>
                <h1 className="text-3xl font-bold text-white">Configuración de Administrador</h1>
                <p className="text-gray-400">Gestión de perfil y usuarios.</p>
            </div>
            {/* Config Block Removed */}

            {/* 2. PERFIL DE ADMINISTRADOR (New) */}
            {userProfile && (
                <div className="bg-surface border border-white/10 rounded-xl p-8 space-y-6">
                    <h3 className="text-xl font-bold text-white mb-4 border-b border-white/10 pb-2">Mi Perfil Administrativo</h3>
                    <div className="grid md:grid-cols-3 gap-8 items-start">
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-32 h-32 rounded-full border-2 border-industrial-orange overflow-hidden bg-black relative group">
                                {userProfile.avatar_url ? (
                                    <img src={userProfile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-500 text-4xl font-bold">{userProfile.full_name?.[0] || 'A'}</div>
                                )}
                                <label className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
                                    <span className="text-xs text-white font-bold">Cambiar</span>
                                    <input type="file" className="hidden" onChange={handleAvatarUpload} disabled={uploadingAvatar} />
                                </label>
                                {uploadingAvatar && <div className="absolute inset-0 bg-black/80 flex items-center justify-center"><Loader2 className="animate-spin text-industrial-orange" /></div>}
                            </div>
                            <p className="text-xs text-gray-500">Haga clic en la imagen para cambiarla.</p>
                        </div>

                        <div className="md:col-span-2 space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-300">Nombre Completo</label>
                                    <Input
                                        value={userProfile.full_name || ''}
                                        onChange={(e) => setUserProfile({ ...userProfile, full_name: e.target.value })}
                                        className="bg-obsidian border-white/10 text-white"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-300">Rol / Cargo</label>
                                    <Input
                                        value={userProfile.role || ''}
                                        onChange={(e) => setUserProfile({ ...userProfile, role: e.target.value })}
                                        className="bg-obsidian border-white/10 text-white"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-300">Email (Solo lectura)</label>
                                    <Input
                                        value={userProfile.email || ''}
                                        disabled
                                        className="bg-zinc-900 border-white/5 text-gray-500 cursor-not-allowed"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-300">Teléfono</label>
                                    <Input
                                        value={userProfile.phone || ''}
                                        onChange={(e) => setUserProfile({ ...userProfile, phone: e.target.value })}
                                        className="bg-obsidian border-white/10 text-white"
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end pt-4">
                                <Button onClick={handleSaveProfile} className="bg-white/10 hover:bg-white/20 text-white">
                                    Actualizar Mi Perfil
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* 3. GESTIÓN DE CLIENTES (New) */}
            <div className="bg-surface border border-white/10 rounded-xl p-8 space-y-6">
                <div className="flex justify-between items-center border-b border-white/10 pb-2 mb-4">
                    <h3 className="text-xl font-bold text-white">Gestión de Clientes</h3>
                    {/* Could add 'Add New' here later */}
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/10 text-gray-400 text-sm">
                                <th className="py-3 px-2">Nombre</th>
                                <th className="py-3 px-2">Email</th>
                                <th className="py-3 px-2">Teléfono</th>
                                <th className="py-3 px-2">Rol</th>
                                <th className="py-3 px-2 text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {clients.map(client => (
                                <tr key={client.id} className="border-b border-white/5 text-gray-300 text-sm hover:bg-white/5 transition-colors">
                                    <td className="py-3 px-2 font-medium">{client.full_name || 'Sin Nombre'}</td>
                                    <td className="py-3 px-2">{client.email}</td>
                                    <td className="py-3 px-2">{client.phone || '-'}</td>
                                    <td className="py-3 px-2">
                                        <span className={`px-2 py-1 rounded text-xs font-bold ${client.role === 'admin' ? 'bg-purple-500/20 text-purple-400' : 'bg-blue-500/20 text-blue-400'}`}>
                                            {client.role}
                                        </span>
                                    </td>
                                    <td className="py-3 px-2 text-right">
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            className="text-industrial-orange hover:text-white"
                                            onClick={() => { setEditingClient(client); setIsClientModalOpen(true); }}
                                        >
                                            Editar
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                            {clients.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="py-8 text-center text-gray-500">No hay clientes registrados.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* MODAL EDIT CLIENT */}
            {isClientModalOpen && editingClient && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
                    <div className="bg-surface border border-white/10 rounded-xl p-6 w-full max-w-md space-y-4 animate-in fade-in zoom-in duration-200">
                        <h3 className="text-xl font-bold text-white">Editar Cliente</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs text-gray-400">Nombre Completo</label>
                                <Input
                                    value={editingClient.full_name || ''}
                                    onChange={(e) => setEditingClient({ ...editingClient, full_name: e.target.value })}
                                    className="bg-obsidian border-white/10 text-white"
                                />
                            </div>
                            <div>
                                <label className="text-xs text-gray-400">Teléfono</label>
                                <Input
                                    value={editingClient.phone || ''}
                                    onChange={(e) => setEditingClient({ ...editingClient, phone: e.target.value })}
                                    className="bg-obsidian border-white/10 text-white"
                                />
                            </div>
                            <div>
                                <label className="text-xs text-gray-400">Rol (admin / client)</label>
                                <select
                                    value={editingClient.role || 'client'}
                                    onChange={(e) => setEditingClient({ ...editingClient, role: e.target.value })}
                                    className="w-full bg-obsidian border border-white/10 rounded-md p-2 text-white text-sm"
                                >
                                    <option value="client">Cliente</option>
                                    <option value="admin">Administrador</option>
                                </select>
                            </div>
                        </div>
                        <div className="flex gap-2 justify-end pt-4">
                            <Button variant="ghost" onClick={() => setIsClientModalOpen(false)} className="text-gray-400 hover:text-white">Cancelar</Button>
                            <Button onClick={handleSaveClient} className="bg-industrial-orange text-white">Guardar Cambios</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
