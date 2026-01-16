import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Instagram, Linkedin } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-surface border-t border-white/10 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* Brand */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <img src="/assets/LogoSINFONDO.png" alt="ByL Logo" className="h-20 w-auto" />
                    </div>
                    <p className="text-gray-400 text-sm max-w-xs">
                        Ingeniería de Precisión y Construcción Industrial. 18 Años entregando certeza técnica sin fallas de post-venta.
                    </p>
                    <div className="flex space-x-4">
                        <Link href="#" className="hover:text-industrial-orange transition-colors"><Instagram size={20} /></Link>
                        <Link href="#" className="hover:text-industrial-orange transition-colors"><Linkedin size={20} /></Link>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-white">Navegación</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/servicios" className="hover:text-white transition-colors">Servicios Industriales</Link></li>
                        <li><Link href="/proyectos" className="hover:text-white transition-colors">Portafolio</Link></li>
                        <li><Link href="/portal-cliente" className="hover:text-white transition-colors">Portal Cliente (Manifold)</Link></li>
                        <li><Link href="/admin-dashboard" className="hover:text-white transition-colors">Acceso Corporativo</Link></li>
                    </ul>
                </div>

                {/* Contact */}
                <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-white">Contacto Directo</h4>
                    <ul className="space-y-2 text-sm">
                        <li className="flex items-center space-x-2">
                            <Phone size={16} className="text-industrial-orange" />
                            <span>+56 9 6768 4972</span>
                        </li>
                        <li className="flex items-center space-x-2">
                            <Mail size={16} className="text-industrial-orange" />
                            <span>bylconstrucciones.spa@gmail.com</span>
                        </li>
                        <li className="flex items-center space-x-2">
                            <MapPin size={16} className="text-industrial-orange" />
                            <span>Puente Alto, Región Metropolitana</span>
                        </li>
                    </ul>
                </div>

                {/* Micro Form */}
                <div className="space-y-4 bg-obsidian p-4 rounded-lg border border-white/5">
                    <h4 className="text-sm font-semibold text-white">¿Te llamamos?</h4>
                    <p className="text-xs text-gray-500">Déjanos tu email y coordinamos una visita técnica.</p>
                    <form className="space-y-2" action="/api/leads/quick" method="POST">
                        <input
                            type="email"
                            placeholder="nombre@empresa.com"
                            className="w-full bg-surface border border-white/10 rounded px-3 py-2 text-sm focus:outline-none focus:border-industrial-orange text-white"
                            required
                        />
                        <Button variant="default" size="sm" className="w-full">
                            Contactar
                        </Button>
                    </form>
                </div>

                {/* GEO Coverage Module (New Row) */}
                <div className="col-span-1 md:col-span-4 pt-8 mt-8 border-t border-white/5">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h4 className="text-sm font-semibold text-white mb-2">Cobertura GEO Estratégica</h4>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                Operaciones directas en <span className="text-gray-300">Puente Alto, Santiago Centro, La Florida, Quilicura, Renca, San Bernardo y Recoleta</span>. Disponibilidad de movilización a regiones para proyectos de alta envergadura.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold text-white mb-2">Especialidades Técnicas</h4>
                            <p className="text-xs text-gray-400 leading-relaxed">
                                Expertos en <span className="text-gray-300">Vigas IP, Placa colaborante, Tabiquería Vulcometal, Redes PPR, Panel estucable y Terminaciones Finas (Mansarda)</span>.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                <p>&copy; 2026 ByL Construcciones SPA. Todos los derechos reservados.</p>
                <p>Developed with <span className="text-industrial-orange">Obsidian Elite</span> Technology.</p>
            </div>
        </footer>
    );
}
