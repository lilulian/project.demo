import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { motion } from 'framer-motion';
import { CRMLead } from '../../types';
import DealCard from './DealCard';

interface Props {
  id: string;
  label: string;
  color: string;
  deals: CRMLead[];
  totalValue: number;
  loading: boolean;
}

export default function KanbanColumn({ id, label, color, deals, totalValue, loading }: Props) {
  const { setNodeRef, isOver } = useDroppable({
    id,
  });

  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    }
    return `$${(value / 1000).toFixed(0)}K`;
  };

  return (
    <div
      ref={setNodeRef}
      className={`bg-slate-100 dark:bg-slate-900 rounded-2xl p-4 h-full flex flex-col border border-slate-100 dark:border-slate-800 transition-colors ${
        isOver ? 'bg-violet-50 dark:bg-violet-900/20' : ''
      }`}
    >
      {/* Column Header */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div
              className={`w-3 h-3 rounded-full bg-gradient-to-br ${color}`}
            />
            <h3 className="font-semibold text-slate-900 dark:text-white">{label}</h3>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 text-sm font-medium text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-700">
            {deals.length}
          </span>
        </div>
        <motion.div
          key={totalValue}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-baseline gap-1"
        >
          <span className="text-2xl font-bold text-slate-900 dark:text-white">
            {formatCurrency(totalValue)}
          </span>
          <span className="text-sm text-slate-500 dark:text-slate-400">total</span>
        </motion.div>
      </div>

      {/* Cards */}
      <SortableContext items={deals.map((d) => d.id)} strategy={verticalListSortingStrategy}>
        <div className="flex-1 space-y-3 overflow-y-auto pr-1 -mr-1 scrollbar-thin">
          {loading ? (
            <>
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="animate-pulse bg-white dark:bg-slate-800 rounded-xl p-4 h-32"
                />
              ))}
            </>
          ) : (
            <>
              {deals.map((deal, index) => (
                <motion.div
                  key={deal.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <DealCard deal={deal} />
                </motion.div>
              ))}
              {deals.length === 0 && (
                <div className="flex items-center justify-center h-32 text-slate-400 dark:text-slate-500 text-sm">
                  No deals in this stage
                </div>
              )}
            </>
          )}
        </div>
      </SortableContext>
    </div>
  );
}
