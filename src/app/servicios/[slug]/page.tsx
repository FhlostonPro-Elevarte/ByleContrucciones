
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, CheckCircle, MapPin, Calendar, Activity, Hammer, Zap, Truck, Shield } from "lucide-react";

interface ServicePageProps {
    params: Promise<{
        slug: string;
    }>;
}

// Map string icon names to Lucide components
const IconMap: Record<string, any> = {
    Hammer,
    Zap,
    Truck,
    Shield
};

export async function generateStaticParams() {
    return services.map((service) => ({
        slug: service.slug,
    }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
    const { slug } = await params;
    const service = services.find((s) => s.slug === slug);

    if (!service) {
        return {
            title: "Servicio no encontrado | BYL Construcciones",
        };
    }

    const geoString = service.geoKeywords.slice(0, 3).join(", ");
    return {
        title: `${service.title} en ${geoString} | BYL Construcciones`,
        description: `${service.shortDescription} Atendemos en ${service.geoKeywords.join(", ")}. Calidad garantizada desde 2007.`,
    };
}

export default async function ServicePage({ params }: ServicePageProps) {
    const { slug } = await params;
    const service = services.find((s) => s.slug === slug);

    if (!service) {
        notFound();
    }

    const ServiceIcon = IconMap[service.icon] || Hammer;

    // Filter related projects
    const relatedProjects = projects.filter(
        (p) => p.category === service.relatedProjectCategory
    );

    return (
        <main className="min-h-screen bg-obsidian text-obsidian-foreground">
            <Navbar />

            {/* HERO SECTION */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/90 to-obsidian z-10" />
                    <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover opacity-30"
                    />
                </div>
                <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <Link href="/servicios" className="inline-flex items-center text-industrial-orange hover:text-white transition-colors mb-6 text-sm font-medium">
                        <ArrowRight className="rotate-180 mr-2 w-4 h-4" /> Volver a Servicios
                    </Link>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="bg-industrial-orange/20 p-3 rounded-xl border border-industrial-orange/30 backdrop-blur-sm">
                            <ServiceIcon className="text-industrial-orange w-8 h-8" />
                        </div>
                        <span className="text-industrial-orange font-bold tracking-widest uppercase text-sm">Servicio Especializado</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 max-w-4xl leading-tight">
                        {service.title}
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
                        {service.shortDescription}
                    </p>
                </div>
            </section>

            {/* CONTENT GRID */}
            <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-3 gap-12">

                    {/* Main Content (Left) */}
                    <div className="lg:col-span-2 space-y-12">
                        {/* Full Description */}
                        <div className="prose prose-invert max-w-none">
                            <h3 className="text-2xl font-bold text-white mb-6">Descripción del Servicio</h3>
                            <div className="text-gray-400 space-y-4 whitespace-pre-line text-lg leading-relaxed border-l-4 border-industrial-orange/30 pl-6">
                                {service.fullDescription}
                            </div>
                        </div>

                        {/* Methodology Cards */}
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-8">Metodología de Trabajo</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                {service.methodology.map((method, index) => (
                                    <div key={index} className="bg-neutral-900/50 border border-white/5 p-6 rounded-xl hover:border-industrial-orange/30 transition-all">
                                        <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                                            <CheckCircle className="text-industrial-orange w-4 h-4" /> {method.title}
                                        </h4>
                                        <p className="text-sm text-gray-400">{method.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Technical Specs */}
                        <div className="bg-surface border border-white/10 rounded-2xl p-8">
                            <h3 className="text-xl font-bold text-white mb-6">Especificaciones Técnicas y Materiales</h3>
                            <div className="flex flex-wrap gap-3">
                                {service.technicalSpecs.map((spec, index) => (
                                    <span key={index} className="px-4 py-2 bg-obsidian border border-white/10 rounded-full text-sm text-gray-300 hover:border-industrial-orange/50 transition-colors cursor-default">
                                        {spec}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar (Right) */}
                    <div className="space-y-8">
                        {/* Features List */}
                        <div className="bg-surface border border-white/10 rounded-2xl p-8 sticky top-32">
                            <h3 className="text-xl font-bold text-white mb-6">Alcance del Servicio</h3>
                            <ul className="space-y-4">
                                {service.features.map((feature, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <div className="mt-1 min-w-[6px] h-[6px] rounded-full bg-industrial-orange" />
                                        <span className="text-gray-300 text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-8 pt-8 border-t border-white/10">
                                <h4 className="text-white font-bold mb-2">Cobertura GEO</h4>
                                <p className="text-xs text-gray-400 mb-6">
                                    Despliegue operativo en {service.geoKeywords.join(", ")} y toda la RM.
                                </p>
                                <Link href="/contacto">
                                    <Button className="w-full">Cotizar este Servicio</Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* RELATED PROJECTS */}
            {relatedProjects.length > 0 && (
                <section className="py-20 bg-neutral-900 border-t border-white/5">
                    <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                        <div className="flex justify-between items-end mb-12">
                            <div>
                                <span className="text-industrial-orange font-bold tracking-wider uppercase text-sm">Experiencia Comprobada</span>
                                <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Proyectos Realizados</h2>
                            </div>
                            <Link href={`/proyectos/categoria/${service.relatedProjectCategory.toLowerCase()}`}>
                                <Button variant="outline" className="hidden md:flex">Ver Proyectos de {service.relatedProjectCategory}</Button>
                            </Link>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {relatedProjects.map((project) => (
                                <Link key={project.id} href={`/proyectos/${project.slug}`} className="group block">
                                    <div className="bg-surface border border-white/10 rounded-xl overflow-hidden hover:border-industrial-orange/50 transition-all duration-300 h-full flex flex-col">
                                        <div className="relative aspect-[4/3] overflow-hidden">
                                            <div className="absolute inset-0 bg-obsidian/20 group-hover:bg-transparent transition-colors z-10" />
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                            />
                                            <div className="absolute top-4 right-4 z-20 bg-obsidian/80 backdrop-blur px-3 py-1 rounded-full border border-white/10">
                                                <span className="text-xs font-mono text-industrial-orange">{project.year}</span>
                                            </div>
                                        </div>
                                        <div className="p-6 flex-grow flex flex-col">
                                            <div className="text-xs text-industrial-orange mb-2 font-bold tracking-wider uppercase">{project.category}</div>
                                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-industrial-orange transition-colors">{project.title}</h3>
                                            <p className="text-gray-400 text-sm line-clamp-2 mb-4 flex-grow">{project.subtitle}</p>
                                            <div className="flex items-center text-xs text-gray-500 mt-auto pt-4 border-t border-white/5">
                                                <MapPin className="w-3 h-3 mr-1" />
                                                {project.location}
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <Footer />
        </main>
    );
}
