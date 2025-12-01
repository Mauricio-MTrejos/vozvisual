import React, { useState, useRef } from 'react';
import { Upload, FileAudio, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface AudioUploaderProps {
    onFileSelect: (file: File) => void;
}

export function AudioUploader({ onFileSelect }: AudioUploaderProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile && droppedFile.type.startsWith('audio/')) {
            setFile(droppedFile);
            onFileSelect(droppedFile);
        }
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            onFileSelect(selectedFile);
        }
    };

    const removeFile = () => {
        setFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    return (
        <div className="w-full">
            <AnimatePresence mode="wait">
                {!file ? (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className={cn(
                            "relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 cursor-pointer group",
                            isDragging
                                ? "border-primary bg-primary/5 scale-[1.01]"
                                : "border-white/10 hover:border-white/20 hover:bg-white/5"
                        )}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept="audio/*"
                            onChange={handleFileInput}
                        />
                        <div className="w-16 h-16 rounded-full bg-surface border border-white/10 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                            <Upload className="w-8 h-8 text-zinc-400 group-hover:text-primary transition-colors" />
                        </div>
                        <h3 className="text-lg font-semibold text-zinc-200 mb-2">
                            Sube tu audio o arrástralo aquí
                        </h3>
                        <p className="text-zinc-500 text-sm max-w-sm mx-auto">
                            Soporta MP3, WAV, M4A. Máximo 20 minutos.
                            <br />
                            <span className="text-xs opacity-70 mt-2 block">
                                (Simulación: Cualquier archivo de audio funciona)
                            </span>
                        </p>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-surface border border-white/10 rounded-2xl p-6 flex items-center gap-4 relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
                        <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 text-primary">
                            <FileAudio className="w-6 h-6" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-zinc-200 truncate">{file.name}</h4>
                            <p className="text-xs text-zinc-500">
                                {(file.size / (1024 * 1024)).toFixed(2)} MB • Listo para procesar
                            </p>
                        </div>
                        <button
                            onClick={(e) => { e.stopPropagation(); removeFile(); }}
                            className="p-2 hover:bg-white/10 rounded-full text-zinc-400 hover:text-red-400 transition-colors z-10"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Fake waveform */}
                        <div className="absolute bottom-0 left-0 right-0 h-1 flex items-end gap-0.5 opacity-20 px-6 pb-6">
                            {Array.from({ length: 40 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="flex-1 bg-primary rounded-t-sm"
                                    style={{ height: `${Math.random() * 100}%` }}
                                />
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
