import React from 'react';
import { CharacterClass } from '../types/character';
import {
  Wand2,
  Sword,
  Shield,
  Target,
  Sun,
  Leaf,
  Sparkles,
  Flame,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface ClassIconProps {
  characterClass: CharacterClass;
  className?: string;
  size?: number;
}

export const ClassIcon: React.FC<ClassIconProps> = ({
  characterClass,
  className = '',
  size = 24,
}) => {
  switch (characterClass) {
    case 'Mage':
      return <Wand2 size={size} className={className} />;
    case 'Rogue':
      return <Sword size={size} className={className} />;
    case 'Warrior':
      return <Shield size={size} className={className} />;
    case 'Archer':
      return <Target size={size} className={className} />;
    case 'Paladin':
      return <Sun size={size} className={className} />;
    case 'Druid':
      return <Leaf size={size} className={className} />;
    default:
      return <Sparkles size={size} className={className} />;
  }
};

export const ClassEmblem: React.FC<{ characterClass: CharacterClass }> = ({ characterClass }) => {
  switch (characterClass) {
    case 'Mage':
      return (
        <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-700 to-slate-900 border border-indigo-400/30 shadow-lg shadow-indigo-950/50">
          <Wand2 className="w-8 h-8 text-indigo-200" />
          <Sparkles className="w-3.5 h-3.5 text-indigo-300 absolute top-2 right-2 animate-pulse" />
        </div>
      );
    case 'Rogue':
      return (
        <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-800 to-slate-950 border border-emerald-400/30 shadow-lg shadow-emerald-950/50">
          <Sword className="w-8 h-8 text-emerald-200" />
          <Zap className="w-3.5 h-3.5 text-emerald-300 absolute top-2 right-2 animate-pulse" />
        </div>
      );
    case 'Warrior':
      return (
        <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-600 via-red-800 to-stone-950 border border-rose-400/30 shadow-lg shadow-rose-950/50">
          <Shield className="w-8 h-8 text-rose-200" />
          <Flame className="w-3.5 h-3.5 text-rose-300 absolute top-2 right-2 animate-pulse" />
        </div>
      );
    case 'Archer':
      return (
        <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-600 via-orange-800 to-stone-950 border border-amber-400/30 shadow-lg shadow-amber-950/50">
          <Target className="w-8 h-8 text-amber-200" />
          <Sparkles className="w-3.5 h-3.5 text-amber-300 absolute top-2 right-2 animate-pulse" />
        </div>
      );
    case 'Paladin':
      return (
        <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-500 via-amber-700 to-stone-950 border border-yellow-300/40 shadow-lg shadow-yellow-950/50">
          <Sun className="w-8 h-8 text-yellow-100" />
          <ShieldCheck className="w-3.5 h-3.5 text-yellow-300 absolute top-2 right-2 animate-pulse" />
        </div>
      );
    case 'Druid':
      return (
        <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-600 via-emerald-800 to-stone-950 border border-teal-400/30 shadow-lg shadow-teal-950/50">
          <Leaf className="w-8 h-8 text-teal-200" />
          <Sparkles className="w-3.5 h-3.5 text-emerald-300 absolute top-2 right-2 animate-pulse" />
        </div>
      );
  }
};
