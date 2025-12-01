
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { CheckCircle2 } from 'lucide-react';

export type VideoStyle = 'pizarra' | 'anime' | 'papercraft' | '3d-minimal' | 'cyberpunk' | 'watercolor';

interface StyleSelectorProps {
    selectedStyle: VideoStyle;
    onSelect: (style: VideoStyle) => void;
}

const STYLES: { id: VideoStyle; name: string; description: string; color: string }[] = [
    { id: 'pizarra', name: 'Pizarra Blanca', description: 'Explicación dibujada a mano estilo whiteboard.', color: 'bg-emerald-500' },
    { id: 'anime', name: 'Anime Japonés', description: 'Estilo de animación japonesa vibrante.', color: 'bg-pink-500' },
    { id: 'papercraft', name: 'Papercraft', description: 'Mundo hecho de papel recortado y texturas.', color: 'bg-amber-500' },
    { id: '3d-minimal', name: '3D Minimalista', description: 'Formas geométricas limpias y modernas.', color: 'bg-blue-500' },
    { id: 'cyberpunk', name: 'Cyberpunk', description: 'Futurista, neón y alta tecnología.', color: 'bg-violet-500' },
    { id: 'watercolor', name: 'Acuarela', description: 'Artístico, suave y fluido.', color: 'bg-cyan-500' },
];

export function StyleSelector({ selectedStyle, onSelect }: StyleSelectorProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {STYLES.map((style) => (
                <motion.div
                    key={style.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSelect(style.id)}
                    className={cn(
                        "relative p-4 rounded-xl border cursor-pointer transition-all duration-200 overflow-hidden group",
                        selectedStyle === style.id
                            ? "bg-primary/10 border-primary"
                            : "bg-surface border-white/5 hover:border-white/10"
                    )}
                >
                    <div className={cn("absolute top-0 right-0 p-3 opacity-0 transition-opacity", selectedStyle === style.id && "opacity-100")}>
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>

                    <div className={cn("w-10 h-10 rounded-lg mb-3 flex items-center justify-center text-white font-bold text-lg shadow-lg", style.color)}>
                        {style.name[0]}
                    </div>

                    <h3 className={cn("font-medium mb-1", selectedStyle === style.id ? "text-primary" : "text-zinc-200")}>
                        {style.name}
                    </h3>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                        {style.description}
                    </p>
                </motion.div>
            ))}
        </div>
    );
}
