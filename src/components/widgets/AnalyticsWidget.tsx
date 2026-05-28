import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Users, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { CRMLead } from '../../types';

interface Props {
  deals: CRMLead[];
  loading: boolean;
}

export default function AnalyticsWidget({ deals, loading }: Props) {
  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-40 mb-4" />
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 bg-gray-200 dark:bg-gray-700 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const totalPipeline = deals.reduce((sum, deal) => sum + Number(deal.dealSize), 0);
  const closedWon = deals
    .filter(d => /closed|won/i.test(d.pipelineStage))
    .reduce((sum, deal) => sum + Number(deal.dealSize), 0);
  const activeDeals = deals.filter(d => !/closed|won/i.test(d.pipelineStage)).length;
  const avgDealValue = totalPipeline / deals.length || 0;

  const metrics = [
    {
      label: 'Total Pipeline',
      value: `$${(totalPipeline / 1000).toFixed(0)}K`,
      change: '+23%',
      positive: true,
      icon: DollarSign,
      bg: 'from-violet-500 to-fuchsia-500',
    },
    {
      label: 'Closed Won',
      value: `$${(closedWon / 1000).toFixed(0)}K`,
      change: '+18%',
      positive: true,
      icon: TrendingUp,
      bg: 'from-emerald-500 to-teal-500',
    },
    {
      label: 'Active Deals',
      value: activeDeals.toString(),
      change: '+5',
      positive: true,
      icon: Users,
      bg: 'from-violet-500 to-indigo-500',
    },
    {
      label: 'Avg Deal Size',
      value: `$${(avgDealValue / 1000).toFixed(0)}K`,
      change: '+12%',
      positive: true,
      icon: Target,
      bg: 'from-amber-500 to-orange-500',
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Pipeline Analytics</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Revenue insights</p>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-3">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -2 }}
              className="relative p-4 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all cursor-pointer overflow-hidden group"
            >
              {/* Background Gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${metric.bg} opacity-0 group-hover:opacity-5 transition-opacity`}
              />

              <div className="relative">
                <div className="flex items-center gap-2 mb-3">
                  <div
                    className={`w-8 h-8 rounded-lg bg-gradient-to-br ${metric.bg} flex items-center justify-center`}
                  >
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">
                    {metric.value}
                  </span>
                  <div
                    className={`flex items-center gap-0.5 text-xs font-medium ${
                      metric.positive
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {metric.positive ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                    {metric.change}
                  </div>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{metric.label}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Last updated: Just now</span>
          <motion.button
            whileHover={{ scale: 1.02 }}
            className="text-violet-600 dark:text-violet-300 font-medium hover:underline"
          >
            View detailed report
          </motion.button>
        </div>
      </div>
    </div>
  );
}
