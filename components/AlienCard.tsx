import React, { useState } from 'react';
import { Alien, Task } from '../types';
import { Button } from './Button';
import { AlienAvatar } from './AlienAvatar';

interface AlienCardProps {
  alien: Alien;
  tasks: Task[];
  onDelete: (id: string) => void;
  onEdit: (alien: Alien) => void;
  onAddPoints: (alienId: string, task: Task) => void;
}

export const AlienCard: React.FC<AlienCardProps> = ({ alien, tasks, onDelete, onEdit, onAddPoints }) => {
  const [showTasks, setShowTasks] = useState(false);
  const [justScored, setJustScored] = useState(false);

  const handleTaskClick = (task: Task) => {
    // 1. Close the window
    setShowTasks(false);
    
    // 2. Add points (notify parent)
    onAddPoints(alien.id, task);
    
    // 3. Animate avatar
    setJustScored(true);
    setTimeout(() => setJustScored(false), 500);
  };

  return (
    <div className="relative bg-gray-800/80 backdrop-blur-sm border border-green-500/20 rounded-xl overflow-hidden hover:border-green-500/50 transition-all duration-300 shadow-lg group flex flex-col h-96">
      
      {/* Main Card Content */}
      <div 
        className="flex-1 flex flex-col cursor-pointer relative"
        onClick={() => setShowTasks(true)}
        title="לחץ עלי כדי לראות משימות!"
      >
        {/* Avatar Section */}
        <div className="relative flex-1 bg-gray-900/50 p-4 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
          <AlienAvatar traits={alien.traits} className={justScored ? 'animate-bounce' : ''} />
          
          <div className="absolute top-2 left-2 bg-gray-900/80 backdrop-blur px-3 py-1 rounded-full border border-yellow-500/50 z-10">
            <span className={`text-yellow-400 font-bold text-lg transition-all duration-300 ${justScored ? 'scale-150 text-yellow-200' : ''}`}>
              🏆 {alien.score}
            </span>
          </div>
          
          {/* Click hint */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
            <span className="bg-black/50 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
              👆 לחץ למשימות
            </span>
          </div>
        </div>

        {/* Info Section */}
        <div className="p-4 bg-gradient-to-t from-gray-900 to-gray-800/50">
          <h3 className="text-2xl font-bold text-white mb-1 neon-text">{alien.name}</h3>
          <p className="text-green-300 text-sm flex items-center gap-1 mb-3">
            <span>🪐</span> {alien.city}
          </p>
          
          <div className="flex gap-2">
            <Button 
              variant="secondary" 
              onClick={(e) => {
                e.stopPropagation();
                onEdit(alien);
              }}
              className="flex-1 text-sm py-1 bg-blue-500/10 hover:bg-blue-500/20 border-blue-500/30 text-blue-300"
            >
              שנה סטייל ✏️
            </Button>
            <Button 
              variant="danger" 
              onClick={(e) => {
                e.stopPropagation();
                onDelete(alien.id);
              }}
              className="flex-1 text-sm py-1"
            >
              מחק
            </Button>
          </div>
        </div>
      </div>

      {/* Tasks Overlay */}
      {showTasks && (
        <div className="absolute inset-0 bg-gray-900/95 backdrop-blur-md z-20 flex flex-col p-4 animate-fadeIn">
          <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-2">
            <h3 className="text-white font-bold text-lg">משימות לביצוע</h3>
            <button 
              onClick={(e) => { e.stopPropagation(); setShowTasks(false); }}
              className="text-gray-400 hover:text-white bg-gray-800 rounded-full w-8 h-8 flex items-center justify-center"
            >
              ✕
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2 pr-1">
            {tasks.length === 0 ? (
              <p className="text-gray-500 text-center mt-10">אין משימות זמינות.<br/>צור משימות בלוח הבקרה!</p>
            ) : (
              tasks.map(task => (
                <button
                  key={task.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTaskClick(task);
                  }}
                  className="w-full bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-green-500/50 p-3 rounded-xl flex justify-between items-center transition-all active:scale-95 group/btn"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl group-hover/btn:scale-125 transition-transform">{task.emoji}</span>
                    <span className="text-gray-200 font-medium">{task.name}</span>
                  </div>
                  <span className="bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded text-sm font-bold border border-yellow-500/30">
                    +{task.points}
                  </span>
                </button>
              ))
            )}
          </div>
          
          <div className="mt-4 text-center">
             <span className="text-gray-500 text-xs">סה"כ ניקוד: <span className="text-yellow-400 font-bold">{alien.score}</span></span>
          </div>
        </div>
      )}
    </div>
  );
};