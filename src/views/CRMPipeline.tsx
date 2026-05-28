import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core';
import { Filter, SlidersHorizontal, Plus } from 'lucide-react';
import { centralData } from '../data/centralData';
import { CRMLead } from '../types';
import KanbanColumn from '../components/crm/KanbanColumn';
import DealCard from '../components/crm/DealCard';

const stageColors = [
  'from-slate-500 to-slate-400',
  'from-violet-500 to-fuchsia-500',
  'from-amber-500 to-orange-500',
  'from-emerald-500 to-teal-500',
  'from-sky-500 to-indigo-500',
  'from-rose-500 to-pink-500',
];

export default function CRMPipeline() {
  const [deals, setDeals] = useState<CRMLead[]>(centralData.crmLeads);
  const [activeDeal, setActiveDeal] = useState<CRMLead | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const stages = useMemo(() => {
    return Array.from(new Set(deals.map((deal) => deal.pipelineStage))).map((stage, index) => ({
      id: stage,
      label: stage,
      color: stageColors[index % stageColors.length],
    }));
  }, [deals]);

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const deal = deals.find((d) => d.id === active.id);
    if (deal) {
      setActiveDeal(deal);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeDeal = deals.find((d) => d.id === activeId);
    const overDeal = deals.find((d) => d.id === overId);

    if (!activeDeal) return;

    // If dropping over a column
    const overStage = stages.find((s) => s.id === overId);
    if (overStage) {
      setDeals((prev) => prev.map((d) => (d.id === activeId ? { ...d, pipelineStage: overStage.id } : d)));
      return;
    }

    // If dropping over another deal
    if (overDeal && activeDeal.pipelineStage !== overDeal.pipelineStage) {
      setDeals((prev) => prev.map((d) => (d.id === activeId ? { ...d, pipelineStage: overDeal.pipelineStage } : d)));
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveDeal(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeDeal = deals.find((d) => d.id === activeId);
    if (!activeDeal) return;

    // Check if dropped on a column
    const overStage = stages.find((s) => s.id === overId);
    if (overStage && activeDeal.pipelineStage !== overStage.id) {
      setDeals((prev) => prev.map((d) => (d.id === activeId ? { ...d, pipelineStage: overStage.id } : d)));
      return;
    }

    // Check if dropped on another deal
    const overDeal = deals.find((d) => d.id === overId);
    if (overDeal && activeDeal.pipelineStage !== overDeal.pipelineStage) {
      setDeals((prev) => prev.map((d) => (d.id === activeId ? { ...d, pipelineStage: overDeal.pipelineStage } : d)));
    }
  };

  const getDealsByStage = (stage: string) => deals.filter((d) => d.pipelineStage === stage);

  const getStageTotal = (stage: string) => {
    return getDealsByStage(stage).reduce((sum, deal) => sum + Number(deal.dealSize), 0);
  };

  return (
    <div className="h-screen overflow-hidden">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              Sales Pipeline
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              Drag deals between stages to update their status
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Filter */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm"
            >
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </motion.button>

            {/* View Options */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>View</span>
            </motion.button>

            {/* Add Deal */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-medium shadow-md shadow-violet-500/25 hover:shadow-violet-500/40 transition-shadow"
            >
              <Plus className="w-4 h-4" />
              <span>Add Deal</span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Kanban Board */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4 h-[calc(100vh-200px)] overflow-x-auto pb-4">
          {stages.map((stage, index) => (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex-shrink-0 w-[340px]"
            >
              <KanbanColumn
                id={stage.id}
                label={stage.label}
                color={stage.color}
                deals={getDealsByStage(stage.id)}
                totalValue={getStageTotal(stage.id)}
                loading={false}
              />
            </motion.div>
          ))}
        </div>

        <DragOverlay>
          {activeDeal && <DealCard deal={activeDeal} isDragging />}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
