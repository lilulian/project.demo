import { motion } from 'framer-motion';
import { Activity, ArrowRight, Users, FileText, TrendingUp, Star } from 'lucide-react';
import { RecentActivity } from '../../types';

interface Props {
  activities: RecentActivity[];
  loading: boolean;
}

const activityIcons = {
  client_interaction: { icon: Users, bg: 'bg-emerald-100 dark:bg-emerald-900/30', color: 'text-emerald-600 dark:text-emerald-400' },
  document_upload: { icon: FileText, bg: 'bg-violet-100 dark:bg-violet-900/30', color: 'text-violet-600 dark:text-violet-300' },
  internal_update: { icon: TrendingUp, bg: 'bg-violet-100 dark:bg-violet-900/30', color: 'text-violet-600 dark:text-violet-300' },
  announcement: { icon: FileText, bg: 'bg-violet-100 dark:bg-violet-900/30', color: 'text-violet-600 dark:text-violet-300' },
  contract_update: { icon: Star, bg: 'bg-amber-100 dark:bg-amber-900/30', color: 'text-amber-600 dark:text-amber-400' },
  meeting: { icon: Activity, bg: 'bg-blue-100 dark:bg-blue-900/30', color: 'text-blue-600 dark:text-blue-400' },
  pipeline_change: { icon: TrendingUp, bg: 'bg-emerald-100 dark:bg-emerald-900/30', color: 'text-emerald-600 dark:text-emerald-400' },
};

const timeAgo = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
};

const formatActivityType = (value: string) =>
  value
    .split('_')
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(' ');

export default function ActivityWidget({ activities, loading }: Props) {
  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-32 mb-4" />
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="mb-4 flex gap-3">
              <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-xl" />
              <div className="flex-1">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2" />
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
              </div>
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
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Recent Activity</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Cross-system updates</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.1, x: 2 }}
          className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
        >
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Activities */}
      <div className="space-y-3">
        {activities.slice(0, 5).map((activity, index) => {
          const iconConfig = activityIcons[activity.type];
          const Icon = iconConfig.icon;

          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              {/* Icon */}
              <div className={`flex-shrink-0 w-10 h-10 rounded-xl ${iconConfig.bg} flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${iconConfig.color}`} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-violet-500" />
                  <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                    {formatActivityType(activity.type)}
                  </p>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate mb-1">
                  {activity.description}
                </p>
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>{activity.user}</span>
                  <span>{timeAgo(activity.timestamp)}</span>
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
        View all activity
      </motion.button>
    </div>
  );
}
