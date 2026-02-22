export async function GET() {
  const svg = `<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#22d3ee"/><stop offset="100%" stop-color="#a78bfa"/></linearGradient><radialGradient id="glow" cx="50%" cy="50%" r="60%"><stop offset="0%" stop-color="rgba(167,139,250,0.25)"/><stop offset="100%" stop-color="rgba(34,211,238,0)"/></radialGradient></defs><rect width="512" height="512" rx="112" fill="#0b0f12"/><circle cx="256" cy="256" r="160" fill="url(#glow)"/><circle cx="256" cy="256" r="148" fill="none" stroke="url(#g1)" stroke-width="20" opacity="0.9"/><path d="M96 336 C 160 300, 208 260, 240 248 S 312 232, 416 192" fill="none" stroke="url(#g1)" stroke-width="18" stroke-linecap="round"/><g transform="translate(152,300)"><rect x="0" y="-24" width="18" height="24" rx="4" fill="#22d3ee"/><rect x="28" y="-44" width="18" height="44" rx="4" fill="#5eead4"/><rect x="56" y="-68" width="18" height="68" rx="4" fill="#7dd3fc"/><rect x="84" y="-96" width="18" height="96" rx="4" fill="#a78bfa"/></g><circle cx="256" cy="256" r="10" fill="#22d3ee"/></svg>`;
  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400, immutable",
    },
  });
}
