"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full z-50 bg-obsidian/80 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="flex items-center gap-2 group">
                            <img src="/assets/LogoSINFONDO.png" alt="ByL Logo" className="h-[76px] w-auto opacity-90 group-hover:opacity-100 transition-opacity" />
                        </Link>
                    </div>
                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-6">
                            <Link href="/" className="text-gray-300 hover:text-white hover:text-industrial-orange px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                Inicio
                            </Link>

                            {/* Empresa Dropdown */}
                            <div className="relative group">
                                <button className="text-gray-300 group-hover:text-white group-hover:text-industrial-orange px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1 outline-none">
                                    Empresa
                                </button>
                                <div className="absolute left-0 mt-0 w-56 rounded-md shadow-lg bg-surface border border-white/10 ring-1 ring-black ring-opacity-5 focus:outline-none opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left z-50">
                                    <div className="py-1">
                                        <Link href="/empresa/quienes-somos" className="block px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-industrial-orange">Quiénes Somos</Link>
                                        <Link href="/empresa/mision-vision" className="block px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-industrial-orange">Misión, Visión y Valores</Link>
                                    </div>
                                </div>
                            </div>

                            {/* Servicios Dropdown */}
                            <Link href="/servicios" className="text-gray-300 hover:text-white hover:text-industrial-orange px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                Servicios
                            </Link>

                            {/* Proyectos Dropdown */}
                            <Link href="/proyectos" className="text-gray-300 hover:text-white hover:text-industrial-orange px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                Proyectos
                            </Link>


                            <Link href="/portal-cliente" className="text-gray-300 hover:text-white hover:text-industrial-orange px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                Portal Cliente
                            </Link>

                            {/* CTA */}
                            <Link href="/contacto">
                                <Button variant="default" size="sm" className="ml-4">
                                    Cotizar Proyecto
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-obsidian border-b border-white/10">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link href="/" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
                            Inicio
                        </Link>
                        <Link href="/servicios" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
                            Servicios
                        </Link>
                        <Link href="/proyectos" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
                            Proyectos
                        </Link>
                        <Link href="/portal-cliente" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
                            Portal Cliente
                        </Link>
                        <Link href="/contacto" className="block w-full">
                            <Button className="w-full mt-4" variant="default">Cotizar Ahora</Button>
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
