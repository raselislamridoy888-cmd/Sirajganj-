import React from 'react';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { DarazChannels } from './components/DarazChannels';
import { FlashSaleSection } from './components/FlashSaleSection';
import { PopularCategoriesSection } from './components/PopularCategoriesSection';
import { CategoryBar } from './components/CategoryBar';
import { ProductFeed } from './components/ProductFeed';
import { ProductDetailsModal } from './components/ProductDetailsModal';
import { PostAdModal } from './components/PostAdModal';
import { ChatDrawer } from './components/ChatDrawer';
import { SellerProfileModal } from './components/SellerProfileModal';
import { LocationRadar } from './components/LocationRadar';
import { SafetyGuideModal } from './components/SafetyGuideModal';
import { AuthModal } from './components/AuthModal';
import { CategoryDrawer } from './components/CategoryDrawer';
import { BottomNavBar } from './components/BottomNavBar';
import { BkashOrderModal } from './components/BkashOrderModal';
import { MyOrdersModal } from './components/MyOrdersModal';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors selection:bg-emerald-500 selection:text-white pb-20">
        {/* Navigation Bar */}
        <Navbar />

        {/* Hero Section & Quick Search */}
        <HeroBanner />

        {/* Daraz-Style 10-Channel Quick Shortcuts & Promo Banner */}
        <DarazChannels />

        {/* Daraz-Style Flash Sale with Countdown & Sold Progress */}
        <FlashSaleSection />

        {/* Daraz-Style Popular Categories For You */}
        <PopularCategoriesSection />

        {/* Category Grid Section */}
        <CategoryBar />

        {/* Dynamic Product Feed with Sticky Category Bar & Filters */}
        <div className="flex-1">
          <ProductFeed />
        </div>

        {/* Footer */}
        <Footer />

        {/* Fixed Daraz Bottom Navigation Bar */}
        <BottomNavBar />

        {/* Interactive Modals & Drawers */}
        <CategoryDrawer />
        <ProductDetailsModal />
        <BkashOrderModal />
        <MyOrdersModal />
        <PostAdModal />
        <ChatDrawer />
        <SellerProfileModal />
        <LocationRadar />
        <SafetyGuideModal />
        <AuthModal />
      </div>
    </AppProvider>
  );
}

