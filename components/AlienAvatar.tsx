import React from 'react';
import { AlienTraits } from '../types';

interface AlienAvatarProps {
  traits: AlienTraits;
  className?: string;
}

export const AlienAvatar: React.FC<AlienAvatarProps> = ({ traits, className = '' }) => {
  const { bodyColor, eyeType, mouthType, accessory, hairType, clothing } = traits;

  // Body Path (Blob)
  const bodyPath = "M100 170 C 40 170, 40 100, 70 60 C 100 20, 140 20, 170 60 C 200 100, 200 170, 140 170 Z";

  const renderClothing = () => {
    switch (clothing) {
      case 'none': return null;
      case 'suit':
        return (
          <g>
            <path d="M 100 170 L 120 120 L 140 170 Z" fill="white" opacity="0.9" />
            <path d="M 110 130 L 100 120 L 110 120 L 120 125 L 130 120 L 140 120 L 130 130 Z" fill="red" />
            <circle cx="120" cy="125" r="3" fill="red" stroke="black" strokeWidth="0.5" />
            <circle cx="120" cy="145" r="2" fill="white" />
            <circle cx="120" cy="160" r="2" fill="white" />
          </g>
        );
      case 'stripes':
        return (
          <g clipPath="url(#bodyClip)">
             <path d="M 40 120 L 200 120" stroke="rgba(255,255,255,0.4)" strokeWidth="10" />
             <path d="M 40 145 L 200 145" stroke="rgba(255,255,255,0.4)" strokeWidth="10" />
             <path d="M 40 170 L 200 170" stroke="rgba(255,255,255,0.4)" strokeWidth="10" />
          </g>
        );
      case 'astronaut':
        return (
          <g>
             <rect x="90" y="130" width="60" height="30" rx="5" fill="#ddd" stroke="#999" strokeWidth="1" />
             <circle cx="105" cy="145" r="4" fill="#00ff00" className="animate-pulse" />
             <circle cx="120" cy="145" r="4" fill="#ff0000" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
             <circle cx="135" cy="145" r="4" fill="#0000ff" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
          </g>
        );
      case 'bib':
        return (
          <path d="M 80 120 Q 120 180 160 120 Q 160 100 140 110 Q 120 120 100 110 Q 80 100 80 120" fill="#FFC0CB" stroke="white" strokeWidth="2" />
        );
      case 'armor':
        return (
           <g>
             <path d="M 70 120 L 170 120 L 160 170 L 80 170 Z" fill="#555" stroke="#333" strokeWidth="2" />
             <circle cx="120" cy="145" r="10" fill="#00ffff" className="animate-pulse" filter="blur(2px)" />
             <circle cx="120" cy="145" r="5" fill="#fff" />
           </g>
        );
      case 'dress':
        return (
          <path d="M 80 170 L 90 130 Q 120 140 150 130 L 160 170 Z" fill="#e91e63" stroke="#ad1457" strokeWidth="2" />
        );
      case 'tshirt':
        return (
          <g>
            <path d="M 80 170 L 80 130 Q 120 150 160 130 L 160 170 Z" fill="#333" />
            <text x="120" y="155" textAnchor="middle" fill="white" fontSize="12" fontFamily="Arial">NASA</text>
          </g>
        );
      default: return null;
    }
  };

  const renderHair = () => {
    switch (hairType) {
      case 'none': return null;
      case 'spiky':
        return <path d="M 70 60 L 80 30 L 90 55 L 105 20 L 120 50 L 135 20 L 150 55 L 160 30 L 170 60" fill={bodyColor} stroke="rgba(255,255,255,0.3)" strokeWidth="2" />;
      case 'mohawk':
        return <path d="M 110 50 Q 120 10 130 50 L 130 60 L 110 60 Z M 110 40 Q 120 0 130 40" fill="#ff0055" stroke="white" strokeWidth="1" />;
      case 'curly':
        return (
          <path d="M 65 65 Q 60 50 75 50 Q 90 50 85 60 M 85 55 Q 95 30 110 40 M 110 40 Q 120 20 135 40 M 135 40 Q 155 30 160 55 M 160 55 Q 180 50 175 65" 
            fill="none" stroke={bodyColor === '#ffffff' ? '#000' : 'rgba(255,255,255,0.6)'} strokeWidth="8" strokeLinecap="round" />
        );
      case 'sides':
        return (
          <>
            <path d="M 50 100 Q 30 100 35 120 Q 50 130 55 110" fill={bodyColor} stroke="rgba(255,255,255,0.3)" />
            <path d="M 190 100 Q 210 100 205 120 Q 190 130 185 110" fill={bodyColor} stroke="rgba(255,255,255,0.3)" />
          </>
        );
      case 'braids':
        return (
          <>
            <path d="M 60 80 Q 40 100 50 150" stroke={bodyColor} strokeWidth="8" fill="none" />
            <path d="M 180 80 Q 200 100 190 150" stroke={bodyColor} strokeWidth="8" fill="none" />
          </>
        );
      case 'flames':
         return (
           <path d="M 80 60 Q 100 10 120 50 Q 140 0 160 60" fill="orange" stroke="red" strokeWidth="2" />
         );
      default: return null;
    }
  };

  // Eyes
  const renderEyes = () => {
    switch (eyeType) {
      case 'one':
        return <circle cx="120" cy="90" r="25" fill="white" stroke="black" strokeWidth="2" />;
      case 'two':
        return (
          <>
            <circle cx="95" cy="90" r="15" fill="white" stroke="black" strokeWidth="2" />
            <circle cx="145" cy="90" r="15" fill="white" stroke="black" strokeWidth="2" />
          </>
        );
      case 'three':
        return (
          <>
            <circle cx="90" cy="100" r="12" fill="white" stroke="black" strokeWidth="2" />
            <circle cx="150" cy="100" r="12" fill="white" stroke="black" strokeWidth="2" />
            <circle cx="120" cy="70" r="15" fill="white" stroke="black" strokeWidth="2" />
          </>
        );
      case 'robot':
        return <rect x="80" y="80" width="80" height="20" fill="#333" stroke="#666" strokeWidth="2" />;
      case 'sunglasses':
         return (
           <g>
              <path d="M 80 80 Q 100 100 120 80 Q 140 100 160 80 L 160 95 Q 140 110 120 95 Q 100 110 80 95 Z" fill="black" />
              <line x1="80" y1="85" x2="70" y2="85" stroke="black" strokeWidth="2" />
              <line x1="160" y1="85" x2="170" y2="85" stroke="black" strokeWidth="2" />
           </g>
         );
      case 'laser':
         return <circle cx="120" cy="90" r="20" fill="red" stroke="darkred" strokeWidth="3" />;
      default: return null;
    }
  };

  const renderPupils = () => {
    switch (eyeType) {
      case 'one':
        return <circle cx="120" cy="90" r="8" fill="black" />;
      case 'two':
        return (
          <>
            <circle cx="95" cy="90" r="5" fill="black" />
            <circle cx="145" cy="90" r="5" fill="black" />
          </>
        );
      case 'three':
        return (
          <>
            <circle cx="90" cy="100" r="4" fill="black" />
            <circle cx="150" cy="100" r="4" fill="black" />
            <circle cx="120" cy="70" r="5" fill="black" />
          </>
        );
      case 'robot':
        return (
           <g className="animate-pulse">
             <rect x="90" y="85" width="20" height="10" fill="#00ff00" />
             <rect x="130" y="85" width="20" height="10" fill="#00ff00" />
           </g>
        );
      case 'laser':
        return <rect x="60" y="88" width="120" height="4" fill="red" opacity="0.6" filter="blur(2px)" />;
      default: return null;
    }
  };

  // Mouths
  const renderMouth = () => {
    switch (mouthType) {
      case 'smile':
        return <path d="M 90 140 Q 120 160 150 140" stroke="black" strokeWidth="3" fill="none" strokeLinecap="round" />;
      case 'frown':
        return <path d="M 90 150 Q 120 130 150 150" stroke="black" strokeWidth="3" fill="none" strokeLinecap="round" />;
      case 'open':
        return <ellipse cx="120" cy="145" rx="15" ry="10" fill="black" />;
      case 'teeth':
        return (
          <g>
             <rect x="95" y="135" width="50" height="16" rx="4" fill="white" stroke="black" strokeWidth="2" />
             <line x1="95" y1="143" x2="145" y2="143" stroke="black" strokeWidth="1" />
             <line x1="110" y1="135" x2="110" y2="151" stroke="black" strokeWidth="1" />
             <line x1="130" y1="135" x2="130" y2="151" stroke="black" strokeWidth="1" />
          </g>
        );
      case 'tongue':
        return (
          <g>
            <path d="M 90 140 Q 120 160 150 140" stroke="black" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M 110 150 Q 120 170 130 150" fill="pink" stroke="black" strokeWidth="1" />
          </g>
        );
      case 'vampire':
        return (
          <g>
             <path d="M 90 140 Q 120 150 150 140" stroke="black" strokeWidth="2" fill="none" />
             <path d="M 100 142 L 105 155 L 110 142" fill="white" stroke="black" strokeWidth="0.5" />
             <path d="M 130 142 L 135 155 L 140 142" fill="white" stroke="black" strokeWidth="0.5" />
          </g>
        );
      case 'mustache':
        return (
          <g>
            <path d="M 120 140 Q 100 120 80 140 Q 100 145 120 140" fill="#333" />
            <path d="M 120 140 Q 140 120 160 140 Q 140 145 120 140" fill="#333" />
          </g>
        );
      case 'zipper':
         return (
           <g>
              <line x1="90" y1="145" x2="150" y2="145" stroke="#666" strokeWidth="3" />
              <line x1="90" y1="142" x2="90" y2="148" stroke="#666" strokeWidth="1" />
              <line x1="100" y1="142" x2="100" y2="148" stroke="#666" strokeWidth="1" />
              <line x1="110" y1="142" x2="110" y2="148" stroke="#666" strokeWidth="1" />
              <line x1="120" y1="142" x2="120" y2="148" stroke="#666" strokeWidth="1" />
              <line x1="130" y1="142" x2="130" y2="148" stroke="#666" strokeWidth="1" />
              <line x1="140" y1="142" x2="140" y2="148" stroke="#666" strokeWidth="1" />
              <circle cx="150" cy="145" r="2" fill="#888" />
           </g>
         );
      default: return null;
    }
  };

  // Accessories
  const renderAccessory = () => {
    switch (accessory) {
      case 'antenna':
        return (
          <>
            <line x1="120" y1="40" x2="120" y2="10" stroke="#888" strokeWidth="4" />
            <circle cx="120" cy="10" r="8" fill="red" className="animate-pulse" />
          </>
        );
      case 'helmet':
        return <path d="M 60 70 C 60 -10, 180 -10, 180 70" fill="none" stroke="rgba(200,200,255,0.6)" strokeWidth="8" />;
      case 'crown':
        return <path d="M 80 50 L 80 20 L 100 40 L 120 10 L 140 40 L 160 20 L 160 50 Z" fill="gold" stroke="orange" strokeWidth="2" />;
      case 'cap':
         return (
            <g>
                <path d="M 70 50 Q 120 10 170 50" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="2" />
                <path d="M 160 50 L 200 60 Q 190 70 170 60" fill="#1d4ed8" />
            </g>
         );
      case 'chef':
        return (
             <path d="M 80 40 Q 60 10 100 10 Q 120 -10 140 10 Q 180 10 160 40 L 80 40" fill="white" stroke="#ccc" strokeWidth="2" />
        );
      case 'glasses':
        return (
          <g>
            <rect x="75" y="75" width="40" height="30" rx="5" fill="rgba(0,0,0,0.5)" stroke="black" strokeWidth="2" />
            <rect x="125" y="75" width="40" height="30" rx="5" fill="rgba(0,0,0,0.5)" stroke="black" strokeWidth="2" />
            <line x1="115" y1="90" x2="125" y2="90" stroke="black" strokeWidth="2" />
            <line x1="75" y1="90" x2="65" y2="85" stroke="black" strokeWidth="2" />
            <line x1="165" y1="90" x2="175" y2="85" stroke="black" strokeWidth="2" />
          </g>
        );
      case 'headphones':
        return (
           <g>
             <path d="M 50 110 Q 50 20 120 20 Q 190 20 190 110" fill="none" stroke="#333" strokeWidth="8" />
             <rect x="40" y="90" width="20" height="40" rx="5" fill="#555" />
             <rect x="180" y="90" width="20" height="40" rx="5" fill="#555" />
           </g>
        );
      case 'mask':
        return (
          <path d="M 70 80 L 100 70 L 120 90 L 140 70 L 170 80 L 170 100 L 140 110 L 120 100 L 100 110 L 70 100 Z" fill="#333" opacity="0.9" />
        );
      case 'scarf':
        return (
          <path d="M 80 160 Q 120 180 160 160 L 160 180 Q 120 200 80 180 Z" fill="purple" stroke="violet" strokeWidth="2" />
        );
      case 'bowtie':
        return (
          <g>
             <path d="M 120 170 L 100 160 L 100 180 Z" fill="red" />
             <path d="M 120 170 L 140 160 L 140 180 Z" fill="red" />
             <circle cx="120" cy="170" r="4" fill="darkred" />
          </g>
        );
      default: return null;
    }
  };

  return (
    <svg viewBox="0 0 240 240" className={`w-full h-full drop-shadow-xl ${className}`}>
      <defs>
        <clipPath id="bodyClip">
           <path d={bodyPath} />
        </clipPath>
      </defs>

      {/* Glow effect backing */}
      <circle cx="120" cy="120" r="90" fill={bodyColor} opacity="0.3" filter="blur(10px)" />
      
      {/* Body */}
      <path d={bodyPath} fill={bodyColor} stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
      
      {/* Clothing */}
      {renderClothing()}

      {/* Hair (Behind/On top of body depending on style) */}
      {renderHair()}
      
      {/* Face */}
      {renderEyes()}
      {renderPupils()}
      {renderMouth()}
      
      {/* Accessory Front */}
      {renderAccessory()}
    </svg>
  );
};
