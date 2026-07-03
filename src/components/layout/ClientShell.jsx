'use client';

import { useState } from 'react';
import TopAppBar from '@/components/layout/TopAppBar';
import BottomNavBar from '@/components/layout/BottomNavBar';
import NavigationDrawer from '@/components/layout/NavigationDrawer';
import FloatingActions from '@/components/layout/FloatingActions';

export default function ClientShell({ children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <TopAppBar onMenuClick={() => setDrawerOpen(true)} />
      <NavigationDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
      <main className="min-h-[calc(100dvh-72px)] pb-20 md:pb-0">
        {children}
      </main>
      <BottomNavBar />
      <FloatingActions />
    </>
  );
}
