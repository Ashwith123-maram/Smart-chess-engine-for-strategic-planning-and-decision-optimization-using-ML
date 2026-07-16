import { useState } from 'react';
import { X } from 'lucide-react';

const selectedCoach = { 
  id: 'anna', 
  name: 'Anna', 
  image: '/anna_profile.png', 
  quote: "Hello from Sweden! Want to learn from one of the most popular chess YouTubers?" 
};

export default function CoachModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
      <div 
        className="relative w-full max-w-[480px] rounded-xl flex flex-col overflow-hidden shadow-2xl"
        style={{ backgroundColor: 'var(--bg-panel)', color: 'white', fontFamily: 'Arial, sans-serif' }}
      >
        {/* Header */}
        <div className="flex justify-between items-center px-5 py-4 border-b border-black/20">
          <h2 className="text-xl font-bold text-center w-full relative">
            Your Coach
            <button 
              onClick={onClose} 
              className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
            >
              <X size={20} strokeWidth={3} />
            </button>
          </h2>
        </div>

        {/* Selected Coach Speech Area */}
        <div className="p-5 flex gap-4 items-center">
          <img 
            src={selectedCoach.image} 
            alt={selectedCoach.name} 
            className="w-20 h-20 rounded-lg object-cover bg-[#312e2b] shrink-0"
          />
          <div className="relative bg-white text-gray-900 rounded-xl p-4 text-[15px] font-medium leading-snug w-full shadow-sm">
            {selectedCoach.quote}
            <div className="absolute left-[-8px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[8px] border-t-transparent border-r-[10px] border-r-white border-b-[8px] border-b-transparent"></div>
          </div>
        </div>

        {/* Action Button */}
        <div className="p-5 pt-0 mt-4">
          <button 
            onClick={() => {
              localStorage.setItem('checkmatex_coach', selectedCoach.name);
              onClose();
            }}
            className="w-full rounded-[8px] py-4 text-[19px] font-bold text-white shadow-[0_4px_0_rgba(0,0,0,0.3)] hover:brightness-110 active:translate-y-1 active:shadow-none transition-all"
            style={{ backgroundColor: 'var(--accent-green)' }}
          >
            Confirm Coach
          </button>
        </div>
      </div>
    </div>
  );
}
