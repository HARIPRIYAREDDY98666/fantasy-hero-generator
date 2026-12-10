import React, { useState } from 'react';
import { Character, CharacterClass, CHARACTER_CLASSES } from '../types/character';
import { FantasyPlayerCard } from './FantasyPlayerCard';
import { ClassIcon } from './ClassIcon';
import { Layers, Trash2, ArrowUpDown, Sparkles, PlusCircle } from 'lucide-react';

interface MyDeckSectionProps {
  deck: Character[];
  onRemoveFromDeck: (id: string) => void;
  onClearDeck: () => void;
  onSelectCharacter: (char: Character) => void;
  activeCharacterId?: string;
  onScrollToTop?: () => void;
}

export const MyDeckSection: React.FC<MyDeckSectionProps> = ({
  deck,
  onRemoveFromDeck,
  onClearDeck,
  onSelectCharacter,
  activeCharacterId,
  onScrollToTop,
}) => {
  const [filterClass, setFilterClass] = useState<'All' | CharacterClass>('All');
  const [sortBy, setSortBy] = useState<'recent' | 'strength' | 'health' | 'mana' | 'name'>('recent');

  // Filter deck cards
  const filteredCards = deck.filter((card) => {
    if (filterClass === 'All') return true;
    return card.characterClass === filterClass;
  });

  // Sort deck cards
  const sortedCards = [...filteredCards].sort((a, b) => {
    if (sortBy === 'strength') return b.strength - a.strength;
    if (sortBy === 'health') return b.health - a.health;
    if (sortBy === 'mana') return b.mana - a.mana;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return b.createdAt - a.createdAt; // recent
  });

  return (
    <section
      id="my-deck"
      aria-label="My Deck"
      className="w-full max-w-6xl mx-auto px-4 py-10 mt-12 border-t-2 border-[#8c5a2b]/60 relative z-10"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#5a381a]/60">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] tracking-widest uppercase text-[#d4af37] font-cinzel font-bold flex items-center gap-1.5">
              <span>Personal Vault</span>
              <span className="text-[#8c5a2b]">✦</span>
              <span className="text-[#a8824b] font-normal lowercase font-crimson">collected grimoire</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#2a1a10] border border-[#d4af37]/40 text-[#facc15] shadow-md">
              <Layers className="w-5 h-5" />
            </div>
            {/* Required Section Name: "My Deck" */}
            <h2 className="text-2xl sm:text-3xl font-bold font-cinzel-decorative text-gold-gradient tracking-wide">
              My Deck
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-[#3a2010] text-[#fef08a] border border-[#d4af37]/50 text-xs font-mono font-bold">
              {deck.length} {deck.length === 1 ? 'Card' : 'Cards'}
            </span>
          </div>

          <p className="text-xs text-[#a8824b] font-crimson text-sm mt-1">
            Your assembled collection of fantasy player cards, forged on the alchemist&apos;s workbench.
          </p>
        </div>

        {/* Deck Filters & Sorting Controls */}
        {deck.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Sort Dropdown */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#19110c] border border-[#78451f]/70 text-xs text-[#d5c7b3] font-cinzel">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#d4af37]" />
              <span className="text-[#a8824b] text-[10px]">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="bg-transparent text-[#fef08a] font-semibold outline-none cursor-pointer"
              >
                <option value="recent" className="bg-[#19110c] text-[#fef08a]">Newest First</option>
                <option value="strength" className="bg-[#19110c] text-[#fef08a]">Highest Strength</option>
                <option value="health" className="bg-[#19110c] text-[#fef08a]">Highest Health</option>
                <option value="mana" className="bg-[#19110c] text-[#fef08a]">Highest Mana</option>
                <option value="name" className="bg-[#19110c] text-[#fef08a]">Name (A-Z)</option>
              </select>
            </div>

            {/* Clear Deck */}
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to discard all cards from My Deck?')) {
                  onClearDeck();
                }
              }}
              className="px-3 py-1.5 rounded-xl text-xs text-rose-400/80 hover:text-rose-300 hover:bg-rose-950/30 border border-rose-900/40 transition-colors font-cinzel cursor-pointer flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Deck</span>
            </button>
          </div>
        )}
      </div>

      {/* Class Filter Bar for Deck */}
      {deck.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 my-5">
          <span className="text-[10px] font-cinzel uppercase text-[#a8824b] mr-1 font-bold">Filter Class:</span>
          <button
            onClick={() => setFilterClass('All')}
            className={`px-3 py-1 text-xs rounded-xl font-cinzel font-semibold transition-all cursor-pointer ${
              filterClass === 'All'
                ? 'transmute-btn text-[#1c0f06]'
                : 'bg-[#19110c] text-[#a8824b] hover:text-[#fef08a] border border-[#78451f]/50'
            }`}
          >
            All Classes ({deck.length})
          </button>
          {CHARACTER_CLASSES.map((cls) => {
            const count = deck.filter((c) => c.characterClass === cls).length;
            if (count === 0) return null;
            return (
              <button
                key={cls}
                onClick={() => setFilterClass(cls)}
                className={`flex items-center gap-1 px-3 py-1 text-xs rounded-xl font-cinzel font-semibold transition-all cursor-pointer ${
                  filterClass === cls
                    ? 'transmute-btn text-[#1c0f06]'
                    : 'bg-[#19110c] text-[#a8824b] hover:text-[#fef08a] border border-[#78451f]/50'
                }`}
              >
                <ClassIcon characterClass={cls} size={12} />
                <span>{cls} ({count})</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Deck Grid */}
      {sortedCards.length === 0 ? (
        <div className="w-full py-16 px-4 rounded-3xl alchemist-card border-2 border-dashed border-[#8c5a2b]/50 text-center flex flex-col items-center justify-center my-6">
          <div className="w-16 h-16 rounded-2xl bg-[#2a1a10] border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] mb-4 shadow-md">
            <PlusCircle className="w-8 h-8 opacity-70" />
          </div>
          <h3 className="text-lg font-bold font-cinzel-decorative text-[#fef08a] mb-1">
            {deck.length === 0 ? 'Your Deck is Currently Empty' : 'No Cards Match Selected Filter'}
          </h3>
          <p className="text-xs text-[#a8824b] font-crimson text-sm max-w-md leading-relaxed mb-4">
            {deck.length === 0
              ? 'Summon a hero using the transmutation seal above, then click "Save to Deck" to permanently preserve their player card in your vault.'
              : 'Try selecting "All Classes" to view all saved characters in your deck.'}
          </p>
          {deck.length === 0 && onScrollToTop && (
            <button
              onClick={onScrollToTop}
              className="px-5 py-2.5 rounded-xl transmute-btn text-xs font-cinzel font-bold text-[#1c0f06] transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-[#3a1d08]" />
              <span>Create Your First Card</span>
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-6">
          {sortedCards.map((card) => (
            <div key={card.id} className="relative flex justify-center">
              {/* Highlight if this card is currently selected on the workbench */}
              {activeCharacterId === card.id && (
                <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#facc15] text-[#1c0f06] text-[10px] font-cinzel font-bold shadow-md z-30 uppercase tracking-wider">
                  Active On Workbench
                </div>
              )}
              <FantasyPlayerCard
                character={card}
                compact={true}
                isSavedToDeck={true}
                onRemoveFromDeck={onRemoveFromDeck}
                onSelectAsActive={(c) => {
                  onSelectCharacter(c);
                  if (onScrollToTop) onScrollToTop();
                }}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
