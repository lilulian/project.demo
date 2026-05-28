import { motion } from 'framer-motion';
import { BookOpen, FileText, Search, Folder, ChevronRight, Clock, User, Plus } from 'lucide-react';
import { ViewType } from '../types';

interface Props {
  onNavigate: (view: ViewType) => void;
}

const wikiArticles = [
  {
    id: '1',
    title: 'Engineering Onboarding Guide',
    category: 'Engineering',
    author: 'Sarah Chen',
    updatedAt: '2026-05-27',
    readTime: '15 min',
    description: 'Complete guide for new engineering team members including dev setup, coding standards, and team structure.',
  },
  {
    id: '2',
    title: 'Sales Process & Playbook',
    category: 'Sales',
    author: 'Michael Torres',
    updatedAt: '2026-05-25',
    readTime: '12 min',
    description: 'Standard sales methodology, qualification criteria, and deal progression guidelines.',
  },
  {
    id: '3',
    title: 'API Documentation v3.0',
    category: 'Engineering',
    author: 'Alex Rivera',
    updatedAt: '2026-05-26',
    readTime: '25 min',
    description: 'Comprehensive API reference for Enterprise Suite 3.0 including authentication, endpoints, and examples.',
  },
  {
    id: '4',
    title: 'Brand Guidelines',
    category: 'Marketing',
    author: 'Emma Thompson',
    updatedAt: '2026-05-20',
    readTime: '8 min',
    description: 'Official brand color palette, typography, logo usage, and tone of voice guidelines.',
  },
  {
    id: '5',
    title: 'Quarterly OKRs Template',
    category: 'Operations',
    author: 'Jennifer Walsh',
    updatedAt: '2026-05-22',
    readTime: '5 min',
    description: 'Template and guidelines for setting quarterly objectives and key results.',
  },
  {
    id: '6',
    title: 'Security Best Practices',
    category: 'IT',
    author: 'David Kim',
    updatedAt: '2026-05-28',
    readTime: '10 min',
    description: 'Essential security protocols, password management, and incident reporting procedures.',
  },
];

const categories = [
  { id: 'all', label: 'All Articles', count: wikiArticles.length },
  { id: 'Engineering', label: 'Engineering', count: wikiArticles.filter(a => a.category === 'Engineering').length },
  { id: 'Sales', label: 'Sales', count: wikiArticles.filter(a => a.category === 'Sales').length },
  { id: 'Marketing', label: 'Marketing', count: wikiArticles.filter(a => a.category === 'Marketing').length },
  { id: 'Operations', label: 'Operations', count: wikiArticles.filter(a => a.category === 'Operations').length },
  { id: 'IT', label: 'IT', count: wikiArticles.filter(a => a.category === 'IT').length },
];

export default function InternalWiki({ onNavigate }: Props) {
  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Internal Wiki
            </h1>
            <p className="text-gray-500 dark:text-gray-400">
              Company knowledge base, documentation, and guides
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-shadow"
          >
            <Plus className="w-4 h-4" />
            <span>New Article</span>
          </motion.button>
        </div>

        {/* Search */}
        <div className="relative max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search articles..."
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />
        </div>
      </motion.div>

      <div className="flex gap-8">
        {/* Sidebar Categories */}
        <motion.aside
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-64 flex-shrink-0"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 border border-gray-200 dark:border-gray-700 shadow-sm sticky top-8">
            <div className="flex items-center gap-2 mb-4">
              <Folder className="w-5 h-5 text-gray-500" />
              <h3 className="font-semibold text-gray-900 dark:text-white">Categories</h3>
            </div>
            <div className="space-y-1">
              {categories.map((cat, index) => (
                <motion.button
                  key={cat.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ x: 4 }}
                  onClick={() => {}}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors ${
                    cat.id === 'all'
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                >
                  <span className="text-sm">{cat.label}</span>
                  <span className="text-xs bg-gray-200 dark:bg-gray-600 px-2 py-0.5 rounded">
                    {cat.count}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.aside>

        {/* Article Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {wikiArticles.map((article, index) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02, y: -4 }}
                className="group bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg transition-all cursor-pointer"
              >
                {/* Category Badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                    {article.category}
                  </span>
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
                </div>

                {/* Title */}
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {article.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                  {article.description}
                </p>

                {/* Meta */}
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                  <span>{article.updatedAt}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
