
import { Download, Play, RefreshCw } from 'lucide-react';

interface ResultViewProps {
    onReset: () => void;
}

export function ResultView({ onReset }: ResultViewProps) {
    return (
        <div className="max-w-4xl mx-auto animate-in fade-in zoom-in-95 duration-500">
            <div className="aspect-video bg-black rounded-2xl border border-white/10 overflow-hidden relative group shadow-2xl mb-8">
                {/* Fake Video Player */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-900/20 to-purple-900/20">
                    <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center cursor-pointer hover:scale-110 transition-transform group-hover:bg-white/20">
                        <Play className="w-8 h-8 text-white ml-1" />
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="flex items-center gap-4">
                        <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
                            <div className="w-1/3 h-full bg-primary" />
                        </div>
                        <span className="text-xs font-medium text-white">04:20 / 12:45</span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-2">¡Tu video está listo!</h2>
                    <p className="text-zinc-400">
                        Generado en formato MP4 (1080p). Disponible por 24 horas.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={onReset}
                        className="px-6 py-3 rounded-xl border border-white/10 text-zinc-300 hover:bg-white/5 font-medium flex items-center gap-2 transition-colors"
                    >
                        <RefreshCw className="w-4 h-4" />
                        Crear Nuevo
                    </button>
                    <button className="px-6 py-3 rounded-xl bg-white text-black hover:bg-zinc-200 font-bold flex items-center gap-2 transition-colors shadow-lg shadow-white/10">
                        <Download className="w-4 h-4" />
                        Descargar Video
                    </button>
                </div>
            </div>
        </div>
    );
}
