import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Button } from "@/components/ui/button";
import { MapPin, CheckCircle } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

// Define Metadata logic here properly for a server component
type Props = {
    params: Promise<{ slug: string }>;
};

// Valid communes
const validCommunes: Record<string, string> = {
    "puente-alto": "Puente Alto",
    "la-florida": "La Florida",
    "quilicura": "Quilicura",
    "renca": "Renca",
    "santiago-centro": "Santiago Centro",
    "las-condes": "Las Condes",
    "providencia": "Providencia",
    "maipu": "Maipú",
    "san-bernardo": "San Bernardo",
};

export async function generateMetadata({ params }: Props) {
    const { slug } = await params;
    const communeName = validCommunes[slug];

    if (!communeName) {
        return {
            title: "Construcción en Región Metropolitana | ByL",
        };
    }

    return {
        title: `Constructora en ${communeName} - Obras Civiles y Montaje | ByL`,
        description: `Empresa constructora líder en ${communeName}. Expertos en obras industriales, remodelaciones y estructuras metálicas. Cotice su proyecto en ${communeName} hoy.`,
    };
}


export default async function ComunaPage({ params }: Props) {
    const { slug } = await params;
    const communeName = validCommunes[slug];

    if (!communeName) {
        notFound(); // Returns 404
    }

    return (
        <main className="min-h-screen bg-obsidian text-obsidian-foreground">
            <Navbar />

            {/* City Specific Hero */}
            <section className="pt-32 pb-20 bg-surface/10 border-b border-white/5">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-industrial-orange/10 rounded-full mb-6 text-industrial-orange">
                        <MapPin className="h-6 w-6 mr-2" />
                        <span className="font-bold uppercase tracking-wider">Cobertura Confirmada en {communeName}</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                        Constructora Especialista en <span className="text-industrial-orange">{communeName}</span>
                    </h1>
                    <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-8">
                        Llevamos 18 años ejecutando obras de alto estándar en la zona de {communeName}.
                        Conocemos la normativa local y contamos con disponibilidad de equipo inmediata.
                    </p>
                    <Link href="/contacto">
                        <Button size="lg">Solicitar Visita en {communeName}</Button>
                    </Link>
                </div>
            </section>

            {/* Local Benefits */}
            <section className="py-20">
                <div className="max-w-4xl mx-auto px-4 grid md:grid-cols-2 gap-8">
                    <div className="bg-surface p-6 rounded-xl border border-white/10">
                        <CheckCircle className="text-industrial-orange mb-4 h-8 w-8" />
                        <h3 className="text-xl font-bold text-white mb-2">Logística Eficiente en {communeName}</h3>
                        <p className="text-gray-400">Minimice costos de traslado. Nuestros equipos de trabajo operan con bases estratégicas cercanas a su comuna.</p>
                    </div>
                    <div className="bg-surface p-6 rounded-xl border border-white/10">
                        <CheckCircle className="text-industrial-orange mb-4 h-8 w-8" />
                        <h3 className="text-xl font-bold text-white mb-2">Normativa Local</h3>
                        <p className="text-gray-400">Expertos en tramitación municipal y regulaciones específicas del plan regulador de {communeName}.</p>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
