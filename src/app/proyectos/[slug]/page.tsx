import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle, MapPin, Calendar, Building2, Shield, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Script from "next/script";

// Generate static params for all projects at build time
export async function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        return notFound();
    }

    // JSON-LD Schema for SEO
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Project",
        "name": project.title,
        "description": project.challenge,
        "location": {
            "@type": "Place",
            "address": project.location
        },
        "organizer": {
            "@type": "ConstructionBusiness",
            "name": "BYL Construcciones SPA",
            "url": "https://bylconstrucciones.cl",
            "knowsAbout": project.specs
        },
        "image": project.image,
        "foundingDate": project.year
    };

    return (
        <main className="min-h-screen bg-obsidian text-obsidian-foreground">
            <Navbar />

            {/* Structured Data Scripts */}
            <Script
                id="project-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Hero Header */}
            <div className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-surface border-b border-white/5 mx-auto">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900/50 via-obsidian to-obsidian -z-10" />
                <div className="max-w-4xl mx-auto">
                    <Link href={`/proyectos/categoria/${project.category.toLowerCase()}`} className="inline-flex items-center text-gray-400 hover:text-industrial-orange mb-8 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Volver a {project.category}
                    </Link>
                    <div className="bg-industrial-orange/10 w-fit px-3 py-1 rounded-full text-industrial-orange text-xs font-bold uppercase tracking-wider mb-6 border border-industrial-orange/20">
                        Proyecto {project.category}
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{project.title}</h1>
                    <p className="text-xl text-gray-400">{project.subtitle}</p>
                </div>
            </div>

            {/* Content Body */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">

                {/* Left Column: Image & Key Facts */}
                <div className="lg:col-span-1 space-y-8">
                    <div className="rounded-xl overflow-hidden border border-white/10 shadow-lg relative group">
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
                        <div className="absolute bottom-4 left-4 right-4">
                            <div className="text-white font-bold text-lg flex items-center gap-2">
                                <Shield className="w-5 h-5 text-industrial-orange" /> Garantía BYL
                            </div>
                        </div>
                    </div>

                    <div className="bg-surface rounded-xl p-6 border border-white/10 space-y-4">
                        <h3 className="text-white font-bold border-b border-white/5 pb-2">Ficha Técnica</h3>

                        <div className="space-y-1">
                            <span className="text-xs text-gray-500 uppercase tracking-wider block">Cliente</span>
                            <span className="text-gray-300 font-medium flex items-center gap-2"><Building2 className="w-4 h-4 text-industrial-orange" /> {project.client}</span>
                        </div>

                        <div className="space-y-1">
                            <span className="text-xs text-gray-500 uppercase tracking-wider block">Ubicación</span>
                            <span className="text-gray-300 font-medium flex items-center gap-2"><MapPin className="w-4 h-4 text-industrial-orange" /> {project.location}</span>
                        </div>

                        <div className="space-y-1">
                            <span className="text-xs text-gray-500 uppercase tracking-wider block">Año Ejecución</span>
                            <span className="text-gray-300 font-medium flex items-center gap-2"><Calendar className="w-4 h-4 text-industrial-orange" /> {project.year}</span>
                        </div>
                    </div>
                </div>

                {/* Right Column: Narrative Details */}
                <div className="lg:col-span-2 space-y-12">

                    {/* Desafío vs Solución */}
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                                <Activity className="text-red-500 w-6 h-6" /> Desafío Técnico
                            </h3>
                            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                                {project.challenge}
                            </p>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                                <CheckCircle className="text-green-500 w-6 h-6" /> Solución BYL
                            </h3>
                            <p className="text-gray-300 leading-relaxed text-sm md:text-base border-l-2 border-industrial-orange pl-4 bg-white/5 p-4 rounded-r-lg">
                                {project.solution}
                            </p>
                        </div>
                    </div>

                    {/* Especificaciones Técnicas (Specs List) */}
                    <div>
                        <h3 className="text-xl font-bold text-white mb-6">Especificaciones de Ingeniería</h3>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {project.specs.map((spec, index) => (
                                <div key={index} className="flex items-center gap-3 bg-surface border border-white/5 p-4 rounded-lg hover:border-industrial-orange/30 transition-colors">
                                    <CheckCircle className="text-industrial-orange w-5 h-5 flex-shrink-0" />
                                    <span className="text-gray-300 text-sm font-medium">{spec}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Diferenciador / Valor Agregado */}
                    <div className="bg-obsidian border border-industrial-orange/20 rounded-2xl p-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 -mr-8 -mt-8 opacity-10">
                            <Shield className="w-32 h-32 text-industrial-orange" />
                        </div>
                        <h3 className="text-lg font-bold text-industrial-orange mb-2 uppercase tracking-wide">Valor Agregado ByL</h3>
                        <p className="text-white text-lg font-light italic">
                            "{project.differentiator}"
                        </p>
                    </div>

                    <div className="pt-8 flex gap-4">
                        <Link href="/contacto" className="w-full sm:w-auto">
                            <Button size="lg" className="w-full">Cotizar Proyecto Similar</Button>
                        </Link>
                    </div>

                </div>
            </div>

            <Footer />
        </main>
    );
}
