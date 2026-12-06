import React, { useEffect, useState } from 'react';
import type { MenuCategoryId, MenuItem } from './data/restaurantData';
import { parsePageFromHash, type ShortlistEntry } from './utils/restaurant';
import { GeometricBackdrop } from './components/BrandMark';
import { IntroSplash } from './components/IntroSplash';
import { Navbar, type PageRoute } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { MenuPage } from './components/MenuPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { ReservationModal } from './components/ReservationModal';

function shouldSkipIntroOnLoad(): boolean {
  if (typeof window === 'undefined') return true;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => !shouldSkipIntroOnLoad());
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parsePageFromHash(window.location.hash) : 'home'
  );
  const [menuCategory, setMenuCategory] = useState<MenuCategoryId>('all');
  const [shortlist, setShortlist] = useState<ShortlistEntry[]>([]);
  const [reserveModalOpen, setReserveModalOpen] = useState(false);

  // Subtle Nidaba-inspired cursor follower ring on fine-pointer desktop devices
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number; active: boolean }>({
    x: -100,
    y: -100,
    active: false,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    const handleMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest('a, button, input, select, textarea'));
      setCursorPos({ x: e.clientX, y: e.clientY, active: isInteractive });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parsePageFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute, category?: MenuCategoryId) => {
    if (category) {
      setMenuCategory(category);
    }
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      const nextHash = page === 'home' ? '#home' : `#${page}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToShortlist = (item: MenuItem) => {
    setShortlist((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id ? { ...e, quantity: e.quantity + 1 } : e
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const handleUpdateShortlistQty = (itemId: string, delta: number) => {
    setShortlist((prev) =>
      prev
        .map((e) => (e.item.id === itemId ? { ...e, quantity: e.quantity + delta } : e))
        .filter((e) => e.quantity > 0)
    );
  };

  return (
    <div className="relative min-h-screen bg-[#160007] text-[#ECE2DC] selection:bg-[#D7282F] selection:text-[#ECE2DC]">
      <GeometricBackdrop />

      {/* Desktop custom editorial cursor ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden lg:block rounded-full border border-[#ECE2DC]/55 transition-transform duration-150 ease-out"
        style={{
          width: cursorPos.active ? 34 : 20,
          height: cursorPos.active ? 34 : 20,
          transform: `translate3d(${cursorPos.x - (cursorPos.active ? 17 : 10)}px, ${
            cursorPos.y - (cursorPos.active ? 17 : 10)
          }px, 0)`,
          opacity: cursorPos.x < 0 ? 0 : 1,
          borderColor: cursorPos.active ? '#D7282F' : 'rgba(236, 226, 220, 0.5)',
        }}
      />

      <IntroSplash visible={showIntro} onDismiss={() => setShowIntro(false)} />

      <Navbar
        currentPage={currentPage}
        onNavigate={(page) => handleNavigate(page)}
        onOpenReserve={() => setReserveModalOpen(true)}
      />

      <main>
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenReserve={() => setReserveModalOpen(true)}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage
            onNavigate={(p) => handleNavigate(p)}
            onOpenReserve={() => setReserveModalOpen(true)}
          />
        )}
        {currentPage === 'menu' && (
          <MenuPage
            key={menuCategory}
            initialCategory={menuCategory}
            shortlist={shortlist}
            onAddToShortlist={handleAddToShortlist}
            onUpdateShortlistQty={handleUpdateShortlistQty}
            onClearShortlist={() => setShortlist([])}
            onReserveWithShortlist={() => setReserveModalOpen(true)}
          />
        )}
        {currentPage === 'contact' && <ContactPage shortlist={shortlist} />}
      </main>

      <Footer
        onNavigate={(p) => handleNavigate(p)}
        onOpenReserve={() => setReserveModalOpen(true)}
      />

      <ReservationModal
        open={reserveModalOpen}
        onClose={() => setReserveModalOpen(false)}
        shortlist={shortlist}
      />
    </div>
  );
}
