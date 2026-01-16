
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { ArrowRight, Hammer, Zap, Truck, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { services } from "@/data/services";

// Map string icon names to Lucide components
const IconMap: Record<string, any> = {
    Hammer,
    Zap,
    Truck,
    Shield
};

export default function ServiciosPage() {
    return (
        <main className="min-h-screen bg-obsidian text-obsidian-foreground">
            <Navbar />

            <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <span className="text-industrial-orange font-bold tracking-wider uppercase text-sm">Soluciones Integrales</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">Nuestros Servicios</h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        Ingeniería civil, montaje industrial y construcción habitacional con los más altos estándares de calidad y seguridad.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {services.map((service) => {
                        const ServiceIcon = IconMap[service.icon] || Hammer;

                        return (
                            <Link key={service.id} href={`/servicios/${service.slug}`} className="group block h-full">
                                <div className="bg-surface border border-white/10 rounded-2xl overflow-hidden hover:border-industrial-orange/50 transition-all duration-300 h-full flex flex-col shadow-lg shadow-black/20 group-hover:shadow-industrial-orange/10">
                                    {/* Image Area */}
                                    <div className="relative h-64 overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent z-10 opacity-90" />
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-60 group-hover:opacity-80"
                                        />
                                        <div className="absolute bottom-4 left-6 z-20 flex items-center gap-3">
                                            <div className="bg-industrial-orange p-2 rounded-lg text-white">
                                                <ServiceIcon className="w-6 h-6" />
                                            </div>
                                            <span className="text-white font-bold text-lg md:text-xl drop-shadow-md">{service.title}</span>
                                        </div>
                                    </div>

                                    {/* Content Area */}
                                    <div className="p-8 pt-6 flex-grow flex flex-col">
                                        <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                                            {service.shortDescription}
                                        </p>

                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {service.features.slice(0, 3).map((feature, idx) => (
                                                <span key={idx} className="text-xs bg-obsidian border border-white/5 rounded-full px-3 py-1 text-gray-500">
                                                    {feature}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex items-center text-industrial-orange text-sm font-bold group-hover:translate-x-2 transition-transform mt-auto">
                                            Ver Detalles y Fichas Técnicas <ArrowRight className="ml-2 w-4 h-4" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>

                {/* Maintenance CTA */}
                <div className="mt-20 bg-gradient-to-br from-surface to-neutral-900 rounded-3xl p-8 md:p-16 border border-white/10 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                        <Zap size={200} />
                    </div>
                    <div className="relative z-10 max-w-3xl mx-auto">
                        <div className="bg-industrial-orange/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8">
                            <Zap className="text-industrial-orange w-8 h-8" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Mantención y Servicios Logísticos</h2>
                        <p className="text-gray-400 mb-10 text-lg leading-relaxed">
                            Aseguramos la continuidad operativa de su empresa. Servicios de post-venta, operación y mantenimiento preventivo/correctivo para retail, industria y oficinas corporativas.
                        </p>
                        <Link href="/contacto">
                            <Button size="lg" className="px-8 py-6 text-lg shadow-[0_0_20px_rgba(244,93,34,0.3)] hover:shadow-[0_0_30px_rgba(244,93,34,0.5)]">
                                Solicitar Plan de Mantención <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
