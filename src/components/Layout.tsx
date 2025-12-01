import React from 'react';
import { Mic, Layers, Video, Settings, Menu } from 'lucide-react';
import { cn } from '../lib/utils';

interface LayoutProps {
    children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
    return (
        <div className="min-h-screen bg-background text-white flex flex-col md:flex-row">
            {/* Sidebar */}
            <aside className="w-full md:w-64 bg-surface border-r border-white/5 flex-shrink-0">
                <div className="p-6 flex items-center gap-2 border-b border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                        <Mic className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-bold text-xl tracking-tight">VozVisual</span>
                </div>

                <nav className="p-4 space-y-2">
                    <NavItem icon={<Mic />} label="Subir Audio" active />
                    <NavItem icon={<Layers />} label="Estilo Visual" />
                    <NavItem icon={<Settings />} label="Configuración" />
                    <NavItem icon={<Video />} label="Exportar" />
                </nav>

                <div className="mt-auto p-6 border-t border-white/5">
                    <div className="text-xs text-zinc-500">
                        © 2024 VozVisual AI
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
                    <h1 className="font-medium text-zinc-200">Nuevo Proyecto</h1>
                    <button className="md:hidden p-2 hover:bg-white/5 rounded-md">
                        <Menu className="w-5 h-5" />
                    </button>
                    <div className="hidden md:flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-zinc-800 to-zinc-700 border border-white/10" />
                    </div>
                </header>
                <div className="p-6 md:p-10 max-w-5xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
    return (
        <button
            className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                active
                    ? "bg-primary/10 text-primary border border-primary/20"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-white/5"
            )}
        >
            {React.cloneElement(icon as React.ReactElement<{ size: number }>, { size: 18 })}
            {label}
        </button>
    );
}
