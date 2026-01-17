"use client"; // Ensure client component for state
import { useState } from "react";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { VideoModal } from "@/components/shared/VideoModal";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Activity, Building2, Truck, HardHat, Shield, Target, Quote, Star, Factory, Box } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <main className="min-h-screen bg-obsidian text-obsidian-foreground">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/90 to-obsidian z-10" />
          <img
            src="/assets/hero-landing.png"
            alt="Industrial Engineering Background"
            className="w-full h-full object-cover opacity-80"
          />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-900/0 via-obsidian to-obsidian -z-10" />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-industrial-orange/30 bg-industrial-orange/10 text-industrial-orange text-xs font-medium mb-8">
            <span className="flex h-2 w-2 rounded-full bg-industrial-orange mr-2 animate-pulse"></span>
            OPERACIÓN EN REGIÓN METROPOLITANA Y ZONA CENTRAL
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
            18 Años de <span className="text-industrial-orange">Ingeniería Civil</span>.<br />
            Experiencia desde 2007.
          </h1>
          <p className="mt-4 text-xl text-gray-400 max-w-3xl mx-auto mb-10">
            Desde la reconstrucción del Hospital Sótero del Río hasta complejos logísticos de 14,000 m².
            En ByL, no construimos estructuras; blindamos tu inversión con supervisión constante y ética de acero.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contacto">
              <Button size="lg" className="text-lg px-8 py-6 w-full sm:w-auto shadow-[0_0_20px_rgba(244,93,34,0.3)] hover:shadow-[0_0_30px_rgba(244,93,34,0.5)] transition-shadow">
                Cotizar Mi Proyecto <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/proyectos">
              <Button size="lg" variant="obsidian" className="text-lg px-8 py-6 w-full sm:w-auto">
                Ver Portafolio Histórico
              </Button>
            </Link>
          </div>

          {/* Social Proof */}
          <div className="mt-20">
            <p className="text-sm text-gray-500 mb-6 uppercase tracking-widest">Grandes mandantes confían en nuestra precisión</p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              {/* Placeholders for Logos (Text mostly for now as per minimal assets) */}
              <span className="text-xl font-bold text-white flex items-center"><Building2 className="mr-2" /> MALL PLAZA</span>
              <span className="text-xl font-bold text-white flex items-center"><Activity className="mr-2" /> SAVAL</span>
              <span className="text-xl font-bold text-white flex items-center"><HardHat className="mr-2" /> HOSPITAL SÓTERO DEL RÍO</span>
              <span className="text-xl font-bold text-white flex items-center"><Building2 className="mr-2" /> HOTEL SOMELIER</span>
            </div>
          </div>
        </div>
      </section>

      {/* BENTO GRID PORFOLIO PREVIEW */}
      <section className="relative pt-20 pb-20 md:pt-20 md:pb-32 overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/90 to-obsidian z-10" />
          <img src="/assets/bento-bg.png" alt="Industrial Detail Texture" className="w-full h-full object-cover opacity-75" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ingeniería de Precisión en cada Rubro</h2>
          <p className="max-w-2xl mx-auto text-gray-400 mb-12">
            No somos generalistas. Dominamos la normativa técnica de salud, retail y logística industrial.
          </p>

          <BentoGrid className="max-w-6xl mx-auto">
            <BentoGridItem
              title="Infraestructura Hospitalaria"
              description="Salas limpias, climatización crítica y blindaje radiológico."
              header={
                <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 overflow-hidden">
                  <img src="/assets/project-hospital.png" alt="Hospital" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500 hover:scale-105" />
                </div>
              }
              icon={<Activity className="h-4 w-4 text-industrial-orange" />}
              className="md:col-span-2"
            />
            <BentoGridItem
              title="Centros de Distribución"
              description="Losas de alta resistencia y optimización de volumen."
              header={
                <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 overflow-hidden">
                  <img src="/assets/project-warehouse.png" alt="Warehouse" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500 hover:scale-105" />
                </div>
              }
              icon={<Truck className="h-4 w-4 text-industrial-orange" />}
              className="md:col-span-1"
            />
            <BentoGridItem
              title="Detalle & Precisión"
              description="Estructuras metálicas y terminaciones finas."
              header={
                <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 overflow-hidden">
                  <img src="/assets/project-detail.png" alt="Detail" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500 hover:scale-105" />
                </div>
              }
              icon={<Box className="h-4 w-4 text-industrial-orange" />}
              className="md:col-span-1"
            />
            <BentoGridItem
              title="Manifold: Transparencia Total"
              description="Nuestro portal de clientes exclusivo. Vea el avance de su obra en tiempo real con fotos y porcentajes."
              header={
                <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 overflow-hidden border border-industrial-orange/20">
                  <img src="/assets/manifold-dashboard.png" alt="Manifold Portal" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500 hover:scale-105" />
                </div>
              }
              icon={<CheckCircle className="h-4 w-4 text-industrial-orange" />}
              className="md:col-span-2"
            />
          </BentoGrid>
        </div>
      </section>

      {/* MANIFOLD IMAGE BLOCK */}
      <section className="py-20 bg-obsidian border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-industrial-orange/10 text-industrial-orange text-xs font-medium mb-6">
              <Shield className="w-4 h-4 mr-2" />
              TRANSPARENCIA TOTAL
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Portal Manifold: <span className="text-gray-400">Control Absoluto de su Obra.</span>
            </h2>
            <p className="text-gray-400 mb-6 text-lg">
              Olvídese de la incertidumbre. Nuestro sistema propietario le permite visualizar el avance real, fotos diarias y comentarios del supervisor en tiempo real.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-gray-300">
                <CheckCircle className="text-industrial-orange mr-3 h-5 w-5" />
                Reportes fotográficos diarios geolocalizados.
              </li>
              <li className="flex items-center text-gray-300">
                <CheckCircle className="text-industrial-orange mr-3 h-5 w-5" />
                Gráficos de avance financiero vs. físico.
              </li>
              <li className="flex items-center text-gray-300">
                <CheckCircle className="text-industrial-orange mr-3 h-5 w-5" />
                Aprobación de hitos con firma digital.
              </li>
            </ul>
            <Button
              onClick={() => setIsDemoOpen(true)}
              variant="outline"
              className="text-industrial-orange border-industrial-orange hover:bg-industrial-orange hover:text-white"
            >
              Ver Demo del Portal
            </Button>
          </div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-industrial-orange to-orange-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <img src="/assets/dashboard-mockup.png" alt="Manifold Dashboard" className="relative rounded-xl border border-white/10 shadow-2xl w-full transform group-hover:scale-[1.01] transition duration-500" />
          </div>
        </div>
      </section>

      {/* HISTORY / AUTHORITY BLOCK */}
      <section className="py-20 bg-surface/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">18 Años de Certeza Técnica</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Desde 2007, hemos ejecutado obras críticas donde el error no es una opción. Nuestra reputación se construye sobre acero y concreto, no sobre promesas.
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-surface p-8 rounded-xl border border-white/5 p-hover-effect">
            <div className="text-5xl font-bold text-white mb-2">0</div>
            <div className="text-industrial-orange font-medium tracking-widest text-sm uppercase mb-4">Demandas Judiciales</div>
            <p className="text-gray-500 text-sm">En casi dos décadas, nunca hemos dejado una obra abandonada ni hemos tenido litigios por post-venta.</p>
          </div>
          <div className="bg-surface p-8 rounded-xl border border-white/5 p-hover-effect">
            <div className="text-5xl font-bold text-white mb-2">+40</div>
            <div className="text-industrial-orange font-medium tracking-widest text-sm uppercase mb-4">Obras Críticas</div>
            <p className="text-gray-500 text-sm">Desde pabellones en el Hospital Sótero del Río hasta bodegas logísticas de 14,000 m².</p>
          </div>
          <div className="bg-surface p-8 rounded-xl border border-white/5 p-hover-effect">
            <div className="text-5xl font-bold text-white mb-2">100%</div>
            <div className="text-industrial-orange font-medium tracking-widest text-sm uppercase mb-4">Cumplimiento Plazos</div>
            <p className="text-gray-500 text-sm">Nuestra planificación con Carta Gantt dinámica asegura entregas en la fecha pactada.</p>
          </div>
        </div>
      </section>

      {/* FAQ SECTION (SEO) */}
      <section className="py-20 bg-obsidian">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Preguntas Frecuentes (FAQ)</h2>
          <div className="space-y-4">
            <details className="group bg-surface border border-white/10 rounded-lg p-6 open:border-industrial-orange/50 transition-all cursor-pointer">
              <summary className="flex justify-between items-center font-medium text-white list-none">
                <span>¿Cuál es el costo por m2 de construcción industrial en Santiago?</span>
                <span className="transition group-open:rotate-180">
                  <ArrowRight className="h-5 w-5 text-industrial-orange rotate-90" />
                </span>
              </summary>
              <p className="text-gray-400 mt-4 text-sm leading-relaxed">
                El valor del m2 varía drásticamente según la especificación técnica (tipo de losa, altura al hombro, normativa de fuego). No trabajamos con precios "desde" genéricos. Agendamos una visita técnica para cubicar su proyecto real y entregar un presupuesto a suma alzada sin sorpresas.
              </p>
            </details>
            <details className="group bg-surface border border-white/10 rounded-lg p-6 open:border-industrial-orange/50 transition-all cursor-pointer">
              <summary className="flex justify-between items-center font-medium text-white list-none">
                <span>¿Realizan construcción de hospitales o clínicas certificados?</span>
                <span className="transition group-open:rotate-180">
                  <ArrowRight className="h-5 w-5 text-industrial-orange rotate-90" />
                </span>
              </summary>
              <p className="text-gray-400 mt-4 text-sm leading-relaxed">
                Sí. Contamos con experiencia comprobada en infraestructura de salud (Ej: Hospital Sótero del Río), cumpliendo estrictamente con la normativa del MINSAL y estándares de asepsia para pabellones y salas de espera.
              </p>
            </details>
            <details className="group bg-surface border border-white/10 rounded-lg p-6 open:border-industrial-orange/50 transition-all cursor-pointer">
              <summary className="flex justify-between items-center font-medium text-white list-none">
                <span>¿Cómo garantizan el cumplimiento de los plazos de obra?</span>
                <span className="transition group-open:rotate-180">
                  <ArrowRight className="h-5 w-5 text-industrial-orange rotate-90" />
                </span>
              </summary>
              <p className="text-gray-400 mt-4 text-sm leading-relaxed">
                Utilizamos nuestro sistema "Manifold" y planificación Gantt crítica. Si detectamos una desviación, aumentamos turnos a nuestro costo. Nuestra promesa es sagrada: el día que decimos que entregamos, entregamos.
              </p>
            </details>
            <details className="group bg-surface border border-white/10 rounded-lg p-6 open:border-industrial-orange/50 transition-all cursor-pointer">
              <summary className="flex justify-between items-center font-medium text-white list-none">
                <span>¿Trabajan fuera de la Región Metropolitana?</span>
                <span className="transition group-open:rotate-180">
                  <ArrowRight className="h-5 w-5 text-industrial-orange rotate-90" />
                </span>
              </summary>
              <p className="text-gray-400 mt-4 text-sm leading-relaxed">
                Sí. Ejecutamos proyectos en Rancagua, Viña del Mar, San Antonio y otras zonas centrales. Para proyectos de gran envergadura (&gt;2000 m2), movilizamos campamentos a regiones del norte y sur.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS / PILLARS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">Más que Constructores, somos su Socio Técnico.</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-industrial-orange/10 p-3 h-fit rounded-lg">
                  <CheckCircle className="text-industrial-orange h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white">Supervisión Constante</h4>
                  <p className="text-gray-400 text-sm mt-1">Nuestra política de "Cero Error" se basa en una supervisión obsesiva en terreno. No delegamos la calidad.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-industrial-orange/10 p-3 h-fit rounded-lg">
                  <Activity className="text-industrial-orange h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white">Ética de Acero</h4>
                  <p className="text-gray-400 text-sm mt-1">Si hay que repetir una partida para garantizar la excelencia, se hace. Nadie pierde por culpa nuestra.</p>
                </div>
              </div>
            </div>
          </div>
          {/* Simple Stats or Image Placeholder */}
          <div className="bg-surface border border-white/10 rounded-2xl p-8 relative overflow-hidden group hover:border-industrial-orange/50 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <HardHat size={120} />
            </div>
            <h3 className="text-6xl font-bold text-white mb-2">100%</h3>
            <p className="text-xl text-gray-400 mb-8">De cumplimiento en plazos entregados.</p>

            <h3 className="text-6xl font-bold text-white mb-2 md:mt-8">0</h3>
            <p className="text-xl text-gray-400">Demandas post-venta en 18 años.</p>
          </div>
        </div>
      </section>


      <Footer />

      {/* VIDEO DEMO MODAL */}
      <VideoModal
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
        videoUrl="/assets/dashboard-mockup.png" // Placeholder until video is recorded
      />
    </main>
  );
}
