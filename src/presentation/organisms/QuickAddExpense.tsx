'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, Car, Coffee, Home, Zap, CreditCard, Banknote, Smartphone, X } from 'lucide-react';
import { useTransactionStore } from '@/infrastructure/store/useTransactionStore';
import { useUIStore } from '@/infrastructure/store/useUIStore';

const CATEGORIES = [
  { id: 'comida', icon: Utensils, label: 'Comida', color: 'bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400' },
  { id: 'transporte', icon: Car, label: 'Transporte', color: 'bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400' },
  { id: 'ocio', icon: Coffee, label: 'Ocio', color: 'bg-purple-100 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400' },
  { id: 'servicios', icon: Zap, label: 'Servicios', color: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400' },
  { id: 'extras', icon: Home, label: 'Extras', color: 'bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400' },
];

const PAYMENT_METHODS = [
  { id: 'yape', label: 'Yape', icon: Smartphone },
  { id: 'plin', label: 'Plin', icon: Smartphone },
  { id: 'efectivo', label: 'Efectivo', icon: Banknote },
  { id: 'tarjeta', label: 'Tarjeta', icon: CreditCard },
];

export const QuickAddExpense = () => {
  const { addTransaction } = useTransactionStore();
  const { isAddModalOpen, closeAddModal } = useUIStore();

  const [amount, setAmount] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('comida');
  const [selectedMethod, setSelectedMethod] = useState('yape');
  const [note, setNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || isNaN(Number(amount))) return;

    addTransaction({
      amount: parseFloat(amount),
      category: selectedCategory,
      method: selectedMethod,
      note,
    });

    // Reset and close
    setAmount('');
    setNote('');
    closeAddModal();
  };

  return (
    <AnimatePresence>
      {isAddModalOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAddModal}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-sm z-[101]"
          >
            <div className="bg-white dark:bg-[#121212] rounded-[2rem] p-6 shadow-2xl shadow-gray-200/50 dark:shadow-black/50 border border-gray-100 dark:border-white/5 font-sans relative overflow-hidden">
              <button 
                onClick={closeAddModal}
                className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">Nuevo Gasto</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                {/* Input de Monto Gigante */}
                <div className="flex flex-col items-center justify-center py-4 bg-gray-50 dark:bg-white/5 rounded-3xl">
                  <span className="text-sm font-medium text-gray-400 mb-1">Monto (S/)</span>
                  <div className="flex items-center">
                    <span className="text-4xl font-light text-gray-400 mr-1">S/</span>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="bg-transparent text-5xl font-semibold text-gray-900 dark:text-white w-full text-center outline-none placeholder-gray-300 dark:placeholder-gray-700 max-w-[200px]"
                      autoFocus
                    />
                  </div>
                </div>

                {/* Selector de Categorías - Scroll Horizontal para pulgar */}
                <div>
                  <label className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 block">Categoría</label>
                  <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`snap-start shrink-0 flex flex-col items-center justify-center w-[72px] h-[72px] rounded-2xl transition-all ${
                          selectedCategory === cat.id 
                            ? `ring-2 ring-offset-2 ring-indigo-500 dark:ring-offset-[#121212] ${cat.color} shadow-sm` 
                            : 'bg-gray-50 dark:bg-white/5 text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10'
                        }`}
                      >
                        <cat.icon size={24} className="mb-1" strokeWidth={1.5} />
                        <span className="text-[10px] font-medium tracking-wide">{cat.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Método de Pago */}
                <div>
                  <label className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 block">Método de pago</label>
                  <div className="grid grid-cols-4 gap-2">
                    {PAYMENT_METHODS.map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setSelectedMethod(method.id)}
                        className={`flex flex-col items-center justify-center p-2 rounded-xl transition-colors ${
                          selectedMethod === method.id
                            ? 'bg-gray-900 text-white dark:bg-white dark:text-black shadow-md'
                            : 'bg-gray-50 dark:bg-white/5 text-gray-500 hover:bg-gray-100'
                        }`}
                      >
                        <method.icon size={18} className="mb-1" />
                        <span className="text-[10px] font-medium">{method.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Nota Opcional */}
                <input
                  type="text"
                  placeholder="Añadir una nota (opcional)..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-gray-200 text-sm px-4 py-4 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/50 transition-shadow placeholder-gray-400"
                />

                {/* Botón de Guardar */}
                <button
                  type="submit"
                  disabled={!amount}
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:active:scale-100 text-white rounded-2xl font-semibold text-lg shadow-lg shadow-indigo-600/30 transition-transform active:scale-[0.98]"
                >
                  Guardar Gasto
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
