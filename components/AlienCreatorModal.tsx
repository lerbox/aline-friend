import React, { useState } from 'react';
import { Alien, AlienTraits } from '../types';
import { Button } from './Button';
import { Input } from './Input';
import { AlienAvatar } from './AlienAvatar';

interface AlienCreatorModalProps {
  onClose: () => void;
  onCreate: (name: string, city: string, traits: AlienTraits) => void;
  onUpdate?: (id: string, name: string, city: string, traits: AlienTraits) => void;
  initialAlien?: Alien | null;
}

const PRESETS: { name: string; city: string; traits: AlienTraits }[] = [
  {
    name: "זיגי הלוחם",
    city: "מאדים",
    traits: { bodyColor: '#ef4444', eyeType: 'laser', mouthType: 'frown', accessory: 'helmet', hairType: 'none', clothing: 'armor' }
  },
  {
    name: "לונה הנסיכה",
    city: "נוגה",
    traits: { bodyColor: '#d946ef', eyeType: 'two', mouthType: 'smile', accessory: 'crown', hairType: 'curly', clothing: 'dress' }
  },
  {
    name: "בוט הטכנאי",
    city: "סייברטרון",
    traits: { bodyColor: '#9ca3af', eyeType: 'robot', mouthType: 'zipper', accessory: 'antenna', hairType: 'none', clothing: 'suit' }
  },
  {
    name: "ג'ו המגניב",
    city: "שמש",
    traits: { bodyColor: '#eab308', eyeType: 'sunglasses', mouthType: 'mustache', accessory: 'headphones', hairType: 'mohawk', clothing: 'tshirt' }
  }
];

// More vibrant/neon colors
const COLORS = [
  { value: '#4ade80' }, // Green
  { value: '#00ff00' }, // Neon Green
  { value: '#a855f7' }, // Purple
  { value: '#d946ef' }, // Magenta
  { value: '#3b82f6' }, // Blue
  { value: '#00ffff' }, // Cyan
  { value: '#ef4444' }, // Red
  { value: '#ff5500' }, // Orange
  { value: '#eab308' }, // Yellow
  { value: '#ffff00' }, // Neon Yellow
  { value: '#9ca3af' }, // Gray
  { value: '#f472b6' }, // Pink
];

export const AlienCreatorModal: React.FC<AlienCreatorModalProps> = ({ onClose, onCreate, onUpdate, initialAlien }) => {
  const [name, setName] = useState(initialAlien?.name || '');
  const [city, setCity] = useState(initialAlien?.city || '');
  const [traits, setTraits] = useState<AlienTraits>(initialAlien?.traits || {
    bodyColor: '#4ade80',
    eyeType: 'two',
    mouthType: 'smile',
    accessory: 'none',
    hairType: 'none',
    clothing: 'none'
  });

  const isEditing = !!initialAlien;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && city) {
      if (isEditing && onUpdate && initialAlien) {
        onUpdate(initialAlien.id, name, city, traits);
      } else {
        onCreate(name, city, traits);
      }
    }
  };

  const loadPreset = (preset: typeof PRESETS[0]) => {
    setName(preset.name);
    setCity(preset.city);
    setTraits(preset.traits);
  };

  const handleRandomize = () => {
    const randomTrait = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];
    
    setTraits({
      bodyColor: randomTrait(COLORS).value,
      eyeType: randomTrait(['one', 'two', 'three', 'robot', 'sunglasses', 'laser'] as const),
      mouthType: randomTrait(['smile', 'frown', 'open', 'teeth', 'tongue', 'vampire', 'mustache', 'zipper'] as const),
      accessory: randomTrait(['none', 'antenna', 'helmet', 'crown', 'cap', 'chef', 'glasses', 'headphones', 'mask', 'scarf', 'bowtie'] as const),
      hairType: randomTrait(['none', 'spiky', 'mohawk', 'curly', 'sides', 'braids', 'flames'] as const),
      clothing: randomTrait(['none', 'suit', 'stripes', 'astronaut', 'bib', 'armor', 'dress', 'tshirt'] as const),
    });
    
    // Pick a random name/city from existing presets or generic
    const randomBase = PRESETS[Math.floor(Math.random() * PRESETS.length)];
    setName(randomBase.name + " " + Math.floor(Math.random() * 100));
    setCity(randomBase.city);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/90 backdrop-blur-sm animate-fadeIn">
      <div className="bg-gray-800 border-2 border-green-500/50 rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-[0_0_50px_rgba(74,222,128,0.2)] flex flex-col md:flex-row">
        
        {/* Left Side: Preview */}
        <div className="p-8 bg-gray-900/50 flex flex-col items-center justify-center md:w-1/3 border-b md:border-b-0 md:border-l border-green-500/20 relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 md:hidden text-gray-400 hover:text-white"
          >
            ✕
          </button>
          
          <h2 className="text-2xl font-bold text-green-400 mb-6 neon-text">תצוגה מקדימה</h2>
          <div className="w-48 h-48 md:w-64 md:h-64 relative">
            <AlienAvatar traits={traits} />
          </div>
          <div className="mt-6 text-center">
            <h3 className="text-xl font-bold text-white">{name || '???'}</h3>
            <p className="text-green-400 text-sm">{city || '???'}</p>
          </div>
        </div>

        {/* Right Side: Controls */}
        <div className="p-6 md:p-8 flex-1 overflow-y-auto custom-scrollbar">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-white">
              {isEditing ? 'עריכת חייזר' : 'יצירת חייזר חדש'}
            </h2>
            <button 
              onClick={onClose}
              className="hidden md:block text-gray-400 hover:text-white text-2xl"
            >
              ✕
            </button>
          </div>

          {/* Quick Actions */}
          {!isEditing && (
             <div className="mb-8">
               <h3 className="text-sm text-gray-400 mb-3">דמויות מוכנות מראש</h3>
               <div className="flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
                 <button
                    type="button"
                    onClick={handleRandomize}
                    className="flex flex-col items-center gap-2 min-w-[80px] group"
                 >
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform">
                      🎲
                    </div>
                    <span className="text-xs text-gray-300">הגרל</span>
                 </button>
                 {PRESETS.map((preset, idx) => (
                   <button
                     key={idx}
                     type="button"
                     onClick={() => loadPreset(preset)}
                     className="flex flex-col items-center gap-2 min-w-[80px] group"
                   >
                     <div className="w-16 h-16 bg-gray-700 rounded-full border-2 border-transparent group-hover:border-green-400 overflow-hidden shadow-lg group-hover:scale-110 transition-transform">
                        <AlienAvatar traits={preset.traits} />
                     </div>
                     <span className="text-xs text-gray-300 truncate w-full text-center">{preset.name}</span>
                   </button>
                 ))}
               </div>
             </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Input 
                label="שם החייזר"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="איך קוראים לו?"
                required
              />
              <Input 
                label="עיר מגורים"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="מאיפה הוא בא?"
                required
              />
            </div>

            {/* Visual Controls */}
            <div className="space-y-6">
              
              {/* Color Picker */}
              <div>
                <label className="text-sm text-gray-400 mb-3 block">צבע גוף</label>
                <div className="flex flex-wrap gap-3">
                  {COLORS.map(c => (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => setTraits({...traits, bodyColor: c.value})}
                      className={`w-10 h-10 rounded-full border-2 transition-all hover:scale-110 ${traits.bodyColor === c.value ? 'border-white scale-110 shadow-[0_0_10px_white]' : 'border-transparent'}`}
                      style={{ backgroundColor: c.value }}
                    />
                  ))}
                </div>
              </div>

              {/* Eyes Selector */}
              <div>
                <label className="text-sm text-gray-400 mb-3 block">עיניים</label>
                <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
                  {[
                    { type: 'one', content: <circle cx="20" cy="20" r="8" fill="white" stroke="black" /> },
                    { type: 'two', content: <><circle cx="12" cy="20" r="6" fill="white" stroke="black" /><circle cx="28" cy="20" r="6" fill="white" stroke="black" /></> },
                    { type: 'three', content: <><circle cx="10" cy="24" r="5" fill="white" stroke="black" /><circle cx="30" cy="24" r="5" fill="white" stroke="black" /><circle cx="20" cy="12" r="6" fill="white" stroke="black" /></> },
                    { type: 'robot', content: <rect x="10" y="15" width="20" height="10" fill="#333" stroke="#666" /> },
                    { type: 'sunglasses', content: <g><path d="M 5 15 Q 10 25 15 15 L 25 15 Q 30 25 35 15" fill="black" /><line x1="15" y1="15" x2="25" y2="15" stroke="black" /></g> },
                    { type: 'laser', content: <line x1="5" y1="20" x2="35" y2="20" stroke="red" strokeWidth="4" /> }
                  ].map((item) => (
                    <button
                      key={item.type}
                      type="button"
                      onClick={() => setTraits({...traits, eyeType: item.type as any})}
                      className={`w-16 h-16 min-w-[4rem] bg-gray-700 rounded-xl border-2 flex items-center justify-center transition-all ${traits.eyeType === item.type ? 'border-green-400 bg-gray-600 shadow-[0_0_15px_rgba(74,222,128,0.3)]' : 'border-gray-600 hover:border-gray-400'}`}
                    >
                      <svg viewBox="0 0 40 40" className="w-10 h-10">
                        {item.content}
                      </svg>
                    </button>
                  ))}
                </div>
              </div>

               {/* Clothing Selector */}
              <div>
                <label className="text-sm text-gray-400 mb-3 block">בגדים</label>
                <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
                  {[
                    { type: 'none', label: '🚫', isText: true },
                    { type: 'suit', content: <><path d="M 10 35 L 20 15 L 30 35 Z" fill="white" /><circle cx="20" cy="17" r="2" fill="red" /></> },
                    { type: 'stripes', content: <><line x1="5" y1="20" x2="35" y2="20" stroke="white" strokeWidth="3" /><line x1="5" y1="30" x2="35" y2="30" stroke="white" strokeWidth="3" /></> },
                    { type: 'astronaut', content: <rect x="12" y="18" width="16" height="10" rx="2" fill="#ccc" /> },
                    { type: 'bib', content: <path d="M 10 15 Q 20 30 30 15" fill="pink" /> },
                    { type: 'armor', content: <path d="M 10 20 L 30 20 L 25 35 L 15 35 Z" fill="#555" /> },
                    { type: 'dress', content: <path d="M 10 35 L 15 20 Q 20 25 25 20 L 30 35 Z" fill="#e91e63" /> },
                    { type: 'tshirt', content: <path d="M 10 35 L 10 20 Q 20 25 30 20 L 30 35 Z" fill="#333" /> }
                  ].map((item) => (
                    <button
                      key={item.type}
                      type="button"
                      onClick={() => setTraits({...traits, clothing: item.type as any})}
                      className={`w-16 h-16 min-w-[4rem] bg-gray-700 rounded-xl border-2 flex items-center justify-center transition-all ${traits.clothing === item.type ? 'border-green-400 bg-gray-600 shadow-[0_0_15px_rgba(74,222,128,0.3)]' : 'border-gray-600 hover:border-gray-400'}`}
                    >
                       {item.isText ? (
                        <span className="text-2xl">{item.label}</span>
                      ) : (
                        <svg viewBox="0 0 40 40" className="w-10 h-10">
                          {item.content}
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hair Selector */}
              <div>
                <label className="text-sm text-gray-400 mb-3 block">תספורת</label>
                <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
                  {[
                    { type: 'none', label: '🚫', isText: true },
                    { type: 'spiky', content: <path d="M 10 25 L 15 10 L 20 22 L 25 8 L 30 25" stroke="white" fill="none" /> },
                    { type: 'curly', content: <path d="M 5 25 Q 10 15 15 15 Q 20 15 20 25 M 20 25 Q 25 15 30 15 Q 35 15 35 25" stroke="white" fill="none" /> },
                    { type: 'mohawk', content: <path d="M 15 25 L 18 5 L 22 5 L 25 25" fill="#ff0055" /> },
                    { type: 'sides', content: <><circle cx="5" cy="20" r="4" fill="white" /><circle cx="35" cy="20" r="4" fill="white" /></> },
                    { type: 'braids', content: <><path d="M 10 15 Q 5 20 10 35" stroke="white" fill="none" /><path d="M 30 15 Q 35 20 30 35" stroke="white" fill="none" /></> },
                    { type: 'flames', content: <path d="M 20 25 Q 20 5 30 25" fill="orange" stroke="red" /> }
                  ].map((item) => (
                    <button
                      key={item.type}
                      type="button"
                      onClick={() => setTraits({...traits, hairType: item.type as any})}
                      className={`w-16 h-16 min-w-[4rem] bg-gray-700 rounded-xl border-2 flex items-center justify-center transition-all ${traits.hairType === item.type ? 'border-green-400 bg-gray-600 shadow-[0_0_15px_rgba(74,222,128,0.3)]' : 'border-gray-600 hover:border-gray-400'}`}
                    >
                       {item.isText ? (
                        <span className="text-2xl">{item.label}</span>
                      ) : (
                        <svg viewBox="0 0 40 40" className="w-10 h-10">
                          {item.content}
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mouth Selector */}
              <div>
                <label className="text-sm text-gray-400 mb-3 block">פה</label>
                <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
                  {[
                    { type: 'smile', content: <path d="M 10 15 Q 20 25 30 15" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" /> },
                    { type: 'frown', content: <path d="M 10 25 Q 20 15 30 25" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" /> },
                    { type: 'open', content: <ellipse cx="20" cy="20" rx="8" ry="10" fill="white" /> },
                    { type: 'teeth', content: <rect x="10" y="15" width="20" height="10" rx="2" fill="white" stroke="white" /> },
                    { type: 'tongue', content: <><path d="M 10 15 Q 20 25 30 15" stroke="white" fill="none" /><path d="M 18 20 Q 20 28 22 20" fill="pink" /></> },
                    { type: 'vampire', content: <path d="M 10 15 L 15 25 L 25 25 L 30 15" stroke="white" fill="none" /> },
                    { type: 'mustache', content: <path d="M 20 20 Q 15 15 10 20 Q 20 25 20 20" fill="#333" /> },
                    { type: 'zipper', content: <line x1="10" y1="20" x2="30" y2="20" stroke="#666" strokeWidth="2" /> }
                  ].map((item) => (
                    <button
                      key={item.type}
                      type="button"
                      onClick={() => setTraits({...traits, mouthType: item.type as any})}
                      className={`w-16 h-16 min-w-[4rem] bg-gray-700 rounded-xl border-2 flex items-center justify-center transition-all ${traits.mouthType === item.type ? 'border-green-400 bg-gray-600 shadow-[0_0_15px_rgba(74,222,128,0.3)]' : 'border-gray-600 hover:border-gray-400'}`}
                    >
                      <svg viewBox="0 0 40 40" className="w-10 h-10">
                        {item.content}
                      </svg>
                    </button>
                  ))}
                </div>
              </div>

              {/* Accessory Selector */}
              <div>
                <label className="text-sm text-gray-400 mb-3 block">אביזר</label>
                <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
                  {[
                    { type: 'none', label: '🚫', isText: true },
                    { type: 'cap', content: <path d="M 5 20 Q 20 5 35 20 L 40 25" stroke="#3b82f6" fill="none" strokeWidth="2" /> },
                    { type: 'chef', content: <path d="M 10 20 Q 10 5 20 5 Q 30 5 30 20" stroke="white" fill="none" strokeWidth="2" /> },
                    { type: 'glasses', content: <g><circle cx="12" cy="20" r="5" stroke="white" fill="none" /><circle cx="28" cy="20" r="5" stroke="white" fill="none" /><line x1="17" y1="20" x2="23" y2="20" stroke="white" /></g> },
                    { type: 'antenna', content: <><line x1="20" y1="30" x2="20" y2="10" stroke="#888" strokeWidth="2" /><circle cx="20" cy="10" r="4" fill="red" /></> },
                    { type: 'helmet', content: <path d="M 5 30 C 5 5, 35 5, 35 30" fill="none" stroke="rgba(200,200,255,0.8)" strokeWidth="2" /> },
                    { type: 'crown', content: <path d="M 10 25 L 10 10 L 17 20 L 23 5 L 29 20 L 36 10 L 36 25 Z" fill="gold" /> },
                    { type: 'headphones', content: <path d="M 10 25 Q 10 5 20 5 Q 30 5 30 25" stroke="white" fill="none" /> },
                    { type: 'mask', content: <path d="M 10 15 L 30 15 L 20 25 Z" fill="#333" /> },
                    { type: 'scarf', content: <path d="M 10 25 Q 20 35 30 25" fill="purple" /> },
                    { type: 'bowtie', content: <path d="M 10 20 L 30 20 L 20 25 Z" fill="red" /> }
                  ].map((item) => (
                    <button
                      key={item.type}
                      type="button"
                      onClick={() => setTraits({...traits, accessory: item.type as any})}
                      className={`w-16 h-16 min-w-[4rem] bg-gray-700 rounded-xl border-2 flex items-center justify-center transition-all ${traits.accessory === item.type ? 'border-green-400 bg-gray-600 shadow-[0_0_15px_rgba(74,222,128,0.3)]' : 'border-gray-600 hover:border-gray-400'}`}
                    >
                      {item.isText ? (
                        <span className="text-2xl">{item.label}</span>
                      ) : (
                        <svg viewBox="0 0 40 40" className="w-10 h-10">
                          {item.content}
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            <div className="pt-4 border-t border-gray-700 flex gap-4">
               <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
                ביטול
              </Button>
              <Button type="submit" className="flex-[2] h-12 text-lg">
                {isEditing ? 'עדכן חייזר 🖌️' : 'שמור חייזר 🛸'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
