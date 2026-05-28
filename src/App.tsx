import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { ViewType } from './types';
import Sidebar from './components/Sidebar';
import OmniSearch from './components/OmniSearch';
import Dashboard from './views/Dashboard';
import CRMPipeline from './views/CRMPipeline';
import InternalWiki from './views/InternalWiki';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [searchFocusToken, setSearchFocusToken] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchFocusToken(prev => prev + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-500">
        {/* Main Layout */}
        <div className="flex">
          {/* Sidebar */}
          <Sidebar
            expanded={isSidebarExpanded}
            onToggleExpanded={() => setIsSidebarExpanded(prev => !prev)}
            currentView={currentView}
            onViewChange={setCurrentView}
            onSearchOpen={() => setSearchFocusToken(prev => prev + 1)}
          />

          {/* Main Content */}
          <main
            className={`flex-1 min-h-screen transition-[margin] duration-300 ${
              isSidebarExpanded ? 'ml-64' : 'ml-20'
            }`}
          >
            <div className="sticky top-0 z-40 px-8 pt-6 pb-4 bg-slate-100/90 dark:bg-slate-950/90 backdrop-blur">
              <OmniSearch onNavigate={setCurrentView} focusToken={searchFocusToken} />
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentView}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.28, ease: 'easeInOut' }}
                className="px-8 pb-8"
              >
                {currentView === 'dashboard' && <Dashboard />}
                {currentView === 'crm' && <CRMPipeline />}
                {currentView === 'wiki' && <InternalWiki onNavigate={setCurrentView} />}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
