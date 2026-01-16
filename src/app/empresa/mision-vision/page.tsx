import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Shield, Leaf, Target, Award, Heart, TrendingUp } from "lucide-react";

export default function MisionVisionPage() {
    return (
        <main className="min-h-screen bg-obsidian text-obsidian-foreground overflow-hidden">
            <Navbar />
            {/* HERO SECTION */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-obsidian/90 via-obsidian/95 to-obsidian z-10" />
                    <img
                        src="/assets/company-mision.png"
                        alt="Visionary Architecture"
                        className="w-full h-full object-cover opacity-20 mix-blend-overlay"
                    />
                </div>
                <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Misión, Visión y Valores</h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        Los pilares que sostienen cada viga que levantamos. En ByL, la ética y la seguridad son tan importantes como la ingeniería misma.
                    </p>
                </div>
            </section>

            {/* Mission & Vision Grid with Visual Anchor */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-8 items-center mb-16">
                    <div className="order-2 lg:order-1">
                        <div className="bg-surface border border-white/5 rounded-2xl p-8 md:p-12 relative overflow-hidden group mb-8 hover:border-industrial-orange/30 transition-all shadow-lg shadow-black/20">
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Target size={100} />
                            </div>
                            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                                <Target className="text-industrial-orange h-8 w-8" /> Nuestra Misión
                            </h2>
                            <p className="text-gray-300 leading-relaxed text-lg">
                                "Entregar obras civiles y soluciones de ingeniería con un estándar de corrección técnica absoluto. Nos comprometemos a blindar la inversión de nuestros clientes, eliminando la incertidumbre mediante la transparencia, el estricto cumplimiento de plazos y una ejecución libre de fallas de post-venta."
                            </p>
                        </div>
                        <div className="bg-surface border border-white/5 rounded-2xl p-8 md:p-12 relative overflow-hidden group hover:border-industrial-orange/30 transition-all shadow-lg shadow-black/20">
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                <TrendingUp size={100} />
                            </div>
                            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                                <TrendingUp className="text-industrial-orange h-8 w-8" /> Nuestra Visión
                            </h2>
                            <p className="text-gray-300 leading-relaxed text-lg">
                                "Ser la constructora referente en la Región Metropolitana y zona central de Chile por nuestra capacidad de ejecutar proyectos críticos en salud e industria sin desviaciones. Aspiramos a redefinir el estándar de confianza en el rubro, donde la honestidad técnica sea la norma y no la excepción."
                            </p>
                        </div>
                    </div>
                    <div className="order-1 lg:order-2 h-full min-h-[400px] lg:min-h-full relative rounded-2xl overflow-hidden border border-white/5">
                        <img
                            src="/assets/byl_vision_future.png"
                            alt="Future Industrial Vision"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-80" />
                        <div className="absolute bottom-0 left-0 p-8">
                            <div className="inline-block bg-industrial-orange/20 backdrop-blur-sm border border-industrial-orange/30 rounded-full px-4 py-1 text-industrial-orange text-sm font-bold mb-3">
                                HORIZONTE 2030
                            </div>
                            <h3 className="text-2xl font-bold text-white">Construyendo el futuro con precisión</h3>
                            <p className="text-gray-300 text-sm mt-2 max-w-sm">Más allá del concreto, erigimos infraestructura critica que sostiene el desarrollo de Chile.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-20 bg-neutral-900 border-y border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-white mb-12 text-center">Valores Intransables</h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Value 1 */}
                        <div className="p-6 rounded-xl bg-obsidian border border-white/5 hover:border-industrial-orange/30 transition-all">
                            <div className="bg-industrial-orange/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                                <Shield className="text-industrial-orange w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Seguridad Primero</h3>
                            <p className="text-gray-400 text-sm">
                                "La seguridad no es negociable". Entendemos que detrás de cada casco hay una familia. Cumplimos normas críticas de prevención de riesgos en cada faena.
                            </p>
                        </div>
                        {/* Value 2 */}
                        <div className="p-6 rounded-xl bg-obsidian border border-white/5 hover:border-industrial-orange/30 transition-all">
                            <div className="bg-industrial-orange/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                                <Leaf className="text-industrial-orange w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Medio Ambiente</h3>
                            <p className="text-gray-400 text-sm">
                                Construimos pensando en el impacto. Optimizamos el uso de materiales (reducción de escombros) y gestionamos residuos industriales de forma responsable.
                            </p>
                        </div>
                        {/* Value 3 */}
                        <div className="p-6 rounded-xl bg-obsidian border border-white/5 hover:border-industrial-orange/30 transition-all">
                            <div className="bg-industrial-orange/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                                <Award className="text-industrial-orange w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Excelencia & Calidad</h3>
                            <p className="text-gray-400 text-sm">
                                El "Visto Bueno" (VB) no es un trámite, es nuestra firma. No entregamos una partida hasta que técnicamente sea perfecta.
                            </p>
                        </div>
                        {/* Value 4 */}
                        <div className="p-6 rounded-xl bg-obsidian border border-white/5 hover:border-industrial-orange/30 transition-all">
                            <div className="bg-industrial-orange/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                                <Heart className="text-industrial-orange w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Empatía con el Cliente</h3>
                            <p className="text-gray-400 text-sm">
                                Entendemos que una obra es una inversión mayor. Cuidamos el presupuesto del cliente como si fuera propio, evitando adicionales injustificados.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
