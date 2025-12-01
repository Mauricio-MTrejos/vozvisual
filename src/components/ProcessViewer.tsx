import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Loader2, Terminal } from 'lucide-react';
import { cn } from '../lib/utils';

interface ProcessViewerProps {
    onComplete: () => void;
}

const STEPS = [
    { id: 1, label: "Analizando espectro de audio y cadencia..." },
    { id: 2, label: "Transcribiendo contenido a texto (Whisper)..." },
    { id: 3, label: "Generando storyboard y escenas clave..." },
    { id: 4, label: "Sintetizando voz y sincronizando labios..." },
    { id: 5, label: "Renderizando video final..." },
];

export function ProcessViewer({ onComplete }: ProcessViewerProps) {
    const [currentStep, setCurrentStep] = useState(0);

    useEffect(() => {
        if (currentStep < STEPS.length) {
            const timeout = setTimeout(() => {
                setCurrentStep(prev => prev + 1);
            }, 2500); // 2.5s per step
            return () => clearTimeout(timeout);
        } else {
            setTimeout(onComplete, 1000);
        }
    }, [currentStep, onComplete]);

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-surface border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
                <div className="bg-black/40 p-4 border-b border-white/5 flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-zinc-500" />
                    <span className="text-xs font-mono text-zinc-500">vozvisual-cli — processing</span>
                </div>

                <div className="p-8 space-y-6">
                    {STEPS.map((step, index) => (
                        <div key={step.id} className="flex items-center gap-4">
                            <div className="w-6 flex justify-center">
                                {index < currentStep ? (
                                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                ) : index === currentStep ? (
                                    <Loader2 className="w-5 h-5 text-primary animate-spin" />
                                ) : (
                                    <div className="w-2 h-2 rounded-full bg-zinc-800" />
                                )}
                            </div>

                            <div className={cn(
                                "flex-1 font-mono text-sm transition-colors duration-300",
                                index < currentStep ? "text-zinc-500" :
                                    index === currentStep ? "text-zinc-200" : "text-zinc-700"
                            )}>
                                {step.label}
                            </div>

                            {index === currentStep && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-xs text-primary font-mono"
                                >
                                    [PROCESANDO]
                                </motion.div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="bg-black/20 p-4 border-t border-white/5">
                    <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-primary"
                            initial={{ width: "0%" }}
                            animate={{ width: `${(currentStep / STEPS.length) * 100}%` }}
                            transition={{ duration: 0.5 }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
