import React from 'react';

const CakePreview = ({ tiers, flavour, finish, inscription }) => {
  const hasTwoTiers = tiers === 2;
  const centerX = 250;

  return (
    <div className="flex min-h-[440px] w-full flex-col items-center justify-center py-6" aria-hidden="true">
      <svg viewBox="60 170 500 350" className="h-auto w-full max-w-[560px]" role="presentation">
        <defs>
          <linearGradient id="tier-shade" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#1a120b" stopOpacity="0.28" />
            <stop offset="0.22" stopColor="#1a120b" stopOpacity="0.04" />
            <stop offset="0.48" stopColor="#ffffff" stopOpacity="0.14" />
            <stop offset="0.72" stopColor="#1a120b" stopOpacity="0.04" />
            <stop offset="1" stopColor="#1a120b" stopOpacity="0.24" />
          </linearGradient>
          <linearGradient id="plate-shade" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#b9a58a" />
            <stop offset="0.45" stopColor="#eadfce" />
            <stop offset="1" stopColor="#c8b79f" />
          </linearGradient>
          <clipPath id="slice-clip">
            <path d="M 0 56 L 122 2 L 122 104 Z" />
          </clipPath>
        </defs>

        {/* whole cake plate */}
        <ellipse cx={centerX} cy="438" rx="170" ry="16" fill="#cbbba6" opacity="0.55" />
        <ellipse cx={centerX} cy="430" rx="160" ry="14" fill="url(#plate-shade)" />
        <rect x={centerX - 8} y="430" width="16" height="58" fill="#c8b79f" />
        <ellipse cx={centerX} cy="490" rx="86" ry="10" fill="#c8b79f" />

        {/* bottom tier */}
        <rect x="120" y="300" width="260" height="120" rx="20" fill={finish.color} />
        <rect x="120" y="300" width="260" height="120" rx="20" fill="url(#tier-shade)" />
        <ellipse cx={centerX} cy="300" rx="130" ry="15" fill={finish.top} />
        <rect x="134" y="330" width="232" height="8" rx="4" fill={flavour.filling} opacity="0.95" />
        <rect x="134" y="392" width="232" height="6" rx="3" fill={flavour.sponge} opacity="0.75" />
        <line x1="330" y1="304" x2="330" y2="416" stroke="#1a120b" strokeOpacity="0.12" />

        {/* top tier */}
        {hasTwoTiers && (
          <>
            <rect x="160" y="204" width="180" height="100" rx="18" fill={finish.color} />
            <rect x="160" y="204" width="180" height="100" rx="18" fill="url(#tier-shade)" />
            <ellipse cx={centerX} cy="204" rx="90" ry="12" fill={finish.top} />
            <rect x="172" y="230" width="156" height="7" rx="3.5" fill={flavour.filling} opacity="0.95" />
            <rect x="172" y="286" width="156" height="5" rx="2.5" fill={flavour.sponge} opacity="0.75" />
            <line x1="300" y1="208" x2="300" y2="300" stroke="#1a120b" strokeOpacity="0.12" />
          </>
        )}

        {/* garnish */}
        <g>
          <circle cx="232" cy={hasTwoTiers ? 194 : 291} r="5" fill="#8f3d4a" />
          <circle cx="250" cy={hasTwoTiers ? 191 : 289} r="4" fill="#70805b" />
          <circle cx="268" cy={hasTwoTiers ? 194 : 291} r="5" fill="#8f3d4a" />
        </g>

        {/* single slice on a small plate */}
        <g transform="translate(404 318)">
          <ellipse cx="76" cy="112" rx="76" ry="10" fill="#cbbba6" opacity="0.55" />
          <ellipse cx="76" cy="106" rx="70" ry="9" fill="url(#plate-shade)" />

          <g clipPath="url(#slice-clip)">
            <rect x="-10" y="-10" width="150" height="130" fill={flavour.sponge} />
            <rect x="-10" y="22" width="150" height="13" fill={flavour.filling} />
            <rect x="-10" y="50" width="150" height="9" fill={flavour.sponge} />
            <rect x="-10" y="68" width="150" height="12" fill={flavour.filling} />
            <rect x="-10" y="88" width="150" height="9" fill={flavour.sponge} />
            <path d="M 0 56 L 122 2 L 122 18 L 0 72 Z" fill={finish.color} />
            <rect x="107" y="0" width="15" height="106" fill={finish.top} opacity="0.75" />
          </g>
        </g>
      </svg>

      {inscription && (
        <div className="mt-4 max-w-[300px] border border-line bg-paper px-4 py-2 text-center font-serif text-lg italic leading-snug text-ink">
          {inscription}
        </div>
      )}
    </div>
  );
};

export default CakePreview;
