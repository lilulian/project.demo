import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';
import { Building2, Mail, User, Sparkles, TrendingUp, Minus, TrendingDown, Clock } from 'lucide-react';
import { CRMLead } from '../../types';

interface Props {
  deal: CRMLead;
  isDragging?: boolean;
}

const sentimentConfig = {
  positive: {
    bg: 'bg-emerald-100 dark:bg-emerald-900/30',
    text: 'text-emerald-700 dark:text-emerald-400',
    icon: TrendingUp,
    border: 'border-emerald-200 dark:border-emerald-800',
  },
  neutral: {
    bg: 'bg-slate-100 dark:bg-slate-800',
    text: 'text-slate-700 dark:text-slate-300',
    icon: Minus,
    border: 'border-slate-200 dark:border-slate-700',
  },
  negative: {
    bg: 'bg-red-100 dark:bg-red-900/30',
    text: 'text-red-700 dark:text-red-400',
    icon: TrendingDown,
    border: 'border-red-200 dark:border-red-800',
  },
};

export default function DealCard({ deal, isDragging }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: deal.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const lowerSummary = deal.aiContextSummary.toLowerCase();
  const sentimentKey = lowerSummary.includes('positive')
    ? 'positive'
    : lowerSummary.includes('concern') || lowerSummary.includes('hesitation') || lowerSummary.includes('friction')
      ? 'negative'
      : 'neutral';
  const sentiment = sentimentConfig[sentimentKey];
  const SentimentIcon = sentiment.icon;

  const formatValue = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      whileHover={{ scale: 1.02, y: -2 }}
      layout
      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
      className={`group relative bg-white dark:bg-slate-900 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 cursor-grab active:cursor-grabbing transition-shadow ${
        isDragging || isSortableDragging
          ? 'shadow-xl ring-2 ring-violet-500/70 scale-105 z-50'
          : 'hover:shadow-md'
      }`}
    >
      {/* Company Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center flex-shrink-0">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white text-sm mb-0.5">{deal.companyName}</h4>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <User className="w-3 h-3" />
              <span>{deal.primaryContact}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-slate-900 dark:text-white">
            {formatValue(deal.dealSize)}
          </p>
        </div>
      </div>

      {/* AI Sentiment Badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`mb-3 p-3 rounded-lg ${sentiment.bg} border ${sentiment.border}`}
      >
        <div className="flex items-start gap-2">
          <div className={`flex-shrink-0 w-5 h-5 rounded ${sentiment.bg} flex items-center justify-center mt-0.5`}>
            <Sparkles className="w-3 h-3 text-violet-500" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-xs font-medium ${sentiment.text}`}>
                AI Analysis
              </span>
              <SentimentIcon className={`w-3.5 h-3.5 ${sentiment.text}`} />
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {deal.aiContextSummary}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Contact & Activity */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-1">
          <Mail className="w-3 h-3" />
          <span className="truncate max-w-[180px]">{deal.industry}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          <span>{deal.accountOwner}</span>
        </div>
      </div>

      {/* Expected Close Date */}
      {deal.expectedCloseDate && (
        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">Expected close</span>
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {new Date(deal.expectedCloseDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
        </div>
      )}
    </motion.div>
  );
}
