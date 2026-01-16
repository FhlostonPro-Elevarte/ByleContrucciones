"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, ArrowLeft, Save, Upload, Trash2, Link as LinkIcon, FileText, CheckCircle, Plus, Calendar, DollarSign, User, Activity, Eye } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";

export default function ProjectSettingsPage() {
    const { id } = useParams();
    const router = useRouter();
    const [project, setProject] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [activeTab, setActiveTab] = useState<'overview' | 'tasks' | 'assets' | 'updates'>('overview');

    // Form State (Overview)
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState("");
    const [deadline, setDeadline] = useState("");
    const [managerName, setManagerName] = useState("");
    const [managerEmail, setManagerEmail] = useState("");
    const [managerPhoto, setManagerPhoto] = useState("");
    const [budgetTotal, setBudgetTotal] = useState(0);
    const [budgetExecuted, setBudgetExecuted] = useState(0);

    // Assets State
    const [assets, setAssets] = useState<any[]>([]);
    const [uploading, setUploading] = useState(false);
    const [newAssetTitle, setNewAssetTitle] = useState("");
    const [newAssetType, setNewAssetType] = useState("photo"); // photo | document

    // Tasks State
    const [tasks, setTasks] = useState<any[]>([]);
    const [newTaskName, setNewTaskName] = useState("");
    const [newTaskWeight, setNewTaskWeight] = useState(10);
    const [newTaskStart, setNewTaskStart] = useState("");
    const [newTaskEnd, setNewTaskEnd] = useState("");

    // Updates State
    const [updates, setUpdates] = useState<any[]>([]);
    const [newUpdateTitle, setNewUpdateTitle] = useState("");
    const [newUpdateDesc, setNewUpdateDesc] = useState("");
    const [newUpdateType, setNewUpdateType] = useState("info");

    // --- LIGHTBOX STATE ---
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

    const projectPhotos = assets.filter(a => a.asset_type === 'photo');

    const openLightbox = (photoId: string) => {
        const index = projectPhotos.findIndex(p => p.id === photoId);
        if (index >= 0) {
            setCurrentPhotoIndex(index);
            setLightboxOpen(true);
        }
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
        fetchProjectData();
    }, []);

    const fetchProjectData = async () => {
        setLoading(true);
        const { data: pData, error: pError } = await supabase
            .from('projects')
            .select('*')
            .eq('id', id)
            .single();

        if (pError) {
            console.error("Error fetching project:", pError);
            router.push('/admin/proyectos');
            return;
        }

        setProject(pData);
        setProgress(pData.progress);
        setStatus(pData.status);
        setDeadline(pData.deadline || "");
        setManagerName(pData.manager_name || "");
        setManagerEmail(pData.manager_email || "");
        setManagerPhoto(pData.manager_photo_url || "");
        setBudgetTotal(pData.budget_total || 0);
        setBudgetExecuted(pData.budget_executed || 0);

        const { data: aData } = await supabase
            .from('project_assets')
            .select('*')
            .eq('project_id', id)
            .order('uploaded_at', { ascending: false });
        setAssets(aData || []);

        const { data: tData } = await supabase
            .from('project_tasks')
            .select('*')
            .eq('project_id', id)
            .order('created_at', { ascending: true });
        setTasks(tData || []);

        const { data: uData } = await supabase
            .from('project_updates')
            .select('*')
            .eq('project_id', id)
            .order('created_at', { ascending: false });
        setUpdates(uData || []);

        setLoading(false);
    };


    // --- MILESTONES LOGIC ---
    const handleAddTask = async () => {
        if (!newTaskName) { alert("El nombre del hito es obligatorio"); return; }

        console.log("Creating Task:", { id, newTaskName, newTaskStart, newTaskEnd });

        const { data, error } = await supabase.from('project_tasks').insert({
            project_id: id,
            name: newTaskName,
            weight: newTaskWeight,
            status: 'pending',
            start_date: newTaskStart || null, // Ensure empty string becomes null
            end_date: newTaskEnd || null
        }).select();

        if (error) {
            console.error("Error creating task:", error);
            alert(`Error al crear hito: ${error.message}`);
        } else {
            console.log("Task created:", data);
            setNewTaskName("");
            setNewTaskStart("");
            setNewTaskEnd("");
            fetchProjectData();
        }
    };

    const handleDeleteTask = async (taskId: string) => {
        if (!confirm("¿Seguro que deseas eliminar este hito?")) return;
        const { error } = await supabase.from('project_tasks').delete().eq('id', taskId);
        if (error) alert("Error al eliminar hito");
        else fetchProjectData();
    };

    const toggleTask = async (task: any) => {
        const newStatus = task.status === 'pending' ? 'completed' : 'pending';
        const { error } = await supabase.from('project_tasks').update({
            status: newStatus,
            completed_at: newStatus === 'completed' ? new Date().toISOString() : null
        }).eq('id', task.id);

        if (error) {
            alert("Error actualizando estado del hito");
            return;
        }

        // Auto Calc Progress
        const { data: currentTasks } = await supabase.from('project_tasks').select('*').eq('project_id', id);
        if (currentTasks) {
            const totalWeight = currentTasks.reduce((acc: number, t: any) => t.status === 'completed' ? acc + t.weight : acc, 0);
            const newProgress = Math.min(Math.round(totalWeight), 100); // Round logic

            await supabase.from('projects').update({ progress: newProgress }).eq('id', id);
            setProgress(newProgress);
            setTasks(currentTasks.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()));
        }
    };

    // --- UPDATES LOGIC ---
    const handleAddUpdate = async () => {
        if (!newUpdateTitle) return;
        const { error } = await supabase.from('project_updates').insert({
            project_id: id,
            title: newUpdateTitle,
            description: newUpdateDesc,
            update_type: newUpdateType
        });
        if (!error) {
            setNewUpdateTitle("");
            setNewUpdateDesc("");
            fetchProjectData();
        } else {
            alert(`Error al agregar actualización: ${error.message}`);
        }
    };

    const handleDeleteUpdate = async (updateId: string) => {
        if (!confirm("Eliminar actualización?")) return;
        await supabase.from('project_updates').delete().eq('id', updateId);
        fetchProjectData();
    };

    // --- GENERAL SAVE ---
    const handleSaveGeneral = async () => {
        setSaving(true);
        const { error } = await supabase
            .from('projects')
            .update({
                progress, status, deadline,
                manager_name: managerName,
                manager_email: managerEmail,
                manager_photo_url: managerPhoto,
                budget_total: budgetTotal,
                budget_executed: budgetExecuted
            })
            .eq('id', id);

        if (error) alert(`Error al guardar: ${error.message}`);
        else alert("Proyecto actualizado correctamente");
        setSaving(false);
    };

    // --- FILE UPLOAD ---
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            setSelectedFile(file);
            // Auto-fill title if empty
            if (!newAssetTitle) {
                setNewAssetTitle(file.name.split('.')[0].replace(/[^a-zA-Z0-9]/g, ' '));
            }
        }
    };

    const handleUploadClick = async () => {
        if (!selectedFile) { alert("Seleccione un archivo primero"); return; }
        if (!newAssetTitle) { alert("El título es obligatorio (se autocompleta con el nombre del archivo)"); return; }

        const file = selectedFile;
        // Clean filename to specify path avoiding spaces
        const cleanFileName = file.name.replace(/[^a-zA-Z0-9.]/g, '_');
        const filePath = `${id}/${Date.now()}_${cleanFileName}`;

        setUploading(true);
        console.log("Uploading to bucket 'project-assets' at path:", filePath);

        // 1. Upload to Storage
        const { data: uploadData, error: uploadError } = await supabase.storage
            .from('project-assets')
            .upload(filePath, file);

        if (uploadError) {
            console.error("Storage Upload Error:", uploadError);
            alert(`Error subiendo archivo a Supabase Storage: ${uploadError.message}. \n\nPosible causa: El bucket 'project-assets' no existe o no es público.`);
            setUploading(false);
            return;
        }

        // 2. Get Public URL
        const { data: { publicUrl } } = supabase.storage
            .from('project-assets')
            .getPublicUrl(filePath);

        console.log("File uploaded, public URL:", publicUrl);

        // 3. Save Record in DB
        const { error: dbError } = await supabase.from('project_assets').insert({
            project_id: id,
            title: newAssetTitle,
            file_url: publicUrl,
            asset_type: newAssetType,
            status: 'approved',
            visible_to_client: true
        });

        if (dbError) {
            console.error("DB Insert Error:", dbError);
            alert(`Archivo subido pero error al guardar referencia en BD: ${dbError.message}`);
        } else {
            alert("Archivo subido y guardado exitosamente.");
            setNewAssetTitle("");
        }

        setUploading(false);
        fetchProjectData();
    };

    const handleDeleteAsset = async (assetId: string) => {
        if (!confirm("Eliminar archivo?")) return;
        await supabase.from('project_assets').delete().eq('id', assetId);
        fetchProjectData();
    };

    if (loading) return <div className="p-8 text-white flex justify-center"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link href="/admin/proyectos">
                    <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white hover:bg-white/10">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-white">{project.name}</h1>
                    <div className="flex gap-2 items-center text-sm text-gray-400">
                        <span>ID: {project.id}</span>
                        <span>•</span>
                        <span>Cliente: {project.client_email}</span>
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex gap-2 border-b border-white/10 pb-1">
                {['overview', 'tasks', 'assets', 'updates'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab as any)}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors capitalize ${activeTab === tab ? 'bg-white/10 text-white border-b-2 border-industrial-orange' : 'text-gray-400 hover:text-white'}`}
                    >
                        {tab === 'overview' ? 'Resumen' : tab === 'tasks' ? 'Hitos' : tab === 'assets' ? 'Archivos' : 'Bitácora'}
                    </button>
                ))}
            </div>

            {/* --- TAB: OVERVIEW --- */}
            {activeTab === 'overview' && (
                <div className="grid md:grid-cols-2 gap-8">
                    {/* General Control */}
                    <div className="bg-surface border border-white/10 rounded-xl p-6 space-y-6">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <CheckCircle className="text-industrial-orange" /> Control General
                        </h2>

                        <div className="space-y-4">
                            <div>
                                <label className="text-xs text-gray-400">Avance Global (%)</label>
                                <div className="flex items-center gap-4">
                                    <span className="text-2xl font-bold text-white">{progress}%</span>
                                    <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                                        <div className="bg-industrial-orange h-full" style={{ width: `${progress}%` }} />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="text-xs text-gray-400">Estado</label>
                                <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full bg-obsidian border border-white/10 rounded p-2 text-white text-sm">
                                    <option value="in_progress">En Ejecución</option>
                                    <option value="completed">Terminado</option>
                                    <option value="paused">Detenido</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs text-gray-400">Fecha de Entrega (Deadline)</label>
                                <Input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="bg-obsidian border-white/10 text-white" />
                            </div>
                        </div>
                    </div>

                    {/* Finance & Manager */}
                    <div className="space-y-6">
                        <div className="bg-surface border border-white/10 rounded-xl p-6 space-y-4">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                <DollarSign className="text-green-500" /> Finanzas
                            </h2>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs text-gray-400">Presupuesto Total</label>
                                    <Input type="number" value={budgetTotal} onChange={(e) => setBudgetTotal(Number(e.target.value))} className="bg-obsidian border-white/10 text-white" />
                                </div>
                                <div>
                                    <label className="text-xs text-gray-400">Ejecutado</label>
                                    <Input type="number" value={budgetExecuted} onChange={(e) => setBudgetExecuted(Number(e.target.value))} className="bg-obsidian border-white/10 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="bg-surface border border-white/10 rounded-xl p-6 space-y-4">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                <User className="text-blue-500" /> Jefe de Proyecto
                            </h2>
                            <Input placeholder="Nombre Completo" value={managerName} onChange={(e) => setManagerName(e.target.value)} className="bg-obsidian border-white/10 text-white" />
                            <Input placeholder="Email Contacto" value={managerEmail} onChange={(e) => setManagerEmail(e.target.value)} className="bg-obsidian border-white/10 text-white" />
                            <Input placeholder="URL Foto (Pegar link)" value={managerPhoto} onChange={(e) => setManagerPhoto(e.target.value)} className="bg-obsidian border-white/10 text-white text-xs font-mono" />
                        </div>

                        <Button onClick={handleSaveGeneral} className="w-full bg-industrial-orange hover:bg-orange-600 text-white" disabled={saving}>
                            {saving ? <Loader2 className="animate-spin mr-2" /> : <Save className="mr-2 w-4 h-4" />} Guardar Todo
                        </Button>
                    </div>
                </div>
            )}

            {/* --- TAB: TASKS (Timeline) --- */}
            {activeTab === 'tasks' && (
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-4">
                        {/* Task List */}
                        <div className="bg-surface border border-white/10 rounded-xl overflow-hidden divide-y divide-white/5">
                            {tasks.map((task) => (
                                <div key={task.id} className="p-4 hover:bg-white/5 flex items-center gap-4">
                                    <div onClick={() => toggleTask(task)} className={`cursor-pointer w-6 h-6 rounded-full border-2 flex items-center justify-center ${task.status === 'completed' ? 'bg-green-500 border-green-500' : 'border-gray-500'}`}>
                                        {task.status === 'completed' && <CheckCircle className="w-4 h-4 text-black" />}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium text-white">{task.name}</p>
                                        <div className="flex gap-4 text-xs text-gray-500 mt-1">
                                            <span>Peso: {task.weight}%</span>
                                            {task.start_date && <span>Inicio: {new Date(task.start_date).toLocaleDateString()}</span>}
                                            {task.end_date && <span>Fin: {new Date(task.end_date).toLocaleDateString()}</span>}
                                        </div>
                                    </div>
                                    <Button size="icon" variant="ghost" onClick={() => handleDeleteTask(task.id)}><Trash2 className="w-4 h-4 text-gray-500" /></Button>
                                </div>
                            ))}
                            {tasks.length === 0 && <p className="p-8 text-center text-gray-500">No hay hitos definidos.</p>}
                        </div>
                    </div>

                    <div className="bg-surface border border-white/10 rounded-xl p-6 h-fit space-y-4">
                        <h3 className="font-bold text-white flex gap-2"><Plus className="w-4 h-4" /> Nuevo Hito</h3>
                        <Input placeholder="Nombre" value={newTaskName} onChange={(e) => setNewTaskName(e.target.value)} className="bg-obsidian border-white/10 text-white" />
                        <div className="grid grid-cols-2 gap-2">
                            <Input type="number" placeholder="Peso %" value={newTaskWeight} onChange={(e) => setNewTaskWeight(Number(e.target.value))} className="bg-obsidian border-white/10 text-white" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs text-gray-400">Inicio / Fin</label>
                            <div className="grid grid-cols-2 gap-2">
                                <Input type="date" value={newTaskStart} onChange={(e) => setNewTaskStart(e.target.value)} className="bg-obsidian border-white/10 text-white text-xs" />
                                <Input type="date" value={newTaskEnd} onChange={(e) => setNewTaskEnd(e.target.value)} className="bg-obsidian border-white/10 text-white text-xs" />
                            </div>
                        </div>
                        <Button onClick={handleAddTask} className="w-full bg-white/10 hover:bg-white/20 text-white">Agregar</Button>
                    </div>
                </div>
            )}

            {/* --- TAB: ASSETS --- */}
            {activeTab === 'assets' && (
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-surface border border-white/10 rounded-xl p-6 space-y-4">
                        <h2 className="text-xl font-bold text-white"><LinkIcon className="inline w-5 h-5 mr-2 text-blue-400" /> Subir Archivo / Foto</h2>

                        <div className="space-y-4">
                            <div>
                                <label className="text-xs text-gray-400 mb-1 block">1. Seleccionar Archivo</label>
                                <Input type="file" onChange={handleFileSelect} className="text-sm text-gray-400 bg-obsidian border-white/10 file:text-white file:bg-white/10 file:border-0 file:rounded-md file:px-2 file:py-1 file:mr-3 file:hover:bg-white/20" disabled={uploading} />
                            </div>

                            <div>
                                <label className="text-xs text-gray-400 mb-1 block">2. Título (Visible para Cliente)</label>
                                <Input placeholder="Ej: Foto Avance Cocina" value={newAssetTitle} onChange={(e) => setNewAssetTitle(e.target.value)} className="bg-obsidian border-white/10 text-white" />
                            </div>

                            <Button onClick={handleUploadClick} disabled={uploading || !selectedFile} className="w-full bg-industrial-orange hover:bg-orange-600 text-white font-bold">
                                {uploading ? <Loader2 className="animate-spin w-4 h-4 mr-2" /> : <Upload className="w-4 h-4 mr-2" />}
                                {uploading ? "Subiendo..." : "Subir al Portal"}
                            </Button>
                        </div>
                    </div>
                    <div className="space-y-3">
                        {assets.map(a => (
                            <div key={a.id} className="p-4 bg-white/5 border border-white/5 rounded-xl flex items-center justify-between group hover:border-white/10 transition-all">
                                <div className="flex items-center gap-4">
                                    {/* Thumbnail */}
                                    {a.asset_type === 'photo' ? (
                                        <div
                                            onClick={() => openLightbox(a.id)}
                                            className="w-16 h-12 bg-black rounded-lg overflow-hidden shrink-0 border border-white/10 relative cursor-pointer hover:opacity-80 transition-opacity"
                                        >
                                            <img src={a.file_url} alt="thumbnail" className="w-full h-full object-cover" />
                                        </div>
                                    ) : (
                                        <div className="w-16 h-12 bg-white/5 rounded-lg flex items-center justify-center shrink-0 border border-white/10">
                                            <FileText className="w-6 h-6 text-gray-500" />
                                        </div>
                                    )}

                                    <div>
                                        <p className="text-white text-sm font-medium">{a.title}</p>
                                        <p className="text-[10px] text-gray-500 uppercase tracking-wider">{new Date(a.uploaded_at).toLocaleDateString()}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    {a.asset_type === 'photo' ? (
                                        <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-400 hover:text-industrial-orange" onClick={() => openLightbox(a.id)}>
                                            <Eye className="w-4 h-4" />
                                        </Button>
                                    ) : (
                                        <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-400 hover:text-industrial-orange" onClick={() => window.open(a.file_url, '_blank')}>
                                            <Eye className="w-4 h-4" />
                                        </Button>
                                    )}
                                    <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-400 hover:text-red-500" onClick={() => handleDeleteAsset(a.id)}>
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                        {assets.length === 0 && <p className="text-gray-500 text-sm text-center py-4">No hay archivos subidos.</p>}
                    </div>
                </div>
            )}

            {/* --- LIGHTBOX OVERLAY --- */}
            {lightboxOpen && projectPhotos.length > 0 && (
                <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center animate-in fade-in duration-200" onClick={closeLightbox}>
                    {/* Controls */}
                    <button onClick={closeLightbox} className="absolute top-6 right-6 p-2 text-gray-400 hover:text-white bg-black/50 rounded-full transition-colors z-50">
                        <ArrowLeft className="w-8 h-8" /> {/* Using ArrowLeft as Back/Close roughly or X if available */}
                    </button>

                    <button onClick={prevPhoto} className="absolute left-6 p-4 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors z-50 hidden md:block">
                        <ArrowLeft className="w-8 h-8" />
                    </button>

                    <button onClick={nextPhoto} className="absolute right-6 p-4 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors z-50 hidden md:block">
                        <ArrowLeft className="w-8 h-8 rotate-180" />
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

            {/* --- TAB: UPDATES --- */}
            {activeTab === 'updates' && (
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-4">
                        <div className="bg-surface border border-white/10 rounded-xl overflow-hidden divide-y divide-white/5">
                            {updates.map((u) => (
                                <div key={u.id} className="p-4 flex gap-4">
                                    <div className={`w-2 h-2 mt-2 rounded-full flex-shrink-0 ${u.update_type === 'milestone' ? 'bg-industrial-orange' : u.update_type === 'alert' ? 'bg-red-500' : 'bg-blue-500'}`} />
                                    <div className="flex-1">
                                        <div className="flex justify-between">
                                            <h4 className="font-bold text-white text-sm">{u.title}</h4>
                                            <span className="text-xs text-gray-500">{new Date(u.created_at).toLocaleDateString()}</span>
                                        </div>
                                        <p className="text-sm text-gray-400 mt-1">{u.description}</p>
                                    </div>
                                    <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => handleDeleteUpdate(u.id)}><Trash2 className="w-3 h-3 text-gray-600 hover:text-red-400" /></Button>
                                </div>
                            ))}
                            {updates.length === 0 && <p className="p-8 text-center text-gray-500">No hay actualizaciones.</p>}
                        </div>
                    </div>

                    <div className="bg-surface border border-white/10 rounded-xl p-6 h-fit space-y-4">
                        <h3 className="font-bold text-white flex gap-2"><Plus className="w-4 h-4" /> Nueva Actualización</h3>
                        <Input placeholder="Título (Ej: Pago Recibido)" value={newUpdateTitle} onChange={(e) => setNewUpdateTitle(e.target.value)} className="bg-obsidian border-white/10 text-white" />
                        <textarea
                            placeholder="Descripción corta..."
                            value={newUpdateDesc}
                            onChange={(e) => setNewUpdateDesc(e.target.value)}
                            className="w-full bg-obsidian border border-white/10 rounded-md p-2 text-white text-sm h-24 resize-none focus:outline-none focus:ring-1 focus:ring-industrial-orange"
                        />
                        <select value={newUpdateType} onChange={(e) => setNewUpdateType(e.target.value)} className="w-full bg-obsidian border border-white/10 rounded p-2 text-white text-sm">
                            <option value="info">Información General</option>
                            <option value="milestone">Hito Cumplido</option>
                            <option value="alert">Alerta / Problema</option>
                            <option value="payment">Pago / Finanzas</option>
                        </select>
                        <Button onClick={handleAddUpdate} className="w-full bg-industrial-orange hover:bg-orange-600 text-white">Publicar</Button>
                    </div>
                </div>
            )}
        </div>
    );
}
