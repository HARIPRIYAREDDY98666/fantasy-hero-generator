import { Character, CharacterClass, CHARACTER_CLASSES, CharacterStats } from '../types/character';

// First names pool categorized for rich fantasy variety
const FIRST_NAMES = [
  'Aeloria', 'Valerius', 'Kaelen', 'Thorgar', 'Lyra', 'Sylas', 'Morrigan',
  'Bastian', 'Elowen', 'Garrick', 'Serafina', 'Darian', 'Vespera', 'Ragnar',
  'Caelum', 'Isolde', 'Fintan', 'Rowan', 'Balthazar', 'Kaelith', 'Astrid',
  'Drakon', 'Seraphina', 'Oberon', 'Theron', 'Nyx', 'Finnegan', 'Cassian',
  'Brynjar', 'Zephyr', 'Orion', 'Eldrin', 'Kaelas', 'Miravel', 'Dain',
  'Althea', 'Caius', 'Lorelei', 'Xander', 'Freya', 'Cedric', 'Gwendolyn',
  'Leofric', 'Yvaine', 'Torin', 'Evander', 'Rhiannon', 'Aldous', 'Fenris',
  'Aurelia', 'Vaelin', 'Morgana', 'Ignis', 'Branok', 'Sylvan', 'Draven',
  'Talia', 'Corvus', 'Alistair', 'Nyssa', 'Zane', 'Maeve', 'Gideon'
];

// Surnames and clan names
const SURNAMES = [
  'Shadowwhisper', 'Ironbreaker', 'Stormstrider', 'Moonveil', 'Emberfall',
  'Silverblade', 'Runeseeker', 'Oakheart', 'Starweaver', 'Bramblefoot',
  'Frostward', 'Sunshield', 'Duskwalker', 'Goldcrest', 'Bloodthorn',
  'Swiftwind', 'Ravencrest', 'Deepdelver', 'Ashford', 'Nightshade',
  'Brightwood', 'Stonegrind', 'Hollowgrove', 'Mistrunner', 'Gloomhaven',
  'Wildrunner', 'Flameweaver', 'Dawnseeker', 'Winterborn', 'Dragonbane'
];

// Epic Titles
const EPITHETS = [
  'the Undaunted', 'the Spellbound', 'the Silent Blade', 'of the Whispering Grove',
  'the Valiant', 'the Shadowdancer', 'the Dawnwarden', 'the Keen-Eyed',
  'of the Ancient Spire', 'the Iron-Willed', 'the Windwalker', 'the Lightbringer',
  'the Archmage’s Ward', 'the Oathkeeper', 'the Forest Sovereign', 'the Relentless'
];

const RACES = [
  'High Elf', 'Wood Elf', 'Mountain Dwarf', 'Human', 'Tiefling',
  'Half-Orc', 'Dragonborn', 'Halfling', 'Gnome', 'Aasimar'
];

const ALIGNMENTS = [
  'Lawful Good', 'Neutral Good', 'Chaotic Good',
  'Lawful Neutral', 'True Neutral', 'Chaotic Neutral',
  'Lawful Evil'
];

const REALMS = [
  'Kingdom of Valdor', 'The Whispering Wilds', 'Ironspire Peaks',
  'The Sunken Citadel', 'Astral Veil', 'Eldermist Glade',
  'The Scorched Reach', 'Frostfall Basin', 'Highwind Expanse'
];

// Class specific archetypes & ability seeds
const CLASS_DETAILS: Record<CharacterClass, {
  tagline: string;
  role: string;
  primaryStat: keyof CharacterStats;
  secondaryStat: keyof CharacterStats;
  themeColor: {
    badge: string;
    text: string;
    border: string;
    bg: string;
    glow: string;
    gradient: string;
  };
  abilities: Array<{ name: string; description: string; type: 'Spell' | 'Technique' | 'Passive' | 'Aura' }>;
  equipment: string[];
  quotes: string[];
}> = {
  Mage: {
    tagline: 'Master of Arcane Energies & Reality Weaving',
    role: 'Spellcaster / Scholar',
    primaryStat: 'intelligence',
    secondaryStat: 'wisdom',
    themeColor: {
      badge: 'bg-indigo-950/80 text-indigo-300 border-indigo-700/60',
      text: 'text-indigo-400',
      border: 'border-indigo-500/40',
      bg: 'from-indigo-950/40 via-purple-950/20 to-slate-950/60',
      glow: 'shadow-[0_0_25px_rgba(99,102,241,0.25)]',
      gradient: 'from-violet-600 to-indigo-500',
    },
    abilities: [
      { name: 'Arcane Singularity', description: 'Compresses spatial ether into a localized gravitational vortex.', type: 'Spell' },
      { name: 'Pyroclastic Surge', description: 'Channels subterranean magma heat through the fingertips.', type: 'Spell' },
      { name: 'Chrono-Shift', description: 'Briefly bends local spacetime to evade harm.', type: 'Passive' },
      { name: 'Prismatic Ward', description: 'Weaves seven spectral light barriers absorbing elemental shocks.', type: 'Spell' },
    ],
    equipment: [
      'Gilded Star-Ash Staff & Runic Grimoire',
      'Crystalline Spell-Focus Orb & Silk Robes',
      'Infused Leyline Wand & Scroll Satchel',
    ],
    quotes: [
      '“Knowledge is the sharpest blade, and magic its whetstone.”',
      '“The cosmos whispers formulas to those who listen.”',
      '“Reality is merely a tapestry waiting to be unraveled.”',
    ]
  },
  Rogue: {
    tagline: 'Infiltrator of Shadows & Master of Exploits',
    role: 'Scout / Assassin',
    primaryStat: 'dexterity',
    secondaryStat: 'charisma',
    themeColor: {
      badge: 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60',
      text: 'text-emerald-400',
      border: 'border-emerald-500/40',
      bg: 'from-emerald-950/40 via-zinc-950/20 to-slate-950/60',
      glow: 'shadow-[0_0_25px_rgba(16,185,129,0.25)]',
      gradient: 'from-emerald-600 to-teal-500',
    },
    abilities: [
      { name: 'Shadow Step', description: 'Phases instantaneously between shadows within fifty paces.', type: 'Technique' },
      { name: 'Venomous Flurry', description: 'Drenches twin daggers in paralyzing nightshade venom.', type: 'Technique' },
      { name: 'Uncanny Dodge', description: 'Instinctively twists past fatal blows through sheer finesse.', type: 'Passive' },
      { name: 'Vanish', description: 'Deploys flash-smoke and merges into ambient gloom.', type: 'Technique' },
    ],
    equipment: [
      'Twin Serrated Shadow Daggers & Soft Leather Cowl',
      'Concealed Wrist-Crossbow & Obsidian Lockpicks',
      'Silenced Stiletto & Padded Chimera-Skin Boots',
    ],
    quotes: [
      '“The loudest sound in a crypt is the heartbeat of a coward.”',
      '“I don’t pick locks; I merely convince them to open.”',
      '“You won’t see me until it’s already too late.”',
    ]
  },
  Warrior: {
    tagline: 'Bulwark of Steel & Commander of the Frontline',
    role: 'Vanguard / Defender',
    primaryStat: 'strength',
    secondaryStat: 'constitution',
    themeColor: {
      badge: 'bg-rose-950/80 text-rose-300 border-rose-700/60',
      text: 'text-rose-400',
      border: 'border-rose-500/40',
      bg: 'from-rose-950/40 via-stone-950/20 to-slate-950/60',
      glow: 'shadow-[0_0_25px_rgba(244,63,94,0.25)]',
      gradient: 'from-rose-600 to-red-500',
    },
    abilities: [
      { name: 'Titan Slam', description: 'Brings down heavy iron with earthquake-inducing force.', type: 'Technique' },
      { name: 'Battle Cry', description: 'Bolsters allies’ resolve and rattles enemy nerve.', type: 'Aura' },
      { name: 'Iron Bastion', description: 'Locks stance, reducing all incoming impact by half.', type: 'Technique' },
      { name: 'Berserker Fortitude', description: 'Ignites adrenaline when wounded, granting surging stamina.', type: 'Passive' },
    ],
    equipment: [
      'Tempered Dragon-Forged Greatsword & Heavy Plated Cuirass',
      'Warhammer of the Mountain King & Crested Kite Shield',
      'Twin Battleaxes & Rune-Etched Pauldrons',
    ],
    quotes: [
      '“Armor is forged in fire, but courage is forged in blood.”',
      '“Stand behind me, or be crushed before me.”',
      '“Honor endures long after the blade has turned to dust.”',
    ]
  },
  Archer: {
    tagline: 'Deadeye Marksman & Wilderness Tracker',
    role: 'Ranged Striker / Ranger',
    primaryStat: 'dexterity',
    secondaryStat: 'wisdom',
    themeColor: {
      badge: 'bg-amber-950/80 text-amber-300 border-amber-700/60',
      text: 'text-amber-400',
      border: 'border-amber-500/40',
      bg: 'from-amber-950/40 via-stone-950/20 to-slate-950/60',
      glow: 'shadow-[0_0_25px_rgba(245,158,11,0.25)]',
      gradient: 'from-amber-500 to-yellow-600',
    },
    abilities: [
      { name: 'Rain of Silver Needles', description: 'Looses seven arrows in the blink of an eye in a wide volley.', type: 'Technique' },
      { name: 'Piercing Windshot', description: 'Imbues an arrowhead with gale-force piercing power.', type: 'Technique' },
      { name: 'Eagle’s Precision', description: 'Reads atmospheric currents to hit distant targets through fog.', type: 'Passive' },
      { name: 'Barbed Snare', description: 'Deploys an entangled briar trap to pin charging targets.', type: 'Technique' },
    ],
    equipment: [
      'Yew Recurve Bow & Quiver of Phoenix-Fletched Arrows',
      'Heavy Heavy Crossbow with Telescopic Lens & Camo Cloak',
      'Elven Composite Longbow & Moon-Tempered Hunting Knife',
    ],
    quotes: [
      '“The arrow never regrets its flight.”',
      '“Wind, distance, gravity—they are merely my instruments.”',
      '“One breath. One release. One fallen foe.”',
    ]
  },
  Paladin: {
    tagline: 'Champion of the Sacred Oath & Lightbringer',
    role: 'Holy Guardian / Crusader',
    primaryStat: 'strength',
    secondaryStat: 'charisma',
    themeColor: {
      badge: 'bg-yellow-950/80 text-yellow-300 border-yellow-700/60',
      text: 'text-yellow-400',
      border: 'border-yellow-500/40',
      bg: 'from-yellow-950/40 via-amber-950/20 to-slate-950/60',
      glow: 'shadow-[0_0_25px_rgba(234,179,8,0.25)]',
      gradient: 'from-amber-400 to-yellow-500',
    },
    abilities: [
      { name: 'Radiant Smite', description: 'Bathes the weapon in celestial white fire on impact.', type: 'Spell' },
      { name: 'Aura of Devotion', description: 'Projects a consecrated dome of peace shielding nearby allies.', type: 'Aura' },
      { name: 'Lay on Hands', description: 'Transfers restorative vitality to cure disease and mend flesh.', type: 'Spell' },
      { name: 'Divine Judgment', description: 'Calls down a pillar of sunfire onto heretics.', type: 'Spell' },
    ],
    equipment: [
      'Consecrated Sun-Blade & Blessed Silver Pavise',
      'Two-Handed Holy Halberd & Gilded Radiant Fullplate',
      'Morningstar of the Dawn & Tabard of the Sun Order',
    ],
    quotes: [
      '“As long as the sun rises, darkness shall find no safe harbor.”',
      '“My oath is my armor, my devotion is my sword.”',
      '“In the deepest shadows, we become the flame.”',
    ]
  },
  Druid: {
    tagline: 'Conduit of Primordial Nature & Shapeshifter',
    role: 'Nature Caster / Guardian',
    primaryStat: 'wisdom',
    secondaryStat: 'constitution',
    themeColor: {
      badge: 'bg-teal-950/80 text-teal-300 border-teal-700/60',
      text: 'text-teal-400',
      border: 'border-teal-500/40',
      bg: 'from-teal-950/40 via-emerald-950/20 to-slate-950/60',
      glow: 'shadow-[0_0_25px_rgba(20,184,166,0.25)]',
      gradient: 'from-teal-500 to-emerald-600',
    },
    abilities: [
      { name: 'Primal Metamorphosis', description: 'Takes the ferocious mantle of the Dire Bear or Storm Falcon.', type: 'Spell' },
      { name: 'Verdant Overgrowth', description: 'Commands razor-sharp roots and creepers to seize attackers.', type: 'Spell' },
      { name: 'Communion with Fauna', description: 'Summons spirits of woodland creatures to guide and protect.', type: 'Aura' },
      { name: 'Barkskin Regeneration', description: 'Hardens skin into petrified oak while mending cuts.', type: 'Passive' },
    ],
    equipment: [
      'Living Ironwood Staff topped with Amber Sap & Moss Cloak',
      'Sickle of the Harvest Moon & Talisman of Cedar Leaves',
      'Verdant Totem Totem & Carved Bone Dagger',
    ],
    quotes: [
      '“The forest remembers what empires have forgotten.”',
      '“Nature does not negotiate; it simply adapts and reclaims.”',
      '“Root, branch, fang, and leaf—all obey the great cycle.”',
    ]
  }
};

// Helper: Pick random element from array
function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

// Helper: Roll random 3d6 equivalent with bounds
function rollStat(isPrimary = false, isSecondary = false): number {
  const base = Math.floor(Math.random() * 6) + 1 +
               Math.floor(Math.random() * 6) + 1 +
               Math.floor(Math.random() * 6) + 1; // 3 to 18
  if (isPrimary) {
    return Math.min(18, Math.max(14, base + 3));
  }
  if (isSecondary) {
    return Math.min(17, Math.max(12, base + 2));
  }
  return Math.min(16, Math.max(8, base));
}

// Generate unique fantasy name
export function generateFantasyName(): string {
  const first = pickRandom(FIRST_NAMES);
  const useEpithet = Math.random() > 0.45;
  if (useEpithet) {
    return `${first} ${pickRandom(EPITHETS)}`;
  } else {
    return `${first} ${pickRandom(SURNAMES)}`;
  }
}

// Generator function
export function generateRandomCharacter(overrideClass?: CharacterClass): Character {
  // Randomly select class from Mage, Rogue, Warrior, Archer, Paladin, or Druid
  const characterClass = overrideClass || pickRandom(CHARACTER_CLASSES);
  const classMeta = CLASS_DETAILS[characterClass];

  const name = generateFantasyName();
  const race = pickRandom(RACES);
  const alignment = pickRandom(ALIGNMENTS);
  const originRealm = pickRandom(REALMS);

  // Generate stats with class biases
  const stats: CharacterStats = {
    strength: rollStat(classMeta.primaryStat === 'strength', classMeta.secondaryStat === 'strength'),
    dexterity: rollStat(classMeta.primaryStat === 'dexterity', classMeta.secondaryStat === 'dexterity'),
    constitution: rollStat(classMeta.primaryStat === 'constitution', classMeta.secondaryStat === 'constitution'),
    intelligence: rollStat(classMeta.primaryStat === 'intelligence', classMeta.secondaryStat === 'intelligence'),
    wisdom: rollStat(classMeta.primaryStat === 'wisdom', classMeta.secondaryStat === 'wisdom'),
    charisma: rollStat(classMeta.primaryStat === 'charisma', classMeta.secondaryStat === 'charisma'),
  };

  const level = Math.floor(Math.random() * 10) + 1;

  // Three Core Random Stats specifically for the Player Card: Health, Mana, Strength
  // Scaled 40 - 130 with class weighting for balanced card game feel
  let baseHealth = 70 + Math.floor(Math.random() * 30);
  let baseMana = 40 + Math.floor(Math.random() * 30);
  let baseStrength = 50 + Math.floor(Math.random() * 30);

  if (characterClass === 'Warrior') {
    baseHealth += 25;
    baseStrength += 22;
    baseMana -= 15;
  } else if (characterClass === 'Paladin') {
    baseHealth += 20;
    baseStrength += 16;
    baseMana += 15;
  } else if (characterClass === 'Mage') {
    baseMana += 45;
    baseStrength -= 15;
    baseHealth -= 10;
  } else if (characterClass === 'Druid') {
    baseMana += 35;
    baseHealth += 10;
  } else if (characterClass === 'Rogue') {
    baseStrength += 12;
    baseHealth += 5;
    baseMana += 5;
  } else if (characterClass === 'Archer') {
    baseStrength += 15;
    baseHealth += 10;
    baseMana += 10;
  }

  const health = Math.max(50, Math.min(130, baseHealth + Math.floor(stats.constitution / 2)));
  const mana = Math.max(30, Math.min(130, baseMana + Math.floor(stats.intelligence / 2)));
  const strength = Math.max(40, Math.min(100, baseStrength + Math.floor(stats.strength / 2)));

  const ability = pickRandom(classMeta.abilities);
  const startingEquipment = pickRandom(classMeta.equipment);
  const quote = pickRandom(classMeta.quotes);

  const backstory = generateCharacterBackstory(name, characterClass, race, originRealm);

  return {
    id: `char-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    name,
    characterClass,
    title: classMeta.tagline,
    race,
    alignment,
    level,
    health,
    mana,
    strength,
    stats,
    signatureAbility: ability,
    startingEquipment,
    originRealm,
    backstory,
    backstorySnippet: backstory,
    quote,
    createdAt: Date.now()
  };
}

export function generateCharacterBackstory(
  name: string,
  characterClass: CharacterClass,
  race: string,
  originRealm: string
): string {
  const firstName = name.split(' ')[0];

  const classBackstories: Record<CharacterClass, string[]> = {
    Mage: [
      `Bound to the astral ley-lines of ${originRealm}, ${firstName} spent decades deciphering the Celestial Grimoire. They can transmute raw ambient aether into devastating cosmic singularities, seeking the lost Philosopher's Key that vanished during the Great Cataclysm.`,
      `Born during an eclipse in ${originRealm}, ${firstName}'s eyes glowed with violet luminescence from infancy. Now wandering the realm as an arcane scholar, they weave reality-altering wards to protect mortal realms from eldritch incursions.`,
      `An outcast scholar from the High Spire of ${originRealm}, ${firstName} mastered forbidden chronomancy to undo an ancient curse that petrified their ancestral sanctuary.`,
    ],
    Rogue: [
      `Slipping through the moonlit alleys of ${originRealm}, ${firstName} became known as the Phantom of the Whispering Vaults. Armed with twin daggers dipped in nightshade venom, they strike from unseen shadows before melting back into the mist.`,
      `Orphaned amidst the smuggling syndicates of ${originRealm}, ${firstName} turned thievery into high alchemy. They manipulate smoke powders and mechanical lock-picks with peerless finesse, fighting to reclaim a stolen royal heirloom.`,
      `A retired guildmaster's prized protégé, ${firstName} abandoned the shadows of ${originRealm} after uncovering a conspiracy that threatened the entire continent, now offering their lethal blades to worthy causes.`,
    ],
    Warrior: [
      `Tempered in the subterranean magma forges of ${originRealm}, ${firstName} wields battle-scarred heavy iron with unmatched fury. When vanguard shields shatter, they stand immovable as a living bastion of courage.`,
      `First vanguard of the Iron Cohort in ${originRealm}, ${firstName} survived three siege campaigns through sheer martial indomitability, carrying the fractured sigil of their fallen legion into battle.`,
      `Exiled noble heir from the crags of ${originRealm}, ${firstName} seeks glorious redemption across the realm, carving a legend with every thunderous swing of their dragon-forged blade.`,
    ],
    Archer: [
      `Raised by the elder rangers in the deep canopies of ${originRealm}, ${firstName} can loose three phoenix-fletched arrows before a falling autumn leaf touches the forest loam. The wind itself bends to guide their mark.`,
      `Guardian of the sacred pilgrimage paths across ${originRealm}, ${firstName} navigates perilous mountain blizzards and dense briers, protecting caravans from ravenous beasts with their deadeye yew longbow.`,
      `A solitary scout who tracked the shadow hordes through the valleys of ${originRealm}, ${firstName} now fights to preserve the untamed wilderness from encroaching blight.`,
    ],
    Paladin: [
      `Ordained in the Sunburst Basilica of ${originRealm}, ${firstName} swore the sacred Oath of Dawn. Their consecrated silver blade burns with righteous celestial radiance, banishing fiends and mending mortal wounds alike.`,
      `Champion of the Dawnwardens in ${originRealm}, ${firstName} bears a luminous sun-shield forged from fallen star-iron, standing as an unyielding beacon of hope in the darkest of dungeons.`,
      `Once a humble squire in ${originRealm}, ${firstName} received a vision of the Solar Archon and was anointed with divine fire to purge corruption and defend the defenseless.`,
    ],
    Druid: [
      `Communing with the ancient heart-trees of ${originRealm}, ${firstName} channels the raw primal fury of nature. They can invoke razor briars, heal withered earth, and shapeshift into ferocious woodland avatars at will.`,
      `Keeper of the verdant springs of ${originRealm}, ${firstName} wears an antler crown entwined with living briars and protects sacred grove stones from greedy lumber barons and dark sorcerers.`,
      `A nomad who listens to the pulse of the subterranean roots beneath ${originRealm}, ${firstName} brings the wild harmony of flora and fauna wherever their staff takes root.`,
    ],
  };

  const pool = classBackstories[characterClass] || classBackstories.Warrior;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function getClassMetadata(characterClass: CharacterClass) {
  return CLASS_DETAILS[characterClass];
}

// Synthesize pleasant sound effect with Web Audio API
export function playFantasySound(type: 'dice' | 'fanfare' | 'click' | 'portrait' | 'card' = 'dice') {
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    if (type === 'dice') {
      // Dice rattle effect (quick bursts of filtered white noise & wooden clicks)
      const now = ctx.currentTime;
      for (let i = 0; i < 4; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(180 + Math.random() * 120, now + i * 0.05);
        gain.gain.setValueAtTime(0.12, now + i * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.05);
        osc.stop(now + i * 0.05 + 0.09);
      }
      // Finishing chime
      const chime = ctx.createOscillator();
      const chimeGain = ctx.createGain();
      chime.type = 'sine';
      chime.frequency.setValueAtTime(587.33, now + 0.22); // D5
      chime.frequency.exponentialRampToValueAtTime(880, now + 0.35); // A5
      chimeGain.gain.setValueAtTime(0.1, now + 0.22);
      chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      chime.connect(chimeGain);
      chimeGain.connect(ctx.destination);
      chime.start(now + 0.22);
      chime.stop(now + 0.56);
    } else if (type === 'click') {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (type === 'portrait' as string) {
      // Shimmering magical synth arpeggio for portrait generation
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.08, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.3);
      });
    } else if (type === 'card') {
      // Crisp fantasy card snap / deck placement sound
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.06);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    }
  } catch {
    // Audio context may fail if user hasn't interacted or unsupported; gracefully ignore
  }
}

// Generate cartoon / video game style portrait parameters matching character's name and class
export function createCharacterPortrait(
  character: Character,
  variantIndex = 0
): import('../types/character').CharacterPortrait {
  const expressions: Array<'heroic' | 'focused' | 'fierce' | 'mysterious' | 'noble' | 'playful'> = [
    'heroic',
    'focused',
    'fierce',
    'mysterious',
    'noble',
    'playful',
  ];

  // Headgears tailored per class and variant
  const classHeadgears: Record<CharacterClass, Array<'none' | 'hood' | 'helm' | 'circlet' | 'crown' | 'mask'>> = {
    Mage: ['circlet', 'hood', 'crown', 'none'],
    Rogue: ['hood', 'mask', 'none', 'circlet'],
    Warrior: ['helm', 'none', 'crown', 'circlet'],
    Archer: ['hood', 'circlet', 'none', 'mask'],
    Paladin: ['helm', 'crown', 'circlet', 'none'],
    Druid: ['crown', 'circlet', 'hood', 'none'],
  };

  const hairPalette = [
    '#f6d860', // Golden blonde
    '#e2e8f0', // Silver platinum
    '#1e293b', // Midnight raven
    '#78350f', // Chestnut brown
    '#b91c1c', // Crimson ruby
    '#6366f1', // Arcane indigo
    '#0d9488', // Emerald teal
    '#f97316', // Fiery ginger
  ];

  const skinPalette: Record<string, string[]> = {
    'High Elf': ['#fef08a', '#ffedd5', '#f1f5f9'],
    'Wood Elf': ['#fed7aa', '#fde047', '#e2e8f0'],
    'Mountain Dwarf': ['#fed7aa', '#fcd34d', '#e0e7ff'],
    'Tiefling': ['#fda4af', '#f43f5e', '#c084fc', '#818cf8'],
    'Half-Orc': ['#bbf7d0', '#86efac', '#cbd5e1'],
    'Dragonborn': ['#fde047', '#fca5a5', '#93c5fd', '#86efac'],
    'Aasimar': ['#fef9c3', '#fdf4ff', '#e0e7ff'],
    'Human': ['#ffedd5', '#fed7aa', '#fcd34d', '#cbd5e1'],
    'Halfling': ['#ffedd5', '#fed7aa', '#fef08a'],
    'Gnome': ['#ffedd5', '#fce7f3', '#e0e7ff'],
  };

  const classEyeGlow: Record<CharacterClass, string[]> = {
    Mage: ['#818cf8', '#a855f7', '#38bdf8', '#c084fc'],
    Rogue: ['#34d399', '#2dd4bf', '#a7f3d0', '#fbbf24'],
    Warrior: ['#f87171', '#fb923c', '#e2e8f0', '#ef4444'],
    Archer: ['#fbbf24', '#4ade80', '#22d3ee', '#fde047'],
    Paladin: ['#facc15', '#fef08a', '#38bdf8', '#ffffff'],
    Druid: ['#2dd4bf', '#a3e635', '#34d399', '#facc15'],
  };

  const rarityTitles = [
    'Epic Champion',
    'Legendary Vanguard',
    'Mythic Hero',
    'Ancient Ascendant',
    'Valorous Sovereign',
  ];

  const headgearOptions = classHeadgears[character.characterClass];
  const chosenHeadgear = headgearOptions[variantIndex % headgearOptions.length];
  const chosenExpression = expressions[(variantIndex + character.name.length) % expressions.length];

  const skinOptions = skinPalette[character.race] || skinPalette['Human'];
  const skinTone = skinOptions[(variantIndex + character.level) % skinOptions.length];

  const hairColor = hairPalette[(variantIndex + character.stats.charisma) % hairPalette.length];
  const eyeGlowOptions = classEyeGlow[character.characterClass];
  const eyeGlowColor = eyeGlowOptions[variantIndex % eyeGlowOptions.length];

  return {
    id: `portrait-${character.id}-${variantIndex}`,
    seed: variantIndex * 1337 + character.name.length * 42,
    variant: variantIndex,
    expression: chosenExpression,
    headgearStyle: chosenHeadgear,
    hairColor,
    skinTone,
    eyeGlowColor,
    auraStyle: character.characterClass,
    backgroundTheme: character.originRealm,
    rarityTitle: rarityTitles[variantIndex % rarityTitles.length],
    generatedAt: Date.now(),
  };
}

