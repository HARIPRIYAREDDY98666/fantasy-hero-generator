import React from 'react';
import { Character } from '../types/character';
import { getClassMetadata } from '../utils/fantasyGenerator';
import { PortraitCanvas } from './PortraitCanvas';
import { ClassIcon } from './ClassIcon';
import {
  Heart,
  Sparkles,
  Sword,
  Shield,
  Scroll,
  Wand2,
  BookmarkCheck,
  BookmarkPlus,
  Trash2,
  Eye,
  Flame,
} from 'lucide-react';

interface FantasyPlayerCardProps {
  character: Character;
  isSavedToDeck?: boolean;
  onSaveToDeck?: (character: Character) => void;
  onRemoveFromDeck?: (id: string) => void;
  onSelectAsActive?: (character: Character) => void;
  onGeneratePortrait?: () => void;
  onRegeneratePortrait?: () => void;
  onGenerateBackstory?: () => void;
  compact?: boolean;
}

export const FantasyPlayerCard: React.FC<FantasyPlayerCardProps> = ({
  character,
  isSavedToDeck = false,
  onSaveToDeck,
  onRemoveFromDeck,
  onSelectAsActive,
  onGeneratePortrait,
  onRegeneratePortrait,
  onGenerateBackstory,
  compact = false,
}) => {
  const classMeta = getClassMetadata(character.characterClass);

  // Percentages for the 3 primary stats (Health, Mana, Strength)
  const healthPercent = Math.min(100, Math.max(15, (character.health / 130) * 100));
  const manaPercent = Math.min(100, Math.max(15, (character.mana / 130) * 100));
  const strengthPercent = Math.min(100, Math.max(15, (character.strength / 100) * 100));

  return (
    <article
      className={`relative rounded-3xl alchemist-card border-2 border-[#8c5a2b] shadow-2xl transition-all duration-300 flex flex-col overflow-hidden ${
        compact
          ? 'w-full max-w-sm hover:border-[#d4af37] hover:shadow-[0_0_25px_rgba(212,175,55,0.25)] hover:-translate-y-1'
          : 'w-full max-w-2xl mx-auto'
      }`}
      aria-label={`Fantasy Player Card: ${character.name}`}
    >
      {/* 4 Brass Rivets on Outer Card Corners */}
      <div className="absolute top-3 left-3 brass-rivet z-20 pointer-events-none" />
      <div className="absolute top-3 right-3 brass-rivet z-20 pointer-events-none" />
      <div className="absolute bottom-3 left-3 brass-rivet z-20 pointer-events-none" />
      <div className="absolute bottom-3 right-3 brass-rivet z-20 pointer-events-none" />

      {/* Medieval Filigree Corner Brackets */}
      <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#d4af37]/80 pointer-events-none z-10" />
      <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#d4af37]/80 pointer-events-none z-10" />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#d4af37]/80 pointer-events-none z-10" />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#d4af37]/80 pointer-events-none z-10" />

      {/* CARD HEADER: Name, Class Badge, Level */}
      <div className="px-5 pt-5 pb-3 border-b border-[#5a381a]/60 bg-gradient-to-b from-[#24170d] to-transparent">
        <div className="flex items-center justify-between gap-3 mb-1">
          {/* Class Banner / Badge */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#140e0a] border border-[#8c5a2b]/70 shadow-inner">
            <ClassIcon characterClass={character.characterClass} size={14} className="text-[#facc15]" />
            <span className="text-xs font-bold font-uncial text-[#fef08a] uppercase tracking-wider">
              {character.characterClass}
            </span>
          </div>

          {/* Level & Race */}
          <div className="text-[11px] font-cinzel font-semibold text-[#a8824b] uppercase tracking-wider flex items-center gap-1.5">
            <span>{character.race}</span>
            <span className="text-[#8c5a2b]">·</span>
            <span className="text-[#facc15]">LVL {character.level}</span>
          </div>
        </div>

        {/* CHARACTER NAME (Stylized Fantasy Font) */}
        <h3
          className={`font-bold font-cinzel-decorative text-gold-gradient tracking-wide leading-tight drop-shadow-md truncate ${
            compact ? 'text-xl' : 'text-2xl sm:text-3xl'
          }`}
          title={character.name}
        >
          {character.name}
        </h3>

        <div className="text-[11px] text-[#a8824b] font-cinzel mt-0.5 truncate">
          {character.title}
        </div>
      </div>

      {/* CARD BODY: Generated Portrait */}
      <div className="p-4 flex flex-col items-center bg-[#0d0907]/60">
        <div className="relative w-full flex justify-center">
          {character.portrait ? (
            <div className="relative rounded-2xl overflow-hidden border-2 border-[#8c5a2b]/80 shadow-lg group">
              <PortraitCanvas
                character={character}
                portrait={character.portrait}
                size={compact ? 240 : 280}
                showCardFrame={false}
              />
              {/* Class insignia overlay badge */}
              <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-[#090d16]/85 border border-[#d4af37]/60 text-[10px] font-cinzel font-bold text-[#fef08a] shadow-md flex items-center gap-1 backdrop-blur-sm">
                <span>{character.characterClass}</span>
                <span className="text-[#8c5a2b]">·</span>
                <span className="text-[#facc15]">{character.portrait.rarityTitle}</span>
              </div>
            </div>
          ) : (
            <div className="w-full max-w-[280px] h-[240px] rounded-2xl border-2 border-dashed border-[#8c5a2b]/50 bg-[#140e0a]/80 flex flex-col items-center justify-center p-4 text-center">
              <Wand2 className="w-8 h-8 text-[#d4af37] opacity-60 mb-2" />
              <p className="font-cinzel text-xs text-[#d5c7b3]">No Portrait Generated</p>
              {onGeneratePortrait && (
                <button
                  onClick={onGeneratePortrait}
                  className="mt-2.5 px-3 py-1.5 rounded-lg transmute-btn text-xs font-cinzel font-bold text-[#1a0e05] cursor-pointer"
                >
                  Generate Portrait
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* THREE CORE CHARACTER STATS WITH ATTRACTIVE PROGRESS BARS */}
      {/* 1. Health  2. Mana  3. Strength */}
      <div className="px-5 py-3.5 bg-gradient-to-b from-[#18100a] via-[#140e0a] to-[#120b07] border-y border-[#5a381a]/60">
        <div className="text-[10px] font-bold uppercase tracking-widest text-[#d4af37] font-cinzel mb-2.5 flex items-center justify-between">
          <span>Primary Attributes</span>
          <span className="text-[#8c5a2b] font-normal text-[9px]">Transmuted Values</span>
        </div>

        <div className="space-y-2.5">
          {/* STAT 1: HEALTH */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1 font-cinzel font-semibold">
              <span className="flex items-center gap-1.5 text-rose-300">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500/40" />
                <span>Health</span>
              </span>
              <span className="text-rose-200 font-mono text-[11px]">
                {character.health} <span className="text-[10px] text-rose-400/80 font-cinzel font-normal">/ 130 HP</span>
              </span>
            </div>
            {/* Visual Progress Bar */}
            <div className="w-full h-2 rounded-full bg-[#2a0e0e] border border-rose-900/60 overflow-hidden shadow-inner p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-red-700 via-rose-500 to-rose-400 transition-all duration-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]"
                style={{ width: `${healthPercent}%` }}
              />
            </div>
          </div>

          {/* STAT 2: MANA */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1 font-cinzel font-semibold">
              <span className="flex items-center gap-1.5 text-indigo-300">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>Mana</span>
              </span>
              <span className="text-indigo-200 font-mono text-[11px]">
                {character.mana} <span className="text-[10px] text-indigo-400/80 font-cinzel font-normal">/ 130 MP</span>
              </span>
            </div>
            {/* Visual Progress Bar */}
            <div className="w-full h-2 rounded-full bg-[#0c142c] border border-indigo-900/60 overflow-hidden shadow-inner p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-700 via-blue-500 to-cyan-400 transition-all duration-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]"
                style={{ width: `${manaPercent}%` }}
              />
            </div>
          </div>

          {/* STAT 3: STRENGTH */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1 font-cinzel font-semibold">
              <span className="flex items-center gap-1.5 text-amber-300">
                <Sword className="w-3.5 h-3.5 text-amber-500" />
                <span>Strength</span>
              </span>
              <span className="text-amber-200 font-mono text-[11px]">
                {character.strength} <span className="text-[10px] text-amber-400/80 font-cinzel font-normal">/ 100 STR</span>
              </span>
            </div>
            {/* Visual Progress Bar */}
            <div className="w-full h-2 rounded-full bg-[#291705] border border-amber-900/60 overflow-hidden shadow-inner p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-700 via-amber-500 to-yellow-400 transition-all duration-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]"
                style={{ width: `${strengthPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* CHARACTER'S BACKSTORY DISPLAYED INSIDE THE CARD */}
      <div className="px-5 py-4 bg-[#140e0a]/90 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="flex items-center gap-1.5 text-[#d4af37] font-cinzel font-bold uppercase tracking-wider text-[11px]">
              <Scroll className="w-3.5 h-3.5 text-[#f59e0b]" />
              <span>Backstory & Lore</span>
            </span>
            {onGenerateBackstory && !compact && (
              <button
                onClick={onGenerateBackstory}
                className="text-[10px] text-[#facc15] hover:text-[#fff2a3] font-cinzel underline underline-offset-2 cursor-pointer"
                title="Generate another backstory variant"
              >
                Reroll Backstory
              </button>
            )}
          </div>

          {/* Backstory text */}
          <p className="text-xs sm:text-sm text-[#d5c7b3] font-crimson leading-relaxed italic border-l-2 border-[#b87333]/50 pl-2.5 py-0.5">
            {compact && character.backstory.length > 140
              ? `${character.backstory.substring(0, 140)}...`
              : character.backstory}
          </p>
        </div>

        {/* Card Footer: Realm, Ability or Action buttons */}
        <div className="mt-4 pt-3 border-t border-[#5a381a]/40 flex items-center justify-between text-[11px] text-[#a8824b] font-cinzel">
          <div className="truncate max-w-[180px]">
            <span>Origin: </span>
            <strong className="text-[#fef08a] font-normal">{character.originRealm}</strong>
          </div>

          {/* Action buttons inside card */}
          <div className="flex items-center gap-1.5">
            {compact ? (
              <>
                {onSelectAsActive && (
                  <button
                    onClick={() => onSelectAsActive(character)}
                    className="p-1.5 rounded-lg bg-[#24170d] hover:bg-[#342213] text-[#fef08a] border border-[#8c5a2b]/60 transition-colors cursor-pointer"
                    title="Inspect & Edit on Workbench"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                )}
                {onRemoveFromDeck && (
                  <button
                    onClick={() => onRemoveFromDeck(character.id)}
                    className="p-1.5 rounded-lg text-[#8c5a2b] hover:text-rose-400 hover:bg-rose-950/40 transition-colors cursor-pointer"
                    title="Remove card from deck"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </>
            ) : (
              onSaveToDeck && (
                <button
                  onClick={() => onSaveToDeck(character)}
                  disabled={isSavedToDeck}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-cinzel text-xs font-bold transition-all shadow-md cursor-pointer ${
                    isSavedToDeck
                      ? 'bg-[#2a1a10] text-[#a8824b] border border-[#8c5a2b]/40 cursor-not-allowed opacity-80'
                      : 'transmute-btn text-[#1c0f06]'
                  }`}
                >
                  {isSavedToDeck ? (
                    <>
                      <BookmarkCheck className="w-3.5 h-3.5 text-[#facc15]" />
                      <span>In Deck ✓</span>
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="w-3.5 h-3.5 text-[#3a1d08]" />
                      <span>Save to Deck</span>
                    </>
                  )}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
