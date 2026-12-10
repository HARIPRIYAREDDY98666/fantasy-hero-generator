import React from 'react';
import { Character } from '../types/character';
import { ClassIcon } from './ClassIcon';
import { Users, X, Trash2, ArrowRight, Scroll, Sparkles } from 'lucide-react';

interface PartyModalProps {
  party: Character[];
  isOpen: boolean;
  onClose: () => void;
  onSelectCharacter: (char: Character) => void;
  onRemoveFromParty: (id: string) => void;
  onClearParty: () => void;
}

export const PartyModal: React.FC<PartyModalProps> = ({
  party,
  isOpen,
  onClose,
  onSelectCharacter,
  onRemoveFromParty,
  onClearParty,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl alchemist-card border-2 border-[#8c5a2b]/80 rounded-3xl p-6 shadow-2xl max-h-[85vh] flex flex-col">
        {/* Brass Rivets */}
        <div className="absolute top-3.5 left-3.5 brass-rivet" />
        <div className="absolute top-3.5 right-3.5 brass-rivet" />
        <div className="absolute bottom-3.5 left-3.5 brass-rivet" />
        <div className="absolute bottom-3.5 right-3.5 brass-rivet" />

        {/* Ornate Bronze Corners */}
        <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-[#d4af37]/70 pointer-events-none" />
        <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-[#d4af37]/70 pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-[#d4af37]/70 pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-[#d4af37]/70 pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#5a381a]/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#2a1a10] border border-[#d4af37]/40 text-[#facc15] shadow-md">
              <Scroll className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-cinzel-decorative text-gold-gradient">
                Fellowship Codex ({party.length}/6)
              </h3>
              <p className="text-xs text-[#a8824b] font-crimson text-sm">
                Enrolled champions bound to your quest
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#a8824b] hover:text-[#fef08a] hover:bg-[#2a1a10] transition-colors border border-transparent hover:border-[#8c5a2b]/40 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Party members list */}
        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {party.length === 0 ? (
            <div className="text-center py-12 text-[#8c6f56]">
              <Users className="w-10 h-10 mx-auto mb-2 opacity-40 text-[#d4af37]" />
              <p className="text-sm font-semibold font-cinzel text-[#d5c7b3]">No companions enrolled in the fellowship.</p>
              <p className="text-xs text-[#a8824b] mt-1 font-crimson text-sm">
                Click &ldquo;Save to Party&rdquo; on any generated adventurer to inscribe their oath!
              </p>
            </div>
          ) : (
            party.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-[#19110c]/90 border border-[#78451f]/60 hover:border-[#d4af37]/60 transition-colors group shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#281a10] text-[#facc15] border border-[#8c5a2b]/50">
                    <ClassIcon characterClass={member.characterClass} size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold font-cinzel-decorative text-[#fff2a3] group-hover:text-gold-gradient">
                      {member.name}
                    </h4>
                    <div className="flex items-center gap-2 text-xs text-[#a8824b] font-cinzel">
                      <span className="font-semibold text-[#facc15]">{member.characterClass}</span>
                      <span aria-hidden="true" className="text-[#8c5a2b]">✦</span>
                      <span>{member.race}</span>
                      <span aria-hidden="true" className="text-[#8c5a2b]">✦</span>
                      <span>Level {member.level}</span>
                      {member.portrait && (
                        <span className="text-[10px] text-emerald-400 font-sans ml-1 flex items-center gap-0.5">
                          <Sparkles className="w-3 h-3" /> Art
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      onSelectCharacter(member);
                      onClose();
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#fef08a] hover:text-white bg-[#2a1a10] hover:bg-[#382316] rounded-xl border border-[#b87333]/60 transition-colors cursor-pointer font-cinzel"
                  >
                    <span>Inspect</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#d4af37]" />
                  </button>
                  <button
                    onClick={() => onRemoveFromParty(member.id)}
                    className="p-2 text-[#8c5a2b] hover:text-rose-400 hover:bg-[#3b1212]/50 rounded-xl transition-colors cursor-pointer"
                    aria-label="Remove companion"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {party.length > 0 && (
          <div className="pt-4 border-t border-[#5a381a]/60 flex items-center justify-between">
            <button
              onClick={onClearParty}
              className="text-xs text-rose-400/80 hover:text-rose-300 transition-colors font-cinzel cursor-pointer"
            >
              Disband Fellowship
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold transmute-btn text-[#1c0f06] rounded-xl transition-colors font-cinzel cursor-pointer"
            >
              Return to Workbench
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
