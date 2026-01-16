export interface Project {
    id: string;
    slug: string;
    title: string;
    subtitle: string;
    category: "Salud" | "Comercial" | "Industrial" | "Residencial";
    client: string;
    location: string;
    year: number;
    image: string;
    challenge: string;
    solution: string;
    specs: string[]; // List of specific technical points
    differentiator: string; // "Diferenciador BYL" or "Valor Agregado"
}

export const projects: Project[] = [
    {
        id: "1",
        slug: "reconstruccion-hospital-sotero-del-rio",
        title: "Reconstrucción Estructural y Oficinas Centrales",
        subtitle: "Hospital Dr. Sótero del Río",
        category: "Salud",
        client: "Red de Salud Pública - Hospital Dr. Sótero del Río",
        location: "Puente Alto, Región Metropolitana",
        year: 2007,
        image: "/assets/project-hospital.png",
        challenge: "Desarme integral de la antigua posta de emergencia y posterior reconstrucción para la modernización del servicio de atención médica.",
        solution: "Construcción de edificio administrativo de 3 niveles con una solución de vigas IP y sistema de placa colaborante para asegurar la integridad estructural. Implementación de tabiquería interior en vulcometal, reforzada estratégicamente con riostras metálicas.",
        specs: [
            "Vigas IP de alta resistencia sísmica",
            "Sistema de Placa Colaborante (Metaldeck)",
            "Tabiquería Volcometal reforzada",
            "Cumplimiento de estándares de asepsia hospitalaria"
        ],
        differentiator: "Ejecución bajo estrictos protocolos de supervisión técnica, garantizando la continuidad operativa de un recinto de salud crítico durante la fase de obra."
    },
    {
        id: "2",
        slug: "montaje-estructural-hotel-somelier",
        title: "Montaje Estructural y Sistema de Ascensores",
        subtitle: "Hotel Somelier",
        category: "Comercial",
        client: "Hotel Somelier",
        location: "Casco Histórico, Santiago Centro",
        year: 2022,
        image: "/assets/project-mall.png", // Using mall image as placeholder for commercial/hotel
        challenge: "Construcción y montaje de estructura metálica en altura (9 pisos) en espacios confinados propios de la edificación en el centro de la capital.",
        solution: "Desarrollo de estructura soporte para sistema de ascensores con una elevación de 9 pisos. Diseño y protección estructural bajo normativas de seguridad vigentes.",
        specs: [
            "Montaje de estructura metálica en altura",
            "Logística de precisión en zona urbana densa",
            "Coordinación técnica mediante MANIFOLD",
            "Soldadura calificada en terreno"
        ],
        differentiator: "Experiencia comprobada en montajes metálicos complejos para el sector turismo y hotelería con logística 'Just-in-Time'."
    },
    {
        id: "3",
        slug: "revestimiento-bodegas-industriales-quilicura",
        title: "Revestimiento Técnico y Terminaciones Industriales",
        subtitle: "Bodegas Industriales de Gran Escala",
        category: "Industrial",
        client: "Operadores Logísticos Privados",
        location: "Sector Industrial de Quilicura, Santiago",
        year: 2024,
        image: "/assets/project-warehouse.png",
        challenge: "Intervención técnica en una superficie de aproximadamente 14,000 m2 asegurando durabilidad y estética corporativa.",
        solution: "Instalación de revestimiento perimetral en todas las caras de las estructuras. Aplicación de terminaciones industriales de alto estándar (yeso, pasta, pintura técnica).",
        specs: [
            "14,000 m2 de revestimiento industrial",
            "Terminaciones de alto tráfico",
            "Pintura técnica de alta durabilidad",
            "Validación por etapas (Protocolo VB)"
        ],
        differentiator: "Garantía de entrega mediante protocolo 'VB' (Visto Bueno), asegurando que la estética y protección cumplan con requerimientos industriales de alta exigencia."
    },
    {
        id: "4",
        slug: "habilitacion-clinica-alemana",
        title: "Habilitación Consultas Médicas",
        subtitle: "Clínica Alemana",
        category: "Salud",
        client: "Clínica Alemana",
        location: "Vitacura, Región Metropolitana",
        year: 2023,
        image: "/assets/project-clinic.png",
        challenge: "Habilitación de espacios de consulta con altos estándares de terminación y aislación acústica.",
        solution: "Implementación de tabiquería volumétrica, cielos clínicos y redes eléctricas de alta complejidad separadas por especialidad.",
        specs: [
            "Aislación acústica certificada",
            "Cielos falsos clínicos",
            "Redes eléctricas de alta complejidad",
            "Terminaciones finas"
        ],
        differentiator: "Trabajo silencioso y limpio para no interrumpir la operación de otras áreas del centro médico."
    }
];
