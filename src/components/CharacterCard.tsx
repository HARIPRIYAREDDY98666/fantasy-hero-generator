import React, { useState } from 'react';
import { Character } from '../types/character';
import { getClassMetadata } from '../utils/fantasyGenerator';
import { ClassEmblem } from './ClassIcon';
import {
  Heart,
  Sparkles,
  Sword,
  Compass,
  Copy,
  Check,
  BookmarkPlus,
  BookmarkCheck,
  Flame,
  FlaskConical,
  Scroll,
} from 'lucide-react';

interface CharacterCardProps {
  character: Character;
  isSavedToParty: boolean;
  onToggleSaveParty: (character: Character) => void;
  onRegenerateName?: () => void;
  onGeneratePortrait?: () => void;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({
  character,
  isSavedToParty,
  onToggleSaveParty,
}) => {
  const [copied, setCopied] = useState(false);
  const classMeta = getClassMetadata(character.characterClass);

  const handleCopy = async () => {
    const text = `
╔═══════════════════════════════════════════════╗
   ALCHEMICAL CODEX: ${character.name.toUpperCase()}
   Class: ${character.characterClass}
   Ancestry: ${character.race} · Alignment: ${character.alignment} · Level: ${character.level}
╚═══════════════════════════════════════════════╝
Title: ${character.title}
Origin Realm: ${character.originRealm}
Vitality Draught: ${character.health} HP | Aether Reservoir: ${character.mana} MP

Alchemical Ability Attributes:
  STR: ${character.stats.strength}  DEX: ${character.stats.dexterity}  CON: ${character.stats.constitution}
  INT: ${character.stats.intelligence}  WIS: ${character.stats.wisdom}  CHA: ${character.stats.charisma}

Signature Transmutation:
  ${character.signatureAbility.name} (${character.signatureAbility.type})
  ${character.signatureAbility.description}

Armaments & Relics:
  ${character.startingEquipment}

Philosopher's Inscription:
  ${character.quote}
═════════════════════════════════════════════════`.trim();

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
    }
  };

  const getStatModifier = (val: number) => {
    const mod = Math.floor((val - 10) / 2);
    return mod >= 0 ? `+${mod}` : `${mod}`;
  };

  const statItems = [
    { label: 'STR', full: 'Strength', glyph: '⚔', value: character.stats.strength, isKey: classMeta.primaryStat === 'strength' },
    { label: 'DEX', full: 'Dexterity', glyph: '⚡', value: character.stats.dexterity, isKey: classMeta.primaryStat === 'dexterity' },
    { label: 'CON', full: 'Constitution', glyph: '🛡', value: character.stats.constitution, isKey: classMeta.secondaryStat === 'constitution' },
    { label: 'INT', full: 'Intelligence', glyph: '🜂', value: character.stats.intelligence, isKey: classMeta.primaryStat === 'intelligence' },
    { label: 'WIS', full: 'Wisdom', glyph: '👁', value: character.stats.wisdom, isKey: classMeta.primaryStat === 'wisdom' },
    { label: 'CHA', full: 'Charisma', glyph: '☼', value: character.stats.charisma, isKey: classMeta.primaryStat === 'charisma' },
  ];

  return (
    <article
      className="relative w-full rounded-3xl alchemist-card p-6 md:p-8 backdrop-blur-md shadow-2xl transition-all duration-300 border-2 border-[#8c5a2b]/60"
      aria-label="Alchemical Character Sheet"
    >
      {/* Antique Brass Rivets in all 4 corners */}
      <div className="absolute top-3.5 left-3.5 brass-rivet" />
      <div className="absolute top-3.5 right-3.5 brass-rivet" />
      <div className="absolute bottom-3.5 left-3.5 brass-rivet" />
      <div className="absolute bottom-3.5 right-3.5 brass-rivet" />

      {/* Medieval Ornate Bronze Filigree Brackets */}
      <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-[#d4af37]/70 pointer-events-none" />
      <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-[#d4af37]/70 pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-[#d4af37]/70 pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-[#d4af37]/70 pointer-events-none" />

      {/* Header section with class emblem, name & class */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-[#5a381a]/60">
        <div className="flex items-start sm:items-center gap-4">
          {/* Class Crest with Antique Bronze Bevel */}
          <div className="relative p-1 rounded-2xl bg-gradient-to-br from-[#d4af37] via-[#8c5a2b] to-[#3a2010] shadow-lg">
            <ClassEmblem characterClass={character.characterClass} />
          </div>

          <div>
            {/* Unboxed metadata line with typographic antique gold separators */}
            <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-[#dfb76c] font-medium mb-1.5 font-cinzel">
              <span>{character.race}</span>
              <span aria-hidden="true" className="text-[#8c5a2b]">✦</span>
              <span>Level {character.level}</span>
              <span aria-hidden="true" className="text-[#8c5a2b]">✦</span>
              <span>{character.alignment}</span>
            </div>

            {/* STYLIZED FANTASY NAME: Medieval stylized calligraphy font with antique gold gradient */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-cinzel-decorative text-gold-gradient tracking-wide leading-tight drop-shadow-md">
              {character.name}
            </h2>

            {/* Character Class - Prominently displayed with antique bronze and role */}
            <div className="flex items-center gap-2 mt-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#b8860b] font-cinzel">
                Class:
              </span>
              <span
                className={`text-lg sm:text-xl font-bold tracking-wider font-uncial text-[#fef08a]`}
              >
                {character.characterClass}
              </span>
              <span aria-hidden="true" className="text-[#8c5a2b]">·</span>
              <span className="text-xs text-[#c5a059] italic font-crimson text-sm hidden sm:inline">
                {classMeta.role}
              </span>
            </div>
          </div>
        </div>

        {/* Action buttons (Copy Sheet & Save to Party) styled in antique bronze */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            onClick={handleCopy}
            title="Copy Character Codex"
            aria-label="Copy Character Codex"
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#fef08a] bg-[#22160d] hover:bg-[#2f1f14] rounded-xl border border-[#b87333]/60 transition-all shadow-md focus-visible:ring-2 focus-visible:ring-[#d4af37] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-300">Transcribed!</span>
              </>
            ) : (
              <>
                <Scroll className="w-4 h-4 text-[#d4af37]" />
                <span className="font-cinzel">Copy Codex</span>
              </>
            )}
          </button>

          <button
            onClick={() => onToggleSaveParty(character)}
            title={isSavedToParty ? "Remove from Adventuring Fellowship" : "Enroll in Adventuring Fellowship"}
            aria-label={isSavedToParty ? "Remove from Adventuring Fellowship" : "Enroll in Adventuring Fellowship"}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all shadow-md focus-visible:ring-2 focus-visible:ring-[#d4af37] cursor-pointer font-cinzel ${
              isSavedToParty
                ? 'bg-gradient-to-r from-[#78350f] to-[#451a03] text-[#fef08a] border-[#d4af37] shadow-[0_0_15px_rgba(212,175,55,0.25)]'
                : 'bg-[#22160d] text-[#e6ded2] border-[#b87333]/60 hover:bg-[#2f1f14] hover:text-[#fef08a]'
            }`}
          >
            {isSavedToParty ? (
              <>
                <BookmarkCheck className="w-4 h-4 text-[#facc15]" />
                <span>Enrolled</span>
              </>
            ) : (
              <>
                <BookmarkPlus className="w-4 h-4 text-[#d4af37]" />
                <span>Save to Party</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Vital Alchemy Elixirs: Blood Vitality & Aether Distillate */}
      <div className="grid grid-cols-2 gap-4 my-6">
        {/* Vitality Phial */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#220c0c] to-[#170a0a] border border-[#991b1b]/50 shadow-inner flex items-center justify-between relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-red-600/10 to-transparent pointer-events-none" />
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#450a0a] text-rose-300 border border-[#b91c1c]/50 shadow-sm">
              <FlaskConical className="w-4 h-4 text-rose-400" />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wider text-[#e2a8a8] font-cinzel font-semibold flex items-center gap-1">
                <span>Vitality Draught</span>
              </div>
              <div className="text-xl font-bold font-uncial text-rose-100 leading-tight">
                {character.health} <span className="text-xs text-rose-400/80 font-cinzel font-normal">HP</span>
              </div>
            </div>
          </div>
          <div className="text-[10px] text-rose-400 font-mono uppercase bg-[#450a0a]/60 px-2 py-0.5 rounded border border-[#b91c1c]/40">
            Optimal
          </div>
        </div>

        {/* Aether Reservoir */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#0c1322] to-[#0a0d17] border border-[#1e3a8a]/50 shadow-inner flex items-center justify-between relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-indigo-600/10 to-transparent pointer-events-none" />
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#0f172a] text-indigo-300 border border-[#2563eb]/50 shadow-sm">
              <Sparkles className="w-4 h-4 text-indigo-300" />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wider text-[#a5b4fc] font-cinzel font-semibold flex items-center gap-1">
                <span>Aether Distillate</span>
              </div>
              <div className="text-xl font-bold font-uncial text-indigo-100 leading-tight">
                {character.mana} <span className="text-xs text-indigo-400/80 font-cinzel font-normal">MP</span>
              </div>
            </div>
          </div>
          <div className="text-[10px] text-indigo-300 font-mono uppercase bg-[#1e1b4b]/60 px-2 py-0.5 rounded border border-[#3b82f6]/40">
            Infused
          </div>
        </div>
      </div>

      {/* Alchemical Attribute Matrix: Styled like antique brass measuring dials */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-xs uppercase tracking-wider font-bold text-[#dfb76c] font-cinzel flex items-center gap-1.5">
            <span>Core Attributes</span>
            <span className="text-[#8c5a2b]">✦</span>
            <span className="text-[11px] text-[#a8824b] font-normal lowercase italic font-crimson">alchemical balance</span>
          </h3>
          <span className="text-[11px] text-[#b8860b] font-cinzel">Prime: {classMeta.primaryStat.toUpperCase()}</span>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
          {statItems.map((stat) => (
            <div
              key={stat.label}
              className={`p-3 rounded-xl border text-center transition-all relative ${
                stat.isKey
                  ? 'bg-gradient-to-b from-[#3a2211] to-[#20140b] border-[#d4af37] shadow-[0_0_12px_rgba(212,175,55,0.25)]'
                  : 'bg-[#19110c] border-[#5a381a]/80'
              }`}
            >
              <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-[#b8860b] font-cinzel tracking-wider">
                <span>{stat.label}</span>
              </div>
              <div className="text-xl font-bold font-uncial text-[#fef08a] my-0.5">
                {stat.value}
              </div>
              <div className={`text-[11px] font-mono font-semibold ${stat.isKey ? 'text-[#facc15]' : 'text-[#a8824b]'}`}>
                {getStatModifier(stat.value)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Signature Ability & Starting Gear: Styled like medieval parchment recipe entries */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Transmutation / Spell */}
        <div className="p-4 rounded-2xl bg-[#18110b] border border-[#78451f]/70 relative">
          <div className="flex items-center justify-between text-xs text-[#dfb76c] mb-1.5 font-cinzel">
            <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5 text-[#f59e0b]" />
              Signature Mastery
            </span>
            <span className="text-[#fef08a] text-[11px] font-semibold">{character.signatureAbility.type}</span>
          </div>
          <h4 className="text-base font-bold font-uncial text-[#fff2a3] mb-1">
            {character.signatureAbility.name}
          </h4>
          <p className="text-xs text-[#d5c7b3] leading-relaxed font-crimson text-sm">
            {character.signatureAbility.description}
          </p>
        </div>

        {/* Equipment & Origin */}
        <div className="p-4 rounded-2xl bg-[#18110b] border border-[#78451f]/70 relative">
          <div className="flex items-center gap-1.5 text-xs text-[#dfb76c] mb-1.5 font-bold uppercase tracking-wider font-cinzel">
            <Sword className="w-3.5 h-3.5 text-[#f59e0b]" />
            Forged Relics & Gear
          </div>
          <p className="text-sm font-medium text-[#fef08a] mt-1 font-crimson text-base leading-snug">
            {character.startingEquipment}
          </p>
          <div className="mt-3 flex items-center gap-1.5 text-xs text-[#a8824b]">
            <Compass className="w-3.5 h-3.5 text-[#d4af37]" />
            <span className="font-cinzel">Homeland: <strong className="text-[#e2d5b5] font-normal">{character.originRealm}</strong></span>
          </div>
        </div>
      </div>

      {/* Philosopher's Inscription / Backstory Parchment */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-[#24170d]/80 via-[#1c120a] to-[#24170d]/80 border border-[#b87333]/40 shadow-inner">
        <blockquote className="text-sm italic text-[#fef08a]/90 mb-2 leading-relaxed font-crimson text-base">
          {character.quote}
        </blockquote>
        <p className="text-xs text-[#bdae99] leading-relaxed font-crimson text-sm">
          {character.backstorySnippet}
        </p>
      </div>
    </article>
  );
};
