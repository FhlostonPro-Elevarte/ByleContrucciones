"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function WhatsAppButton() {
    // Replace with actual number if available, otherwise use a placeholder
    const phoneNumber = "56967684972";
    const message = "Hola, me gustaría cotizar un proyecto con ByL.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 left-6 z-50 group"
        >
            <div className="absolute -inset-1 bg-green-500/30 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />
            <Button
                size="lg"
                className="rounded-full h-14 w-14 bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:shadow-[0_0_30px_rgba(37,211,102,0.6)] transition-all flex items-center justify-center p-0"
            >
                <div className="flex flex-col items-center justify-center">
                    <MessageCircle className="h-7 w-7 fill-current" />
                </div>
            </Button>

            {/* Tooltip */}
            <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 bg-obsidian border border-white/10 px-3 py-1.5 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0 whitespace-nowrap pointer-events-none">
                <span className="text-xs font-semibold text-gray-200">Hablemos por WhatsApp</span>
                <div className="absolute left-[-6px] top-1/2 -translate-y-1/2 border-t-[6px] border-t-transparent border-r-[6px] border-r-white/10 border-b-[6px] border-b-transparent"></div>
            </div>
        </a>
    );
}
