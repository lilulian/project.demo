import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FileText, Users, ArrowRight, Sparkles, Clock, TrendingUp } from 'lucide-react';
import { ViewType } from '../types';
import { centralData } from '../data/centralData';

interface OmniSearchProps {
  onNavigate: (view: ViewType) => void;
  focusToken: number;
}

const quickActions = [
  { id: '1', label: 'Create New Lead', icon: Users, category: 'crm', shortcut: 'Ctrl+N' },
  { id: '2', label: 'View Internal Wiki', icon: FileText, category: 'intranet', shortcut: 'Ctrl+I' },
  { id: '3', label: 'View Pipeline', icon: TrendingUp, category: 'crm' },
  { id: '4', label: 'Draft Announcement', icon: FileText, category: 'wiki' },
];

const recentSearches = [
  'Stripe deal status',
  'Q3 roadmap announcement',
  'Vanguard contact',
  'Sales team updates',
];

export default function OmniSearch({ onNavigate, focusToken }: OmniSearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!focusToken) return;
    setIsOpen(true);
    if (inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [focusToken]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (rootRef.current && !rootRef.current.contains(target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const filteredActions = quickActions.filter(action =>
    action.label.toLowerCase().includes(query.toLowerCase())
  );

  const fuzzyScore = (text: string, input: string) => {
    const source = text.toLowerCase();
    const needle = input.toLowerCase().trim();
    if (!needle) return 0;
    if (source.includes(needle)) return 1000 - (source.indexOf(needle) * 2 + source.length - needle.length);
    let score = 0;
    let searchPos = 0;
    for (let i = 0; i < needle.length; i += 1) {
      const idx = source.indexOf(needle[i], searchPos);
      if (idx === -1) return -1;
      score += idx === searchPos ? 5 : 1;
      searchPos = idx + 1;
    }
    return score;
  };

  const filteredCompanies = useMemo(() => {
    if (!query.trim()) return [];
    return centralData.crmLeads
      .map((lead) => ({
        lead,
        score: fuzzyScore(lead.companyName, query),
      }))
      .filter((result) => result.score >= 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((result) => result.lead);
  }, [query]);

  const handleActionClick = (category: string) => {
    if (category === 'crm') {
      onNavigate('crm');
    } else if (category === 'intranet' || category === 'wiki') {
      onNavigate('wiki');
    }
    setIsOpen(false);
    setQuery('');
  };

  return (
    <div ref={rootRef} className="relative w-full max-w-2xl">
      <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setIsOpen(false);
            }
          }}
          placeholder="Search contacts, actions, docs..."
          className="flex-1 bg-transparent outline-none text-sm text-slate-900 dark:text-white placeholder-slate-400"
        />
        <kbd className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300 px-2 py-1 rounded">Ctrl K</kbd>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute top-[calc(100%+0.75rem)] left-0 right-0 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden z-[120]"
          >
            <div className="p-2 max-h-[28rem] overflow-y-auto">
              <div className="flex items-center gap-2 px-3 py-2 text-xs text-slate-500 dark:text-slate-400">
                <Sparkles className="w-4 h-4 text-violet-500" />
                <span>Recent searches, suggested actions, and live CRM results</span>
              </div>

              {query === '' && (
                <div className="px-2 pt-2">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider px-2 mb-2">
                    Suggested Actions
                  </p>
                  <div className="space-y-1">
                    {quickActions.map((action) => {
                      const Icon = action.icon;
                      return (
                        <button
                          key={action.id}
                          onClick={() => handleActionClick(action.category)}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-slate-700 dark:text-slate-200 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors"
                        >
                          <div className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-950/40 flex items-center justify-center">
                            <Icon className="w-4 h-4 text-violet-600 dark:text-violet-300" />
                          </div>
                          <span className="flex-1 text-sm">{action.label}</span>
                          {action.shortcut && (
                            <kbd className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">{action.shortcut}</kbd>
                          )}
                          <ArrowRight className="w-4 h-4 text-slate-400" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {query === '' && (
                <div className="px-2 py-2 mt-2">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider px-2 mb-2">
                    Recent Searches
                  </p>
                  <div className="space-y-1">
                    {recentSearches.map((search) => (
                      <button
                        key={search}
                        onClick={() => setQuery(search)}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <Clock className="w-4 h-4 text-slate-400" />
                        <span className="text-sm">{search}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {query !== '' && filteredActions.length > 0 && (
                <div className="px-2 py-2">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider px-2 mb-2">
                    Actions
                  </p>
                  <div className="space-y-1">
                    {filteredActions.map((action) => {
                      const Icon = action.icon;
                      return (
                        <button
                          key={action.id}
                          onClick={() => handleActionClick(action.category)}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-slate-700 dark:text-slate-200 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors"
                        >
                          <div className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-950/40 flex items-center justify-center">
                            <Icon className="w-4 h-4 text-violet-600 dark:text-violet-300" />
                          </div>
                          <span className="text-sm">{action.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {query !== '' && (
                <div className="px-2 py-2">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider px-2 mb-2">
                    CRM Companies
                  </p>
                  <div className="space-y-1">
                    {filteredCompanies.map((lead) => (
                      <button
                        key={lead.id}
                        onClick={() => {
                          onNavigate('crm');
                          setIsOpen(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-300 flex items-center justify-center">
                          <Users className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{lead.companyName}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {lead.industry} - ${Intl.NumberFormat('en-US').format(lead.dealSize)} - {lead.pipelineStage}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                            {lead.aiContextSummary}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {query !== '' && filteredActions.length === 0 && filteredCompanies.length === 0 && (
                <div className="px-4 py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                  No results found for "{query}".
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
