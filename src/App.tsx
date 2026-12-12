import { AmbientBackground } from './components/AmbientBackground';
import { CursorSpotlight } from './components/CursorSpotlight';
import { FloatingDock } from './components/os/FloatingDock';
import { StickyRightRail } from './components/os/StickyRightRail';
import { WindowManagerLayer } from './components/os/WindowManagerLayer';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { TimelineContactSection } from './components/sections/TimelineContactSection';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { WindowManagerProvider } from './context/WindowManagerContext';

export default function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <WindowManagerProvider>
          <div
            className="relative min-h-screen transition-colors duration-500"
            style={{ color: 'var(--text-primary)' }}
          >
            {/* Bright Luminous Scroll-Linked Parallax Mesh Background */}
            <AmbientBackground />

            {/* Full Frosted Glass Sidebar (Mirrors cleanly in RTL) */}
            <StickyRightRail />

            {/* Main Portfolio Content (Logical padding mirrors seamlessly in RTL) */}
            <main className="relative z-20 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:ps-10 lg:pe-[248px] xl:ps-14 xl:pe-[268px]">
              <HeroSection />
              <ProjectsSection />
              <SkillsSection />
              <TimelineContactSection />
            </main>

            {/* Draggable Glass OS Window Layer */}
            <WindowManagerLayer />

            {/* Full 6-Icon macOS Glass Floating Dock */}
            <FloatingDock />

            {/* Elastic Difference Cursor (Velocity Squash & Stretch, Desktop Only) */}
            <CursorSpotlight />
          </div>
        </WindowManagerProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}
