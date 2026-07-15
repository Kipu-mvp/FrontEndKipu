'use client';

import React, { useEffect, useState } from 'react';
import { useTransactionStore } from '@/infrastructure/store/useTransactionStore';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, YAxis } from 'recharts';

const COLORS = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#8b5cf6'];

export default function AnalyticsPage() {
  const { transactions } = useTransactionStore();
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  // Agrupar por categoría
  const categoryDataMap = transactions.reduce((acc, tx) => {
    acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(categoryDataMap).map(([name, value], index) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value,
    color: COLORS[index % COLORS.length]
  }));

  // Agrupar por método (simulación de barras)
  const methodDataMap = transactions.reduce((acc, tx) => {
    acc[tx.method] = (acc[tx.method] || 0) + tx.amount;
    return acc;
  }, {} as Record<string, number>);

  const barData = Object.entries(methodDataMap).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    total: value
  }));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Analíticas</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Comprende en qué gastas tu dinero.</p>
      </header>

      {transactions.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-white/5 rounded-3xl border border-dashed border-gray-200 dark:border-gray-800 text-gray-500">
          Añade gastos para ver tus analíticas.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Gráfico de Dona */}
          <div className="bg-white dark:bg-[#121212] p-6 rounded-[2rem] shadow-lg shadow-gray-200/50 dark:shadow-black/50 border border-gray-100 dark:border-white/5">
            <h2 className="text-lg font-semibold mb-6">Gastos por Categoría</h2>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
                    itemStyle={{ color: '#000', fontWeight: 600 }}
                  />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
            {/* Leyenda */}
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              {pieData.map((entry, i) => (
                <div key={i} className="flex items-center gap-1.5 text-sm font-medium">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                  <span className="text-gray-600 dark:text-gray-300">{entry.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Gráfico de Barras */}
          <div className="bg-white dark:bg-[#121212] p-6 rounded-[2rem] shadow-lg shadow-gray-200/50 dark:shadow-black/50 border border-gray-100 dark:border-white/5">
            <h2 className="text-lg font-semibold mb-6">Por Método de Pago</h2>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(0,0,0,0.05)' }} 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }} 
                  />
                  <Bar dataKey="total" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
