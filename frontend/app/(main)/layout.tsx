import React from 'react';
import TopBar from '../../components/layout/TopBar';
import Header from '../../components/layout/Header';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Sidebar from '../../components/layout/Sidebar';
import CartDrawer from '../../components/cart/CartDrawer';

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      <TopBar />
      <Header />
      <Navbar />
      
      {/* Client overlays */}
      <Sidebar inline={false} />
      <CartDrawer />
      
      {/* Page contents */}
      <main className="flex-1 w-full max-w-[96%] mx-auto px-4 py-6 md:py-8">
        {children}
      </main>

      <Footer />
    </div>
  );
}
