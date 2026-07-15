'use client';

import React, { useEffect, useState } from 'react';
import { useTransactionStore } from '@/infrastructure/store/useTransactionStore';
import { useUIStore } from '@/infrastructure/store/useUIStore';
import { ArrowDownRight, TrendingUp, Wallet, Plus } from 'lucide-react';
import { format, isToday, isThisWeek, isThisMonth, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';

export default function DashboardPage() {
  const { transactions } = useTransactionStore();
  const { openAddModal } = useUIStore();
  
  // Para evitar errores de hidratación, solo renderizamos datos locales tras montar
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="h-full flex items-center justify-center">Cargando...</div>;

  // Cálculos rápidos
  const todayTotal = transactions
    .filter(t => isToday(parseISO(t.date)))
    .reduce((acc, t) => acc + t.amount, 0);
    
  const weekTotal = transactions
    .filter(t => isThisWeek(parseISO(t.date)))
    .reduce((acc, t) => acc + t.amount, 0);

  const monthTotal = transactions
    .filter(t => isThisMonth(parseISO(t.date)))
    .reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      <header className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Resumen</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Tus finanzas de un vistazo</p>
        </div>
        <button 
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-4 md:py-3 rounded-2xl font-semibold shadow-lg shadow-indigo-600/30 transition-transform active:scale-95 w-full md:w-auto"
        >
          <Plus size={20} />
          Nuevo Gasto
        </button>
      </header>

      {/* Tarjetas de Resumen */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white shadow-xl shadow-indigo-500/20">
          <div className="flex items-center gap-3 text-indigo-100 mb-4">
            <div className="p-2 bg-white/20 rounded-xl"><Wallet size={20} /></div>
            <span className="font-medium">Hoy</span>
          </div>
          <p className="text-4xl font-semibold tracking-tight">S/ {todayTotal.toFixed(2)}</p>
        </div>
        
        <div className="bg-white dark:bg-[#121212] rounded-3xl p-6 border border-gray-100 dark:border-white/5 shadow-lg shadow-gray-200/50 dark:shadow-black/50">
          <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400 mb-4">
            <div className="p-2 bg-gray-50 dark:bg-white/5 rounded-xl"><TrendingUp size={20} /></div>
            <span className="font-medium">Esta Semana</span>
          </div>
          <p className="text-3xl font-semibold text-gray-900 dark:text-white">S/ {weekTotal.toFixed(2)}</p>
        </div>

        <div className="bg-white dark:bg-[#121212] rounded-3xl p-6 border border-gray-100 dark:border-white/5 shadow-lg shadow-gray-200/50 dark:shadow-black/50">
          <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400 mb-4">
            <div className="p-2 bg-gray-50 dark:bg-white/5 rounded-xl"><ArrowDownRight size={20} /></div>
            <span className="font-medium">Este Mes</span>
          </div>
          <p className="text-3xl font-semibold text-gray-900 dark:text-white">S/ {monthTotal.toFixed(2)}</p>
        </div>
      </div>

      {/* Transacciones Recientes */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold tracking-tight">Recientes</h2>
          {transactions.length > 0 && <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400 cursor-pointer">Ver todas</span>}
        </div>
        
        {transactions.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 dark:bg-white/5 rounded-3xl border border-dashed border-gray-200 dark:border-gray-800">
            <p className="text-gray-500 dark:text-gray-400 mb-4">No has registrado ningún gasto aún.</p>
            <button 
              onClick={openAddModal}
              className="px-6 py-3 bg-white dark:bg-[#1a1a1a] text-indigo-600 dark:text-indigo-400 rounded-xl font-medium shadow-sm hover:shadow-md transition-all border border-gray-100 dark:border-white/10"
            >
              Registrar mi primer gasto
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {transactions.slice(0, 5).map((tx) => (
              <div key={tx.id} className="flex justify-between items-center bg-white dark:bg-[#121212] p-4 rounded-2xl shadow-sm border border-gray-50 dark:border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-50 dark:bg-white/5 rounded-2xl flex items-center justify-center text-xl font-medium text-gray-400 capitalize">
                    {tx.category.substring(0, 2)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white capitalize">{tx.category}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">{tx.note || tx.method}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900 dark:text-white">- S/ {tx.amount.toFixed(2)}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{format(parseISO(tx.date), "d MMM, p", { locale: es })}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
