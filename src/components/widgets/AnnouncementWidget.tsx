import { motion } from 'framer-motion';
import { Megaphone, AlertCircle, Info, AlertTriangle, ChevronRight } from 'lucide-react';
import { IntranetAnnouncement } from '../../types';

interface Props {
  announcements: IntranetAnnouncement[];
  loading: boolean;
}

const priorityColors = {
  Low: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300',
  Medium: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
  High: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
};

const priorityIcons = {
  Low: Info,
  Medium: AlertCircle,
  High: AlertTriangle,
};

export default function AnnouncementWidget({ announcements, loading }: Props) {
  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-40 mb-4" />
          {[1, 2, 3].map((i) => (
            <div key={i} className="mb-4">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2" />
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
            <Megaphone className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Announcements</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Company updates</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.1, x: 2 }}
          className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Announcements */}
      <div className="space-y-4">
        {announcements.slice(0, 3).map((announcement, index) => {
          const PriorityIcon = priorityIcons[announcement.priority];

          return (
            <motion.div
              key={announcement.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: 4 }}
              className="group cursor-pointer p-4 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              <div className="flex items-start gap-3">
                {/* Priority Badge */}
                <div
                  className={`flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center ${
                    priorityColors[announcement.priority]
                  }`}
                >
                  <PriorityIcon className="w-3.5 h-3.5" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-slate-900 dark:text-white text-sm truncate">
                      {announcement.title}
                    </h4>
                    <span className="flex-shrink-0 w-2 h-2 rounded-full bg-violet-500" />
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-2">
                    {announcement.content}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{announcement.author}</span>
                    <span>·</span>
                    <span>{announcement.department}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* View All */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-4 py-2.5 text-sm font-medium text-violet-600 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-900/20 rounded-lg transition-colors"
      >
        View all announcements
      </motion.button>
    </div>
  );
}
