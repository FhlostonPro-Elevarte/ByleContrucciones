"use client";

import { useState } from "react";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function ContactoPage() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        rubro: "",
        m2: "",
        detalles: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            // Combine extra fields into the message
            const combinedMessage = `
Rubro: ${formData.rubro}
M2 Estimados: ${formData.m2}
Detalles: ${formData.detalles}
            `.trim();

            const { error: dbError } = await supabase.from('leads').insert({
                full_name: formData.name,
                email: formData.email,
                phone: formData.phone,
                message: combinedMessage,
                source: 'web_form',
                status: 'new'
            });

            if (dbError) throw dbError;

            setSuccess(true);
            setFormData({ name: "", phone: "", email: "", rubro: "", m2: "", detalles: "" });

        } catch (err: any) {
            console.error("Error submitting lead:", err);
            setError("Error al enviar la solicitud. Por favor, intente nuevamente o contáctenos por WhatsApp.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-obsidian text-obsidian-foreground">
            <Navbar />
            <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-16">
                    {/* Contact Info (Static) */}
                    <div>
                        <span className="text-industrial-orange font-bold tracking-wider uppercase text-sm">Hablemos de su proyecto</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 mt-2">Ingeniería que responde</h1>
                        <p className="text-gray-400 text-lg mb-12">
                            Complete el formulario y un supervisor técnico (no un vendedor) analizará la factibilidad de su requerimiento en menos de 24 horas.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start space-x-4">
                                <Phone className="text-industrial-orange h-6 w-6 mt-1" />
                                <div>
                                    <h3 className="text-white font-bold text-lg">Teléfono Directo</h3>
                                    <p className="text-gray-400">+56 9 6768 4972</p>
                                    <p className="text-xs text-gray-500 mt-1">Lunes a Viernes, 08:30 - 18:30</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <Mail className="text-industrial-orange h-6 w-6 mt-1" />
                                <div>
                                    <h3 className="text-white font-bold text-lg">Email Corporativo</h3>
                                    <p className="text-gray-400">contacto@bylconstrucciones.cl</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <MapPin className="text-industrial-orange h-6 w-6 mt-1" />
                                <div>
                                    <h3 className="text-white font-bold text-lg">Cobertura</h3>
                                    <p className="text-gray-400">Puente Alto, La Florida, Quilicura, Renca y todo RM.</p>
                                    <p className="text-xs text-gray-500 mt-1">Disponibilidad para viajes a regiones según envergadura.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-surface border border-white/10 rounded-2xl p-8">
                        {success ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-12 animate-in fade-in zoom-in duration-500">
                                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6">
                                    <CheckCircle className="w-10 h-10 text-green-500" />
                                </div>
                                <h3 className="text-3xl font-bold text-white mb-2">¡Solicitud Recibida!</h3>
                                <p className="text-gray-400 mb-8 max-w-sm">
                                    Nuestro equipo técnico ha sido notificado. Analizaremos su requerimiento y le contactaremos a la brevedad.
                                </p>
                                <Button onClick={() => setSuccess(false)} variant="outline" className="border-white/20 text-white hover:bg-white/10">
                                    Enviar otra solicitud
                                </Button>
                            </div>
                        ) : (
                            <>
                                <h3 className="text-2xl font-bold text-white mb-6">Solicitud de Cotización</h3>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-300">Nombre</label>
                                            <input
                                                name="name"
                                                required
                                                value={formData.name}
                                                onChange={handleChange}
                                                type="text"
                                                className="w-full bg-obsidian border border-white/10 rounded-md p-3 text-white focus:border-industrial-orange focus:outline-none placeholder:text-gray-600"
                                                placeholder="Juan Pérez"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-300">Teléfono</label>
                                            <input
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                type="tel"
                                                className="w-full bg-obsidian border border-white/10 rounded-md p-3 text-white focus:border-industrial-orange focus:outline-none placeholder:text-gray-600"
                                                placeholder="+56 9..."
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-300">Email</label>
                                        <input
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            type="email"
                                            className="w-full bg-obsidian border border-white/10 rounded-md p-3 text-white focus:border-industrial-orange focus:outline-none placeholder:text-gray-600"
                                            placeholder="nombre@empresa.com"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-300">Rubro del Proyecto</label>
                                        <select
                                            name="rubro"
                                            value={formData.rubro}
                                            onChange={handleChange}
                                            className="w-full bg-obsidian border border-white/10 rounded-md p-3 text-white focus:border-industrial-orange focus:outline-none"
                                        >
                                            <option value="">Seleccione una opción...</option>
                                            <option value="Industrial / Bodega">Industrial / Bodega</option>
                                            <option value="Salud / Clínica">Salud / Clínica</option>
                                            <option value="Domiciliario">Domiciliario (Casa Completa)</option>
                                            <option value="Remodelación">Remodelación / Ampliación</option>
                                            <option value="Otro">Otro</option>
                                        </select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-300">Metros Cuadrados Estimados</label>
                                        <input
                                            name="m2"
                                            value={formData.m2}
                                            onChange={handleChange}
                                            type="number"
                                            className="w-full bg-obsidian border border-white/10 rounded-md p-3 text-white focus:border-industrial-orange focus:outline-none placeholder:text-gray-600"
                                            placeholder="Ej: 140"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-300">Detalles</label>
                                        <textarea
                                            name="detalles"
                                            value={formData.detalles}
                                            onChange={handleChange}
                                            className="w-full bg-obsidian border border-white/10 rounded-md p-3 text-white focus:border-industrial-orange focus:outline-none h-32 placeholder:text-gray-600"
                                            placeholder="Describa brevemente lo que necesita..."
                                        />
                                    </div>

                                    {error && (
                                        <div className="bg-red-500/10 border border-red-500/50 p-3 rounded-lg flex items-center gap-2 text-red-500 text-sm">
                                            <AlertCircle className="w-4 h-4" />
                                            {error}
                                        </div>
                                    )}

                                    <Button size="lg" className="w-full bg-industrial-orange hover:bg-white hover:text-industrial-orange text-white" disabled={loading}>
                                        {loading ? (
                                            <>
                                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                                Enviando...
                                            </>
                                        ) : (
                                            "Enviar Solicitud"
                                        )}
                                    </Button>
                                    <p className="text-xs text-center text-gray-500">Sus datos están protegidos. Recibirá respuesta en 24 hrs.</p>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
