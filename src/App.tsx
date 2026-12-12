import { useState, useEffect } from 'react';
import { DESIGN_SYSTEMS, DesignVersionId, V5Insight } from './data/v5techData';
import { StudioSwitcher } from './components/StudioSwitcher';
import { ConsultationModal, InsightReaderModal, DesignSystemDrawer } from './components/SharedModals';
import { Version01StudioBento } from './components/versions/Version01StudioBento';
import { Version02KineticGrid } from './components/versions/Version02KineticGrid';
import { Version03ObsidianAI } from './components/versions/Version03ObsidianAI';
import { Version04EditorialPrecision } from './components/versions/Version04EditorialPrecision';

export default function App() {
  const [activeVersion, setActiveVersion] = useState<DesignVersionId>('studio-bento');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingDefaults, setBookingDefaults] = useState<{
    service?: string;
    date?: string;
    scope?: string;
  }>({});
  const [activeInsight, setActiveInsight] = useState<V5Insight | null>(null);

  const activeSpec = DESIGN_SYSTEMS.find((s) => s.id === activeVersion) || DESIGN_SYSTEMS[0];
  const isDarkVersion = activeSpec.mode === 'dark';

  useEffect(() => {
    if (isDarkVersion) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkVersion]);

  const handleSelectVersion = (id: DesignVersionId) => {
    setActiveVersion(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = (opts?: { service?: string; date?: string; scope?: string }) => {
    setBookingDefaults(opts || {});
    setBookingOpen(true);
  };

  return (
    <>
      {activeVersion === 'studio-bento' && (
        <Version01StudioBento
          onOpenBooking={handleOpenBooking}
          onOpenInsight={(post) => setActiveInsight(post)}
        />
      )}

      {activeVersion === 'kinetic-grid' && (
        <Version02KineticGrid
          onOpenBooking={handleOpenBooking}
          onOpenInsight={(post) => setActiveInsight(post)}
        />
      )}

      {activeVersion === 'obsidian-ai' && (
        <Version03ObsidianAI
          onOpenBooking={handleOpenBooking}
          onOpenInsight={(post) => setActiveInsight(post)}
        />
      )}

      {activeVersion === 'editorial-precision' && (
        <Version04EditorialPrecision
          onOpenBooking={handleOpenBooking}
          onOpenInsight={(post) => setActiveInsight(post)}
        />
      )}

      <StudioSwitcher
        activeVersion={activeVersion}
        onSelectVersion={handleSelectVersion}
        onOpenTokens={() => setDrawerOpen(true)}
        isDarkSurface={isDarkVersion}
      />

      <ConsultationModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        dark={isDarkVersion}
        defaultService={bookingDefaults.service}
        defaultDate={bookingDefaults.date}
        defaultScopeNote={bookingDefaults.scope}
      />

      <InsightReaderModal
        insight={activeInsight}
        onClose={() => setActiveInsight(null)}
        dark={isDarkVersion}
        onBookCall={(topic) => handleOpenBooking({ service: topic })}
      />

      <DesignSystemDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activeSpec={activeSpec}
        allSpecs={DESIGN_SYSTEMS}
        onSelectVersion={handleSelectVersion}
      />
    </>
  );
}
