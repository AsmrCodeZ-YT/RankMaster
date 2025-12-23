import React, { useState } from 'react';
import { Tier, TierItem, AVAILABLE_COLORS } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, ChevronUp, ChevronDown, Trash2, Check, X } from 'lucide-react';

interface TierRowProps {
  tier: Tier;
  items: TierItem[];
  isFirst: boolean;
  isLast: boolean;
  onDrop: (itemId: string, tierId: string) => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onUpdate: (id: string, newLabel: string, newColor: string) => void;
  onDelete: (id: string) => void;
}

const TierRow: React.FC<TierRowProps> = ({ 
  tier, items, isFirst, isLast, onDrop, onMoveUp, onMoveDown, onUpdate, onDelete 
}) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [editLabel, setEditLabel] = useState(tier.label);
  const [editColor, setEditColor] = useState(tier.color);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const itemId = e.dataTransfer.getData("text/plain");
    if (itemId) {
      onDrop(itemId, tier.id);
    }
  };

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    onUpdate(tier.id, editLabel, editColor);
    setIsSettingsOpen(false);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Removed confirm for instant deletion as requested
    onDelete(tier.id);
  };

  // Determine text color logic
  const isDarkColor = ['bg-gray-800', 'bg-blue-600', 'bg-indigo-600'].includes(tier.color);
  const labelColor = isDarkColor || tier.color.includes('400') || tier.color.includes('500') ? 'text-white' : 'text-gray-900';

  return (
    // Light Mode: bg-white (Outer container). Dark Mode: bg-[#1a1a1a]
    <div className="flex w-full min-h-[100px] bg-white dark:bg-[#E4E4E4] border-b border-gray-200 relative group transition-colors duration-300">
      
      {/* Tier Label */}
      <div 
        className={`${tier.color} w-28 flex-shrink-0 flex items-center justify-center text-3xl font-bold ${labelColor} select-none relative shadow-sm`}
      >
        <span className="text-center px-2 break-words leading-tight">{tier.label}</span>
      </div>

      {/* Drop Zone - UPDATED COLORS HERE */}
      {/* Light Mode: bg-[#E4E4E4] (Updated as requested). Dark Mode: bg-[#2f2f2f] */}
      <div 
        className="flex-1 p-3 flex flex-wrap gap-2 items-center bg-[#DCDCDC] dark:bg-[#DCDCDC] transition-colors duration-200 min-h-[100px]"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <AnimatePresence>
          {items.map((item) => (
            <motion.div
              layoutId={item.id}
              key={item.id}
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
              transition={{ type: "spring", stiffness: 400, damping: 25, mass: 0.8 }}
              className="relative w-28 h-28 bg-white dark:bg-black rounded-lg overflow-hidden shadow-md cursor-grab active:cursor-grabbing hover:shadow-xl hover:ring-2 hover:ring-indigo-400 dark:hover:ring-white transition-shadow"
              draggable
              onDragStart={(event) => {
                const e = event as unknown as React.DragEvent<HTMLDivElement>;
                e.dataTransfer.setData("text/plain", item.id);
                e.dataTransfer.effectAllowed = "move";
              }}
            >
              <img 
                src={item.imageUrl} 
                alt="Rank item" 
                className="w-full h-full object-cover pointer-events-none" 
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Right Controls - Only visible on Hover */}
      {/* Updated background to match the Drop Zone for seamless look */}
      <div className="w-10 bg-[#E4E4E4] dark:bg-[##E4E4E4] flex flex-col items-center justify-between py-2 border-l border-gray-400/20 dark:border-black opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button 
          onClick={() => setIsSettingsOpen(true)}
          className="p-1.5 text-gray-600 dark:text-gray-500 hover:text-black dark:hover:text-white hover:bg-gray-300 dark:hover:bg-gray-700 rounded transition-colors"
          title="Settings"
        >
          <Settings size={18} />
        </button>

        <div className="flex flex-col gap-1">
          {!isFirst && (
            <button onClick={onMoveUp} className="p-1 text-gray-600 dark:text-gray-500 hover:text-black dark:hover:text-white hover:bg-gray-300 dark:hover:bg-gray-700 rounded">
              <ChevronUp size={20} />
            </button>
          )}
          {!isLast && (
            <button onClick={onMoveDown} className="p-1 text-gray-600 dark:text-gray-500 hover:text-black dark:hover:text-white hover:bg-gray-300 dark:hover:bg-gray-700 rounded">
              <ChevronDown size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Minimal Settings Popup */}
      {isSettingsOpen && (
        <div className="unset right-80 top-2 z-50">
            {/* Backdrop for closing */}
            <div 
                className="fixed inset-0 z-40" 
                onClick={(e) => { e.stopPropagation(); setIsSettingsOpen(false); }}
            />
            
            {/* Modal Card */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.9, x: 10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                className="relative z-50 w-64 bg-white dark:bg-[#222] rounded-xl shadow-2xl border border-gray-200 dark:border-[#444] p-4 flex flex-col gap-3"
            >
                <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Edit Tier</span>
                    <button onClick={() => setIsSettingsOpen(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-white">
                        <X size={14} />
                    </button>
                </div>

                {/* Input for Name */}
                <input 
                  type="text" 
                  value={editLabel} 
                  onChange={(e) => setEditLabel(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-[#333] text-gray-900 dark:text-white border border-gray-200 dark:border-[#555] rounded-md px-3 py-2 text-sm font-bold focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Label"
                />

                {/* Color Bubbles */}
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_COLORS.map(c => (
                    <button
                      key={c}
                      onClick={() => setEditColor(c)}
                      className={`w-6 h-6 rounded-full ${c} ${editColor === c ? 'ring-2 ring-offset-1 ring-blue-500 dark:ring-offset-[#222]' : 'hover:scale-110'} transition-all`}
                    />
                  ))}
                </div>

                {/* Action Footer */}
                <div className="flex items-center justify-between mt-2 pt-3 border-t border-gray-100 dark:border-[#333]">
                    <button 
                        onClick={handleDelete}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
                        title="Delete Tier Immediately"
                        type="button"
                    >
                        <Trash2 size={18} />
                    </button>
                    
                    <button 
                        onClick={handleSave}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-bold transition-colors shadow-sm"
                        type="button"
                    >
                        <span>Save</span>
                        <Check size={16} />
                    </button>
                </div>
            </motion.div>
        </div>
      )}
    </div>
  );
};

export default TierRow;