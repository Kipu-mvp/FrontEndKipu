'use client';

import React from 'react';
import { Home, PieChart, PlusCircle, Settings, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useUIStore } from '@/infrastructure/store/useUIStore';
import { QuickAddExpense } from '@/presentation/organisms/QuickAddExpense';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  const pathname = usePathname();
  const { openAddModal } = useUIStore();

  const NAV_ITEMS = [
    { name: 'Dashboard', icon: Home, path: '/dashboard' },
    { name: 'Analytics', icon: PieChart, path: '/analytics' },
    { name: 'Profile', icon: User, path: '/profile' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-[#0a0a0a] text-gray-900 dark:text-gray-100 font-sans overflow-hidden transition-colors duration-300 relative">
      
      {/* Global Quick Add Modal */}
      <QuickAddExpense />

      {/* Sidebar para Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white/70 dark:bg-black/50 backdrop-blur-xl border-r border-gray-200 dark:border-gray-800 p-6 z-10">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/30" />
          <h1 className="text-2xl font-bold tracking-tight">KIPU</h1>
        </div>
        
        <nav className="flex-1 space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link key={item.name} href={item.path}>
                <div className={`flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-medium' 
                    : 'hover:bg-gray-100 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400'
                }`}>
                  <item.icon size={20} className={isActive ? 'stroke-2' : 'stroke-[1.5]'} />
                  <span>{item.name}</span>
                </div>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Contenido Principal */}
      <main className="flex-1 overflow-y-auto pb-24 md:pb-0 relative">
        <div className="max-w-5xl mx-auto p-4 md:p-8">
          {children}
        </div>
      </main>

      {/* Bottom Tab Bar para Mobile (Glassmorphism) sin botón central */}
      <motion.nav 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-white/80 dark:bg-black/60 backdrop-blur-2xl border-t border-gray-200 dark:border-gray-800 flex items-center justify-around px-2 pb-safe z-50 rounded-t-[2.5rem] shadow-[0_-10px_40px_rgba(0,0,0,0.05)] dark:shadow-[0_-10px_40px_rgba(0,0,0,0.2)]"
      >
        {NAV_ITEMS.map((item) => (
          <Link key={item.name} href={item.path} className={`flex flex-col items-center gap-1 p-3 transition-colors ${pathname === item.path ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'}`}>
            <item.icon size={24} className={pathname === item.path ? 'stroke-[2.5]' : ''} />
            <span className="text-[10px] font-medium">{item.name}</span>
          </Link>
        ))}
      </motion.nav>
    </div>
  );
};
