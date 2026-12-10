import React, { useState, useEffect } from 'react';
import { Character, CharacterClass, CHARACTER_CLASSES } from './types/character';
import {
  generateRandomCharacter,
  createCharacterPortrait,
  generateCharacterBackstory,
  playFantasySound,
} from './utils/fantasyGenerator';
import { FantasyPlayerCard } from './components/FantasyPlayerCard';
import { MyDeckSection } from './components/MyDeckSection';
import { ClassIcon } from './components/ClassIcon';
import { AlchemistWorkbenchDeco } from './components/AlchemistWorkbenchDeco';
import {
  Sparkles,
  Dices,
  Volume2,
  VolumeX,
  Layers,
  FlaskConical,
  Flame,
  RefreshCw,
  Scroll,
  BookmarkPlus,
  BookmarkCheck,
  Wand2,
} from 'lucide-react';

const DECK_STORAGE_KEY = 'fantasy_card_creator_deck_v1';

export default function App() {
  // Current active character displayed on the workbench
  const [character, setCharacter] = useState<Character | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [isGeneratingPortrait, setIsGeneratingPortrait] = useState(false);
  const [isGeneratingBackstory, setIsGeneratingBackstory] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [classFilter, setClassFilter] = useState<'All' | CharacterClass>('All');

  // Deck of saved player cards (persisted in localStorage)
  const [deck, setDeck] = useState<Character[]>(() => {
    try {
      const saved = localStorage.getItem(DECK_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback
    }
    return [];
  });

  // Save deck to localStorage whenever updated
  useEffect(() => {
    try {
      localStorage.setItem(DECK_STORAGE_KEY, JSON.stringify(deck));
    } catch {
      // Ignore quota errors
    }
  }, [deck]);

  // Initial character generation on mount
  useEffect(() => {
    const initialChar = generateRandomCharacter();
    const initialPortrait = createCharacterPortrait(initialChar, 0);
    initialChar.portrait = initialPortrait;
    setCharacter(initialChar);
  }, []);

  // BUTTON 1: "Generate Character"
  // Randomly rolls a character with unique name, class (from Mage, Rogue, Warrior, Archer, Paladin, Druid),
  // three random stats (Health, Mana, Strength), backstory, and matching cartoon/video game portrait
  const handleGenerateCharacter = () => {
    if (soundEnabled) {
      playFantasySound('dice');
    }

    setIsRolling(true);

    setTimeout(() => {
      const selectedClass = classFilter === 'All' ? undefined : classFilter;
      const newChar = generateRandomCharacter(selectedClass);
      // Auto-generate matching portrait for newly created character
      const newPortrait = createCharacterPortrait(newChar, 0);
      newChar.portrait = newPortrait;

      setCharacter(newChar);
      setIsRolling(false);
    }, 180);
  };

  // BUTTON 2: "Generate Portrait"
  // Generates a cartoon/video game-style fantasy portrait matching currently displayed character's name and class
  const handleGeneratePortrait = () => {
    if (!character) return;

    if (soundEnabled) {
      playFantasySound('portrait');
    }

    setIsGeneratingPortrait(true);

    setTimeout(() => {
      const currentVariant = character.portrait ? character.portrait.variant : 0;
      const newPortrait = createCharacterPortrait(character, currentVariant);
      const updatedCharacter: Character = {
        ...character,
        portrait: newPortrait,
      };

      setCharacter(updatedCharacter);
      // Sync in deck if currently saved
      setDeck((prev) =>
        prev.map((c) => (c.id === updatedCharacter.id ? updatedCharacter : c))
      );
      setIsGeneratingPortrait(false);
    }, 200);
  };

  // BUTTON 3: "Regenerate Portrait"
  // Creates a DIFFERENT portrait for the same character
  const handleRegeneratePortrait = () => {
    if (!character) return;

    if (soundEnabled) {
      playFantasySound('portrait');
    }

    setIsGeneratingPortrait(true);

    setTimeout(() => {
      const currentVariant = character.portrait ? character.portrait.variant : 0;
      const nextVariant = currentVariant + 1;
      const newPortrait = createCharacterPortrait(character, nextVariant);

      const updatedCharacter: Character = {
        ...character,
        portrait: newPortrait,
      };

      setCharacter(updatedCharacter);
      // Sync in deck if currently saved
      setDeck((prev) =>
        prev.map((c) => (c.id === updatedCharacter.id ? updatedCharacter : c))
      );
      setIsGeneratingPortrait(false);
    }, 200);
  };

  // BUTTON 4: "Generate Backstory"
  // Generates a new rich backstory for the currently displayed character
  const handleGenerateBackstory = () => {
    if (!character) return;

    if (soundEnabled) {
      playFantasySound('card');
    }

    setIsGeneratingBackstory(true);

    setTimeout(() => {
      const newBackstory = generateCharacterBackstory(
        character.name,
        character.characterClass,
        character.race,
        character.originRealm
      );

      const updatedCharacter: Character = {
        ...character,
        backstory: newBackstory,
        backstorySnippet: newBackstory,
      };

      setCharacter(updatedCharacter);
      // Sync in deck if currently saved
      setDeck((prev) =>
        prev.map((c) => (c.id === updatedCharacter.id ? updatedCharacter : c))
      );
      setIsGeneratingBackstory(false);
    }, 180);
  };

  // BUTTON 5: "Save to Deck"
  // Saves the currently displayed character (name, class, portrait, backstory, and stats)
  // Prevents accidental duplicate saves of the same character
  const handleSaveToDeck = (charToSave?: Character) => {
    const target = charToSave || character;
    if (!target) return;

    // Check for duplicate saves by ID or exact same name and class
    const isDuplicate = deck.some(
      (c) => c.id === target.id || (c.name === target.name && c.characterClass === target.characterClass)
    );

    if (isDuplicate) {
      // Prevent accidental duplicate saves
      return;
    }

    if (soundEnabled) {
      playFantasySound('card');
    }

    // Save full character including name, class, portrait, backstory, and stats
    setDeck((prev) => [target, ...prev]);
  };

  // Remove card from deck
  const handleRemoveFromDeck = (id: string) => {
    setDeck((prev) => prev.filter((c) => c.id !== id));
  };

  // Clear all cards from deck
  const handleClearDeck = () => {
    setDeck([]);
  };

  // Check if active character is already saved in deck
  const isCurrentSavedInDeck = character
    ? deck.some(
        (c) =>
          c.id === character.id ||
          (c.name === character.name && c.characterClass === character.characterClass)
      )
    : false;

  const scrollToDeck = () => {
    const el = document.getElementById('my-deck');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen workbench-bg text-[#e6ded2] flex flex-col selection:bg-[#d4af37]/30 selection:text-[#fff2a3] relative">
      {/* Alchemist Workbench Ambient Background Decoration */}
      <AlchemistWorkbenchDeco />

      {/* Top Medieval Header Bar */}
      <header className="border-b-2 border-[#8c5a2b]/50 bg-[#120b07]/90 backdrop-blur-md sticky top-0 z-40 shadow-xl">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            {/* Crucible Emblem */}
            <div className="relative p-2 rounded-xl bg-gradient-to-br from-[#d4af37] via-[#a16207] to-[#451a03] text-[#fef08a] shadow-md border border-[#fef08a]/40">
              <FlaskConical className="w-5 h-5 text-[#fef08a]" />
              <Flame className="w-3 h-3 text-[#f97316] absolute -bottom-0.5 -right-0.5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] tracking-widest uppercase text-[#d4af37] font-cinzel font-bold">
                  The Grand Arcanum
                </span>
                <span className="text-[#8c5a2b]">✦</span>
                <span className="text-[10px] text-[#a8824b] font-crimson italic hidden sm:inline">
                  Alchemical Player Card Forge
                </span>
              </div>
              <h1 className="text-lg md:text-xl font-bold font-cinzel-decorative text-gold-gradient tracking-wide">
                Fantasy Character Creator
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Audio Toggle */}
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2.5 rounded-xl text-[#d4af37] hover:text-[#fff2a3] bg-[#22160d] hover:bg-[#2d1d11] border border-[#8c5a2b]/60 transition-colors cursor-pointer shadow-sm"
              title={soundEnabled ? 'Mute Alchemical Resonances' : 'Enable Alchemical Resonances'}
              aria-label={soundEnabled ? 'Mute Alchemical Resonances' : 'Enable Alchemical Resonances'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-[#facc15]" /> : <VolumeX className="w-4 h-4 text-[#8c6f56]" />}
            </button>

            {/* Jump to "My Deck" Button */}
            <button
              onClick={scrollToDeck}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#22160d] hover:bg-[#2f1f14] border border-[#d4af37]/60 text-xs font-bold text-[#fef08a] hover:text-white transition-all shadow-md cursor-pointer font-cinzel"
              title="Inspect My Deck"
            >
              <Layers className="w-4 h-4 text-[#d4af37]" />
              <span>My Deck</span>
              <span className="px-2 py-0.5 rounded-full bg-[#78350f] text-[#fef08a] text-[10px] font-mono border border-[#d4af37]/50 shadow-inner">
                {deck.length}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Workbench Stage */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 flex flex-col items-center relative z-10">
        {/* Intro */}
        <div className="text-center mb-6 max-w-xl">
          <p className="text-sm text-[#d5c7b3] font-crimson text-base leading-relaxed">
            Transmute an intrepid fantasy champion, scry their likeness, and inscribe their player card into your personal vault.
          </p>
        </div>

        {/* Primary Controls Bar */}
        <div className="w-full max-w-3xl flex flex-col items-center gap-5 mb-8">
          {/* Class Filter Selector */}
          <div className="w-full flex flex-col items-center gap-2">
            <span className="text-[11px] uppercase tracking-widest text-[#d4af37] font-cinzel font-bold flex items-center gap-1.5">
              <span>Transmutation Catalyst</span>
              <span className="text-[#8c5a2b]">✦</span>
              <span className="text-[#a8824b] font-normal lowercase font-crimson">select class</span>
            </span>
            <div className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-[#170f0a]/90 border border-[#78451f]/70 shadow-inner">
              <button
                onClick={() => setClassFilter('All')}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer font-cinzel ${
                  classFilter === 'All'
                    ? 'transmute-btn text-[#1c0f06] shadow-md'
                    : 'text-[#bdae99] hover:text-[#fef08a] hover:bg-[#25170f]'
                }`}
              >
                All Classes (Random)
              </button>
              {CHARACTER_CLASSES.map((cls) => (
                <button
                  key={cls}
                  onClick={() => setClassFilter(cls)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer font-cinzel ${
                    classFilter === cls
                      ? 'transmute-btn text-[#1c0f06] shadow-md'
                      : 'text-[#bdae99] hover:text-[#fef08a] hover:bg-[#25170f]'
                  }`}
                >
                  <ClassIcon characterClass={cls} size={13} />
                  <span>{cls}</span>
                </button>
              ))}
            </div>
          </div>

          {/* REQUIRED PRIMARY BUTTON: "Generate Character" */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
            <button
              onClick={handleGenerateCharacter}
              disabled={isRolling}
              className={`group relative w-full sm:w-auto min-w-[280px] px-8 py-4 rounded-2xl transmute-btn text-[#1a0e05] font-cinzel-decorative font-bold text-lg md:text-xl tracking-wider transition-all flex items-center justify-center gap-3 cursor-pointer shadow-xl ${
                isRolling ? 'opacity-90 scale-[0.99]' : ''
              }`}
            >
              <Dices
                className={`w-6 h-6 text-[#2d1607] transition-transform duration-500 ${
                  isRolling ? 'rotate-180 scale-110' : 'group-hover:rotate-45'
                }`}
              />
              <span className="drop-shadow-sm">Generate Character</span>
              <Sparkles className="w-5 h-5 text-[#63350e] opacity-80" />
            </button>

            {/* REQUIRED BUTTON: "Save to Deck" */}
            <button
              onClick={() => handleSaveToDeck()}
              disabled={isCurrentSavedInDeck || !character}
              className={`w-full sm:w-auto px-6 py-4 rounded-2xl font-cinzel font-bold text-sm tracking-wider transition-all flex items-center justify-center gap-2 border shadow-lg cursor-pointer ${
                isCurrentSavedInDeck
                  ? 'bg-[#251810] text-[#a8824b] border-[#8c5a2b]/50 cursor-not-allowed opacity-85'
                  : 'bg-gradient-to-r from-[#2e1d11] to-[#1c120b] hover:from-[#3e2717] hover:to-[#26180f] text-[#fef08a] hover:text-white border-[#d4af37] shadow-[0_0_15px_rgba(212,175,55,0.2)]'
              }`}
              title={isCurrentSavedInDeck ? 'Character is already preserved in My Deck' : 'Save to Deck'}
            >
              {isCurrentSavedInDeck ? (
                <>
                  <BookmarkCheck className="w-5 h-5 text-[#facc15]" />
                  <span>Saved in Deck ✓</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-5 h-5 text-[#facc15]" />
                  <span>Save to Deck</span>
                </>
              )}
            </button>
          </div>

          {/* SECONDARY CARD CONTROL BUTTONS: Generate Portrait, Regenerate Portrait, Generate Backstory */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            {/* Button: Generate Portrait */}
            <button
              onClick={handleGeneratePortrait}
              disabled={isGeneratingPortrait || !character}
              className="px-3.5 py-2 rounded-xl bg-[#22160d] hover:bg-[#2d1d11] text-[#fef08a] border border-[#8c5a2b]/70 hover:border-[#d4af37] font-cinzel font-semibold text-xs tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-70"
            >
              <Sparkles className={`w-3.5 h-3.5 text-[#facc15] ${isGeneratingPortrait ? 'animate-spin' : ''}`} />
              <span>Generate Portrait</span>
            </button>

            {/* Button: Regenerate Portrait */}
            <button
              onClick={handleRegeneratePortrait}
              disabled={isGeneratingPortrait || !character}
              className="px-3.5 py-2 rounded-xl bg-[#22160d] hover:bg-[#2d1d11] text-[#fef08a] border border-[#8c5a2b]/70 hover:border-[#d4af37] font-cinzel font-semibold text-xs tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-70"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#d4af37] ${isGeneratingPortrait ? 'animate-spin' : ''}`} />
              <span>Regenerate Portrait</span>
            </button>

            {/* Button: Generate Backstory */}
            <button
              onClick={handleGenerateBackstory}
              disabled={isGeneratingBackstory || !character}
              className="px-3.5 py-2 rounded-xl bg-[#22160d] hover:bg-[#2d1d11] text-[#fef08a] border border-[#8c5a2b]/70 hover:border-[#d4af37] font-cinzel font-semibold text-xs tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-70"
            >
              <Scroll className={`w-3.5 h-3.5 text-[#d4af37] ${isGeneratingBackstory ? 'animate-pulse' : ''}`} />
              <span>Generate Backstory</span>
            </button>
          </div>

          <p className="text-[11px] text-[#a8824b] font-cinzel flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b] inline-block animate-ping" />
            Click &ldquo;Generate Character&rdquo; to roll new stats, name, class, portrait, and backstory
          </p>
        </div>

        {/* 1. PLAYER CARD DISPLAY */}
        {character ? (
          <div className="w-full flex flex-col items-center gap-6">
            <FantasyPlayerCard
              character={character}
              isSavedToDeck={isCurrentSavedInDeck}
              onSaveToDeck={() => handleSaveToDeck()}
              onGeneratePortrait={handleGeneratePortrait}
              onRegeneratePortrait={handleRegeneratePortrait}
              onGenerateBackstory={handleGenerateBackstory}
            />
          </div>
        ) : (
          <div className="text-center py-16 text-[#a8824b]">
            <Dices className="w-12 h-12 mx-auto mb-3 opacity-40 text-[#f59e0b] animate-spin" />
            <p className="font-cinzel text-lg text-[#fef08a]">Distilling your first champion...</p>
          </div>
        )}

        {/* 2. SECTION: "MY DECK" */}
        <MyDeckSection
          deck={deck}
          onRemoveFromDeck={handleRemoveFromDeck}
          onClearDeck={handleClearDeck}
          onSelectCharacter={(c) => {
            setCharacter(c);
            scrollToTop();
          }}
          activeCharacterId={character?.id}
          onScrollToTop={scrollToTop}
        />
      </main>

      {/* Medieval Alchemist Workbench Footer */}
      <footer className="border-t-2 border-[#5a381a]/50 bg-[#0d0907]/95 py-5 mt-12 relative z-10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#a8824b] font-cinzel">
          <div className="flex items-center gap-2">
            <span>Arcane Spheres:</span>
            <strong className="text-[#fef08a] font-normal">
              Mage · Rogue · Warrior · Archer · Paladin · Druid
            </strong>
          </div>
          <div className="text-[#8c6f56]">
            Ancient Alchemist&apos;s Workbench · Fantasy Player Card Vault
          </div>
        </div>
      </footer>
    </div>
  );
}
