import { useState } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { Settings, X, GripVertical } from 'lucide-react';
import { centralData } from '../data/centralData';
import { WidgetConfig } from '../types';
import AnnouncementWidget from '../components/widgets/AnnouncementWidget';
import ActivityWidget from '../components/widgets/ActivityWidget';
import AnalyticsWidget from '../components/widgets/AnalyticsWidget';

const defaultWidgets: WidgetConfig[] = [
  { id: '1', title: 'Internal Announcements', type: 'announcements', visible: true, order: 0 },
  { id: '2', title: 'Recent Activity', type: 'activity', visible: true, order: 1 },
  { id: '3', title: 'Pipeline Analytics', type: 'analytics', visible: true, order: 2 },
];

export default function Dashboard() {
  const [widgets, setWidgets] = useState<WidgetConfig[]>(defaultWidgets);
  const [customizeMode, setCustomizeMode] = useState(false);
  const [expandedPipeline, setExpandedPipeline] = useState(false);

  const toggleWidget = (id: string) => {
    setWidgets(prev =>
      prev.map(w => (w.id === id ? { ...w, visible: !w.visible } : w))
    );
  };

  const visibleWidgets = widgets.filter(w => w.visible).sort((a, b) => a.order - b.order);

  const renderWidget = (widget: WidgetConfig) => {
    switch (widget.type) {
      case 'announcements':
        return <AnnouncementWidget announcements={centralData.intranetAnnouncements} loading={false} />;
      case 'activity':
        return <ActivityWidget activities={centralData.recentActivities} loading={false} />;
      case 'analytics':
        return <AnalyticsWidget deals={centralData.crmLeads} loading={false} />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              Welcome back, Jane
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              Here's what's happening across your workspace today
            </p>
          </div>

          {/* Customize Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setCustomizeMode(!customizeMode)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-colors ${
              customizeMode
                ? 'bg-violet-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm'
            }`}
          >
            {customizeMode ? (
              <>
                <X className="w-4 h-4" />
                Done Editing
              </>
            ) : (
              <>
                <Settings className="w-4 h-4" />
                Customize Layout
              </>
            )}
          </motion.button>
        </div>
      </motion.div>

      {/* Customize Panel */}
      <AnimatePresence>
        {customizeMode && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 bg-violet-50 dark:bg-violet-950/30 rounded-xl p-4 border border-violet-100 dark:border-violet-900/50 shadow-sm"
          >
            <p className="text-sm text-violet-700 dark:text-violet-300 mb-3 font-medium">
              Toggle widgets to show/hide them on your dashboard
            </p>
            <div className="flex flex-wrap gap-2 mb-3">
              {widgets.map((widget) => (
                <motion.button
                  key={widget.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleWidget(widget.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    widget.visible
                      ? 'bg-violet-600 text-white'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {widget.visible ? (
                    <div className="w-3 h-3 rounded bg-white/30" />
                  ) : (
                    <div className="w-3 h-3 rounded border-2 border-current" />
                  )}
                  {widget.title}
                </motion.button>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => setExpandedPipeline(prev => !prev)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                expandedPipeline
                  ? 'bg-violet-600 text-white'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {expandedPipeline ? 'Collapse CRM Pipeline Module' : 'Expand CRM Pipeline Module'}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Widgets Grid */}
      <Reorder.Group
        axis="y"
        values={visibleWidgets}
        onReorder={(newOrder) => {
          setWidgets(prev =>
            prev.map((w, i) => ({
              ...w,
              order: newOrder.findIndex(nw => nw.id === w.id),
            }))
          );
        }}
        className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {visibleWidgets.map((widget) => (
            <Reorder.Item
              key={widget.id}
              value={widget}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ scale: customizeMode ? 1.02 : 1.005 }}
              className={`relative ${customizeMode ? 'cursor-grab' : ''} ${
                expandedPipeline && widget.type === 'analytics' ? 'lg:col-span-2 xl:col-span-2' : ''
              }`}
            >
              {/* Drag Handle in Customize Mode */}
              {customizeMode && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute top-4 left-4 z-10 p-2 bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-100 dark:border-slate-800"
                >
                  <GripVertical className="w-4 h-4 text-slate-400" />
                </motion.div>
              )}
              {renderWidget(widget)}
            </Reorder.Item>
          ))}
        </AnimatePresence>
      </Reorder.Group>
    </div>
  );
}
