import React, { useState, useEffect } from 'react';
import { Alien, AlienTraits, Task } from './types';
import { Button } from './components/Button';
import { AlienCard } from './components/AlienCard';
import { AlienCreatorModal } from './components/AlienCreatorModal';
import { AlienRouletteModal } from './components/AlienRouletteModal';

const EMOJIS = ['📝', '🧹', '🦷', '🛌', '🚿', '🍽️', '📚', '🤸', '🎨', '🧸', '🎵', '🌳', '🏃', '💊', '🤝'];

interface Notification {
  message: string;
  emoji: string;
  points: number;
}

const App: React.FC = () => {
  // Load Aliens from LocalStorage
  const [aliens, setAliens] = useState<Alien[]>(() => {
    try {
      const saved = localStorage.getItem('aliens');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Load Tasks from LocalStorage or use defaults
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem('tasks');
      return saved ? JSON.parse(saved) : [
        { id: '1', name: 'שיעורי בית', points: 10, emoji: '📝' },
        { id: '2', name: 'סידור חדר', points: 5, emoji: '🧹' },
        { id: '3', name: 'צחצוח שיניים', points: 2, emoji: '🦷' }
      ];
    } catch (e) {
      return [
        { id: '1', name: 'שיעורי בית', points: 10, emoji: '📝' },
        { id: '2', name: 'סידור חדר', points: 5, emoji: '🧹' },
        { id: '3', name: 'צחצוח שיניים', points: 2, emoji: '🦷' }
      ];
    }
  });
  
  const [isCreatorOpen, setIsCreatorOpen] = useState(false);
  const [editingAlien, setEditingAlien] = useState<Alien | null>(null);
  const [isRouletteOpen, setIsRouletteOpen] = useState(false);
  const [notification, setNotification] = useState<Notification | null>(null);

  // Task Form State
  const [newTaskName, setNewTaskName] = useState('');
  const [newTaskPoints, setNewTaskPoints] = useState('1');
  const [newTaskEmoji, setNewTaskEmoji] = useState(EMOJIS[0]);

  // Auto-save whenever aliens or tasks change
  useEffect(() => {
    localStorage.setItem('aliens', JSON.stringify(aliens));
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [aliens, tasks]);

  // Clear notification timer
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const handleSaveGame = () => {
    localStorage.setItem('aliens', JSON.stringify(aliens));
    localStorage.setItem('tasks', JSON.stringify(tasks));
    setNotification({
      message: 'המשחק נשמר בהצלחה!',
      emoji: '💾',
      points: 0
    });
  };

  const handleCreateAlien = (name: string, city: string, traits: AlienTraits) => {
    const newAlien: Alien = {
      id: crypto.randomUUID(),
      name,
      city,
      traits,
      score: 0,
      createdAt: Date.now()
    };

    setAliens(prev => [newAlien, ...prev]);
    setIsCreatorOpen(false);
  };

  const handleUpdateAlien = (id: string, name: string, city: string, traits: AlienTraits) => {
    setAliens(prev => prev.map(a => 
      a.id === id ? { ...a, name, city, traits } : a
    ));
    setIsCreatorOpen(false);
    setEditingAlien(null);
    setNotification({
      message: 'החייזר עודכן בהצלחה!',
      emoji: '✨',
      points: 0
    });
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskName) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      name: newTaskName,
      points: parseInt(newTaskPoints) || 0,
      emoji: newTaskEmoji
    };

    setTasks(prev => [...prev, newTask]);
    setNewTaskName('');
    setNewTaskPoints('1');
  };

  const handleDeleteAlien = (id: string) => {
    if (window.confirm("בטוח שאתה רוצה למחוק את החייזר הזה?")) {
      setAliens(prev => prev.filter(a => a.id !== id));
    }
  };

  const handleEditAlien = (alien: Alien) => {
    setEditingAlien(alien);
    setIsCreatorOpen(true);
  };

  const handleDeleteAllAliens = () => {
    if (window.confirm("האם למחוק את כל החייזרים? לא ניתן לשחזר.")) {
      setAliens([]);
      setNotification({
        message: 'כל החייזרים נמחקו',
        emoji: '🗑️',
        points: 0
      });
    }
  };

  const handleAddPoints = (alienId: string, task: Task) => {
    setAliens(prev => prev.map(alien => {
      if (alien.id === alienId) {
        return { ...alien, score: alien.score + task.points };
      }
      return alien;
    }));

    setNotification({
      message: `כל הכבוד! סיימת ${task.name}`,
      emoji: task.emoji,
      points: task.points
    });
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  return (
    <div className="min-h-screen bg-[url('https://images.unsplash.com/photo-1475274047050-1d0c0975c63e?auto=format&fit=crop&q=80')] bg-cover bg-center bg-fixed bg-no-repeat relative">
      
      {/* Modal Overlay */}
      {isCreatorOpen && (
        <AlienCreatorModal 
          key={editingAlien ? editingAlien.id : 'new'} // Force re-render to reset state correctly
          onClose={() => {
            setIsCreatorOpen(false);
            setEditingAlien(null);
          }}
          onCreate={handleCreateAlien}
          onUpdate={handleUpdateAlien}
          initialAlien={editingAlien}
        />
      )}

      {/* Roulette Overlay */}
      {isRouletteOpen && (
        <AlienRouletteModal 
          aliens={aliens}
          onClose={() => setIsRouletteOpen(false)}
        />
      )}

      {/* Notification Overlay */}
      {notification && (
        <div className="fixed top-10 left-1/2 transform -translate-x-1/2 z-50 animate-bounce-in w-full max-w-md px-4">
          <div className="bg-gray-900/90 backdrop-blur-md border-2 border-green-500 rounded-2xl shadow-[0_0_30px_rgba(74,222,128,0.5)] p-4 flex items-center gap-4">
            <div className="text-4xl animate-pulse">
              {notification.emoji}
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white mb-0">{notification.message}</h3>
              {notification.points > 0 && (
                <p className="text-yellow-400 font-bold text-xl drop-shadow-md">
                  +{notification.points} נקודות!
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="min-h-screen bg-gray-900/90 backdrop-blur-sm p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <header className="flex flex-col md:flex-row justify-between items-center mb-10 py-4 gap-4 border-b border-gray-700 pb-6">
            <div className="text-center md:text-right">
              <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-teal-400 to-blue-500 mb-2 neon-text">
                חייזר החלל
              </h1>
              <p className="text-gray-300">תכנן את החייזר, קבע משימות וצבור ניקוד!</p>
            </div>
            
            <div className="flex gap-3">
              <Button onClick={() => setIsRouletteOpen(true)} className="flex items-center gap-2 bg-purple-600 hover:bg-purple-500 border-none shadow-lg text-white">
                 <span>🎰</span> רולטת מזל
              </Button>
              <Button onClick={handleSaveGame} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 border-none shadow-lg text-white">
                <span>💾</span> שמור משחק
              </Button>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Tasks only */}
            <div className="lg:col-span-3 space-y-8">
              <div className="bg-gray-800/80 border border-blue-500/30 p-4 rounded-2xl shadow-xl sticky top-4">
                 <h2 className="text-xl font-bold text-blue-300 mb-4 flex items-center gap-2">
                  <span>📝</span> משימות
                </h2>
                <form onSubmit={handleCreateTask} className="flex flex-col gap-3 mb-4">
                  <div>
                    <input 
                      className="w-full bg-gray-900 border border-blue-500/30 rounded px-2 py-2 text-white text-sm focus:outline-none focus:border-blue-400"
                      value={newTaskName}
                      onChange={e => setNewTaskName(e.target.value)}
                      placeholder="שם המשימה..."
                    />
                  </div>
                  <div className="flex gap-2">
                     <input 
                        type="number"
                        className="w-16 bg-gray-900 border border-blue-500/30 rounded px-2 py-2 text-white text-sm focus:outline-none focus:border-blue-400"
                        value={newTaskPoints}
                        onChange={e => setNewTaskPoints(e.target.value)}
                        placeholder="נק'"
                      />
                     <div className="flex-1 overflow-x-auto pb-1 custom-scrollbar flex gap-1 items-center">
                        {EMOJIS.slice(0, 5).map(emoji => (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => setNewTaskEmoji(emoji)}
                            className={`text-xl p-1 rounded hover:bg-gray-700 ${newTaskEmoji === emoji ? 'bg-blue-500/50 border border-blue-400' : ''}`}
                          >
                            {emoji}
                          </button>
                        ))}
                        <button type="button" onClick={() => setNewTaskEmoji(EMOJIS[Math.floor(Math.random() * EMOJIS.length)])} className="text-xs text-blue-300">עוד</button>
                    </div>
                  </div>

                  <Button type="button" onClick={handleCreateTask} className="py-2 px-3 text-sm w-full" variant="secondary">
                    הוסף משימה +
                  </Button>
                </form>

                <div className="space-y-2 max-h-[60vh] overflow-y-auto custom-scrollbar">
                  {tasks.length === 0 && <p className="text-gray-500 text-sm text-center">אין משימות</p>}
                  {tasks.map(task => (
                    <div key={task.id} className="flex justify-between items-center bg-gray-900/50 p-2 rounded border border-gray-700 hover:border-blue-500/30 transition-colors">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{task.emoji}</span>
                        <span className="text-gray-300 text-sm truncate max-w-[100px]">{task.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="bg-yellow-500/20 text-yellow-300 px-2 rounded text-xs font-bold">{task.points}</span>
                        <button onClick={() => handleDeleteTask(task.id)} className="text-red-400 hover:text-red-300 px-1 font-bold">×</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Grid (includes Add Button) */}
            <div className="lg:col-span-9">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <span>👽</span> החייזרים שלי
                  <span className="text-sm bg-gray-800 text-gray-400 px-2 py-1 rounded-full">{aliens.length}</span>
                </h2>
                {aliens.length > 0 && (
                  <Button variant="danger" onClick={handleDeleteAllAliens} className="text-sm px-4 py-1">
                    מחק הכל 🗑️
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-20">
                
                {/* The "Add Alien" Card - Always First */}
                <div 
                  onClick={() => {
                    setEditingAlien(null);
                    setIsCreatorOpen(true);
                  }}
                  className="bg-gray-800/30 border-2 border-dashed border-green-500/30 hover:border-green-400 rounded-xl h-96 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-800/50 transition-all duration-300 group shadow-lg hover:shadow-[0_0_20px_rgba(74,222,128,0.2)]"
                >
                  <div className="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <span className="text-6xl text-green-400">+</span>
                  </div>
                  <h3 className="text-xl font-bold text-green-300 group-hover:text-white transition-colors">הוסף חייזר</h3>
                  <p className="text-gray-500 text-sm mt-2">צור דמות חדשה לאוסף</p>
                </div>

                {/* Existing Aliens */}
                {aliens.map(alien => (
                  <AlienCard 
                    key={alien.id} 
                    alien={alien}
                    tasks={tasks}
                    onDelete={handleDeleteAlien}
                    onEdit={handleEditAlien}
                    onAddPoints={handleAddPoints}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
