import React, { useState, useEffect, useRef } from 'react';
import { Alien } from '../types';
import { AlienAvatar } from './AlienAvatar';
import { Button } from './Button';

interface AlienRouletteModalProps {
  aliens: Alien[];
  onClose: () => void;
}

export const AlienRouletteModal: React.FC<AlienRouletteModalProps> = ({ aliens, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSpinning, setIsSpinning] = useState(true);
  const [winner, setWinner] = useState<Alien | null>(null);
  
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (aliens.length === 0) return;

    // Start from a random position visually
    let activeIndex = Math.floor(Math.random() * aliens.length);
    setCurrentIndex(activeIndex);
    
    let currentStep = 0;
    // Random total steps between 30 and 50 to ensure randomness
    const totalSteps = Math.floor(Math.random() * 20) + 30;

    const spin = () => {
      if (currentStep >= totalSteps) {
        setIsSpinning(false);
        setWinner(aliens[activeIndex]);
        return;
      }

      // Move to next index
      activeIndex = (activeIndex + 1) % aliens.length;
      setCurrentIndex(activeIndex);
      currentStep++;

      // Calculate delay with easing (starts fast 50ms, ends slow ~500ms)
      const progress = currentStep / totalSteps;
      const delay = 50 + (Math.pow(progress, 2.5) * 450);

      timeoutRef.current = setTimeout(spin, delay);
    };

    // Kick off
    timeoutRef.current = setTimeout(spin, 50);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []); // Run once on mount

  const handleClose = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    onClose();
  };

  if (aliens.length === 0) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/90 backdrop-blur-sm">
        <div className="bg-gray-800 border-2 border-red-500 rounded-2xl p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold text-white mb-4">אופס!</h2>
          <p className="text-gray-300 mb-6">צריך ליצור לפחות חייזר אחד כדי לסובב את הגלגל.</p>
          <Button onClick={onClose}>הבנתי</Button>
        </div>
      </div>
    );
  }

  const currentAlien = aliens[currentIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/90 backdrop-blur-md animate-fadeIn">
      <div className={`bg-gray-800 border-4 rounded-3xl p-8 max-w-lg w-full flex flex-col items-center shadow-[0_0_100px_rgba(0,0,0,0.5)] transition-all duration-500 ${winner ? 'border-yellow-400 shadow-[0_0_50px_gold] scale-105' : 'border-blue-500'}`}>
        
        <h2 className="text-3xl font-bold mb-8 neon-text text-center">
          {winner ? '🎉 הזוכה הגדול! 🎉' : '🎲 הגלגל מסתובב...'}
        </h2>

        <div className={`relative w-64 h-64 mb-8 transition-all duration-300`}>
          {/* Background Glow */}
          <div className={`absolute inset-0 rounded-full blur-xl opacity-50 transition-colors duration-300 ${winner ? 'bg-yellow-500 animate-pulse' : 'bg-blue-500'}`}></div>
          
          <AlienAvatar 
            traits={currentAlien.traits} 
            className={`drop-shadow-2xl transition-all duration-200 ${isSpinning ? 'blur-[1px] scale-95' : 'scale-110'}`} 
          />
        </div>

        <div className="text-center min-h-[6rem]">
          <h3 className={`text-4xl font-bold text-white transition-all duration-300 ${winner ? 'scale-125 text-yellow-300 drop-shadow-[0_0_10px_rgba(253,224,71,0.5)]' : ''}`}>
            {currentAlien.name}
          </h3>
          <p className="text-gray-400 text-lg mt-2">{currentAlien.city}</p>
        </div>

        {winner && (
          <div className="mt-8 animate-bounce-in flex flex-col items-center gap-2">
             <div className="text-2xl animate-bounce">👇</div>
             <Button onClick={handleClose} className="text-xl px-8 py-3 bg-yellow-500 hover:bg-yellow-400 text-black border-none font-black shadow-lg hover:shadow-yellow-500/50">
               מעולה!
             </Button>
          </div>
        )}
      </div>
    </div>
  );
};
