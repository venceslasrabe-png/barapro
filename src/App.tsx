import { useCallback, useEffect, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { AccessMatrix } from './components/AccessMatrix';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ClientsSection } from './components/ClientsSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FounderSection } from './components/FounderSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { VideoSection } from './components/VideoSection';
import { DEFAULT_DEMO_MESSAGE, buildWhatsAppUrl } from './data/barapro';

const THEME_STORAGE_KEY = 'barapro-theme-v2';

function getInitialDark(): boolean {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  } catch {
    return false;
  }
}

export default function App() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isDark, setIsDark] = useState<boolean>(getInitialDark);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
      } catch {
        // Ignore storage access errors
      }
      return next;
    });
  }, []);

  const handleJumpToTime = useCallback((seconds: number) => {
    const section = document.getElementById('video');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const video = videoRef.current;
    if (!video) return;

    const seekAndPlay = () => {
      video.currentTime = seconds;
      void video.play().catch(() => {
        // Ignore autoplay restrictions
      });
    };

    if (video.readyState >= 1) {
      seekAndPlay();
    } else {
      video.addEventListener('loadedmetadata', seekAndPlay, { once: true });
      video.load();
    }
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Navbar />

      <main>
        <HeroSection />
        <ClientsSection />
        <VideoSection videoRef={videoRef} onJumpToTime={handleJumpToTime} />
        <AccessMatrix onJumpToTime={handleJumpToTime} />
        <CaseStudiesSection />
        <FounderSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer isDark={isDark} onToggleTheme={handleToggleTheme} />

      {/* Compact floating WhatsApp shortcut */}
      <a
        href={buildWhatsAppUrl(DEFAULT_DEMO_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-3 bottom-3 z-30 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--brand)] px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[var(--brand-hover)] sm:right-4 sm:bottom-4 sm:px-5"
        style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
        aria-label="Écrire à Smith Rabe sur WhatsApp"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        WhatsApp
      </a>
    </div>
  );
}
