'use client';

import React, { useState } from 'react';
import { Bell, Moon, Sun, DollarSign, Shield, ChevronRight } from 'lucide-react';

export default function SettingsPage() {
  const [isDark, setIsDark] = useState(false);
  const [notifications, setNotifications] = useState(true);

  // Simulación simple para mostrar interactividad
  const toggleDark = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-2xl mx-auto">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Ajustes</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Configura Kipu a tu medida.</p>
      </header>

      <div className="bg-white dark:bg-[#121212] rounded-[2rem] overflow-hidden shadow-xl shadow-gray-200/50 dark:shadow-black/50 border border-gray-100 dark:border-white/5">
        
        {/* Preferencias */}
        <div className="p-4 border-b border-gray-100 dark:border-white/5">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">Preferencias</h3>
          
          <div className="space-y-1">
            <div className="flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-xl">
                  {isDark ? <Moon size={20} /> : <Sun size={20} />}
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Modo Oscuro</p>
                  <p className="text-sm text-gray-500">Alternar tema visual</p>
                </div>
              </div>
              <button 
                onClick={toggleDark}
                className={`w-12 h-6 rounded-full p-1 transition-colors ${isDark ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full transition-transform ${isDark ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded-xl">
                  <Bell size={20} />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Notificaciones</p>
                  <p className="text-sm text-gray-500">Alertas y resúmenes</p>
                </div>
              </div>
              <button 
                onClick={() => setNotifications(!notifications)}
                className={`w-12 h-6 rounded-full p-1 transition-colors ${notifications ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full transition-transform ${notifications ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 rounded-xl">
                  <DollarSign size={20} />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Moneda Principal</p>
                  <p className="text-sm text-gray-500">PEN (S/)</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </div>
          </div>
        </div>

        {/* Seguridad */}
        <div className="p-4">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">Seguridad</h3>
          
          <div className="flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-slate-50 dark:bg-slate-500/10 text-slate-600 dark:text-slate-400 rounded-xl">
                <Shield size={20} />
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Privacidad</p>
                <p className="text-sm text-gray-500">Gestionar mis datos</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  );
}
