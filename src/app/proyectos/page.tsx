import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProyectosPage() {
    return (
        <main className="min-h-screen bg-obsidian text-obsidian-foreground">
            <Navbar />
            <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Portafolio Histórico</h1>
                        <p className="text-gray-400 max-w-xl">Una selección de nuestras obras más emblemáticas desde 2007, ejecutadas con precisión milimétrica.</p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <div key={project.id} className="group relative bg-neutral-900 border border-white/5 rounded-xl overflow-hidden hover:border-industrial-orange/50 transition-all duration-300 flex flex-col">
                            <div className="aspect-video relative overflow-hidden">
                                <div className="absolute inset-0 bg-neutral-900/20 group-hover:bg-transparent transition-colors z-10" />
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                />
                                <span className="absolute top-4 left-4 bg-black/50 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-white uppercase border border-white/10 z-20">
                                    {project.category}
                                </span>
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-xl font-bold text-white leading-tight">{project.title}</h3>
                                    <span className="text-industrial-orange font-mono text-sm ml-2 shrink-0">{project.year}</span>
                                </div>

                                <div className="space-y-3 mb-6 flex-1">
                                    <div className="grid grid-cols-3 gap-2 text-xs border-b border-white/5 pb-3">
                                        <span className="text-gray-500 uppercase tracking-wider">Cliente</span>
                                        <span className="col-span-2 text-gray-300 font-medium truncate">{project.client}</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-2 text-xs border-b border-white/5 pb-3">
                                        <span className="text-gray-500 uppercase tracking-wider">Ubicación</span>
                                        <span className="col-span-2 text-gray-300 font-medium truncate">{project.location}</span>
                                    </div>
                                    <div className="pt-2">
                                        <p className="text-gray-400 text-sm line-clamp-3">{project.challenge}</p>
                                    </div>
                                </div>

                                <Link href={`/proyectos/${project.slug}`} className="block mt-auto">
                                    <Button variant="obsidian" className="w-full group-hover:bg-industrial-orange group-hover:text-white transition-colors flex items-center justify-between">
                                        Ver Ficha Técnica <ArrowRight className="w-4 h-4 ml-2" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </main>
    );
}
