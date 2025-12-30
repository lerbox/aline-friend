export interface AlienTraits {
  bodyColor: string;
  eyeType: 'one' | 'two' | 'three' | 'robot' | 'sunglasses' | 'laser';
  mouthType: 'smile' | 'frown' | 'open' | 'teeth' | 'tongue' | 'vampire' | 'mustache' | 'zipper';
  accessory: 'none' | 'antenna' | 'helmet' | 'crown' | 'cap' | 'chef' | 'glasses' | 'headphones' | 'mask' | 'scarf' | 'bowtie';
  hairType: 'none' | 'spiky' | 'mohawk' | 'curly' | 'sides' | 'braids' | 'flames';
  clothing: 'none' | 'suit' | 'stripes' | 'astronaut' | 'bib' | 'armor' | 'dress' | 'tshirt';
}

export interface Task {
  id: string;
  name: string;
  points: number;
  emoji: string;
}

export interface Alien {
  id: string;
  name: string;
  city: string;
  traits: AlienTraits; // Replaces imageUrl
  score: number;
  createdAt: number;
}
