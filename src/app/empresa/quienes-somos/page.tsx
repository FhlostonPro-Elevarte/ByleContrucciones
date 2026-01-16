import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { CheckCircle, Users, Target, Shield } from "lucide-react";

export default function QuienesSomosPage() {
    return (
        <main className="min-h-screen bg-obsidian text-obsidian-foreground overflow-hidden">
            <Navbar />

            {/* HERO SECTION */}
            <section className="relative pt-32 pb-0 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-obsidian/90 via-obsidian/95 to-obsidian z-10" />
                    <img
                        src="/assets/company-quienes-somos.png"
                        alt="Senior Engineering Team"
                        className="w-full h-full object-cover opacity-20 mix-blend-overlay"
                    />
                </div>
                <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
                    <div className="text-center mb-0">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Expertos en Obras Civiles y Soluciones Constructivas en Chile</h1>
                        <p className="text-xl text-gray-400">
                            BYL Construcciones SPA es una empresa especializada en construcción y obras civiles con trayectoria técnica desde el año 2007.
                        </p>
                    </div>
                </div>
            </section>

            <div className="pt-20 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
                <div className="space-y-20">
                    {/* Introduction & Identity - SPLIT LAYOUT */}
                    <section className="bg-surface border border-white/5 rounded-2xl overflow-hidden">
                        <div className="grid md:grid-cols-2 gap-0">
                            <div className="p-8 md:p-12 flex flex-col justify-center order-2 md:order-1">
                                <div className="flex items-start gap-4 mb-6">
                                    <div className="bg-industrial-orange/10 p-3 rounded-lg">
                                        <Users className="text-industrial-orange w-8 h-8" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-white mt-2">Nuestra Identidad</h2>
                                </div>
                                <div className="space-y-4 text-gray-300 leading-relaxed">
                                    <p>
                                        Nos enfocamos en entregar soluciones tecnológicas acorde a las necesidades reales de nuestros clientes.
                                        Valoramos la seguridad, el medio ambiente y, por sobre todo, la ética profesional.
                                    </p>
                                    <p>
                                        Nos diferenciamos por evitar la falta de ética y el "ego personalizado". Trabajamos en equipo con el mandante,
                                        entendiendo que el éxito del proyecto es un objetivo común, no una competencia.
                                    </p>
                                </div>
                            </div>
                            <div className="relative h-64 md:h-auto order-1 md:order-2">
                                <img
                                    src="/assets/byl_team_site.png"
                                    alt="ByL Engineers Team on Site"
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-surface/90 md:to-surface" />
                            </div>
                        </div>
                    </section>

                    {/* Differentiators & Methodology - SPLIT LAYOUT */}
                    <section>
                        <h2 className="text-3xl font-bold text-white mb-12 text-center">Metodología de Trabajo</h2>
                        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
                            {/* Visual Anchor */}
                            <div className="lg:col-span-1 rounded-2xl overflow-hidden relative min-h-[300px] border border-white/5">
                                <img
                                    src="/assets/byl_technical_planning.png"
                                    alt="Technical Planning"
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-industrial-orange/10 mix-blend-overlay" />
                                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-obsidian to-transparent">
                                    <p className="text-white font-bold text-lg">Planificación Estratégica</p>
                                    <p className="text-xs text-gray-300">Cada detalle analizado antes de la ejecución.</p>
                                </div>
                            </div>

                            {/* Cards */}
                            <div className="lg:col-span-2 grid md:grid-cols-2 gap-8">
                                <div className="bg-neutral-900 border border-white/10 p-8 rounded-xl hover:border-industrial-orange/50 transition-colors flex flex-col h-full">
                                    <div className="mb-4">
                                        <CheckCircle className="text-industrial-orange w-10 h-10" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3">Metodología VB (Visto Bueno)</h3>
                                    <p className="text-sm text-gray-400 flex-grow">
                                        Nuestro control de calidad se basa en la aprobación por etapas. No avanzamos a la siguiente fase sin el
                                        "Visto Bueno" explícito del cliente o la inspección técnica (ITO). Esto elimina re-trabajos y asegura la satisfacción final.
                                    </p>
                                </div>
                                <div className="bg-neutral-900 border border-white/10 p-8 rounded-xl hover:border-industrial-orange/50 transition-colors flex flex-col h-full">
                                    <div className="mb-4">
                                        <Shield className="text-industrial-orange w-10 h-10" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3">Gestión MANIFOLD</h3>
                                    <p className="text-sm text-gray-400 flex-grow">
                                        Utilizamos nuestra herramienta propietaria MANIFOLD para la distribución clara e inequívoca de instrucciones en obra.
                                        Cada decisión queda registrada, geolocalizada y accesible en tiempo real.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Mission & Vision */}
                    <section className="grid md:grid-cols-2 gap-12 pt-12 border-t border-white/5">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                <Target className="text-industrial-orange w-6 h-6" /> Misión
                            </h3>
                            <p className="text-gray-400">
                                Entregar certeza técnica y ejecución impecable en cada proyecto, blindando la inversión de nuestros clientes mediante procesos transparentes y una ejecución libre de fallas de post-venta.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                <Users className="text-industrial-orange w-6 h-6" /> Liderazgo
                            </h3>
                            <div className="text-gray-400 text-sm space-y-2">
                                <p><strong className="text-white">Luis Mauricio Saladriga Gutierrez</strong><br />Representante Legal & Gerente General</p>
                                <p><strong className="text-white">Joel Ernesto Cáceres Castro</strong><br />Supervisor General de Obras</p>
                            </div>
                        </div>
                    </section>

                </div>
            </div>
            <Footer />
        </main>
    );
}
