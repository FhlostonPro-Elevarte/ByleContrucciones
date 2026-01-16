import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Button } from "@/components/ui/button";

export default function AdminDashboardPage() {
    return (
        <main className="min-h-screen bg-obsidian text-obsidian-foreground">
            <Navbar />
            <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-12">
                    <h1 className="text-3xl font-bold text-white">Panel de Control (Admin)</h1>
                    <Button variant="destructive" size="sm">Cerrar Sesión</Button>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-surface border border-white/10 p-6 rounded-xl">
                        <h3 className="text-xl font-bold text-white mb-4">Leads Recientes</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-400">
                                <thead className="text-xs text-gray-500 uppercase bg-obsidian border-b border-white/10">
                                    <tr>
                                        <th className="px-4 py-3">Nombre</th>
                                        <th className="px-4 py-3">Rubro</th>
                                        <th className="px-4 py-3">Status</th>
                                        <th className="px-4 py-3">Acción</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b border-white/5 hover:bg-white/5">
                                        <td className="px-4 py-3 font-medium text-white">Juan Pérez</td>
                                        <td className="px-4 py-3">Industrial</td>
                                        <td className="px-4 py-3"><span className="bg-industrial-orange/20 text-industrial-orange px-2 py-1 rounded text-xs">Nuevo</span></td>
                                        <td className="px-4 py-3"><Button size="sm" variant="ghost" className="h-6">Ver</Button></td>
                                    </tr>
                                    <tr className="border-b border-white/5 hover:bg-white/5">
                                        <td className="px-4 py-3 font-medium text-white">Clinica Alemana (Soporte)</td>
                                        <td className="px-4 py-3">Salud</td>
                                        <td className="px-4 py-3"><span className="bg-blue-500/20 text-blue-500 px-2 py-1 rounded text-xs">Contactado</span></td>
                                        <td className="px-4 py-3"><Button size="sm" variant="ghost" className="h-6">Ver</Button></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="bg-surface border border-white/10 p-6 rounded-xl">
                        <h3 className="text-xl font-bold text-white mb-4">Proyectos Activos (Manifold)</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center p-3 bg-obsidian rounded-lg border border-white/5">
                                <div>
                                    <p className="text-white font-medium">Ampliación Bodega #4</p>
                                    <p className="text-xs text-gray-500">Cliente: Logística S.A.</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-industrial-orange font-bold">45%</span>
                                    <p className="text-xs text-gray-500">Avance</p>
                                </div>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-obsidian rounded-lg border border-white/5">
                                <div>
                                    <p className="text-white font-medium">Remodelación Pabellón 2</p>
                                    <p className="text-xs text-gray-500">Cliente: Hospital Base</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-green-500 font-bold">90%</span>
                                    <p className="text-xs text-gray-500">Avance</p>
                                </div>
                            </div>
                            <Button variant="outline" className="w-full border-dashed border-gray-700">Actualizar Hito de Proyecto</Button>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
