import { motion } from 'framer-motion';
import { LayoutDashboard, Users, BookOpen, Search, Sun, Moon, Sparkles, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { ViewType } from '../types';

interface SidebarProps {
  expanded: boolean;
  onToggleExpanded: () => void;
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  onSearchOpen: () => void;
}

const navItems = [
  { id: 'dashboard' as ViewType, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'crm' as ViewType, label: 'CRM Pipeline', icon: Users },
  { id: 'wiki' as ViewType, label: 'Internal Wiki', icon: BookOpen },
];

export default function Sidebar({
  expanded,
  onToggleExpanded,
  currentView,
  onViewChange,
  onSearchOpen,
}: SidebarProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.aside
      initial={{ x: -90, opacity: 0 }}
      animate={{ x: 0, opacity: 1, width: expanded ? 256 : 80 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="fixed left-0 top-0 h-screen bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 flex flex-col shadow-sm z-50 transition-colors duration-500"
    >
      {/* Logo */}
      <div className="p-4 border-b border-slate-100 dark:border-slate-800">
        <motion.div
          className="flex items-center justify-between"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            {expanded && (
              <div>
                <h1 className="font-bold text-slate-900 dark:text-white text-lg">Nexus</h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">Intranet + CRM</p>
              </div>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onToggleExpanded}
            className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center"
          >
            {expanded ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
          </motion.button>
        </motion.div>
      </div>

      {/* Quick Search Button */}
      <div className="p-4">
        <motion.button
          onClick={onSearchOpen}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full flex items-center px-3 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors ${
            expanded ? 'gap-3' : 'justify-center'
          }`}
        >
          <Search className="w-4 h-4" />
          {expanded && (
            <>
              <span className="text-sm">Quick Search...</span>
              <kbd className="ml-auto text-xs bg-slate-200 dark:bg-slate-700 px-2 py-1 rounded">Ctrl K</kbd>
            </>
          )}
        </motion.button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;

          return (
            <motion.button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * (index + 1) }}
              whileHover={{ x: 4 }}
              className={`w-full flex items-center px-3 py-3 rounded-xl transition-all duration-200 ${
                expanded ? 'gap-3' : 'justify-center'
              } ${
                isActive
                  ? 'bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300 font-medium'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-violet-500' : ''}`} />
              {expanded && <span>{item.label}</span>}
              {expanded && isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-violet-500"
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Theme Toggle */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800">
        <motion.button
          onClick={toggleTheme}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-full flex items-center px-3 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors ${
            expanded ? 'gap-3' : 'justify-center'
          }`}
        >
          {theme === 'light' ? (
            <>
              <Moon className="w-5 h-5" />
              {expanded && <span>Dark Mode</span>}
            </>
          ) : (
            <>
              <Sun className="w-5 h-5" />
              {expanded && <span>Light Mode</span>}
            </>
          )}
        </motion.button>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800">
        <motion.div
          className={`flex items-center ${expanded ? 'gap-3' : 'justify-center'}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-medium">
            JD
          </div>
          {expanded && (
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-900 dark:text-white">Jane Doe</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Product Manager</p>
            </div>
          )}
        </motion.div>
      </div>
    </motion.aside>
  );
}
