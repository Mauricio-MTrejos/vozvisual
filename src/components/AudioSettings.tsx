
import { Mic2, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

interface AudioSettingsProps {
    useAiVoice: boolean;
    setUseAiVoice: (val: boolean) => void;
    accent: string;
    setAccent: (val: string) => void;
}

export function AudioSettings({ useAiVoice, setUseAiVoice, accent, setAccent }: AudioSettingsProps) {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                    onClick={() => setUseAiVoice(false)}
                    className={cn(
                        "p-4 rounded-xl border text-left transition-all",
                        !useAiVoice
                            ? "bg-primary/10 border-primary"
                            : "bg-surface border-white/5 hover:border-white/10"
                    )}
                >
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-lg bg-zinc-800 text-zinc-400">
                            <Mic2 className="w-5 h-5" />
                        </div>
                        <span className="font-medium text-zinc-200">Audio Original</span>
                    </div>
                    <p className="text-xs text-zinc-500">
                        Usar el audio tal cual lo subiste. Ideal para podcasts ya editados.
                    </p>
                </button>

                <button
                    onClick={() => setUseAiVoice(true)}
                    className={cn(
                        "p-4 rounded-xl border text-left transition-all",
                        useAiVoice
                            ? "bg-primary/10 border-primary"
                            : "bg-surface border-white/5 hover:border-white/10"
                    )}
                >
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
                            <Sparkles className="w-5 h-5" />
                        </div>
                        <span className="font-medium text-zinc-200">Generar Voz IA</span>
                    </div>
                    <p className="text-xs text-zinc-500">
                        Clonar tu voz o usar una voz sintética con acento específico.
                    </p>
                </button>
            </div>

            {useAiVoice && (
                <div className="bg-surface border border-white/5 rounded-xl p-6 animate-in fade-in slide-in-from-top-4 duration-300">
                    <label className="block text-sm font-medium text-zinc-400 mb-3">
                        Seleccionar Acento Latino
                    </label>
                    <select
                        value={accent}
                        onChange={(e) => setAccent(e.target.value)}
                        className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                        <option value="mx">Español (México) - Neutro</option>
                        <option value="co">Español (Colombia) - Suave</option>
                        <option value="ar">Español (Argentina) - Rioplatense</option>
                        <option value="es">Español (España) - Castellano</option>
                        <option value="cl">Español (Chile)</option>
                        <option value="pe">Español (Perú)</option>
                    </select>
                    <p className="text-xs text-zinc-500 mt-3">
                        La IA adaptará el tono y la cadencia al acento seleccionado manteniendo la claridad.
                    </p>
                </div>
            )}
        </div>
    );
}
