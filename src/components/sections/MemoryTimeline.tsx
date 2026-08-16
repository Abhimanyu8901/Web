import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Plus, Trash2, Calendar, MapPin, Check, X } from 'lucide-react';
import { TimelineMilestone } from '../../types/birthday';
import { audioService } from '../../services/audioService';

interface MemoryTimelineProps {
  timeline: TimelineMilestone[];
  onAddMilestone?: (item: Omit<TimelineMilestone, 'id'>) => void;
  onDeleteMilestone?: (id: string) => void;
  readOnly?: boolean;
}

export const MemoryTimeline: React.FC<MemoryTimelineProps> = ({
  timeline,
  onAddMilestone,
  onDeleteMilestone,
  readOnly = false,
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [dateInput, setDateInput] = useState('');
  const [titleInput, setTitleInput] = useState('');
  const [descInput, setDescInput] = useState('');
  const [tagInput, setTagInput] = useState('Memory');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleInput.trim()) return;

    if (onAddMilestone) {
      onAddMilestone({
        date: dateInput.trim() || 'Unforgettable Date',
        title: titleInput.trim(),
        description: descInput.trim() || 'A golden memory that makes us smile whenever we look back.',
        tag: tagInput.trim() || 'Cherished',
      });
    }

    audioService.playSparkleChime();
    setIsAdding(false);
    setDateInput('');
    setTitleInput('');
    setDescInput('');
  };

  // If readOnly and no milestones exist, automatically hide section
  if (readOnly && (!timeline || timeline.length === 0)) {
    return null;
  }

  return (
    <section id="timeline" className="relative py-24 px-4 sm:px-6 max-w-5xl mx-auto z-10">
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/90 text-birthday-darkrose text-xs sm:text-sm font-semibold mb-3 border border-pink-200"
        >
          <Heart className="w-4 h-4 text-birthday-rose fill-birthday-rose" />
          <span>Our Story</span>
        </motion.div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">
          Our Journey Together <span className="font-handwriting text-4xl sm:text-5xl text-birthday-rose">💕</span>
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto text-sm sm:text-base font-sans">
          A timeless chronological walk through our most cherished moments, shared laughter, and favorite milestones.
        </p>
      </div>

      {/* Add New Milestone Action (Creator Mode Only) */}
      {!readOnly && (
        <div className="flex justify-center mb-10">
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="px-6 py-2.5 rounded-full bg-white text-birthday-darkrose border border-pink-300 font-semibold text-sm shadow-sm hover:bg-pink-50 hover:scale-105 transition-all flex items-center gap-2"
          >
            {isAdding ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4 text-birthday-rose" />}
            {isAdding ? 'Cancel' : 'Add New Milestone ✨'}
          </button>
        </div>
      )}

      {/* Add Milestone Form Modal / Card */}
      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-12 glass-panel rounded-3xl p-6 sm:p-8 shadow-glass border border-pink-200"
          >
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                    Date or Season
                  </label>
                  <input
                    type="text"
                    value={dateInput}
                    onChange={(e) => setDateInput(e.target.value)}
                    placeholder="e.g. Summer 2023, First Coffee"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-pink-200 text-sm outline-none focus:border-birthday-rose"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                    Milestone Title
                  </label>
                  <input
                    type="text"
                    value={titleInput}
                    onChange={(e) => setTitleInput(e.target.value)}
                    placeholder="e.g. The Road Trip We Will Never Forget"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-pink-200 text-sm outline-none focus:border-birthday-rose"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">
                  Story / Description
                </label>
                <textarea
                  value={descInput}
                  onChange={(e) => setDescInput(e.target.value)}
                  rows={3}
                  placeholder="Tell the story of what happened..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-pink-200 text-sm outline-none focus:border-birthday-rose resize-none"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-birthday-rose to-birthday-primary text-white font-semibold text-sm shadow-md hover:shadow-pink-glow flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" /> Save Milestone
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vertical Timeline Structure */}
      <div className="relative pl-6 sm:pl-0">
        {/* Center line (on desktop) / Left line (on mobile) */}
        <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-pink-300 via-rose-300 to-pink-200 transform -translate-x-1/2" />

        <div className="space-y-12">
          {timeline.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col sm:flex-row items-center ${
                  isEven ? 'sm:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Center Node Badge */}
                <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-tr from-birthday-rose to-birthday-primary text-white flex items-center justify-center shadow-pink-glow z-20 border-2 border-white">
                  <Heart className="w-3.5 h-3.5 fill-white" />
                </div>

                {/* Timeline Card */}
                <div className="w-full sm:w-1/2 pl-10 sm:pl-0 sm:px-8">
                  <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-glass border border-pink-200/90 relative group hover:scale-[1.02] transition-transform">
                    {/* Tag & Date */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-3 py-1 rounded-full bg-pink-100/80 text-birthday-darkrose text-xs font-semibold uppercase tracking-wider">
                        {item.tag || 'Moment'}
                      </span>
                      <span className="text-xs font-medium text-gray-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-birthday-rose" /> {item.date}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="font-sans text-sm sm:text-base text-gray-700 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Delete button (Creator mode only) */}
                    {!readOnly && onDeleteMilestone && (
                      <div className="mt-4 pt-3 border-t border-pink-100 flex justify-end">
                        <button
                          onClick={() => onDeleteMilestone(item.id)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                          title="Remove milestone"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
