
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, Project } from "@/data/projects";
import { services } from "@/data/services"; // To link back to services
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";

interface CategoryPageProps {
    params: Promise<{
        category: string;
    }>;
}

// Helper to normalize category strings for comparison (slug-like)
const normalizeCategory = (cat: string) => cat.toLowerCase();
// Helper to display category nicely
const displayCategory = (slug: string) => {
    const cats: Record<string, string> = {
        "salud": "Salud",
        "industrial": "Industrial",
        "comercial": "Comercial",
        "residencial": "Residencial"
    };
    return cats[slug.toLowerCase()] || slug;
};


export async function generateStaticParams() {
    const categories = Array.from(new Set(projects.map(p => normalizeCategory(p.category))));
    return categories.map((category) => ({
        category,
    }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
    const { category } = await params;
    const CategoryDisplay = displayCategory(category);

    return {
        title: `Proyectos de ${CategoryDisplay} | BYL Construcciones`,
        description: `Portafolio de proyectos realizados en el sector ${CategoryDisplay}. Experiencia comprobada de BYL Construcciones.`,
    };
}

export default async function ProjectCategoryPage({ params }: CategoryPageProps) {
    const { category } = await params;
    const normalizedCat = normalizeCategory(category);
    const CategoryDisplay = displayCategory(category);

    // Filter projects
    const categoryProjects = projects.filter(
        (p) => normalizeCategory(p.category) === normalizedCat
    );

    if (categoryProjects.length === 0) {
        notFound();
    }

    // Find related service for the "Back" button
    const relatedService = services.find(s => normalizeCategory(s.relatedProjectCategory) === normalizedCat);
    const backLink = relatedService ? `/servicios/${relatedService.slug}` : "/proyectos";
    const backText = relatedService ? `Volver a ${relatedService.title}` : "Volver a Portafolio";

    return (
        <main className="min-h-screen bg-obsidian text-obsidian-foreground">
            <Navbar />

            <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-12">
                    <Link href={backLink} className="inline-flex items-center text-gray-400 hover:text-industrial-orange transition-colors mb-6 text-sm">
                        <ArrowLeft className="mr-2 w-4 h-4" /> {backText}
                    </Link>
                    <span className="text-industrial-orange font-bold tracking-wider uppercase text-sm block mb-2">Categoría</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white">Proyectos: {CategoryDisplay}</h1>
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categoryProjects.map((project) => (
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
            <Footer />
        </main>
    );
}
