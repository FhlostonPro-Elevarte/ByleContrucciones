
export interface Service {
    id: string;
    slug: string;
    title: string;
    shortDescription: string;
    fullDescription: string;
    icon: string; // Lucide icon name matching
    image: string;
    features: string[];
    methodology: {
        title: string;
        description: string;
    }[];
    technicalSpecs: string[]; // "Vigas IP", "Placa Colaborante", etc.
    geoKeywords: string[]; // For SEO injection
    relatedProjectCategory: "Industrial" | "Salud" | "Comercial" | "Residencial";
}

export const services: Service[] = [
    {
        id: "1",
        slug: "ingenieria-y-obras-civiles",
        title: "Ingeniería y Obras Civiles",
        shortDescription: "Ejecución integral de proyectos de alta complejidad. Desde el movimiento de tierra hasta la entrega llave en mano.",
        fullDescription: `
            En BYL Construcciones SPA, entendemos la ingeniería civil como la base del desarrollo productivo.
            Ofrecemos servicios que abarcan desde el diseño inicial y el movimiento de tierras hasta la puesta en marcha de infraestructura crítica, con trayectoria sólida desde 2007.
            
            Nos especializamos en la configuración y montaje de estructuras industriales y sistemas de elevación, así como en el desarme y reconstrucción de recintos médicos y oficinas administrativas de alta complejidad.
            Nuestro enfoque garantiza que cada milímetro cuente, asegurando la integridad estructural y la continuidad operativa de nuestros clientes.
        `,
        icon: "Hammer",
        image: "/assets/project-hospital.png",
        features: [
            "Diseño y Proyección Técnica",
            "Movimiento de Tierras Masivo",
            "Infraestructura de Salud (Hospitalaria)",
            "Pavimentación Industrial y Urbanización",
            "Operación y Mantención Preventiva"
        ],
        methodology: [
            {
                title: "Protocolo 'VB' (Visto Bueno)",
                description: "Revisión técnica por etapas donde cada partida requiere la validación explícita del cliente para asegurar calidad y estética antes de avanzar."
            },
            {
                title: "Gestión con MANIFOLD",
                description: "Uso de herramienta propietaria para la distribución clara de instrucciones y seguimiento riguroso del desarrollo de obra en tiempo real."
            },
            {
                title: "Seguridad y Medio Ambiente",
                description: "Valores intransables de honestidad y protección ambiental aplicados a cada servicio, minimizando el impacto del entorno."
            }
        ],
        technicalSpecs: [
            "Hormigón Armado y Fundaciones",
            "Vigas IP de alta resistencia",
            "Sistema de Placa Colaborante",
            "Redes de agua potable (PPR)",
            "Sistemas de drenaje profundo"
        ],
        geoKeywords: ["Puente Alto", "Santiago Centro", "La Florida", "San Bernardo", "Quilicura"],
        relatedProjectCategory: "Salud" // Best fit for the description provided
    },
    {
        id: "2",
        slug: "estructuras-metalicas",
        title: "Estructuras Metálicas de Alta Precisión",
        shortDescription: "Fabricación y montaje de estructuras pesadas y livianas. Expertos en trabajo en altura y naves industriales.",
        fullDescription: `
            Desarrollamos ingeniería de detalle para la fabricación y montaje de estructuras metálicas de alta complejidad.
            Nuestra experticia abarca desde naves industriales de gran luz sin pilares intermedios hasta el refuerzo estructural de edificaciones existentes mediante ingeniería inversa.
            
            Utilizamos acero de alta ley y cumplimos con las normativas más exigentes de soldadura y montaje, garantizando estructuras sismo-resistentes y duraderas.
        `,
        icon: "Zap",
        image: "/assets/project-detail.png",
        features: [
            "Naves Industriales y Galpones",
            "Refuerzo Estructural (Ingeniería Inversa)",
            "Montaje en Altura",
            "Soldadura Calificada (AWS)",
            "Fabricación de Piezas Especiales"
        ],
        methodology: [
            {
                title: "Precisión Milimétrica",
                description: "Corte y soldadura con estándares industriales para asegurar calce perfecto en obra."
            },
            {
                title: "Control de Calidad MANIFOLD",
                description: "Trazabilidad completa de cada elemento estructural desde la fábrica hasta el montaje."
            }
        ],
        technicalSpecs: [
            "Vigas IP",
            "Placa Colaborante",
            "Soldadura TIG/MIG Certificada",
            "Perfiles Tubulares y Doble T",
            "Protección Anticorrosiva Industrial"
        ],
        geoKeywords: ["Renca", "Quilicura", "Lampa", "Pudahuel", "Santiago Industrial"],
        relatedProjectCategory: "Industrial"
    },
    {
        id: "3",
        slug: "construccion-habitacional",
        title: "Construcción Habitacional y Social",
        shortDescription: "Desarrollo de proyectos residenciales de alto estándar y vivienda social. Normativa térmica y acústica garantizada.",
        fullDescription: `
            Transformamos espacios habitables con un enfoque en la calidad de vida y la durabilidad.
            Ejecutamos proyectos residenciales de alto estándar, condominios y viviendas sociales, cumpliendo escrupulosamente con la normativa térmica y acústica vigente en Chile.
            
            Entendemos que la vivienda es el núcleo de la familia, por lo que aplicamos terminaciones finas y soluciones constructivas que aseguran confort y plusvalía.
        `,
        icon: "Truck",
        image: "/assets/hero-main.png", // Placeholder until housing image is ready
        features: [
            "Condominios y Extensiones Urbanas",
            "Vivienda Social (SERVIU)",
            "Remodelaciones y Ampliaciones",
            "Terminaciones Finas (Mansardas)",
            "Aislación Térmica y Acústica"
        ],
        methodology: [
            {
                title: "Terminaciones al Detalle",
                description: "Nuestro protocolo 'VB' asegura que los acabados cumplan con las expectativas estéticas más altas del cliente."
            },
            {
                title: "Eficiencia Energética",
                description: "Implementación rigurosa de aislación EIFS y termopaneles."
            }
        ],
        technicalSpecs: [
            "Albañilería Confinada y Armada",
            "Tabiquería Vulcometal",
            "Panel Estucable",
            "Yeso-Cartón de alta densidad",
            "Techumbre y Hojalatería de Zinc-Alum"
        ],
        geoKeywords: ["Puente Alto", "La Florida", "Peñalolén", "Las Condes", "Providencia"],
        relatedProjectCategory: "Residencial"
    },
    {
        id: "4",
        slug: "revestimientos-e-instalaciones",
        title: "Revestimientos e Instalaciones Técnicas",
        shortDescription: "Soluciones técnicas de vanguardia para interiores y exteriores. Tabiquería, climas y redes de fluidos.",
        fullDescription: `
            Proveemos el acabado técnico y funcional que su infraestructura necesita.
            Somos expertos en la instalación de sistemas de tabiquería de alto rendimiento, cielos técnicos y revestimientos de fachada que mejoran la eficiencia energética y la estética corporativa.
            
            Además, ejecutamos instalaciones sanitarias y de redes de fluidos industriales con materiales de última generación como PPR, garantizando cero fugas y larga vida útil.
        `,
        icon: "Hammer",
        image: "/assets/project-warehouse.png",
        features: [
            "Tabiquería de Vulcometal y Volcometal",
            "Cielos Falsos (Americanos y Clínicos)",
            "Panel Estucable y Sistemas EIFS",
            "Instalaciones Sanitarias (Agua/Alcantarillado)",
            "Pintura Técnica Industrial"
        ],
        methodology: [
            {
                title: "Acabados Perfectos",
                description: "Supervisión constante para asegurar plomos, niveles y superficies impecables."
            },
            {
                title: "Materiales Certificados",
                description: "Uso exclusivo de marcas líderes en el mercado para garantizar garantías."
            }
        ],
        technicalSpecs: [
            "Tabiquería Vulcometal",
            "Sistema EIFS",
            "Redes PPR (Termofusión)",
            "Cielos Modulares",
            "Cerámicas y Porcelanatos Industriales"
        ],
        geoKeywords: ["Santiago Centro", "Providencia", "Vitacura", "Estación Central", "Huechuraba"],
        relatedProjectCategory: "Comercial"
    }
];
