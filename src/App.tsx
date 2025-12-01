import { useState } from 'react';
import { Layout } from './components/Layout';
import { AudioUploader } from './components/AudioUploader';
import { StyleSelector, type VideoStyle } from './components/StyleSelector';
import { AudioSettings } from './components/AudioSettings';
import { ProcessViewer } from './components/ProcessViewer';
import { ResultView } from './components/ResultView';
import { ArrowRight, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type Step = 'upload' | 'style' | 'settings' | 'processing' | 'result';

function App() {
  const [step, setStep] = useState<Step>('upload');
  const [file, setFile] = useState<File | null>(null);
  const [style, setStyle] = useState<VideoStyle>('pizarra');
  const [useAiVoice, setUseAiVoice] = useState(false);
  const [accent, setAccent] = useState('mx');

  const nextStep = () => {
    if (step === 'upload' && file) setStep('style');
    else if (step === 'style') setStep('settings');
    else if (step === 'settings') setStep('processing');
  };

  const prevStep = () => {
    if (step === 'style') setStep('upload');
    else if (step === 'settings') setStep('style');
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        {/* Progress Header */}
        {step !== 'processing' && step !== 'result' && (
          <div className="mb-8 flex items-center gap-2 text-sm text-zinc-500">
            <span className={step === 'upload' ? "text-primary font-medium" : ""}>1. Audio</span>
            <span>/</span>
            <span className={step === 'style' ? "text-primary font-medium" : ""}>2. Estilo</span>
            <span>/</span>
            <span className={step === 'settings' ? "text-primary font-medium" : ""}>3. Ajustes</span>
          </div>
        )}

        <AnimatePresence mode="wait">
          {step === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-3xl font-bold mb-2">Comencemos con tu audio</h2>
              <p className="text-zinc-400 mb-8">Sube el episodio de tu podcast o grabación de voz.</p>

              <AudioUploader onFileSelect={(f) => setFile(f)} />

              <div className="mt-8 flex justify-end">
                <button
                  onClick={nextStep}
                  disabled={!file}
                  className="bg-primary hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-3 rounded-xl font-medium flex items-center gap-2 transition-all"
                >
                  Continuar <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 'style' && (
            <motion.div
              key="style"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-3xl font-bold mb-2">Elige el estilo visual</h2>
              <p className="text-zinc-400 mb-8">¿Cómo quieres que se vea tu video explicativo?</p>

              <StyleSelector selectedStyle={style} onSelect={setStyle} />

              <div className="mt-8 flex justify-between">
                <button
                  onClick={prevStep}
                  className="text-zinc-400 hover:text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" /> Atrás
                </button>
                <button
                  onClick={nextStep}
                  className="bg-primary hover:bg-indigo-600 text-white px-8 py-3 rounded-xl font-medium flex items-center gap-2 transition-all"
                >
                  Continuar <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-3xl font-bold mb-2">Ajustes de Audio</h2>
              <p className="text-zinc-400 mb-8">Personaliza la voz y el idioma.</p>

              <AudioSettings
                useAiVoice={useAiVoice}
                setUseAiVoice={setUseAiVoice}
                accent={accent}
                setAccent={setAccent}
              />

              <div className="mt-8 flex justify-between">
                <button
                  onClick={prevStep}
                  className="text-zinc-400 hover:text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" /> Atrás
                </button>
                <button
                  onClick={nextStep}
                  className="bg-white text-black hover:bg-zinc-200 px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-white/10"
                >
                  Generar Video <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 'processing' && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="py-12"
            >
              <h2 className="text-3xl font-bold mb-2 text-center">Creando tu video...</h2>
              <p className="text-zinc-400 mb-12 text-center">Esto puede tomar unos minutos. No cierres esta pestaña.</p>
              <ProcessViewer onComplete={() => setStep('result')} />
            </motion.div>
          )}

          {step === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <ResultView onReset={() => {
                setFile(null);
                setStep('upload');
              }} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}

export default App;
