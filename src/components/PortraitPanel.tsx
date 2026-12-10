import React from 'react';
import { Character, CharacterPortrait } from '../types/character';
import { PortraitCanvas } from './PortraitCanvas';
import { Sparkles, RefreshCw, Eye, Wand2 } from 'lucide-react';

interface PortraitPanelProps {
  character: Character;
  portrait: CharacterPortrait | null | undefined;
  onGeneratePortrait: () => void;
  onRegeneratePortrait: () => void;
  isGenerating?: boolean;
}

export const PortraitPanel: React.FC<PortraitPanelProps> = ({
  character,
  portrait,
  onGeneratePortrait,
  onRegeneratePortrait,
  isGenerating = false,
}) => {
  return (
    <div className="w-full lg:w-[360px] shrink-0 flex flex-col items-center rounded-3xl alchemist-card p-6 shadow-2xl relative border-2 border-[#8c5a2b]/60">
      {/* Antique Brass Rivets */}
      <div className="absolute top-3.5 left-3.5 brass-rivet" />
      <div className="absolute top-3.5 right-3.5 brass-rivet" />
      <div className="absolute bottom-3.5 left-3.5 brass-rivet" />
      <div className="absolute bottom-3.5 right-3.5 brass-rivet" />

      {/* Medieval Ornate Bronze Filigree Brackets */}
      <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-[#d4af37]/70 pointer-events-none" />
      <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-[#d4af37]/70 pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-[#d4af37]/70 pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-[#d4af37]/70 pointer-events-none" />

      {/* Header with Alchemical Sigil */}
      <div className="w-full flex items-center justify-between pb-3.5 mb-4 border-b border-[#5a381a]/60">
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-[#d4af37]" />
          <h3 className="text-sm font-bold font-cinzel text-gold-gradient tracking-wider">
            Scrying Speculum
          </h3>
        </div>
        <span className="text-[11px] text-[#b8860b] font-cinzel font-semibold tracking-wider">
          Alchemical Canvas
        </span>
      </div>

      {/* Portrait Visual or Antique Mirror Frame */}
      <div className="w-full flex justify-center my-2">
        {portrait ? (
          <div className={`transition-all duration-300 ${isGenerating ? 'scale-95 opacity-75 blur-[1px]' : 'scale-100 opacity-100'}`}>
            <PortraitCanvas character={character} portrait={portrait} size={280} />
          </div>
        ) : (
          <div className="w-full max-w-[280px] h-[330px] rounded-2xl border-2 border-dashed border-[#8c5a2b]/50 bg-[#140e0a]/80 flex flex-col items-center justify-center p-6 text-center shadow-inner">
            <div className="w-16 h-16 rounded-2xl bg-[#2a1b12] border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] mb-4 shadow-md">
              <Wand2 className="w-8 h-8 opacity-80 text-[#facc15]" />
            </div>
            <h4 className="font-cinzel text-base font-bold text-[#fef08a] mb-1">
              Canvas Awaits Transmutation
            </h4>
            <p className="text-xs text-[#bdae99] leading-relaxed max-w-[210px] mb-4 font-crimson text-sm">
              Cast the distillation to reveal the likeness of <strong className="text-[#facc15] font-semibold">{character.name.split(' ')[0]}</strong>.
            </p>
          </div>
        )}
      </div>

      {/* Required Buttons Section */}
      <div className="w-full flex flex-col gap-3 mt-4 pt-4 border-t border-[#5a381a]/60">
        {/* Button 1: "Generate Portrait" */}
        <button
          onClick={onGeneratePortrait}
          disabled={isGenerating}
          className="w-full py-3.5 px-4 rounded-xl transmute-btn text-[#1c0f06] font-cinzel font-bold text-sm tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
        >
          <Sparkles className={`w-4 h-4 text-[#3a1d08] ${isGenerating ? 'animate-spin' : ''}`} />
          <span>Generate Portrait</span>
        </button>

        {/* Button 2: "Regenerate Portrait" */}
        <button
          onClick={onRegeneratePortrait}
          disabled={isGenerating}
          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#2a1a10] to-[#1c120b] hover:from-[#3a2416] hover:to-[#281a10] text-[#fef08a] hover:text-[#fff] font-cinzel font-semibold text-xs tracking-wider border border-[#b87333]/70 hover:border-[#d4af37] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-75"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#d4af37] ${isGenerating ? 'animate-spin' : ''}`} />
          <span>Regenerate Portrait</span>
        </button>
      </div>

      {/* Footer Info */}
      <p className="text-[11px] text-[#a8824b] text-center mt-3 font-cinzel">
        Attuned to {character.characterClass} & {character.race}
      </p>
    </div>
  );
};
