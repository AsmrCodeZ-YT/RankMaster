import React, { useState, useEffect } from 'react';
import { TierItem, Tier, getDefaultTiers, ViewMode } from './types';
import TierRow from './components/TierRow';
import ImagePool from './components/ImagePool';
import RandomSelector from './components/RandomSelector';
import { Download, RotateCcw, Shuffle, GripHorizontal, Moon, Sun, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

// Sample data generator - Returns EMPTY array now as requested
const generateInitialItems = (): TierItem[] => {
  return [];
};

const App: React.FC = () => {
  const [items, setItems] = useState<TierItem[]>([]);
  const [tiers, setTiers] = useState<Tier[]>(getDefaultTiers());
  const [mode, setMode] = useState<ViewMode>('normal');
  const [isDarkMode, setIsDarkMode] = useState(false); // Default to Light Mode

  useEffect(() => {
    setItems(generateInitialItems());
  }, []);

  // Move item to the END of the array so it renders last (appended)
  const handleDrop = (itemId: string, targetTierId: string) => {
    setItems((prev) => {
      const itemIndex = prev.findIndex(i => i.id === itemId);
      if (itemIndex === -1) return prev;
      
      const item = { ...prev[itemIndex], tierId: targetTierId };
      const newItems = [...prev];
      newItems.splice(itemIndex, 1);
      newItems.push(item);
      return newItems;
    });
  };

  // Completely reset tiers and items to initial state (Empty images)
  const handleReset = () => {
    if (confirm('Warning: This will reset all tiers to default and remove all images.')) {
        setTiers(getDefaultTiers());
        setItems([]); // Clear images
    }
  };

  // Handle custom image uploads
  const handleUpload = (files: FileList | null) => {
    if (!files) return;
    const newItems: TierItem[] = [];
    Array.from(files).forEach((file) => {
        if (file.type.startsWith('image/')) {
            newItems.push({
                id: `custom-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                imageUrl: URL.createObjectURL(file),
                tierId: null,
            });
        }
    });
    setItems((prev) => [...prev, ...newItems]);
  };

  const addTier = () => {
    const newTier: Tier = {
        id: `tier-${Date.now()}`,
        label: 'NEW',
        color: 'bg-gray-400'
    };
    setTiers([...tiers, newTier]);
  };

  const updateTier = (id: string, newLabel: string, newColor: string) => {
    setTiers(tiers.map(t => t.id === id ? { ...t, label: newLabel, color: newColor } : t));
  };

  const deleteTier = (id: string) => {
    setTiers(tiers.filter(t => t.id !== id));
    // Return items in this tier to pool
    setItems(prev => prev.map(i => i.tierId === id ? { ...i, tierId: null } : i));
  };

  const moveTier = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === tiers.length - 1) return;

    const newTiers = [...tiers];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newTiers[index], newTiers[targetIndex]] = [newTiers[targetIndex], newTiers[index]];
    setTiers(newTiers);
  };

  return (
    <div className={`min-h-screen flex flex-col ${isDarkMode ? 'bg-[#121212] text-white' : 'bg-white text-gray-900'} transition-colors duration-300`}>
      
      {/* Header */}
      <header className={`${isDarkMode ? 'bg-[#1a1a1a] border-[#333]' : 'bg-white border-gray-200'} h-16 border-b flex items-center justify-between px-6 shadow-sm z-30 relative transition-colors duration-300`}>
        <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
            <h1 className={`ml-2 font-bold text-lg tracking-tight ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>RankMaster | <a href="https://www.linkedin.com/in/omidebrahimi1/">TheCodeZ : Omid Ebrahimi</a></h1>
        </div>

        <div className="flex items-center gap-4">
             {/* Mode Toggle */}
             <div className={`${isDarkMode ? 'bg-[#2a2a2a]' : 'bg-gray-100'} p-1 rounded-lg flex`}>
                <button
                    onClick={() => setMode('normal')}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${mode === 'normal' ? (isDarkMode ? 'bg-[#404040] text-white' : 'bg-white text-gray-900 shadow-sm') : 'text-gray-500 hover:text-gray-400'}`}
                >
                    <GripHorizontal size={16} />
                    <span className="hidden sm:inline">Normal</span>
                </button>
                <button
                    onClick={() => setMode('random')}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${mode === 'random' ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-400'}`}
                >
                    <Shuffle size={16} />
                    <span className="hidden sm:inline">Randomize</span>
                </button>
            </div>

            <div className={`h-6 w-px ${isDarkMode ? 'bg-gray-700' : 'bg-gray-300'} mx-1`}></div>

            <button onClick={handleReset} className="p-2 text-gray-500 hover:text-red-500 transition-colors" title="Full Reset">
                <RotateCcw size={20} />
            </button>
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
                <Download size={16} />
                <span>Save</span>
            </button>
            <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 text-gray-400 hover:text-yellow-500 transition-colors">
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
        </div>
      </header>

      {/* Main Layout */}
      <main className="flex-1 flex overflow-hidden">
        
        {/* Left Side: Tier List Rows */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8">
            <div className={`max-w-6xl mx-auto shadow-xl overflow-hidden rounded-lg ${isDarkMode ? 'border border-[#333]' : 'border-none'}`}>
                {tiers.map((tier, index) => (
                    <TierRow
                        key={tier.id}
                        tier={tier}
                        items={items.filter((i) => i.tierId === tier.id)}
                        isFirst={index === 0}
                        isLast={index === tiers.length - 1}
                        onDrop={handleDrop}
                        onMoveUp={() => moveTier(index, 'up')}
                        onMoveDown={() => moveTier(index, 'down')}
                        onUpdate={updateTier}
                        onDelete={deleteTier}
                    />
                ))}
            </div>

            {/* Add Tier Button */}
            <div className="max-w-6xl mx-auto mt-4 flex justify-center">
                <button 
                  onClick={addTier}
                  className={`flex items-center gap-2 px-6 py-3 ${isDarkMode ? 'bg-[#1a1a1a] hover:bg-[#252525] text-gray-300 border-[#333]' : 'bg-white hover:bg-gray-50 text-gray-700 border-gray-200'} rounded-lg border shadow-sm transition-all font-medium`}
                >
                  <Plus size={20} />
                  Add New Tier Row
                </button>
            </div>
            
            {/* Mode Indicator */}
            <div className="max-w-5xl mx-auto mt-6 text-center">
                {mode === 'random' && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }} 
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-200 px-4 py-2 rounded-full text-sm font-medium border border-indigo-200 dark:border-indigo-700"
                    >
                        ⚡ Random Mode Active: Select tiers from the panel on the right
                    </motion.div>
                )}
            </div>
        </div>

        {/* Right Side: Contextual Sidebar */}
        <div className={`transition-all duration-300 ease-in-out border-l 
            ${isDarkMode ? 'border-[#333] bg-[#1a1a1a]' : 'border-gray-200 bg-white'}
            ${mode === 'normal' ? 'w-80' : 'w-96'} 
            flex-shrink-0 flex flex-col relative z-20 shadow-xl`}
        >
            {mode === 'normal' ? (
                <ImagePool items={items} onUpload={handleUpload} />
            ) : (
                <div className={`flex-1 flex flex-col p-6 items-center justify-center h-full relative overflow-hidden`}>
                    <div className="z-10 w-full">
                        <div className="text-center mb-6">
                            <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Random Selection</h2>
                            <p className="text-sm text-gray-500">Rank images one by one blindly</p>
                        </div>
                        <RandomSelector 
                            pool={items} 
                            tiers={tiers}
                            onAssign={handleDrop} 
                        />
                    </div>
                </div>
            )}
        </div>

      </main>
    </div>
  );
};

export default App;