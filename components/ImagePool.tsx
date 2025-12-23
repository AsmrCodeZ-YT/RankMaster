import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { TierItem } from '../types';
import { LayoutGrid, Image as ImageIcon, Upload, Plus } from 'lucide-react';

interface ImagePoolProps {
  items: TierItem[];
  onUpload: (files: FileList | null) => void;
}

const ImagePool: React.FC<ImagePoolProps> = ({ items, onUpload }) => {
  const unrankedItems = items.filter(i => i.tierId === null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData("text/plain", id);
    e.dataTransfer.effectAllowed = "move";
  };

  // Handle external file drops
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUpload(e.dataTransfer.files);
    }
  };

  return (
    <div 
        className={`h-full flex flex-col w-full relative z-20 transition-colors duration-300
        ${isDragging ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-white dark:bg-[#1a1a1a]'}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
    >
      <div className="p-4 border-b border-gray-100 dark:border-[#333] flex justify-between items-center bg-white dark:bg-[#1a1a1a] sticky top-0 z-10 transition-colors duration-300">
        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-200 font-semibold">
            <ImageIcon size={18} />
            <span>Images</span>
        </div>
        <div className="flex items-center gap-2">
            <button 
                onClick={() => fileInputRef.current?.click()}
                className="p-1.5 text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/30 rounded-md transition-colors"
                title="Add Images"
            >
                <Plus size={18} />
            </button>
            <span className="text-xs font-medium bg-gray-100 dark:bg-[#333] text-gray-500 dark:text-gray-400 px-2 py-1 rounded-full">
                {unrankedItems.length}
            </span>
        </div>
        <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            multiple 
            accept="image/*"
            onChange={(e) => onUpload(e.target.files)}
        />
      </div>

      <div className="flex-1 overflow-y-auto p-4 bg-gray-50 dark:bg-[#121212] transition-colors duration-300">
        
        {/* Drop Zone Indicator */}
        {isDragging && (
            <div className="absolute inset-0 z-50 flex items-center justify-center bg-blue-500/10 backdrop-blur-sm border-2 border-dashed border-blue-500 m-4 rounded-xl">
                <div className="bg-white dark:bg-[#1a1a1a] p-4 rounded-xl shadow-xl flex flex-col items-center animate-bounce">
                    <Upload className="w-8 h-8 text-blue-500 mb-2" />
                    <span className="text-sm font-bold text-blue-600">Drop images here</span>
                </div>
            </div>
        )}

        {unrankedItems.length === 0 ? (
           <div className="flex flex-col items-center justify-center h-full text-gray-400 min-h-[200px]">
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer hover:bg-gray-200 dark:hover:bg-[#222] p-6 rounded-full transition-colors mb-2"
              >
                  <Upload size={32} className="opacity-50"/>
              </div>
              <p className="text-sm font-medium">No images left</p>
              <p className="text-xs mt-1 text-gray-400">Drag & drop files here to add</p>
           </div>
        ) : (
            <div className="grid grid-cols-2 gap-3">
            {unrankedItems.map((item) => (
                <motion.div
                    layoutId={item.id}
                    key={item.id}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="aspect-square bg-white dark:bg-[#2a2a2a] rounded-lg shadow-sm overflow-hidden cursor-grab active:cursor-grabbing hover:shadow-md border border-gray-100 dark:border-[#333]"
                    draggable
                    onDragStart={(e) => handleDragStart(e as unknown as React.DragEvent<HTMLDivElement>, item.id)}
                >
                    <img 
                        src={item.imageUrl} 
                        alt="pool item" 
                        className="w-full h-full object-cover pointer-events-none"
                    />
                </motion.div>
            ))}
            </div>
        )}
      </div>
      
      {/* Helper text */}
      <div className="p-3 bg-white dark:bg-[#1a1a1a] text-center text-xs text-gray-400 border-t border-gray-100 dark:border-[#333]">
        Drag images to tiers or drop files here
      </div>
    </div>
  );
};

export default ImagePool;