const svgDataUri = (svg) =>
  `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;

const roundIcon = ({ label, bg = '#111827', fg = '#F9FAFB' }) =>
  svgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
      <circle cx="64" cy="64" r="60" fill="${bg}" />
      <text x="64" y="72" font-family="system-ui, -apple-system, Segoe UI, Roboto, Arial" font-size="34" text-anchor="middle" fill="${fg}">${label}</text>
    </svg>`
  );

const logo = svgDataUri(
  `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="160" viewBox="0 0 512 160">
    <rect x="0" y="0" width="512" height="160" rx="24" fill="#111827" />
    <text x="256" y="102" font-family="system-ui, -apple-system, Segoe UI, Roboto, Arial" font-size="54" font-weight="700" text-anchor="middle" fill="#F9FAFB">Hooked On Cakes</text>
  </svg>`
);

const photoPlaceholder = ({ label }) =>
  svgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FFF7ED"/>
          <stop offset="0.5" stop-color="#F8FAFC"/>
          <stop offset="1" stop-color="#FFE4E6"/>
        </linearGradient>
        <radialGradient id="r1" cx="30%" cy="25%" r="60%">
          <stop offset="0" stop-color="#DB2777" stop-opacity="0.18"/>
          <stop offset="1" stop-color="#DB2777" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="r2" cx="78%" cy="18%" r="55%">
          <stop offset="0" stop-color="#F97316" stop-opacity="0.16"/>
          <stop offset="1" stop-color="#F97316" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1200" height="900" rx="48" fill="url(#g)"/>
      <rect x="0" y="0" width="1200" height="900" rx="48" fill="url(#r1)"/>
      <rect x="0" y="0" width="1200" height="900" rx="48" fill="url(#r2)"/>
      <rect x="56" y="56" width="1088" height="788" rx="36" fill="#0F172A" fill-opacity="0.06" stroke="#0F172A" stroke-opacity="0.10"/>
      <path d="M190 680c110-160 220-240 330-240 120 0 210 90 280 190 60-70 120-110 180-110 80 0 140 60 180 120v144H190V680z" fill="#0F172A" fill-opacity="0.10"/>
      <circle cx="420" cy="360" r="88" fill="#0F172A" fill-opacity="0.12"/>
      <text x="600" y="780" font-family="system-ui, -apple-system, Segoe UI, Roboto, Arial" font-size="42" font-weight="700" text-anchor="middle" fill="#0F172A" fill-opacity="0.55">${label}</text>
    </svg>`
  );

export const assets = {
  logo,
  product_placeholder: roundIcon({ label: '🍰', bg: '#111827' }),
  baker_portrait: photoPlaceholder({ label: 'Baker Portrait' }),
  contact_placeholder: photoPlaceholder({ label: 'Contact' }),
  empty_cart: svgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <rect width="800" height="600" rx="48" fill="#FFF7ED"/>
      <circle cx="580" cy="160" r="140" fill="#DB2777" fill-opacity="0.10"/>
      <circle cx="220" cy="120" r="120" fill="#F97316" fill-opacity="0.10"/>
      <g fill="none" stroke="#0F172A" stroke-opacity="0.35" stroke-width="18" stroke-linecap="round" stroke-linejoin="round">
        <path d="M210 220h60l50 230h250l55-170H330"/>
        <path d="M355 470a26 26 0 1 0 0.1 0z"/>
        <path d="M560 470a26 26 0 1 0 0.1 0z"/>
      </g>
      <text x="400" y="540" font-family="system-ui, -apple-system, Segoe UI, Roboto, Arial" font-size="32" font-weight="700" text-anchor="middle" fill="#0F172A" fill-opacity="0.55">Your cart is empty</text>
    </svg>`
  ),
  stripe_logo: roundIcon({ label: 'S', bg: '#635BFF' }),
  razorpay_logo: roundIcon({ label: 'R', bg: '#0F172A' }),
  quality_icon: roundIcon({ label: 'Q', bg: '#16A34A' }),
  support_img: roundIcon({ label: 'S', bg: '#2563EB' }),
  exchange_icon: roundIcon({ label: 'X', bg: '#DC2626' }),
  star_icon: roundIcon({ label: '★', bg: '#F59E0B', fg: '#111827' }),
  profile_icon: roundIcon({ label: 'U', bg: '#6D28D9' }),
  search_icon: roundIcon({ label: '🔎', bg: '#0F766E' })
};
