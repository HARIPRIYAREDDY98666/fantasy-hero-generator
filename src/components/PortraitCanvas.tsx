import React, { useRef } from 'react';
import { Character, CharacterPortrait } from '../types/character';
import { Download, Sparkles } from 'lucide-react';

interface PortraitCanvasProps {
  character: Character;
  portrait: CharacterPortrait;
  size?: number;
  className?: string;
  showCardFrame?: boolean;
}

export const PortraitCanvas: React.FC<PortraitCanvasProps> = ({
  character,
  portrait,
  size = 320,
  className = '',
  showCardFrame = true,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);

  // Background and lighting colors based on class
  const classThemes: Record<
    string,
    {
      bgGradStart: string;
      bgGradMid: string;
      bgGradEnd: string;
      accent: string;
      secondaryAccent: string;
      sigilIcon: string;
      particleColor: string;
    }
  > = {
    Mage: {
      bgGradStart: '#1e1b4b',
      bgGradMid: '#312e81',
      bgGradEnd: '#0f172a',
      accent: '#818cf8',
      secondaryAccent: '#c084fc',
      sigilIcon: '✦',
      particleColor: '#a5b4fc',
    },
    Rogue: {
      bgGradStart: '#064e3b',
      bgGradMid: '#022c22',
      bgGradEnd: '#090d16',
      accent: '#34d399',
      secondaryAccent: '#2dd4bf',
      sigilIcon: '🗡',
      particleColor: '#6ee7b7',
    },
    Warrior: {
      bgGradStart: '#881337',
      bgGradMid: '#4c0519',
      bgGradEnd: '#1c1917',
      accent: '#f43f5e',
      secondaryAccent: '#fb923c',
      sigilIcon: '⚔',
      particleColor: '#fda4af',
    },
    Archer: {
      bgGradStart: '#78350f',
      bgGradMid: '#2e1065',
      bgGradEnd: '#064e3b',
      accent: '#f59e0b',
      secondaryAccent: '#10b981',
      sigilIcon: '🏹',
      particleColor: '#fde68a',
    },
    Paladin: {
      bgGradStart: '#713f12',
      bgGradMid: '#854d0e',
      bgGradEnd: '#0f172a',
      accent: '#facc15',
      secondaryAccent: '#38bdf8',
      sigilIcon: '☼',
      particleColor: '#fef08a',
    },
    Druid: {
      bgGradStart: '#134e4a',
      bgGradMid: '#065f46',
      bgGradEnd: '#022c22',
      accent: '#2dd4bf',
      secondaryAccent: '#a3e635',
      sigilIcon: '🍃',
      particleColor: '#86efac',
    },
  };

  const theme = classThemes[character.characterClass] || classThemes.Warrior;
  const isVariantOdd = portrait.variant % 2 === 1;
  const isVariantHigh = portrait.variant > 1;

  // Race specific features
  const isElf = character.race.includes('Elf');
  const isDwarf = character.race.includes('Dwarf');
  const isTiefling = character.race.includes('Tiefling');
  const isDragonborn = character.race.includes('Dragonborn');
  const isHalfOrc = character.race.includes('Half-Orc');
  const isAasimar = character.race.includes('Aasimar');
  const isHalflingOrGnome = character.race.includes('Halfling') || character.race.includes('Gnome');

  // Headgear check
  const showHood = portrait.headgearStyle === 'hood';
  const showHelm = portrait.headgearStyle === 'helm';
  const showMask = portrait.headgearStyle === 'mask';
  const showCrown = portrait.headgearStyle === 'crown' || portrait.headgearStyle === 'circlet';

  // Export portrait as PNG
  const handleDownload = () => {
    if (!svgRef.current) return;
    try {
      const svgData = new XMLSerializer().serializeToString(svgRef.current);
      const canvas = document.createElement('canvas');
      canvas.width = 640;
      canvas.height = 760;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const img = new Image();
      const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
      const URL = window.URL || window.webkitURL || window;
      const blobURL = URL.createObjectURL(svgBlob);

      img.onload = () => {
        ctx.drawImage(img, 0, 0);
        const pngURL = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.href = pngURL;
        downloadLink.download = `${character.name.replace(/\s+/g, '_')}_${character.characterClass}_portrait.png`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        URL.revokeObjectURL(blobURL);
      };
      img.src = blobURL;
    } catch {
      // Fallback
    }
  };

  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      {/* SVG Cartoon/Video Game Portrait Artwork */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-amber-500/40 bg-slate-950 group">
        <svg
          ref={svgRef}
          viewBox="0 0 320 380"
          width={size}
          height={(size * 380) / 320}
          className="w-full h-auto block select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Background Gradient */}
            <linearGradient id={`bgGrad-${portrait.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={theme.bgGradStart} />
              <stop offset="55%" stopColor={theme.bgGradMid} />
              <stop offset="100%" stopColor={theme.bgGradEnd} />
            </linearGradient>

            {/* Aura Glow Radial */}
            <radialGradient id={`auraGrad-${portrait.id}`} cx="50%" cy="40%" r="55%">
              <stop offset="0%" stopColor={theme.accent} stopOpacity="0.45" />
              <stop offset="60%" stopColor={theme.secondaryAccent} stopOpacity="0.15" />
              <stop offset="100%" stopColor={theme.bgGradEnd} stopOpacity="0" />
            </radialGradient>

            {/* Antique Gold & Beaten Bronze Frame Gradient */}
            <linearGradient id="goldBorder" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff2a3" />
              <stop offset="35%" stopColor="#d4af37" />
              <stop offset="70%" stopColor="#9a5b28" />
              <stop offset="100%" stopColor="#45230c" />
            </linearGradient>

            {/* Glow Filter */}
            <filter id={`glow-${portrait.id}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* 1. Backdrop */}
          <rect width="320" height="380" fill={`url(#bgGrad-${portrait.id})`} />
          <circle cx="160" cy="160" r="140" fill={`url(#auraGrad-${portrait.id})`} />

          {/* 2. Mystical Particles / Runes in Background */}
          <g opacity="0.35" fill={theme.particleColor}>
            <circle cx="45" cy="85" r="2.5" />
            <circle cx="80" cy="50" r="1.5" />
            <circle cx="270" cy="90" r="3" />
            <circle cx="240" cy="60" r="2" />
            <circle cx="60" cy="220" r="2" />
            <circle cx="260" cy="230" r="2.5" />
            <circle cx="160" cy="40" r="2" />
            <text x="250" y="140" fontSize="16" fill={theme.accent} opacity="0.6">
              {theme.sigilIcon}
            </text>
            <text x="50" y="150" fontSize="16" fill={theme.accent} opacity="0.6">
              {theme.sigilIcon}
            </text>
          </g>

          {/* 3. Aasimar Celestial Halo */}
          {isAasimar && (
            <circle
              cx="160"
              cy="135"
              r="76"
              fill="none"
              stroke="#fef08a"
              strokeWidth="4"
              strokeDasharray="6 3"
              filter={`url(#glow-${portrait.id})`}
              opacity="0.85"
            />
          )}

          {/* 4. Character Neck / Torso Base */}
          <path
            d="M130,220 L190,220 L210,310 L110,310 Z"
            fill={portrait.skinTone}
            stroke="#0f172a"
            strokeWidth="3"
          />

          {/* 5. Class Armor / Attire Shoulders */}
          {character.characterClass === 'Mage' && (
            <g>
              {/* Wizard Robes */}
              <path
                d="M70,360 L120,240 L160,260 L200,240 L250,360 Z"
                fill="#312e81"
                stroke="#4338ca"
                strokeWidth="4"
              />
              {/* Arcane Collar & Runes */}
              <path d="M120,240 L160,290 L200,240 Z" fill="#1e1b4b" stroke={theme.accent} strokeWidth="3" />
              <circle cx="160" cy="275" r="7" fill={theme.accent} filter={`url(#glow-${portrait.id})`} />
            </g>
          )}

          {character.characterClass === 'Rogue' && (
            <g>
              {/* Midnight Leather Armor */}
              <path
                d="M75,360 L115,240 L160,255 L205,240 L245,360 Z"
                fill="#18181b"
                stroke="#27272a"
                strokeWidth="4"
              />
              {/* Crossed Leather Straps & Dagger Clasps */}
              <path d="M100,250 L220,320 M220,250 L100,320" stroke="#065f46" strokeWidth="5" />
              <polygon points="155,275 165,275 160,295" fill="#34d399" />
            </g>
          )}

          {character.characterClass === 'Warrior' && (
            <g>
              {/* Iron & Steel Plate Pauldrons */}
              <path
                d="M60,360 L110,230 L160,255 L210,230 L260,360 Z"
                fill="#334155"
                stroke="#64748b"
                strokeWidth="4"
              />
              {/* Massive Winged Pauldron Plates */}
              <path d="M60,270 L115,230 L110,310 Z" fill="#475569" stroke="#94a3b8" strokeWidth="3" />
              <path d="M260,270 L205,230 L210,310 Z" fill="#475569" stroke="#94a3b8" strokeWidth="3" />
              {/* Red Gorget Ribbon */}
              <path d="M130,240 L160,275 L190,240 Z" fill="#991b1b" stroke="#f43f5e" strokeWidth="2" />
            </g>
          )}

          {character.characterClass === 'Archer' && (
            <g>
              {/* Forest Brigandine */}
              <path
                d="M75,360 L115,240 L160,260 L205,240 L245,360 Z"
                fill="#78350f"
                stroke="#92400e"
                strokeWidth="4"
              />
              {/* Quiver Strap & Feathers on Shoulder */}
              <path d="M110,240 L210,330" stroke="#b45309" strokeWidth="6" />
              <polygon points="225,210 240,240 230,245 215,215" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
              <polygon points="235,200 250,230 240,235 225,205" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />
            </g>
          )}

          {character.characterClass === 'Paladin' && (
            <g>
              {/* Gleaming Golden Fullplate */}
              <path
                d="M65,360 L110,230 L160,255 L210,230 L255,360 Z"
                fill="#ca8a04"
                stroke="#facc15"
                strokeWidth="4"
              />
              <path d="M65,270 L115,230 L110,310 Z" fill="#eab308" stroke="#fef08a" strokeWidth="3" />
              <path d="M255,270 L205,230 L210,310 Z" fill="#eab308" stroke="#fef08a" strokeWidth="3" />
              {/* Holy Sun Sigil on Chest */}
              <circle cx="160" cy="285" r="14" fill="#fef08a" stroke="#854d0e" strokeWidth="2" />
              <path d="M160,265 L160,305 M140,285 L180,285" stroke="#ca8a04" strokeWidth="3" />
            </g>
          )}

          {character.characterClass === 'Druid' && (
            <g>
              {/* Bear-Fur Mantle & Forest Robe */}
              <path
                d="M65,360 L110,230 L160,260 L210,230 L255,360 Z"
                fill="#14532d"
                stroke="#166534"
                strokeWidth="4"
              />
              {/* Fur Shoulder Padding */}
              <path
                d="M65,280 Q90,230 120,240 Q105,275 80,310 Z"
                fill="#593a1c"
                stroke="#291a0c"
                strokeWidth="3"
              />
              <path
                d="M255,280 Q230,230 200,240 Q215,275 240,310 Z"
                fill="#593a1c"
                stroke="#291a0c"
                strokeWidth="3"
              />
              {/* Amber Leaf Talisman */}
              <circle cx="160" cy="275" r="10" fill="#f59e0b" stroke="#78350f" strokeWidth="2" />
              <path d="M160,268 C168,272 165,280 160,283 C155,280 152,272 160,268 Z" fill="#84cc16" />
            </g>
          )}

          {/* 6. Tiefling Horns Behind Head */}
          {isTiefling && (
            <g fill="#450a0a" stroke="#1f0303" strokeWidth="3">
              <path d="M125,120 C100,90 85,60 95,30 C110,50 120,80 135,110 Z" />
              <path d="M195,120 C220,90 235,60 225,30 C210,50 200,80 185,110 Z" />
            </g>
          )}

          {/* 7. Druid Antlers Behind Head */}
          {character.characterClass === 'Druid' && (
            <g stroke="#3f2714" strokeWidth="5" strokeLinecap="round">
              <path d="M125,110 Q90,70 85,30 M90,55 Q70,45 60,50 M95,75 Q80,80 75,90" fill="none" />
              <path d="M195,110 Q230,70 235,30 M230,55 Q250,45 260,50 M225,75 Q240,80 245,90" fill="none" />
            </g>
          )}

          {/* 8. Head / Face Shape */}
          <g id="head">
            {/* Dragonborn Snout & Horned Head */}
            {isDragonborn ? (
              <polygon
                points="120,110 160,95 200,110 215,160 190,215 160,225 130,215 105,160"
                fill={portrait.skinTone}
                stroke="#713f12"
                strokeWidth="4"
              />
            ) : isDwarf ? (
              // Sturdier dwarven jaw
              <polygon
                points="115,115 160,105 205,115 215,165 200,220 120,220 105,165"
                fill={portrait.skinTone}
                stroke="#1e293b"
                strokeWidth="3.5"
              />
            ) : (
              // Heroic oval/jaw
              <path
                d="M115,130 C115,95 140,85 160,85 C180,85 205,95 205,130 C205,175 190,215 160,215 C130,215 115,175 115,130 Z"
                fill={portrait.skinTone}
                stroke="#0f172a"
                strokeWidth="3.5"
              />
            )}

            {/* Elf Pointed Ears */}
            {isElf && (
              <g fill={portrait.skinTone} stroke="#0f172a" strokeWidth="2.5">
                <polygon points="112,140 75,115 115,155" />
                <polygon points="208,140 245,115 205,155" />
              </g>
            )}

            {/* Half-Orc Tusks */}
            {isHalfOrc && (
              <g fill="#f8fafc" stroke="#334155" strokeWidth="2">
                <polygon points="140,205 145,188 148,205" />
                <polygon points="180,205 175,188 172,205" />
              </g>
            )}

            {/* Dwarf Braided Beard */}
            {isDwarf && (
              <g fill={portrait.hairColor} stroke="#0f172a" strokeWidth="3">
                <path d="M120,170 C115,250 140,290 160,295 C180,290 205,250 200,170 Z" />
                {/* Beard Rings */}
                <rect x="153" y="245" width="14" height="6" fill="#eab308" rx="2" stroke="#78350f" strokeWidth="1" />
                <rect x="154" y="270" width="12" height="5" fill="#eab308" rx="2" stroke="#78350f" strokeWidth="1" />
              </g>
            )}

            {/* Warrior Battle Scar */}
            {character.characterClass === 'Warrior' && (
              <path d="M135,135 L145,165" stroke="#991b1b" strokeWidth="2.5" strokeLinecap="round" />
            )}

            {/* Facial Eyes & Expressions */}
            <g id="eyes">
              {/* Eyebrows */}
              <path
                d={
                  portrait.expression === 'fierce'
                    ? 'M130,132 L150,140 M190,132 L170,140'
                    : portrait.expression === 'focused'
                    ? 'M130,135 L148,136 M190,135 L172,136'
                    : 'M130,134 Q142,129 150,134 M190,134 Q178,129 170,134'
                }
                stroke="#1e293b"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />

              {/* Eye Shapes */}
              <ellipse cx="140" cy="146" rx="9" ry="6" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
              <ellipse cx="180" cy="146" rx="9" ry="6" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />

              {/* Glowing Irises */}
              <circle
                cx={portrait.expression === 'playful' ? 141 : 140}
                cy="146"
                r="4.5"
                fill={portrait.eyeGlowColor}
                filter={`url(#glow-${portrait.id})`}
              />
              <circle
                cx={portrait.expression === 'playful' ? 181 : 180}
                cy="146"
                r="4.5"
                fill={portrait.eyeGlowColor}
                filter={`url(#glow-${portrait.id})`}
              />

              {/* Pupils */}
              <circle cx="140" cy="146" r="2" fill="#0f172a" />
              <circle cx="180" cy="146" r="2" fill="#0f172a" />

              {/* Eye Catchlights (Anime/Video Game Sparkle) */}
              <circle cx="138" cy="144" r="1.5" fill="#ffffff" />
              <circle cx="178" cy="144" r="1.5" fill="#ffffff" />
            </g>

            {/* Nose */}
            <path d="M160,147 L157,166 L163,166" stroke="#475569" strokeWidth="2.5" fill="none" strokeLinecap="round" />

            {/* Mouth / Rogue Mask */}
            {showMask ? (
              <polygon
                points="130,172 190,172 175,215 145,215"
                fill="#18181b"
                stroke="#09090b"
                strokeWidth="2.5"
              />
            ) : (
              <path
                d={
                  portrait.expression === 'fierce'
                    ? 'M148,185 Q160,192 172,185'
                    : portrait.expression === 'heroic' || portrait.expression === 'playful'
                    ? 'M150,186 Q160,193 170,186'
                    : 'M151,186 L169,186'
                }
                stroke="#1e293b"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            )}
          </g>

          {/* 9. Hair & Headgear */}
          {showHelm ? (
            // Armored Knight / Paladin Visor & Winged Helm
            <g fill="#475569" stroke="#1e293b" strokeWidth="3.5">
              <path d="M100,130 C100,60 220,60 220,130 L210,135 L190,120 L130,120 L110,135 Z" fill="#334155" />
              {/* Gold Crest */}
              <path d="M145,70 L160,40 L175,70 Z" fill="#facc15" stroke="#a16207" strokeWidth="2.5" />
              {/* Visor Slit */}
              <rect x="135" y="125" width="50" height="7" rx="3.5" fill="#0f172a" stroke="#facc15" strokeWidth="1.5" />
            </g>
          ) : showHood ? (
            // Rogue / Archer Assassin Hood
            <g fill={character.characterClass === 'Rogue' ? '#18181b' : '#3f2208'} stroke="#09090b" strokeWidth="3.5">
              <path d="M95,145 C90,65 160,50 160,50 C160,50 230,65 225,145 C215,120 185,105 160,105 C135,105 105,120 95,145 Z" />
              {/* Hood Folds */}
              <path d="M160,50 L160,85" stroke={theme.accent} strokeWidth="2.5" fill="none" opacity="0.6" />
            </g>
          ) : (
            // Flowing Hair
            <g fill={portrait.hairColor} stroke="#0f172a" strokeWidth="3">
              {isVariantOdd ? (
                // Wild spiky/anime hero hair
                <path d="M105,130 Q90,75 130,60 Q160,40 190,60 Q230,75 215,130 Q195,100 160,100 Q125,100 105,130 Z" />
              ) : (
                // Long cascading adventurer locks
                <path d="M100,140 C95,65 225,65 220,140 C235,190 230,230 220,250 C210,210 205,130 195,110 C160,100 125,110 100,140 Z" />
              )}

              {/* Crown / Circlet / Leaf Headband */}
              {showCrown && (
                <g>
                  <path d="M118,110 Q160,100 202,110" stroke="#facc15" strokeWidth="4" fill="none" />
                  <polygon
                    points="160,92 165,105 155,105"
                    fill={theme.accent}
                    stroke="#a16207"
                    strokeWidth="1.5"
                    filter={`url(#glow-${portrait.id})`}
                  />
                  <circle cx="160" cy="103" r="3" fill="#fef08a" />
                </g>
              )}
            </g>
          )}

          {/* 10. Foreground Magical Elemental Effects */}
          <g filter={`url(#glow-${portrait.id})`} opacity="0.75">
            {character.characterClass === 'Mage' && (
              <circle cx="95" cy="285" r="14" fill="#a855f7" stroke="#e9d5ff" strokeWidth="2" opacity="0.85" />
            )}
            {character.characterClass === 'Rogue' && (
              <path d="M75,290 Q90,260 115,280" stroke="#34d399" strokeWidth="4" fill="none" />
            )}
            {character.characterClass === 'Warrior' && (
              <g fill="#f97316">
                <circle cx="85" cy="270" r="3" />
                <circle cx="235" cy="280" r="3.5" />
                <circle cx="220" cy="250" r="2" />
              </g>
            )}
            {character.characterClass === 'Paladin' && (
              <path d="M160,65 L160,85 M150,75 L170,75" stroke="#fef08a" strokeWidth="3" />
            )}
            {character.characterClass === 'Druid' && (
              <path d="M85,270 C80,260 95,255 90,270" fill="#a3e635" />
            )}
          </g>

          {/* 11. Ornate Video Game Gold Card Border */}
          {showCardFrame && (
            <g>
              {/* Outer Inset Border */}
              <rect
                x="6"
                y="6"
                width="308"
                height="368"
                rx="16"
                fill="none"
                stroke="url(#goldBorder)"
                strokeWidth="4"
              />
              <rect
                x="12"
                y="12"
                width="296"
                height="356"
                rx="12"
                fill="none"
                stroke="#d97706"
                strokeWidth="1.5"
                opacity="0.6"
              />

              {/* Corner Filigree Ornaments */}
              <circle cx="18" cy="18" r="4.5" fill="#fef08a" stroke="#78350f" strokeWidth="1.5" />
              <circle cx="302" cy="18" r="4.5" fill="#fef08a" stroke="#78350f" strokeWidth="1.5" />
              <circle cx="18" cy="362" r="4.5" fill="#fef08a" stroke="#78350f" strokeWidth="1.5" />
              <circle cx="302" cy="362" r="4.5" fill="#fef08a" stroke="#78350f" strokeWidth="1.5" />

              {/* Top Rarity Banner */}
              <rect
                x="60"
                y="10"
                width="200"
                height="22"
                rx="6"
                fill="#0f172a"
                stroke="#d97706"
                strokeWidth="1.5"
                opacity="0.95"
              />
              <text
                x="160"
                y="25"
                fontFamily="Cinzel, serif"
                fontSize="11"
                fontWeight="bold"
                fill="#fde68a"
                textAnchor="middle"
                letterSpacing="1.5"
              >
                {portrait.rarityTitle.toUpperCase()}
              </text>

              {/* Bottom Character Nameplate */}
              <path
                d="M40,332 L280,332 L265,364 L55,364 Z"
                fill="#090d16"
                stroke="url(#goldBorder)"
                strokeWidth="2"
              />
              <text
                x="160"
                y="348"
                fontFamily="'Cinzel Decorative', Cinzel, serif"
                fontSize="12"
                fontWeight="bold"
                fill="#fff2a3"
                textAnchor="middle"
              >
                {character.name}
              </text>
              <text
                x="160"
                y="360"
                fontFamily="sans-serif"
                fontSize="9"
                fontWeight="600"
                fill={theme.accent}
                textAnchor="middle"
                letterSpacing="1.2"
              >
                {character.characterClass.toUpperCase()} · LVL {character.level}
              </text>
            </g>
          )}
        </svg>

        {/* Floating Quick Action Overlay on Hover */}
        <button
          onClick={handleDownload}
          title="Download High-Res Portrait (PNG)"
          aria-label="Download High-Res Portrait (PNG)"
          className="absolute top-3 right-3 p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-amber-300 border border-amber-600/50 shadow-md backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Download className="w-4 h-4" />
        </button>
      </div>

      {/* Portrait Style & Variant Details */}
      <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-400">
        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
        <span>Style: <strong className="text-slate-200 font-medium">Cartoon RPG #{portrait.variant + 1}</strong></span>
        <span aria-hidden="true" className="text-slate-600">·</span>
        <span className="capitalize">{portrait.expression}</span>
        <span aria-hidden="true" className="text-slate-600">·</span>
        <span className="capitalize">{portrait.headgearStyle}</span>
      </div>
    </div>
  );
};
