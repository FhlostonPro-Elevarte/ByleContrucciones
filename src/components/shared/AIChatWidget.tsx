"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MessageSquare, X, Send, HardHat, Loader2, User } from "lucide-react";
import { cn } from "@/lib/utils";

type Message = {
    role: "user" | "assistant";
    content: string;
};

export function AIChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: "assistant", content: "Estimado, soy el Ingeniero Virtual de ByL. Analizo la factibilidad técnica de proyectos industriales y de salud. ¿En qué puedo asesorarlo hoy?" }
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setInput("");
        setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
        setIsLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: userMessage }),
            });

            if (!response.ok) throw new Error("Error en la comunicación");

            const data = await response.json();
            setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
        } catch (error) {
            setMessages((prev) => [...prev, { role: "assistant", content: "Disculpe, estamos experimentando una alta demanda en nuestros servidores de cálculo. Por favor intente nuevamente en unos instantes." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-4">
            {/* Widget Container */}
            {isOpen && (
                <div className="bg-obsidian border border-white/10 rounded-2xl shadow-2xl w-[90vw] md:w-[400px] h-[500px] flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300">

                    {/* Header */}
                    <div className="bg-surface p-4 border-b border-white/10 flex justify-between items-center">
                        <div className="flex items-center space-x-3">
                            <div className="bg-industrial-orange/10 p-2 rounded-full">
                                <HardHat className="text-industrial-orange h-5 w-5" />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-sm">Ingeniería ByL (AI)</h3>
                                <div className="flex items-center space-x-1">
                                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                    <span className="text-xs text-gray-400">En línea</span>
                                </div>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                            <X className="h-5 w-5" />
                        </Button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-obsidian/50">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={cn(
                                    "flex items-start max-w-[85%] space-x-2",
                                    msg.role === "user" ? "ml-auto" : "mr-auto"
                                )}
                            >
                                {msg.role === "assistant" && (
                                    <div className="bg-surface border border-white/10 p-1.5 rounded-full mt-1 shrink-0">
                                        <HardHat className="h-4 w-4 text-industrial-orange" />
                                    </div>
                                )}
                                <div
                                    className={cn(
                                        "p-3 rounded-2xl text-sm shadow-sm",
                                        msg.role === "user"
                                            ? "bg-industrial-orange text-white rounded-tr-none"
                                            : "bg-surface border border-white/10 text-gray-200 rounded-tl-none"
                                    )}
                                >
                                    {msg.content}
                                </div>
                                {msg.role === "user" && (
                                    <div className="bg-white/10 p-1.5 rounded-full mt-1 shrink-0">
                                        <User className="h-4 w-4 text-gray-200" />
                                    </div>
                                )}
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex items-start mr-auto space-x-2 max-w-[85%]">
                                <div className="bg-surface border border-white/10 p-1.5 rounded-full mt-1 shrink-0">
                                    <HardHat className="h-4 w-4 text-industrial-orange" />
                                </div>
                                <div className="bg-surface border border-white/10 p-3 rounded-2xl rounded-tl-none text-gray-400 text-sm flex items-center space-x-2">
                                    <Loader2 className="h-4 w-4 animate-spin text-industrial-orange" />
                                    <span>Analizando requerimiento...</span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-surface border-t border-white/10">
                        <form onSubmit={handleSubmit} className="flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Escriba su consulta..."
                                className="flex-1 bg-obsidian border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-industrial-orange transition-colors"
                            />
                            <Button type="submit" size="icon" disabled={isLoading} className={cn("shrink-0", isLoading ? "opacity-50" : "")}>
                                <Send className="h-4 w-4" />
                            </Button>
                        </form>
                    </div>

                </div>
            )}

            {/* Toggle Button */}
            <div className="relative group z-50">
                {/* Pulse Ring */}
                <div className="absolute -inset-1 bg-industrial-orange/30 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />

                <Button
                    onClick={() => setIsOpen(!isOpen)}
                    size="lg"
                    className="relative rounded-full h-16 w-16 shadow-[0_0_20px_rgba(244,93,34,0.4)] border-2 border-white/10 bg-grid-white/[0.05] bg-obsidian hover:bg-neutral-900 text-industrial-orange overflow-hidden transition-all duration-300 group-hover:scale-105"
                >
                    <div className="absolute inset-0 bg-industrial-orange/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {isOpen ? (
                        <X className="h-6 w-6 relative z-10" />
                    ) : (
                        <div className="flex flex-col items-center justify-center relative z-10">
                            < HardHat className="h-7 w-7" strokeWidth={2.5} />
                        </div>
                    )}
                </Button>

                {/* Floating Label (Only when closed) */}
                {!isOpen && (
                    <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-obsidian border border-white/10 px-3 py-1.5 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 whitespace-nowrap pointer-events-none">
                        <span className="text-xs font-semibold text-gray-200">Asistente Virtual</span>
                        <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 border-t-[6px] border-t-transparent border-l-[6px] border-l-white/10 border-b-[6px] border-b-transparent"></div>
                    </div>
                )}
            </div>
        </div>
    );
}
