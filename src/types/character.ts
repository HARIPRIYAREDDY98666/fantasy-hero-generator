export type CharacterClass =
  | 'Mage'
  | 'Rogue'
  | 'Warrior'
  | 'Archer'
  | 'Paladin'
  | 'Druid';

export const CHARACTER_CLASSES: CharacterClass[] = [
  'Mage',
  'Rogue',
  'Warrior',
  'Archer',
  'Paladin',
  'Druid',
];

export interface CharacterStats {
  strength: number;
  dexterity: number;
  constitution: number;
  intelligence: number;
  wisdom: number;
  charisma: number;
}

export interface CharacterPortrait {
  id: string;
  seed: number;
  variant: number;
  expression: 'heroic' | 'focused' | 'fierce' | 'mysterious' | 'noble' | 'playful';
  headgearStyle: 'none' | 'hood' | 'helm' | 'circlet' | 'crown' | 'mask';
  hairColor: string;
  skinTone: string;
  eyeGlowColor: string;
  auraStyle: string;
  backgroundTheme: string;
  rarityTitle: string;
  generatedAt: number;
}

export interface Character {
  id: string;
  name: string;
  characterClass: CharacterClass;
  title: string;
  race: string;
  alignment: string;
  level: number;
  // Three primary player card stats:
  health: number;
  mana: number;
  strength: number;
  stats: CharacterStats;
  signatureAbility: {
    name: string;
    description: string;
    type: 'Spell' | 'Technique' | 'Passive' | 'Aura';
  };
  startingEquipment: string;
  originRealm: string;
  backstory: string;
  backstorySnippet: string;
  quote: string;
  createdAt: number;
  portrait?: CharacterPortrait | null;
}
