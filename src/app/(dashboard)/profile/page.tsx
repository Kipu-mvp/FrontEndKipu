'use client';

import React from 'react';
import { User, Mail, Award, LogOut, ChevronRight } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-2xl mx-auto">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Perfil</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Gestiona tu información personal.</p>
      </header>

      <div className="bg-white dark:bg-[#121212] rounded-[2rem] p-8 shadow-xl shadow-gray-200/50 dark:shadow-black/50 border border-gray-100 dark:border-white/5 text-center">
        <div className="w-24 h-24 mx-auto bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-indigo-500/30 mb-6">
          K
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Usuario Kipu</h2>
        <p className="text-gray-500 dark:text-gray-400 flex items-center justify-center gap-2 mt-2">
          <Mail size={16} /> usuario@kipu.com
        </p>
        
        <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-200 to-yellow-400 text-yellow-900 rounded-full text-sm font-semibold shadow-sm">
          <Award size={16} /> Cuenta Premium
        </div>
      </div>

      <div className="bg-white dark:bg-[#121212] rounded-[2rem] p-4 shadow-lg shadow-gray-200/50 dark:shadow-black/50 border border-gray-100 dark:border-white/5">
        <div className="space-y-2">
          <button className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors text-left">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
                <User size={20} />
              </div>
              <span className="font-medium text-gray-900 dark:text-white">Editar Perfil</span>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </button>
        </div>
      </div>

      <button className="w-full flex items-center justify-center gap-3 p-4 rounded-2xl text-red-600 dark:text-red-400 font-semibold bg-red-50 dark:bg-red-500/10 hover:bg-red-100 dark:hover:bg-red-500/20 transition-colors">
        <LogOut size={20} />
        Cerrar Sesión
      </button>
    </div>
  );
}
