import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Init Supabase (Service Role preferred for API, but Anon works if RLS allows Public Insert)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(request: Request) {
    try {
        const { message } = await request.json();
        const lowerMsg = message.toLowerCase();

        // --- LEAD CAPTURE SYSTEM (CRM) ---
        // Regex to detect contact info
        const emailRegex = /[\w.-]+@[\w.-]+\.\w+/;
        const phoneRegex = /(\+?56)?\s?9\s?\d{4}\s?\d{4}/;

        if (emailRegex.test(message) || phoneRegex.test(message)) {
            console.log("📍 Lead detected in Chatbot:", message);

            // Extract info if possible
            const emailMatch = message.match(emailRegex);
            const phoneMatch = message.match(phoneRegex);
            const email = emailMatch ? emailMatch[0] : "chat_capture@byl.cl";
            const phone = phoneMatch ? phoneMatch[0] : null;

            // Save to Supabase
            await supabase.from('leads').insert({
                full_name: "Chatbot User", // Generic until we ask for name
                email: email,
                phone: phone || "No phone detected",
                message: `[CHATBOT] User Message: ${message}`,
                source: 'chatbot',
                status: 'new',
                notes: 'Capturado automáticamente por el Agente de Ventas'
            });
        }

        // --- INTENT CLASSIFICATION ---

        let reply = "";

        // ... (Keep existing logic) ...

        // 1. GREETING (Warm, Professional, Context-Aware)
        if (lowerMsg.match(/\b(hola|buenos|buenas|hi|hello)\b/)) {
            reply = "¡Bienvenido a ByL Construcciones e Ingeniería! Soy su Ingeniero Virtual. ¿En qué puedo apoyar su proyecto hoy? (Ej: Cotizaciones, Experiencia en Salud, Galpones Industriales)";
        }

        // 2. EXPERIENCE / AUTHORITY
        else if (lowerMsg.match(/\b(experiencia|años|trayectoria|historia)\b/)) {
            reply = "Contamos con **18 años de experiencia sólida** (desde 2007) y más de **140.000 m² construidos**. Desde la reconstrucción crítica del Hospital Sótero del Río hasta complejos logísticos de gran escala. Nuestra firma es sinónimo de cumplimiento y precisión.";
        }

        // 3. SERVICES (The 5 Pillars)
        else if (lowerMsg.match(/\b(servicios|hacen|construyen|realizan|qué haces)\b/)) {
            reply = "Nos especializamos en 5 pilares de Ingeniería Civil:\n1. **Obras Civiles** (Hormigón armado con norma sísmica estricta).\n2. **Estructuras Metálicas** (Montaje de alta tonelaje).\n3. **Construcción Habitacional** (Casas de alto estándar).\n4. **Revestimientos Industriales** (Polyurea, Epóxicos).\n5. **Mantención y Logística** (Continuidad operativa).";
        }

        // 4. QUOTE / PRICE / VALUE PROPOSITION
        else if (lowerMsg.match(/\b(cotizar|precio|valor|costo|presupuesto)\b/)) {
            reply = "En ByL, no competimos por ser la opción 'barata', sino la **definitiva**. Cotizar con nosotros significa blindar su inversión contra fallas y retrasos. Para un presupuesto preliminar, necesito saber: ¿Tipo de Obra y M² aproximados?";
        }

        // 5. PROJECT TYPES (Industrial, warehouse, etc.)
        else if (lowerMsg.match(/\b(galpon|galpón|bodega|nave|industrial)\b/)) {
            reply = "Experiencia comprobada en Naves Industriales y Centros Logísticos (Ej: Centro Logístico Quilicura, 14.000 m²). Optimizamos estructuras de acero para maximizar sus luces libres. ¿Tiene ya un proyecto de arquitectura o necesita diseño desde cero?";
        }

        // 6. HEALTH / CLINICAL
        else if (lowerMsg.match(/\b(salud|hospital|clinica|clínica|cesfam)\b/)) {
            reply = "Nuestra experiencia en infraestructura de salud es crítica (Hospital Sótero del Río). Conocemos las exigencias de asepsia, gases clínicos y normativas MINSAL. Su proyecto estaría en manos de expertos en obras de alta complejidad.";
        }

        // 7. CONTACT / WHATSAPP
        else if (lowerMsg.match(/\b(contacto|whatsapp|llamar|teléfono|fono)\b/)) {
            reply = "Para una atención inmediata, puede escribirnos directamente a nuestro **WhatsApp** (botón en la esquina inferior izquierda) o al formulario de contacto. ¿Prefiere que un Ingeniero Senior lo contacte a usted?";
        }

        // 8. DATA CAPTURE CONFIRMATION (New)
        else if ((emailRegex.test(message) || phoneRegex.test(message)) && !reply) {
            reply = "¡Excelente! He guardado sus datos de contacto en nuestro sistema prioritario. Un Supervisor Técnico de ByL revisará su caso y le contactará a la brevedad. ¿Hay algún detalle adicional que deba saber?";
        }

        // FALLBACK (Contextual logic)
        else {
            reply = "Entiendo. Para poder darle la respuesta técnica más precisa, ¿podría darme un poco más de detalle sobre su requerimiento? (Ej: 'Necesito construir una bodega de 500m2' o 'Busco remodelar oficinas').";
        }

        return NextResponse.json({ reply });

    } catch (error) {
        console.error("Error in chat API:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
