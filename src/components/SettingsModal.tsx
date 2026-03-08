import React from 'react';
import { X, RotateCcw, Sun, Moon, Monitor, Type, Palette } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { motion, AnimatePresence } from 'motion/react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { 
    theme, updateTheme, 
    accentColor, updateAccentColor, 
    fontSize, updateFontSize, 
    resetSettings 
  } = useSettings();

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div 
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="bg-white dark:bg-stone-900 brutal-card w-full max-w-md overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          <div className="p-4 border-b-2 border-ink flex justify-between items-center bg-neon/10">
            <h2 className="text-xl font-bold uppercase tracking-tight flex items-center gap-2">
              <Palette className="w-5 h-5" />
              Settings / সেটিংস
            </h2>
            <button onClick={onClose} className="p-1 hover:bg-ink/10 rounded-full transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6 space-y-8 max-h-[70vh] overflow-y-auto">
            {/* Theme */}
            <section className="space-y-3">
              <label className="col-header flex items-center gap-2">
                <Monitor className="w-4 h-4" />
                App Theme / থিম
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'light', icon: Sun, label: 'Light' },
                  { id: 'dark', icon: Moon, label: 'Dark' },
                  { id: 'system', icon: Monitor, label: 'System' }
                ].map(({ id, icon: Icon, label }) => (
                  <button
                    key={id}
                    onClick={() => updateTheme(id as any)}
                    className={`flex flex-col items-center gap-2 p-3 border-2 transition-all ${
                      theme === id 
                        ? 'bg-ink text-white border-ink' 
                        : 'border-ink/20 hover:border-ink'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase">{label}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Accent Color */}
            <section className="space-y-3">
              <label className="col-header flex items-center gap-2">
                <Palette className="w-4 h-4" />
                Accent Color / কালার
              </label>
              <div className="flex flex-wrap gap-3">
                {[
                  { id: 'emerald', color: '#10b981' },
                  { id: 'blue', color: '#3b82f6' },
                  { id: 'purple', color: '#a855f7' },
                  { id: 'orange', color: '#f97316' },
                  { id: 'rose', color: '#f43f5e' }
                ].map(({ id, color }) => (
                  <button
                    key={id}
                    onClick={() => updateAccentColor(id as any)}
                    className={`w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center ${
                      accentColor === id ? 'border-ink scale-110' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: color }}
                  >
                    {accentColor === id && <div className="w-3 h-3 bg-white rounded-full shadow-sm" />}
                  </button>
                ))}
              </div>
            </section>

            {/* Font Size */}
            <section className="space-y-3">
              <label className="col-header flex items-center gap-2">
                <Type className="w-4 h-4" />
                Font Size / ফন্ট সাইজ
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'small', label: 'Small' },
                  { id: 'medium', label: 'Medium' },
                  { id: 'large', label: 'Large' }
                ].map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => updateFontSize(id as any)}
                    className={`p-2 border-2 text-sm font-bold uppercase transition-all ${
                      fontSize === id 
                        ? 'bg-ink text-white border-ink' 
                        : 'border-ink/20 hover:border-ink'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </section>
          </div>

          <div className="p-4 border-t-2 border-ink bg-stone-50 dark:bg-stone-800 flex justify-between items-center">
            <button 
              onClick={resetSettings}
              className="flex items-center gap-2 text-sm font-bold uppercase text-rose-600 hover:text-rose-700 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset / রিসেট
            </button>
            <button 
              onClick={onClose}
              className="brutal-btn px-6 py-2 font-bold uppercase text-sm"
            >
              Done / ঠিক আছে
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SettingsModal;
