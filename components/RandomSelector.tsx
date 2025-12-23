import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tier, TierItem } from '../types';
import { RefreshCw } from 'lucide-react';

interface RandomSelectorProps {
  pool: TierItem[];
  tiers: Tier[];
  onAssign: (itemId: string, tierId: string) => void;
}

const RandomSelector: React.FC<RandomSelectorProps> = ({ pool, tiers, onAssign }) => {
  // We need a shuffled queue of items to show
  const [currentItem, setCurrentItem] = useState<TierItem | null>(null);
  const [remainingCount, setRemainingCount] = useState(0);

  // When pool changes (an item is removed/assigned), update the current view
  useEffect(() => {
    const unranked = pool.filter(i => i.tierId === null);
    setRemainingCount(unranked.length);
    
    if (unranked.length > 0) {
        // If current item is no longer in unranked (it was assigned), pick new one
        if (!currentItem || !unranked.find(i => i.id === currentItem.id)) {
            const randomIndex = Math.floor(Math.random() * unranked.length);
            setCurrentItem(unranked[randomIndex]);
        }
    } else {
        setCurrentItem(null);
    }
  }, [pool, currentItem]);

  if (!currentItem) {
    return (
      <div className="flex flex-col items-center justify-center h-64 bg-white rounded-xl shadow-lg border border-gray-100 p-8 text-center">
        <div className="bg-green-100 p-4 rounded-full mb-4">
            <RefreshCw className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-800">All Done!</h3>
        <p className="text-gray-500 mt-2">Every image has been ranked.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto">
      
      {/* The Card */}
      <div className="relative w-full aspect-square max-w-[300px] mb-8">
        <AnimatePresence mode="wait">
            <motion.div
                key={currentItem.id}
                layoutId={currentItem.id} // Connects to the list view
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="w-full h-full bg-white rounded-2xl shadow-xl border-4 border-white overflow-hidden relative z-10"
            >
                <img 
                    src={currentItem.imageUrl} 
                    alt="Random choice" 
                    className="w-full h-full object-cover"
                />
            </motion.div>
        </AnimatePresence>
        
        {/* Card shadow/decoration */}
        <div className="absolute top-4 left-0 w-full h-full bg-gray-200 rounded-2xl -z-10 rotate-3"></div>
        <div className="absolute top-4 right-0 w-full h-full bg-gray-100 rounded-2xl -z-20 -rotate-3"></div>
      </div>

      <div className="text-sm font-medium text-gray-400 mb-6 uppercase tracking-wider">
        Select a Tier
      </div>

      {/* Tier Buttons */}
      <div className="flex flex-wrap justify-center gap-3">
        {tiers.map((tier) => (
            <motion.button
                key={tier.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onAssign(currentItem.id, tier.id)}
                className={`w-14 h-14 rounded-full shadow-md flex items-center justify-center text-xl font-bold border-2 border-white text-gray-800 ${tier.color} transition-all`}
            >
                {tier.label}
            </motion.button>
        ))}
      </div>

       <div className="mt-8 text-xs text-gray-400">
            {remainingCount} images remaining
       </div>

    </div>
  );
};

export default RandomSelector;
