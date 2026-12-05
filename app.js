/* plia. (was from here.) — a small experiment in living. Everything stays on this phone (localStorage). */
(() => {
'use strict';

/* ---------- icons (Lucide, ISC licence) ---------- */
const P = {
  moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  cloud:'<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  sparkles:'<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
  mountain:'<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>',
  storm:'<path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"/><path d="m13 12-3 5h4l-3 5"/>',
  anchor:'<path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/><circle cx="12" cy="5" r="3"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  send:'<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
  target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',
  deck:'<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>',
  file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  dot:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
  archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
  mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
  play:'<polygon points="7 4 19 12 7 20 7 4"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>',
  bars:'<rect x="4" y="11" width="4" height="9" rx="1" fill="currentColor"/><rect x="10" y="5" width="4" height="15" rx="1" fill="currentColor"/><rect x="16" y="8" width="4" height="12" rx="1" fill="currentColor"/>',
  back:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  check:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  compass:'<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>',
  bulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  bookmark:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  left:'<path d="m15 18-6-6 6-6"/>',
  right:'<path d="m9 18 6-6-6-6"/>',
  crown:'<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',
  eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  swords:'<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" x2="19" y1="19" y2="13"/><line x1="16" x2="20" y1="16" y2="20"/><line x1="19" x2="21" y1="21" y2="19"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" x2="9" y1="14" y2="18"/><line x1="7" x2="4" y1="17" y2="20"/><line x1="3" x2="5" y1="19" y2="21"/>',
  heartCrack:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="m12 13-1-1 2-2-3-3 2-2"/>',
  speech:'<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',
  shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  handshake:'<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  tornado:'<path d="M21 4H3"/><path d="M18 8H6"/><path d="M19 12H9"/><path d="M16 16h-6"/><path d="M11 20H9"/>',
  wind:'<path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/>',
  batteryLow:'<rect width="16" height="10" x="2" y="7" rx="2" ry="2"/><line x1="22" x2="22" y1="11" y2="13"/><line x1="6" x2="6" y1="11" y2="13"/>',
  smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',
  zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  meh:'<circle cx="12" cy="12" r="10"/><line x1="8" x2="16" y1="15" y2="15"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',
  frown:'<circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',
  leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  partyPopper:'<path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"/><path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"/><path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"/><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"/>',
  angry:'<circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><path d="M7.5 8 10 9"/><path d="m14 9 2.5-1"/><path d="M9 10h.01"/><path d="M15 10h.01"/>',
  cloudRain:'<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/>',
  mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  rotate:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  circleCheck:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  shower:'<path d="m4 4 2.5 2.5"/><path d="M13.5 6.5a4.95 4.95 0 0 0-7 7"/><path d="M15 5 5 15"/><path d="M14 17v.01"/><path d="M10 16v.01"/><path d="M13 13v.01"/><path d="M16 10v.01"/><path d="M11 20v.01"/><path d="M17 14v.01"/><path d="M20 11v.01"/>',
  house:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  soup:'<path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"/><path d="M7 21h10"/><path d="M19.5 12 22 6"/><path d="M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62"/><path d="M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62"/><path d="M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62"/>',
  palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
  laugh:'<circle cx="12" cy="12" r="10"/><path d="M18 13a6 6 0 0 1-6 5 6 6 0 0 1-6-5h12Z"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',
  dog:'<path d="M11.25 16.25h1.5L12 17z"/><path d="M16 14v.5"/><path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309"/><path d="M8 14v.5"/><path d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5"/>',
  music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  coffee:'<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  package:'<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/><path d="m7.5 4.27 9 5.15"/>',
  settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  cloudSun:'<path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>',
  hotel:'<path d="M10 22v-6.57"/><path d="M12 11h.01"/><path d="M12 7h.01"/><path d="M14 15.43V22"/><path d="M15 16a5 5 0 0 0-6 0"/><path d="M16 11h.01"/><path d="M16 7h.01"/><path d="M8 11h.01"/><path d="M8 7h.01"/><rect x="4" y="2" width="16" height="20" rx="2"/>',
  utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  stethoscope:'<path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
  paw:'<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/>',
  dumbbell:'<path d="M14.4 14.4 9.6 9.6"/><path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z"/><path d="m21.5 21.5-1.4-1.4"/><path d="M3.9 3.9 2.5 2.5"/><path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z"/>',
  building:'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
  hourglass:'<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
  message:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  circleHelp:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  circleX:'<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  laptop:'<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>',
  pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
  star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
  heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  lifeBuoy:'<circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/><circle cx="12" cy="12" r="4"/>',
  arrowLeft:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  arrowRight:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  footprints:'<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/><path d="M16 17h4"/><path d="M4 13h4"/>',
  bed:'<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
  thermometer:'<path d="M12 9a4 4 0 0 0-2 7.5"/><path d="M12 3v2"/><path d="m6.6 18.4-1.4 1.4"/><path d="M20 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/><path d="M4 13H2"/><path d="M6.34 7.34 4.93 5.93"/>',
  phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  brush:'<path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/>',
  bookOpen:'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  table:'<path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/>',
  scale:'<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  feather:'<path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',
  wave:'<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
  hand:'<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  ear:'<path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/>',
  userPlus:'<path d="M2 21a8 8 0 0 1 13.292-6"/><circle cx="10" cy="8" r="5"/><path d="M19 16v6"/><path d="M22 19h-6"/>',
  gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
  undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',
  messageOff:'<path d="M20.5 14.9A9 9 0 0 0 9.1 3.5"/><path d="m2 2 20 20"/><path d="M5.6 5.6C3 8.3 2.2 12.5 4 16l-2 6 6-2c3.4 1.8 7.6 1.1 10.3-1.7"/>',
  hands:'<path d="M11 12h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14"/><path d="m7 18 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 13 6 6"/>',
  splitV:'<path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/><path d="m15 9 6-6"/>',
  handHeart:'<path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 15 6 6"/><path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z"/>',
  minus:'<path d="M5 12h14"/>',
  squareCheck:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/>',
  square:'<rect width="18" height="18" x="3" y="3" rx="2"/>',
  thought:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M8 12h.01"/><path d="M12 12h.01"/><path d="M16 12h.01"/>',
  wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  award:'<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
  heartHandshake:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"/><path d="m18 15-2-2"/><path d="m15 18-2-2"/>',
  circleDot:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1"/>',
  sprout:'<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
  tree:'<path d="M8 19a4 4 0 0 1-2.24-7.32A3.5 3.5 0 0 1 9 6.03V6a3 3 0 1 1 6 0v.04a3.5 3.5 0 0 1 3.24 5.65A4 4 0 0 1 16 19Z"/><path d="M12 19v3"/>',
  pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
  mountainSnow:'<path d="m8 3 4 8 5-5 5 15H2L8 3z"/><path d="M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19"/>',
  batteryMid:'<rect width="16" height="10" x="2" y="7" rx="2" ry="2"/><line x1="22" x2="22" y1="11" y2="13"/><line x1="6" x2="6" y1="11" y2="13"/><line x1="10" x2="10" y1="11" y2="13"/>',
  batteryFull:'<rect width="16" height="10" x="2" y="7" rx="2" ry="2"/><line x1="22" x2="22" y1="11" y2="13"/><line x1="6" x2="6" y1="11" y2="13"/><line x1="10" x2="10" y1="11" y2="13"/><line x1="14" x2="14" y1="11" y2="13"/>',
  languages:'<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
  person:'<circle cx="12" cy="5" r="1"/><path d="m9 20 3-6 3 6"/><path d="m6 8 6 2 6-2"/><path d="M12 10v4"/>',
  camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  clapper:'<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  droplets:'<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>',
  briefcase:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  shuffle:'<path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/>',
  timer:'<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
  smaller:'<polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" x2="21" y1="10" y2="3"/><line x1="3" x2="10" y1="21" y2="14"/>',
  trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
  sunrise:'<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>',
  rotateCw:'<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
  circlePlus:'<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/>',
  edit:'<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/>',
  layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  /* custom, same line style */
  dots:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
  check2:'<path d="M20 6 9 17l-5-5"/>',
  scorpion:'<path d="M4.5 16a4.5 2.3 0 0 0 9 0 4.5 2.3 0 0 0-9 0"/><path d="M7.4 13.9v4.2M10.4 13.9v4.2"/><path d="M13.5 15.6c3.6-.3 6-2.8 6-6.4 0-2.9-1.9-4.6-4-4.2-1.6.3-2.3 1.9-1.4 3.2"/><path d="m14.1 8.2-.7 1.7"/><path d="M5 14.6 3.3 12"/><path d="M3.3 12c-.9-1.4-.4-3.1 1-3.6M3.3 12c1.2-.8 2.7-.6 3.3.4"/><path d="m6.2 18-1.2 2.5M9 18.3v2.7M11.8 18l1.2 2.5"/>',
  mirror:'<ellipse cx="12" cy="9.5" rx="6" ry="7.5"/><path d="M12 17v4.5M8.5 21.5h7"/><path d="M9.3 6.4a3.6 3.6 0 0 1 2.3-1.9"/>',
  spiral:'<path d="M11 12a1.25 1.25 0 0 1 2.5 0 2.5 2.5 0 0 1-5 0 3.75 3.75 0 0 1 7.5 0 5 5 0 0 1-10 0 6.25 6.25 0 0 1 12.5 0 7.5 7.5 0 0 1-7.5 7.5"/>',
  flag:'<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = ic(el.dataset.icon));

/* ---------- options ---------- */
const ENERGY = [['low','batteryLow','low'],['ok','batteryMid','ok'],['good','batteryFull','good']];
const MOOD = [['flat','minus','Flat'],['anxious','wave','Anxious'],['grieving','cloudRain','Grieving'],['calm','leaf','Calm'],['excited','sparkles','Excited'],['frustrated','zap','Frustrated']];
const CYCLE = [['missing','moon','Missing'],['dreaming','cloud','Dreaming'],['excited','sparkles','Excited'],['reality','mountain','Reality'],['doubting','storm','Doubting'],['steady','anchor','Steady']];
const DAILY = [['sent','mail','sent it anyway'],['no','shield','handled a no'],['back','rotate','came back after a memory'],['done','circleCheck','finished without perfecting'],['dir','compass','kept direction']];
const CARE = [['body','shower','Body'],['home','house','Home'],['food','soup','Food'],['rest','moon','Rest']];
const JOY = [['create','palette','Creating'],['laugh','laugh','Laughing'],['jack','dog','Jack'],['music','music','Music'],['comfort','coffee','Comfort'],['explore','globe','Exploring']];
const ADJUST = [['package','package','package'],['workflow','settings','workflow'],['day','cloudSun','the day']];
const TYPES = [['hotel','hotel','hotel'],['restaurant','utensils','restaurant'],['clinic','stethoscope','clinic'],['vet','paw','vet'],['coach','dumbbell','coach'],['agency','building','agency']];
const RESP = [['waiting','hourglass','waiting'],['interested','sparkles','interested'],['price','message','asked price'],['objection','circleHelp','objection'],['no','circleX','no'],['booked','calendar','booked']];
const MULTI = new Set(['moods','practised','care','enjoyed','adjusted']);
const MANTRAS = [
  'Reassess the package, not the career.',
  "I don't know yet. That's why I'm doing the experiment.",
  'Reassess the workflow, not your potential.',
  'An idea is not an obligation.',
  'Reassess the day, not your life.',
  'Make myself bigger and the task smaller.',
  'My suffering does not need to remain active in order to remain valid.',
  'I can experience disappointment without changing direction.'
];

/* ---------- dates ---------- */
const pad = n => String(n).padStart(2,'0');
const keyOf = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dateOf = k => { const [y,m,d] = k.split('-').map(Number); return new Date(y,m-1,d); };
const addDays = (k,n) => { const d = dateOf(k); d.setDate(d.getDate()+n); return keyOf(d); };
const TODAY = keyOf(new Date());
const START = '2026-12-01';
const REVIEW = '2026-12-15';
const MIN = TODAY < START ? TODAY : START;
const fmt = k => dateOf(k).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'}).replace(/^(\w+)/,'$1 ·').replace(',', '').toUpperCase();

/* ---------- storage ---------- */
const KEY = 'fromhere.v1';
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { S = {}; }
S.days ||= {}; S.outreach ||= []; S.ideas ||= [];
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const day = k => (S.days[k] ||= {});
const logged = k => { const d = S.days[k]; return !!d && Object.keys(d).some(x => { const v = d[x]; return Array.isArray(v) ? v.length : v !== undefined && v !== '' && v !== false && v !== 0; }); };

/* ---------- ui state ---------- */
let tab = (() => { const n = new Date(), d = n.getDay(), h = n.getHours(); return d >= 1 && d <= 5 && h >= 9 && h < 18 ? 'focus' : 'today'; })();
let cur = TODAY;
const $ = s => document.querySelector(s);
const view = $('#view');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function toast(t){
  const el = $('#toast'); el.textContent = t; el.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 1800);
}

/* mantra: one line a day, rotating */
{ const n = Math.round((dateOf(TODAY) - dateOf(START)) / 864e5), L = MANTRAS.length; $('#mantra').textContent = MANTRAS[((n % L) + L) % L]; }

/* tabs */
function renderTabs(){
  $('#tabs').innerHTML = [['focus','target','Focus'],['today','sun','Today'],['practice','sprout','Practice'],['outreach','send','Outreach'],['progress','bars','Progress']]
    .map(([id,i,l]) => `<button class="tile tab" data-tab="${id}" aria-pressed="${tab===id}">${ic(i)}<span>${l}</span></button>`).join('');
}
$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('[data-tab]'); if (!b || b.dataset.tab === tab) return;
  tab = b.dataset.tab; renderTabs(); render(true);
});

/* ---------- tiles ---------- */
const tiles = (k, opts, cls='', icon=false) =>
  opts.map(([v,e,l]) => `<button class="tile ${cls}" data-k="${k}" data-v="${v}" aria-pressed="false">${ic(e)}<span>${l}</span></button>`).join('');

function isOn(d, k, v){
  if (MULTI.has(k)) return (d[k] || []).includes(v);
  if (k === 'stars') return (d.stars || 0) >= +v;
  if (k === 'anchorDone') return !!d.anchorDone;
  return d[k] === v;
}
function sync(){
  const d = day(cur);
  view.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', isOn(d, b.dataset.k, b.dataset.v)));
  const r = view.querySelector('.reveal'); if (r) r.classList.toggle('open', d.startOver === 'yes');
}

/* ---------- TODAY ---------- */
function renderToday(){
  const d = day(cur), it = peopleIntent();
  return `
  <button class="pshort" data-p="open">${ic('sprout')}<span><b>Practice</b><small>${it ? esc(it[2]) : "What's showing up?"}</small></span>${ic('arrowRight')}</button>
  <section class="card">
    <div class="anchor-top">
      <span>${fmt(cur)}</span>
      <span class="nav">
        <button data-step="-1" aria-label="Previous day" ${cur <= MIN ? 'disabled' : ''}>${ic('left')}</button>
        ${cur === TODAY ? ic('sun') : `<button data-step="0" aria-label="Back to today">${ic('sun')}</button>`}
        <button data-step="1" aria-label="Next day" ${cur >= TODAY ? 'disabled' : ''}>${ic('right')}</button>
      </span>
    </div>
    <h2>Today's anchor</h2>
    <input class="field" id="anchor" maxlength="80" placeholder="One concrete thing for today" value="${esc(d.anchor)}" enterkeyhint="done">
    <button class="did" data-k="anchorDone" aria-pressed="false"><span class="dot"></span>I did it.</button>
    <p class="hint"><em>A change in my emotional state does not require a change in my life direction.</em></p>
  </section>

  ${dailyCard()}
  <section class="card"><h2>Energy</h2><div class="row" style="--n:3">${tiles('energy',ENERGY,'big')}</div></section>
  <section class="card"><h2>Mood</h2><div class="row six" style="--n:6">${tiles('moods',MOOD)}</div></section>
  <section class="card"><h2>Where am I right now?</h2><div class="row six" style="--n:6">${tiles('cycle',CYCLE,'',true)}</div>
    <p class="hint">Notice where you are. No stage is a failure.</p></section>

  <div class="optional">optional</div>

  <section class="card"><h2>Daily practice</h2><div class="row practice" style="--n:5">${
    DAILY.map(([v,e,l]) => `<button class="tile${v==='back'?' glow':''}" data-k="practised" data-v="${v}" aria-pressed="false">${ic(e)}<span>${l}</span></button>`).join('')
  }</div></section>

  <section class="card"><h2>Looked after my life</h2><div class="row care" style="--n:4">${
    CARE.map(([v,e,l]) => `<button class="tile" data-k="care" data-v="${v}" aria-pressed="false">${ic(e)}<span>${l}</span><span class="dot"></span></button>`).join('')
  }</div><p class="hint">Something counts. It doesn't have to be everything.</p></section>

  <section class="card"><h2>Something I enjoyed today</h2><div class="row six joy" style="--n:6">${tiles('enjoyed',JOY)}</div></section>

  <section class="card"><h2>Wanted to start over?</h2>
    <div class="yn">
      <button class="tile" data-k="startOver" data-v="yes" aria-pressed="false">Yes</button>
      <button class="tile" data-k="startOver" data-v="no" aria-pressed="false">No</button>
    </div>
    <div class="reveal"><div>
      <p class="label">Adjusted instead</p>
      <div class="row" style="--n:3">${tiles('adjusted',ADJUST)}</div>
    </div></div>
  </section>

  <section class="card"><h2>Enjoyed the work</h2>
    <div class="stars">${[1,2,3,4,5].map(n => `<button class="star" data-k="stars" data-v="${n}" aria-label="${n} star${n>1?'s':''}" aria-pressed="false">${ic('star')}</button>`).join('')}</div>
  </section>

  ${d.note || noteOpen
    ? `<div class="note-wrap"><input class="field" id="note" maxlength="120" placeholder="One line, if you like" value="${esc(d.note)}" enterkeyhint="done"></div>`
    : `<button class="note-btn" id="noteBtn">${ic('pencil')}<span>add a line</span></button>`}

  <section class="card"><h2>${ic('bulb')}Maybe later</h2>
    <div class="ideas">
      ${S.ideas.map((it,i) => `<div class="idea"><input data-idea="${i}" value="${esc(it.t)}" maxlength="90" enterkeyhint="done"><button data-keep="${i}" aria-label="Mark for review" aria-pressed="${!!it.keep}">${ic('bookmark')}</button></div>`).join('')}
      <div class="idea new"><input id="newIdea" placeholder="Park an idea here…" maxlength="90" enterkeyhint="done"><button id="addIdea" aria-label="Add idea">${ic('plus')}</button></div>
    </div>
    <p class="hint center"><em>An idea is not an obligation.</em><br>Review on 15 December</p>
  </section>`;
}
let noteOpen = false;

/* ---------- OUTREACH ---------- */
const optOf = (list, v) => list.find(o => o[0] === v) || ['','dot',''];
function outreachCounts(){
  const o = S.outreach;
  return { sent:o.length, interested:o.filter(x => x.response==='interested' || x.response==='price').length, booked:o.filter(x => x.response==='booked').length };
}
function renderOutreach(){
  const c = outreachCounts();
  const list = [...S.outreach].sort((a,b) => b.at - a.at);
  return `
  <section class="card" style="text-align:center">
    <button class="plus" id="newEntry" aria-label="Add outreach">${ic('plus')}</button>
    <p class="hint center" style="margin-top:8px">Sent a message? Tap +</p>
  </section>
  <section class="card"><div class="nums">
    <div class="num"><b>${c.sent}</b><span>sent</span></div>
    <div class="num"><b>${c.interested}</b><span>interested</span></div>
    <div class="num"><b>${c.booked}</b><span>booked</span></div>
  </div></section>
  <section class="card"><h2>Messages</h2><div class="entries">
    ${list.length ? list.map(x => `<button class="entry" data-entry="${x.id}">
        <span class="e">${ic(optOf(TYPES,x.type)[1])}</span>
        <span class="who"><b>${esc(x.who) || 'Someone'}</b><span>${dateOf(x.date).toLocaleDateString('en-GB',{day:'numeric',month:'short'})} · ${optOf(RESP,x.response)[2] || '—'}</span></span>
        <span class="resp">${ic(optOf(RESP,x.response)[1])}</span></button>`).join('')
      : `<p class="empty">Nothing here yet. That's fine.</p>`}
  </div></section>`;
}

let draft = null;
function openSheet(entry){
  draft = entry ? {...entry} : { id:Date.now().toString(36), who:'', type:'', response:'waiting', date:TODAY, at:Date.now(), isNew:true };
  const sh = $('#sheet');
  sh.innerHTML = `<div class="grab"></div>
    <section class="card"><h2>Who</h2><input class="field" id="who" maxlength="60" placeholder="Name or place" value="${esc(draft.who)}" enterkeyhint="done"></section>
    <section class="card"><h2>Type</h2><div class="row six" style="--n:6">${tiles('type',TYPES)}</div></section>
    <section class="card"><h2>Response</h2><div class="row six" style="--n:6">${tiles('response',RESP)}</div></section>
    <div class="sheet-actions">
      ${draft.isNew ? '' : '<button class="btn ghost" id="delEntry">Delete</button>'}
      <button class="btn" id="saveEntry">${draft.isNew ? 'Add' : 'Save'}</button>
    </div>`;
  syncSheet();
  $('#scrim').hidden = false; sh.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => { $('#scrim').classList.add('show'); sh.classList.add('show'); }));
}
function syncSheet(){
  $('#sheet').querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', draft[b.dataset.k] === b.dataset.v));
}
function closeSheet(){
  const sh = $('#sheet'); $('#scrim').classList.remove('show'); sh.classList.remove('show');
  setTimeout(() => { sh.hidden = true; $('#scrim').hidden = true; }, 420);
}
$('#scrim').addEventListener('click', closeSheet);
$('#sheet').addEventListener('click', e => {
  const t = e.target.closest('[data-k]');
  if (t){ draft[t.dataset.k] = draft[t.dataset.k] === t.dataset.v ? '' : t.dataset.v; syncSheet(); return; }
  if (e.target.closest('#saveEntry')){
    draft.who = $('#who').value.trim();
    const { isNew, ...x } = draft;
    const i = S.outreach.findIndex(o => o.id === x.id);
    if (i >= 0) S.outreach[i] = x; else S.outreach.push(x);
    save(); closeSheet(); render(); toast(isNew ? 'Sent. That counts.' : 'Saved');
    return;
  }
  const del = e.target.closest('#delEntry');
  if (del){
    if (!del.dataset.sure){ del.dataset.sure = 1; del.textContent = 'Sure?'; return; }
    S.outreach = S.outreach.filter(o => o.id !== draft.id); save(); closeSheet(); render();
  }
});

/* ---------- PROGRESS ---------- */
function experimentDays(){ const out = []; for (let k = START; k < REVIEW; k = addDays(k,1)) out.push(k); return out; }
function evidence(){
  let returned = 0, sent = 0, done = 0, dir = 0;
  const perDay = {};
  S.outreach.forEach(o => perDay[o.date] = (perDay[o.date] || 0) + 1);
  const keys = new Set([...Object.keys(S.days), ...Object.keys(perDay)]);
  keys.forEach(k => {
    const d = S.days[k] || {}, p = d.practised || [];
    returned += p.includes('back') ? Math.max(d.returns || 0, 1) : (d.returns || 0);
    sent += Math.max(perDay[k] || 0, p.includes('sent') ? 1 : 0);
    if (p.includes('done')) done++;
    if (p.includes('dir') || d.anchorDone) dir++;
  });
  returned += practiceCounts().returned;
  return { returned, sent, done, dir };
}
function renderProgress(){
  const ev = evidence();
  const days = experimentDays();
  return `
  <section class="card"><h2>Evidence of change</h2>
    <div class="nums two">
      <div class="num">${ic('back')}<b>${ev.returned}</b><span>Times I returned</span></div>
      <div class="num">${ic('send')}<b>${ev.sent}</b><span>Messages sent</span></div>
      <div class="num">${ic('check')}<b>${ev.done}</b><span>Finished imperfectly</span></div>
      <div class="num">${ic('compass')}<b>${ev.dir}</b><span>Days I kept direction</span></div>
    </div>
  </section>
  ${(() => { const c = practiceCounts(); return `<section class="card"><h2>${ic('sprout')}Practice</h2>
    <div class="nums two">
      <div class="num">${ic('shield')}<b>${c.interrupted}</b><span>Reactive responses I interrupted</span></div>
      <div class="num">${ic('users')}<b>${c.people}</b><span>Relationship practices</span></div>
      <div class="num">${ic('scale')}<b>${c.boundary}</b><span>Times I respected a boundary</span></div>
      <div class="num">${ic('circleCheck')}<b>${c.imperfect}</b><span>Times I tolerated imperfection</span></div>
    </div>
    <p class="hint center">More practice can simply mean more noticing.</p></section>`; })()}
  ${areasCard()}
  <section class="card"><h2>1 — 14 December</h2>
    <div class="cal">${days.map(k => {
      const d = S.days[k] || {}, mk = (d.moods || [])[0], m = optOf(MOOD, mk)[1];
      const has = logged(k);
      return `<button class="day${has ? '' : ' off'}${k===TODAY ? ' today' : ''}${(d.moods||[]).length > 1 ? ' many' : ''}" data-goto="${k}" ${k > TODAY ? 'disabled' : ''} aria-label="${k}">${mk ? ic(m) : (has ? '·' : '')}<small>${+k.slice(8)}</small></button>`;
    }).join('')}</div>
    <div class="review">${ic('flag')}<div><b>15 December · review day</b><span>Look back at the dots and the ideas you parked.</span></div></div>
  </section>
  <div class="links"><button id="backup">Back up my data</button><button id="restore">Restore</button></div>`;
}

/* ---------- render ---------- */
function render(animate){
  view.innerHTML = tab === 'focus' ? renderFocus() : tab === 'today' ? renderToday() : tab === 'practice' ? renderPractice() : tab === 'outreach' ? renderOutreach() : renderProgress();
  if (tab === 'today') sync();
  if (tab === 'focus') tick();
  if (animate){ view.classList.remove('enter'); void view.offsetWidth; view.classList.add('enter'); }
}

/* taps */
view.addEventListener('click', e => {
  const t = e.target.closest('[data-k]');
  if (t && tab === 'today'){
    const d = day(cur), k = t.dataset.k, v = t.dataset.v;
    if (MULTI.has(k)){ const a = d[k] ||= []; const i = a.indexOf(v); i >= 0 ? a.splice(i,1) : a.push(v); }
    else if (k === 'stars') d.stars = d.stars === +v ? 0 : +v;
    else if (k === 'anchorDone') d.anchorDone = !d.anchorDone;
    else d[k] = d[k] === v ? undefined : v;
    if (k === 'startOver' && d.startOver !== 'yes') d.adjusted = [];
    save(); sync(); return;
  }
  const st = e.target.closest('[data-step]');
  if (st){ const n = +st.dataset.step; cur = n === 0 ? TODAY : addDays(cur, n); if (cur > TODAY) cur = TODAY; if (cur < MIN) cur = MIN; noteOpen = false; render(true); return; }
  if (e.target.closest('#noteBtn')){ noteOpen = true; render(); $('#note').focus(); return; }
  const keep = e.target.closest('[data-keep]');
  if (keep){ const it = S.ideas[+keep.dataset.keep]; it.keep = !it.keep; keep.setAttribute('aria-pressed', it.keep); save(); return; }
  if (e.target.closest('#addIdea')) return addIdea();
  if (e.target.closest('#newEntry')) return openSheet();
  const en = e.target.closest('[data-entry]');
  if (en) return openSheet(S.outreach.find(o => o.id === en.dataset.entry));
  const go = e.target.closest('[data-goto]');
  if (go){ cur = go.dataset.goto; tab = 'today'; renderTabs(); render(true); window.scrollTo({top:0,behavior:'smooth'}); return; }
  if (e.target.closest('#backup')) return backup();
  if (e.target.closest('#restore')) return restore();
});

/* text fields save as you type; ideas removed when emptied */
view.addEventListener('input', e => {
  if (e.target.id === 'anchor'){ day(cur).anchor = e.target.value; save(); }
  if (e.target.id === 'note'){ day(cur).note = e.target.value; save(); }
  if (e.target.dataset.idea !== undefined){ S.ideas[+e.target.dataset.idea].t = e.target.value; save(); }
});
view.addEventListener('focusout', e => {
  if (e.target.dataset.idea !== undefined && !e.target.value.trim()){ S.ideas.splice(+e.target.dataset.idea,1); save(); render(); }
});
view.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  if (e.target.id === 'newIdea'){ e.preventDefault(); addIdea(); }
  else if (e.target.tagName === 'INPUT') e.target.blur();
});
function addIdea(){
  const el = $('#newIdea'), t = el.value.trim(); if (!t) return el.focus();
  S.ideas.push({ t, at:Date.now() }); save(); render(); toast('Parked. No need to act on it.');
}

/* backup / restore */
async function backup(){
  const txt = JSON.stringify(S);
  try { await navigator.clipboard.writeText(txt); toast('Copied. Paste it into a note to keep it.'); }
  catch { prompt('Copy this and keep it somewhere safe:', txt); }
}
function restore(){
  const txt = prompt('Paste a backup here:'); if (!txt) return;
  try {
    const d = JSON.parse(txt); if (!d || typeof d.days !== 'object') throw 0;
    S = { ...d, days:d.days || {}, outreach:d.outreach || [], ideas:d.ideas || [], focus:d.focus || {}, practice:d.practice || { log:[] } }; save(); toast('Restored'); setTimeout(() => location.reload(), 600);
  } catch { toast("That didn't look like a backup"); }
}

/* ---------- home / more ---------- */
function openMore(){ $('#checkin').hidden = true; $('#waiting').hidden = true; $('#home').hidden = true; $('#more').hidden = false; renderTabs(); render(true); window.scrollTo(0,0); }
function goHome(){ $('#more').hidden = true; $('#home').hidden = false; $('#checkin').hidden = false; $('#waiting').hidden = false; renderCheckin(); renderWaiting(); window.scrollTo(0,0); }
$('#moreBtn').addEventListener('click', openMore);
$('#homeBtn').addEventListener('click', goHome);

/* ---------- spiral ---------- */
const calm = $('#calm');
let breathTimer = null;
$('#spiralBtn').addEventListener('click', () => openSpiral());
function startBreathing(){
  calm.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => calm.classList.add('show')));
  $('#calmBreath').hidden = false; $('#calmSkip').hidden = false;
  breathe();
}
function breathe(){
  const dot = $('#breathDot'), word = $('#breathWord'), count = $('#breathCount');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const steps = []; for (let r = 1; r <= 3; r++) steps.push(['in',4,r],['out',6,r]);
  let i = 0;
  dot.style.transition = 'none'; dot.style.transform = 'scale(.55)';
  const next = () => {
    if (i >= steps.length) return calmDone();
    const [dir, s, r] = steps[i++];
    word.textContent = dir === 'in' ? 'Breathe in' : 'Breathe out';
    count.textContent = `${r} of 3`;
    if (!reduce){ dot.style.transition = `transform ${s}s cubic-bezier(.45,0,.55,1)`; dot.style.transform = dir === 'in' ? 'scale(1)' : 'scale(.55)'; }
    breathTimer = setTimeout(next, s * 1000);
  };
  breathTimer = setTimeout(next, 400);
}
function calmDone(){
  clearTimeout(breathTimer);
  calm.classList.remove('show');
  setTimeout(() => { calm.hidden = true; }, 600);
  if (X){ X.okay = true; go('choose', -1); }
}
$('#calmSkip').addEventListener('click', calmDone);

/* ---------- FOCUS ---------- */
S.focus ||= {};
const F = S.focus;
F.tasks ||= []; F.parked ||= []; F.deadlines ||= [];
let showDump = false, parkOpen = false, listening = null;

const KINDS = {
  website:  { icon:'monitor', label:'WEBSITE',   title:'Finish the website',     sub:'Minimum publishable version',
              steps:['Open the website editor.','Pick the one section that isn’t done.','Change only that section.','Write where I stopped.'] },
  deck:     { icon:'deck',    label:'DECK',      title:'Prepare one client deck', sub:'One reusable version',
              steps:['Open the deck.','Choose the one deck I’d send a hotel.','Fix only what’s wrong on it.','Export it as PDF.'] },
  outreach: { icon:'send',    label:'OUTREACH',  title:'Contact the first hotel', sub:'Test the offer',
              steps:['Pick one hotel.','Open my message.','Change the first line for them.','Send it.'] },
  contract: { icon:'file',    label:'CONTRACTS', title:'Get contracts ready',     sub:'Only when a client says yes',
              steps:['Open the contract template.','Fill in my details.','Save it as a blank.'] },
};
const ORDER = ['deadline','website','deck','outreach','other','contract'];
const NUMS = {one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
const WEEKDAYS = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
const uid = () => Math.random().toString(36).slice(2,9);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const active = () => F.tasks.filter(t => t.status === 'active');
const curTask = () => F.tasks.find(t => t.id === F.cur && t.status === 'active') || active()[0];
const curStepIdx = t => t.steps.findIndex(s => !s.done);
const daysLeft = due => Math.round((dateOf(due) - dateOf(TODAY)) / 864e5);
const clockText = () => { const n = new Date(); return `${n.toLocaleDateString('en-GB',{weekday:'long'}).toUpperCase()} · ${pad(n.getHours())}:${pad(n.getMinutes())}`; };

function deadlineOf(line){
  const l = line.toLowerCase();
  if (!/\b(expire[sd]?|expiring|cancel\w*|ends?|ending|deadline|due|tomorrow|today|tonight)\b|\bin\s+(\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s+days?\b|\bby\s+(mon|tue|wed|thu|fri|sat|sun)/.test(l)) return null;
  let days = 3;
  const m = l.match(/\bin\s+(\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s+days?\b/);
  if (m) days = NUMS[m[1]] ?? +m[1];
  else if (/\btomorrow\b/.test(l)) days = 1;
  else if (/\b(today|tonight)\b/.test(l)) days = 0;
  else { const w = WEEKDAYS.findIndex(d => l.includes(d.slice(0,3)) && new RegExp('\\b' + d.slice(0,3)).test(l)); if (w >= 0) days = ((w - new Date().getDay()) + 7) % 7 || 7; }
  const name = (line.split(/\s+(?:is\s+|will\s+)?(?:expire|expires|expiring|cancel|cancels|cancelling|canceling|ends?|ending|due|deadline|by|in|tomorrow|today)\b/i)[0] || line).trim().replace(/^(my|the)\s+/i,'');
  return { id:uid(), name:cap(name || 'Something'), due:addDays(TODAY, days), asked:false };
}
function kindOf(l){
  l = l.toLowerCase();
  if (/contract/.test(l)) return 'contract';
  if (/\b(web ?site|site|homepage|landing page|webflow)\b/.test(l)) return 'website';
  if (/\b(deck|decks|slides?|presentation|pitch|pdf)\b/.test(l)) return 'deck';
  if (/(outreach|client|hotel|message|e-?mail|\bdm\b|reach out|contact|proposal)/.test(l)) return 'outreach';
  return 'other';
}
function makeTask(kind, line){
  const k = KINDS[kind];
  if (k) return { id:uid(), kind, title:k.title, sub:k.sub, steps:k.steps.map(t => ({t, done:false})), status:'active' };
  const t = cap(line.replace(/[.!]+$/,''));
  return { id:uid(), kind:'other', title:t, sub:'Smallest visible piece', steps:['Open it.','Do the smallest visible piece.','Write where I stopped.'].map(t => ({t, done:false})), status:'active' };
}
function arrange(){
  const rank = t => ORDER.indexOf(t.kind);
  const live = F.tasks.filter(t => t.status === 'active' || t.status === 'parked');
  live.sort((a,b) => (a.kind === 'contract') - (b.kind === 'contract') || rank(a) - rank(b) || a.n - b.n);
  let n = 0;
  live.forEach(t => { if (t.kind === 'contract' && t.pinned !== true) { t.status = 'parked'; return; } t.status = (t.pinned === false || n >= 3) ? 'parked' : (n++, 'active'); });
  F.tasks = [...live, ...F.tasks.filter(t => t.status === 'done')];
  if (!curTask() || curTask().status !== 'active') F.cur = active()[0]?.id;
}
function untangle(text){
  const lines = text.split(/\n|[.;!?]+(?:\s|$)|,\s*|\s+and\s+|\s+also\s+/i).map(s => s.trim()).filter(s => s.length > 1);
  if (!lines.length) return toast('Say or type what’s on your mind first');
  let n = F.tasks.length;
  lines.forEach(line => {
    const dl = deadlineOf(line);
    if (dl){ if (!F.deadlines.some(d => d.name.toLowerCase() === dl.name.toLowerCase())) F.deadlines.push(dl); return; }
    const kind = kindOf(line);
    if (kind !== 'other' && F.tasks.some(t => t.kind === kind && t.status !== 'done')) return;
    const t = makeTask(kind, line); t.n = n++; F.tasks.push(t);
  });
  F.dump = ''; showDump = false;
  arrange(); save(); render(true);
}
function answerDeadline(id, yes){
  const d = F.deadlines.find(x => x.id === id); if (!d) return;
  d.asked = true; d.needed = yes;
  if (yes){
    const t = { id:uid(), kind:'deadline', title:`Use ${d.name} before it ends`, sub:'Only what I need from it', deadline:d.id, n:-1, status:'active',
      steps:[`Open ${d.name}.`, 'Do only what I need from it.', 'Let it end.'].map(t => ({t, done:false})) };
    F.tasks.unshift(t); F.cur = t.id;
  }
  arrange(); save(); render();
}

/* ---- render ---- */
function renderFocus(){
  F.deadlines = F.deadlines.filter(d => daysLeft(d.due) >= 0 && !d.done);
  const ask = active().length && F.deadlines.find(d => !d.asked);
  if (showDump || !F.tasks.some(t => t.status === 'active')) return dumpCard();
  const t = curTask(), i = curStepIdx(t), step = t.steps[i];
  const T = F.timer || {};
  return `
  ${ask ? `<section class="card ask"><p class="clock">${clockText()}</p>
      <h2>Does any of these need ${esc(ask.name)} before it ${daysLeft(ask.due) === 0 ? 'ends today' : `expires in ${daysLeft(ask.due)} day${daysLeft(ask.due) === 1 ? '' : 's'}`}?</h2>
      <div class="yn"><button class="tile" data-f="dlYes" data-id="${ask.id}">Yes</button><button class="tile" data-f="dlNo" data-id="${ask.id}">No</button></div></section>` : ''}

  <section class="card three"><p class="clock">${clockText()}</p>
    <h2>Just these three.</h2>
    ${active().map((x,n) => `<button class="trow${x.id === t.id ? ' on' : ''}" data-f="pick" data-id="${x.id}">
        ${ic(KINDS[x.kind]?.icon || (x.kind === 'deadline' ? 'clock' : 'dot'))}
        <span class="tt"><b>${esc(x.title)}</b><span>${esc(x.sub)}</span></span><span class="tn">0${n+1}</span></button>`).join('')}
    <hr>
    <button class="parked-line" data-f="parked">${ic('archive')}<span>${F.tasks.some(x => x.status === 'parked') || F.parked.length ? 'Everything else is safely parked.' : 'Nothing else to carry right now.'}</span></button>
    ${F.deadlines.map(d => `<div class="pill">${ic('clock')}<span>${esc(d.name)} ${daysLeft(d.due) === 0 ? 'ends today' : `expires in ${daysLeft(d.due)} day${daysLeft(d.due) === 1 ? '' : 's'}`}</span><button data-f="dlDone" data-id="${d.id}" aria-label="Done with it">${ic('x')}</button></div>`).join('')}
  </section>

  <section class="card fcard">
    <p class="clock left">CURRENT FOCUS · ${esc(KINDS[t.kind]?.label || (t.kind === 'deadline' ? t.title.split(' ')[1].toUpperCase() : t.title.split(' ').slice(0,2).join(' ').toUpperCase()))}</p>
    <div class="fbar"><i style="width:${Math.round(100 * t.steps.filter(s => s.done).length / t.steps.length)}%"></i></div>
    <div class="ficon">${ic(KINDS[t.kind]?.icon || (t.kind === 'deadline' ? 'clock' : 'dot'))}</div>
    <p class="fstep">${esc(step.t)}</p>
    <p class="fof">Step ${i+1} of ${t.steps.length} · good enough: ${esc(t.sub.toLowerCase())}</p>
    <button class="big-btn" data-f="done">Done</button>
    <button class="big-btn soft" data-f="smaller">Make it smaller</button>
  </section>

  <section class="tcard${T.start ? ' running' : ''}${T.ended ? ' ended' : ''}">
    <p class="tlabel">${T.mode === 'break' ? 'A SHORT BREAK' : 'ONE THING AT A TIME'}</p>
    <p class="tstep">${T.mode === 'break' ? 'Rest. Water. Jack.' : esc(step.t)}</p>
    <button class="ring" data-f="mins" aria-label="Change length">
      <svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="88" class="track"/><circle cx="100" cy="100" r="88" class="prog" id="ringProg"/></svg>
      <span class="rt"><b id="ringTime">${pad(T.mins || 10)}:00</b><small>${T.mode === 'break' ? 'Then back to this step.' : 'Nothing else right now.'}</small></span>
    </button>
    <div class="tbtns" id="tbtns">${timerButtons()}</div>
    ${parkOpen
      ? `<div class="park"><input id="parkIn" maxlength="90" placeholder="Park the thought here…" enterkeyhint="done"><button data-f="parkAdd" aria-label="Park it">${ic('plus')}</button></div>`
      : `<button class="parkit" data-f="parkOpen">${ic('thought')}Another thought? Park it.</button>`}
  </section>
  <div class="links"><button data-f="again">Empty my head again</button><button data-p="open">Something's showing up? Practice</button></div>`;
}
function timerButtons(){
  const T = F.timer || {};
  if (T.ended && T.mode === 'break') return `<button class="tb main" data-f="start">${ic('play')}Back to it</button><button class="tb" data-f="breakMore">5 more minutes</button>`;
  if (T.ended) return `<div class="four">
      <button class="tb main" data-f="done">Finished</button><button class="tb" data-f="more">Another 10 minutes</button>
      <button class="tb" data-f="smaller">I'm stuck</button><button class="tb" data-f="break">I need a break</button></div>`;
  if (T.start) return `<button class="tb main" data-f="stop">Stop</button><button class="tb" data-f="smaller">I'm stuck</button>`;
  return `<button class="tb main" data-f="start">${ic('play')}Start</button><button class="tb" data-f="smaller">I'm stuck</button>`;
}
function dumpCard(){
  return `<section class="card dump"><p class="clock">${clockText()}</p>
    <h2>What's on your mind?</h2>
    <textarea id="dump" rows="6" placeholder="Finish website.&#10;Finish decks.&#10;Prepare client outreach.&#10;Get contracts ready.&#10;Grokbot expires in three days.">${esc(F.dump || '')}</textarea>
    <button class="mic${listening ? ' on' : ''}" data-f="mic" aria-label="Talk">${ic('mic')}</button>
    <p class="hint center">${listening ? 'Listening… tap again to stop.' : 'Talk. No need to organise.'}</p>
    <button class="big-btn" data-f="untangle">Untangle this for me</button>
    ${F.tasks.some(t => t.status === 'active') ? '<button class="big-btn soft" data-f="cancelDump">Back to my three</button>' : ''}
  </section>
  <div class="links"><button data-p="open">Something's showing up? Practice</button></div>`;
}

/* ---- timer ---- */
const CIRC = 2 * Math.PI * 88;
function remaining(){ const T = F.timer; if (T && T.ended) return 0; return T && T.start ? T.mins * 60 - (Date.now() - T.start) / 1000 : (T?.mins || 10) * 60; }
function startTimer(mins, mode){ F.timer = { mins, mode: mode || 'work', start: Date.now(), ended:false }; save(); render(); }
function tick(){
  clearInterval(tick.h);
  const go = () => {
    if (tab !== 'focus') return clearInterval(tick.h);
    document.querySelectorAll('.clock:not(.left)').forEach(c => c.textContent = clockText());
    const T = F.timer, el = $('#ringTime'), pr = $('#ringProg'); if (!el) return;
    const left = Math.max(0, remaining()), total = (T?.mins || 10) * 60;
    el.textContent = `${pad(Math.floor(Math.ceil(left) / 60))}:${pad(Math.ceil(left) % 60)}`;
    pr.style.strokeDasharray = CIRC; pr.style.strokeDashoffset = CIRC * (1 - left / total);
    if (T && T.start && !T.ended && left <= 0){ T.ended = true; T.start = null; save(); try { navigator.vibrate && navigator.vibrate([200,120,200]); } catch {} render(); }
  };
  go(); tick.h = setInterval(go, 1000);
}

/* ---- actions ---- */
function completeStep(){
  const t = curTask(); if (!t) return;
  const i = curStepIdx(t); t.steps[i].done = true;
  F.timer = null;
  const d = day(TODAY); d.practised ||= [];
  if (t.kind === 'outreach' && /send/i.test(t.steps[i].t) && !d.practised.includes('sent')) d.practised.push('sent');
  if (t.steps.every(s => s.done)){
    t.status = 'done'; t.doneOn = TODAY;
    if (!d.practised.includes('done')) d.practised.push('done');
    if (t.deadline){ const dl = F.deadlines.find(x => x.id === t.deadline); if (dl) dl.done = true; }
    arrange(); save(); render();
    toast(active().length ? `Done. Next: ${curTask().title}` : 'All three done. That counts.');
    if (t.kind === 'outreach'){ tab = 'outreach'; renderTabs(); render(true); openSheet(); }
    return;
  }
  save(); render(); toast(`Done. Next: ${t.steps[i+1].t}`);
}
function openSmaller(){
  const t = curTask(), s = t.steps[curStepIdx(t)].t;
  const ideas = /^open/i.test(s) ? ['Find where it is.','Open it. Nothing else.'] : ['Only open it. Nothing else.','Look at it for 2 minutes.'];
  showSheet(`<div class="grab"></div><section class="card"><h2>Make it smaller</h2>
    <p class="hint" style="margin-top:-4px">Now: ${esc(s)}</p>
    <div class="smaller">${ideas.map(x => `<button class="tile" data-f="useSmall" data-t="${esc(x)}">${esc(x)}</button>`).join('')}</div>
    <input class="field" id="smallIn" maxlength="80" placeholder="Or the first 2 minutes, in my words" enterkeyhint="done" style="margin-top:10px">
    <div class="sheet-actions" style="margin-top:12px"><button class="btn" data-f="useSmallIn">Use this</button></div></section>`);
}
function useSmall(text){
  text = (text || '').trim(); if (!text) return;
  const t = curTask(); t.steps.splice(curStepIdx(t), 0, { t: text.replace(/([^.!?])$/, '$1.'), done:false });
  F.timer = null; save(); closeSheet(); render(); toast('Smaller. Start here.');
}
function openParked(){
  const pt = F.tasks.filter(t => t.status === 'parked');
  showSheet(`<div class="grab"></div><section class="card"><h2>${ic('archive')}Safely parked</h2>
    <div class="ideas">
      ${pt.map(t => `<div class="idea"><input value="${esc(t.title)}" readonly>${active().length < 3 ? `<button data-f="bringBack" data-id="${t.id}" aria-label="Bring back">${ic('plus')}</button>` : ''}</div>`).join('')}
      ${F.parked.map((p,i) => `<div class="idea"><input value="${esc(p.t)}" readonly><button data-f="letGo" data-i="${i}" aria-label="Let it go">${ic('x')}</button></div>`).join('')}
      ${!pt.length && !F.parked.length ? '<p class="empty">Nothing parked.</p>' : ''}
    </div>
    <p class="hint center">${active().length < 3 ? 'Tap + to bring one back.' : 'Finish one of the three to bring one back.'}</p></section>`);
}
function showSheet(html){
  draft = null; const sh = $('#sheet'); sh.innerHTML = html;
  $('#scrim').hidden = false; sh.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => { $('#scrim').classList.add('show'); sh.classList.add('show'); }));
}
function toggleMic(){
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const box = $('#dump');
  if (listening){ listening.stop(); return; }
  if (!SR){ box.focus(); toast('Tap the mic on your keyboard'); return; }
  const r = new SR(); r.lang = navigator.language || 'en-GB'; r.continuous = true; r.interimResults = false;
  r.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal){ const b = $('#dump'); const txt = e.results[i][0].transcript.trim(); b.value = (b.value.trim() ? b.value.trim() + '\n' : '') + cap(txt); F.dump = b.value; save(); } };
  r.onend = () => { listening = null; F.dump = $('#dump')?.value ?? F.dump; render(); };
  r.onerror = () => { listening = null; render(); $('#dump')?.focus(); toast('Tap the mic on your keyboard'); };
  try { r.start(); listening = r; F.dump = box.value; render(); } catch { toast('Tap the mic on your keyboard'); }
}

function onFocusAction(e){
  const b = e.target.closest('[data-f]'); if (!b) return false;
  const f = b.dataset.f, id = b.dataset.id;
  ({
    untangle: () => untangle($('#dump').value),
    cancelDump: () => { F.dump = $('#dump').value; showDump = false; save(); render(true); },
    again: () => { showDump = true; render(true); },
    mic: toggleMic,
    dlYes: () => answerDeadline(id, true),
    dlNo: () => answerDeadline(id, false),
    dlDone: () => { const d = F.deadlines.find(x => x.id === id); if (d) d.done = true; save(); render(); },
    pick: () => { F.cur = id; F.timer = null; save(); render(); },
    parked: openParked,
    done: completeStep,
    smaller: openSmaller,
    useSmall: () => useSmall(b.dataset.t),
    useSmallIn: () => useSmall($('#smallIn').value),
    start: () => startTimer(F.timer && !F.timer.ended && F.timer.mode !== 'break' ? F.timer.mins || 10 : 10, 'work'),
    more: () => startTimer(10, 'work'),
    stop: () => { F.timer = null; save(); render(); },
    break: () => startTimer(5, 'break'),
    breakMore: () => startTimer(5, 'break'),
    mins: () => { if (F.timer?.start) return; F.timer = { mins: (F.timer?.mins || 10) === 10 ? 25 : 10, mode:'work' }; save(); render(); },
    parkOpen: () => { parkOpen = true; render(); $('#parkIn').focus(); },
    parkAdd: () => parkThought(),
    bringBack: () => { const t = F.tasks.find(x => x.id === id); t.pinned = true; t.status = 'active'; t.n = -0.5; arrange(); save(); closeSheet(); render(); },
    letGo: () => { F.parked.splice(+b.dataset.i, 1); save(); openParked(); },
  })[f]?.();
  return true;
}
function parkThought(){
  const el = $('#parkIn'), t = el?.value.trim();
  if (t){ F.parked.push({ t, at:Date.now() }); toast('Parked. Back to the step.'); }
  parkOpen = false; save(); render();
}
view.addEventListener('click', e => { if (tab === 'focus') onFocusAction(e); });
$('#sheet').addEventListener('click', e => { if (!draft) onFocusAction(e); });
view.addEventListener('input', e => { if (e.target.id === 'dump'){ F.dump = e.target.value; save(); } });
view.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'parkIn'){ e.preventDefault(); parkThought(); } });
$('#sheet').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'smallIn'){ e.preventDefault(); useSmall(e.target.value); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden && tab === 'focus') tick(); });


/* ---------- PRACTICE ---------- */
S.practice ||= {}; S.practice.log ||= [];
const PL = S.practice;

/* id, icon, name, what I practise, [notice, allow, practise, return] */
const PATTERNS = [
  ['contempt','scorpion','Contempt','Distance without devaluation.',[
    'I feel the urge to diminish this person.',
    "I don't have to like someone to stop mentally attacking them.",
    'Describe what happened using factual language, without insults or character judgments. Relax my facial expression and posture.',
    'Maintain whatever boundary I need. Return my attention to my own life.']],
  ['superiority','crown','Superiority','Confidence without diminishing others.',[
    "I feel the need to establish that I'm better.",
    "My abilities can exist alongside other people's abilities.",
    "Allow someone to have a strength I don't have. Resist the urge to mentally discredit it.",
    'Do something useful without needing it to be impressive.']],
  ['envy','eye','Envy','Desire without comparison.',[
    'Their success feels like my loss.',
    'I can want what they have without needing them to lose it.',
    'Identify one thing I genuinely desire beneath the comparison. Close the triggering content if necessary.',
    'Choose one small action towards something I value.']],
  ['resentment','flame','Resentment','Leaving injustice unresolved for now.',[
    'I feel the need for this injustice to be resolved.',
    'Moving my attention elsewhere does not mean approving of what happened.',
    'Allow the situation to remain unresolved for now. Stop mentally rehearsing the argument.',
    'I want my attention back.']],
  ['revenge','swords','Revenge','Reclaiming attention without retaliation.',[
    'Part of me wants this person to experience consequences or suffering.',
    'I can experience an urge without feeding it or acting on it.',
    'Do not retaliate, investigate, check their accounts or send a reactive message. Create distance if necessary.',
    'Redirect my attention towards something that benefits my own life.']],
  ['rejection','heartCrack','Rejection','Hurt without hostility.',[
    'I feel unwanted, replaced or unimportant.',
    'I can be hurt without making someone my enemy.',
    'Separate what actually happened from what I assume it means. Delay reactive decisions.',
    'Soothe myself before deciding how to respond.']],
  ['disagreement','speech','Disagreement','Connection without compulsory agreement.',[
    'Their disagreement feels like criticism, rejection or disloyalty.',
    'Connection does not require agreement.',
    'Listen to their perspective without immediately preparing a defence. Allow both perspectives to exist.',
    'Remain respectful while maintaining my own position and boundaries.']],
  ['shame','mirror','Shame','Accountability without self-contempt.',[
    'I am turning a mistake or limitation into a judgment about my entire identity.',
    'I can disappoint myself without abandoning myself.',
    'Name one specific behaviour or decision that could be improved.',
    'Make one constructive adjustment without further self-punishment.']],
  ['wronged','shield','Feeling wronged','Acknowledging harm while reclaiming agency.',[
    'Something feels unfair, and I want it to be acknowledged.',
    'I can acknowledge genuine harm without allowing it to govern every subsequent decision.',
    'Separate what happened, what I cannot control and what remains within my control.',
    'Choose an action that protects or benefits me now.']],
  ['grandiosity','sparkles','Grandiosity','Ambition without conditional self-worth.',[
    'I feel that my life needs to be extraordinary.',
    'My life does not have to be impressive for me to take good care of it.',
    'Do one necessary, ordinary thing without evaluating what it says about my potential.',
    'Continue pursuing meaningful goals without requiring them to establish my worth.']],
  ['rumination','spiral','Rumination','Returning without resolving the past.',[
    'I feel compelled to think through the same situation again.',
    'My suffering does not need to remain active in order to remain valid.',
    'Notice the thought without continuing its story. Feel my feet, relax my shoulders and observe my surroundings.',
    'Resume what I was doing before the thought arrived, or choose something gentler if needed.']],
  ['validation','handshake','Validation','Asking without demanding.',[
    'I want someone else to reassure me, agree with me or confirm my interpretation.',
    'Wanting reassurance is human. Other people also have their own needs and limits.',
    'Ask directly for the kind of support I need. Check whether the other person has capacity.',
    'Allow their answer without interpreting a boundary as abandonment.']],
  ['dependence','users','Dependence','Connection alongside self-regulation.',[
    'I feel as though I need another person to make me feel okay.',
    'My need for companionship is legitimate, and I can also develop ways to support myself.',
    'Choose one source of comfort available to me now. Reach out respectfully if I need connection.',
    'Take one small step towards caring for myself.']],
  ['perfectionism','target','Perfectionism','Completion without exhaustive refinement.',[
    'I feel that something must fully represent my potential before I can finish it.',
    'An imperfect result is information, not a verdict on my abilities.',
    'Define what is necessary for this specific version to be good enough.',
    'Complete, send or publish it when those criteria are met.']],
  ['storming','wind','Life storming','Adjustment without reinvention.',[
    'I feel the urge to reassess or redesign my entire life.',
    'An idea is not an obligation. A change in my emotional state does not require a change in my life direction.',
    'Save the new idea in the existing idea parking lot. Identify whether one smaller adjustment would address the immediate problem.',
    'Reassess the package, not the career.\nReassess the workflow, not my potential.\nReassess the day, not my life.']],
];
const GENERAL = ['general','anchor','Right now','',[
  "Something has been set off. You don't need to name it yet.",
  'You can feel this without acting on it.',
  'Feet on the floor. Let your shoulders drop. Find three things you can see.',
  'I want my attention back.']];
const PAT = id => id === 'general' ? GENERAL : PATTERNS.find(p => p[0] === id);
const STEPS = ['Notice','Allow','Practise','Return'];
const REACTIVE = new Set(['contempt','superiority','envy','resentment','revenge','rejection','disagreement','wronged']);

const REMINDERS = [
  'I want my attention back.',
  'Accountability without self-contempt.',
  'Connection does not require agreement.',
  'I can be hurt without making someone my enemy.',
  'My life does not have to be impressive for me to take good care of it.',
  'An idea is not an obligation.',
  'My suffering does not need to remain active in order to remain valid.',
  'A change in my emotional state does not require a change in my life direction.',
  'I can disappoint myself without abandoning myself.',
  'Make myself bigger and the task smaller.',
  "I don't know yet. That's why I'm doing the experiment.",
  'I can maintain distance without maintaining hatred.',
  "Other people's success does not require my failure.",
  "Psychological integration doesn't require internal unanimity.",
  "I don't have to resolve everything to return to my life.",
  'The memory can return without me returning to the past.',
  "I don't have to make up for the time I've lost before using the time I have.",
  "I can receive criticism without adopting the critic's contempt."
];

const PEOPLE = [
  ['disagree','speech','Let someone disagree with me.'],
  ['boundary','shield','Respect someone’s boundary.'],
  ['askLife','message','Ask about another person’s life.'],
  ['enjoy','gift','Share something enjoyable rather than a grievance.'],
  ['capacity','hand','Ask whether someone has capacity before venting.'],
  ['feedback','ear','Receive feedback without immediately defending myself.'],
  ['recognition','award','Allow someone else to receive recognition.'],
  ['disappoint','heart','Experience disappointment without withdrawing affection as punishment.'],
  ['repair','undo','Repair a mistake without excessive self-criticism.'],
  ['holdBoundary','scale','Maintain a boundary without contempt.'],
  ['misunderstood','messageOff','Allow someone to misunderstand me without compulsively correcting their perception.'],
  ['help','hands','Accept help without expecting the other person to solve everything.'],
  ['together','coffee','Spend time with someone without discussing my problems.'],
  ['unresolved','pause','Allow a disagreement to remain unresolved.'],
  ['needs','users','Notice someone else’s needs alongside my own.'],
];
const BOUNDARY = new Set(['boundary','holdBoundary']);

const SCORPIO = [
  ['Awareness','I recognise that contempt has taken over.'],
  ['Restraint','I experience contempt but don’t express it destructively.'],
  ['Disengagement','I stop supplying it with additional arguments and memories.'],
  ['Flexibility','I can acknowledge another person’s perspective without surrendering my own.'],
  ['Integration','I can experience hurt, ambition, affection and disappointment without needing one emotion to erase the others.'],
];

const COMFORT = [['rest','bed','Rest','rest'],['food','soup','Food','food'],['warmth','coffee','Warmth'],['shower','shower','Shower','body'],
  ['walk','footprints','Walking'],['music','music','Music'],['person','phone','Contact a trusted person'],['jack','dog','Spend time with Jack']];

const GROUND = ['Name five things you can see.','Four things you can feel.','Three things you can hear.','Two things you can smell.','One slow breath.'];
const BODY = ['Feel your feet on the floor.','Let your shoulders drop.','Unclench your jaw. Soften your eyes.'];

const ln = t => esc(t).replace(/\n/g,'<br>');
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---- Practice tab ---- */
function peopleIntent(){ const id = day(TODAY).peopleIntent; return id && PEOPLE.find(p => p[0] === id); }
function renderPractice(){
  const it = peopleIntent();
  return `
  <section class="card pcard">
    <h2 class="ph">What's showing up?</h2>
    <div class="pgrid">${PATTERNS.map(([id,i,n]) => `<button class="tile" data-p="start" data-id="${id}">${ic(i)}<span>${n}</span></button>`).join('')}</div>
    <p class="hint center"><em>Notice without judging.</em></p>
  </section>

  <section class="card remind"><p class="clock">A GENTLE REMINDER</p><p class="rm" id="rm">${esc(REMINDERS[remIdx])}</p></section>

  ${it ? `<section class="card intent"><p class="clock">TODAY WITH PEOPLE</p><button class="prow plain" data-p="people">${ic(it[1])}<span>${esc(it[2])}</span></button></section>` : ''}

  <section class="card plist">
    <button class="prow" data-p="table">${ic('table')}<span>What I'm learning to do</span>${ic('right')}</button>
    <button class="prow" data-p="people">${ic('users')}<span>Practise with people</span>${ic('right')}</button>
    <button class="prow" data-p="scorpio">${ic('scorpion')}<span>Scorpio</span>${ic('right')}</button>
  </section>
  <div class="links"><button data-p="help">Too much right now?</button></div>`;
}

let remIdx = Math.floor(Math.random() * REMINDERS.length);
setInterval(() => {
  const el = document.getElementById('rm'); if (!el || document.hidden) return;
  remIdx = (remIdx + 1) % REMINDERS.length;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches){ el.textContent = REMINDERS[remIdx]; return; }
  el.classList.add('out');
  setTimeout(() => { el.textContent = REMINDERS[remIdx]; el.classList.remove('out'); }, 500);
}, 9000);

/* ---- sheets ---- */
function openTable(){
  showSheet(`<div class="grab"></div><section class="card"><h2>${ic('table')}What I'm learning to do</h2>
    <div class="ptable">
      <div class="pt-head"><span>When I notice…</span><span>I practise…</span></div>
      ${PATTERNS.map(([id,,n,w]) => `<button class="pt-row" data-p="start" data-id="${id}"><b>${n}</b><span>${w}</span></button>`).join('')}
    </div>
    <p class="hint center">Tap a row to practise it.</p></section>`);
}
function openPeople(){
  const d = day(TODAY), done = d.people || [];
  showSheet(`<div class="grab"></div><section class="card"><h2>${ic('users')}Practise with people</h2>
    <p class="hint" style="margin-top:-6px">Small, real moments. None of these are required.</p>
    <div class="people">${PEOPLE.map(([id,i,t]) => `<div class="pp${d.peopleIntent === id ? ' on' : ''}">
        <button class="pp-check" data-p="pcheck" data-id="${id}" role="checkbox" aria-checked="${done.includes(id)}" aria-label="${esc(t)}"><span class="box">${ic('check2')}</span></button>
        <span class="pp-i">${ic(i)}</span><span class="pp-t">${esc(t)}</span>
        <button class="pp-int" data-p="pintent" data-id="${id}" aria-pressed="${d.peopleIntent === id}" aria-label="Make this today's intention">${ic('bookmark')}</button></div>`).join('')}</div>
    <p class="hint center">${ic('bookmark')}<span>Mark one as today's intention, if you like.</span></p>
    <p class="hint center">Only with people who are safe for you.</p></section>`);
}
function openScorpio(){
  showSheet(`<div class="grab"></div><section class="card"><h2>${ic('scorpion')}Scorpio</h2>
    <p class="sc-sub">Reducing its authority, not eliminating it.</p>
    <ol class="scorp">${SCORPIO.map(([t,b],n) => `<li><span class="sc-n">0${n+1}</span><div><b>${t}</b><span>${b}</span></div></li>`).join('')}</ol>
    <p class="hint center"><em>Don't measure growth by whether Scorpio appears. Measure it by what happens next.</em></p></section>`);
}
function openHelp(){
  showSheet(`<div class="grab"></div><section class="card help"><h2>${ic('lifeBuoy')}If it's too much</h2>
    <p>Reach out to someone you trust, now.</p>
    <p>Talk to your therapist or doctor.</p>
    <p>If you might not be safe, call emergency services.</p>
    <a class="btn" href="tel:112">Call 112</a>
    <p class="hint center">112 works across Europe. This app sits alongside your treatment, never instead of it.</p></section>`);
}
$('#sheet').addEventListener('click', e => {
  const b = e.target.closest('[data-p]'); if (!b) return;
  const f = b.dataset.p, id = b.dataset.id;
  if (f === 'start'){ closeSheet(); setTimeout(() => openPx(id), 250); return; }
  const d = day(TODAY);
  if (f === 'pcheck'){ const a = d.people ||= []; const i = a.indexOf(id); i >= 0 ? a.splice(i,1) : a.push(id); save(); b.setAttribute('aria-checked', i < 0); return; }
  if (f === 'pintent'){
    d.peopleIntent = d.peopleIntent === id ? undefined : id; save();
    $('#sheet').querySelectorAll('.pp').forEach(r => { const on = r.querySelector('.pp-int').dataset.id === d.peopleIntent; r.classList.toggle('on', on); r.querySelector('.pp-int').setAttribute('aria-pressed', on); });
    if (d.peopleIntent) toast("Today's intention."); render();
  }
});

/* ---- tab taps ---- */
view.addEventListener('click', e => {
  const b = e.target.closest('[data-p]'); if (!b) return;
  ({
    start: () => openPx(b.dataset.id),
    open: () => { tab = 'practice'; renderTabs(); render(true); window.scrollTo({top:0,behavior:'smooth'}); },
    table: openTable, people: openPeople, scorpio: openScorpio, help: openHelp,
  })[b.dataset.p]?.();
});

/* ---- guided exercise ---- */
const pxEl = $('#px');
let X = null; // { id, step, phase, sub, entry, dir }
function openPx(id, dark=false){
  const entry = { at:Date.now(), date:TODAY, pattern:id, reached:1 };
  PL.log.push(entry); save();
  clearTimeout(closePx.t);
  X = { id, step:0, phase:'steps', sub:0, entry, dir:1, dark };
  pxEl.classList.toggle('dark', dark);
  pxEl.hidden = false; drawPx();
  requestAnimationFrame(() => requestAnimationFrame(() => pxEl.classList.add('show')));
  document.documentElement.classList.add('locked');
}
function openSpiral(){
  clearTimeout(closePx.t);
  X = { id:'general', step:0, phase:'choose', sub:0, entry:null, dir:1, dark:true, okay:false };
  pxEl.classList.add('dark');
  pxEl.hidden = false; drawPx();
  requestAnimationFrame(() => requestAnimationFrame(() => pxEl.classList.add('show')));
  document.documentElement.classList.add('locked');
}
const row = (x, i, t) => `<button data-x="${x}">${ic(i)}<span>${t}</span>${ic('right')}</button>`;
function closePx(){
  pxEl.classList.remove('show'); document.documentElement.classList.remove('locked');
  X = null;
  closePx.t = setTimeout(() => { pxEl.hidden = true; pxEl.innerHTML = ''; }, 450);
  render();
}
const hills = `<svg class="hills" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 46C70 26 130 28 190 42S310 66 400 32V80H0Z"/><path d="M0 64C80 50 160 54 240 66S340 72 400 58V80H0Z"/></svg>`;
function topBar(back=true){
  return `<div class="px-top">${back ? `<button data-x="back" aria-label="Back">${ic('arrowLeft')}</button>` : '<span></span>'}
    <span class="px-brand">plia.</span><button data-x="close" aria-label="Close">${ic('x')}</button></div>`;
}
function drawPx(){
  const [id,icon,name,,txt] = PAT(X.id);
  const sw = `swap${X.dir < 0 ? ' rev' : ''}`;
  let h = '';
  if (X.phase === 'steps'){
    const s = X.step;
    h = `${topBar()}
      <p class="px-title">${name} · ${s+1}/4</p>
      <ol class="px-steps" aria-label="Step ${s+1} of 4">${STEPS.map((l,n) => `<li class="${n < s ? 'done' : n === s ? 'now' : ''}"><i>${n < s ? ic('check2') : ''}</i><span>${l}</span></li>`).join('')}</ol>
      <div class="px-card">
        <div class="${sw}">
          <div class="px-icon">${ic(icon)}</div>
          <p class="px-num">0${s+1}</p>
          <h2 class="px-word">${STEPS[s]}</h2>
          <hr>
          <p class="px-text">${ln(txt[s])}</p>
          ${id === 'storming' && s === 2 ? `<div class="px-park"><input id="pxIdea" maxlength="90" placeholder="Park the idea here…" enterkeyhint="done"><button data-x="idea" aria-label="Park it">${ic('plus')}</button></div>` : ''}
        </div>
      </div>
      <button class="px-go" data-x="next">Continue ${ic('arrowRight')}</button>
`;
  }
  else if (X.phase === 'name'){
    h = `${topBar()}
      <div class="${sw} px-flow">
        <h2 class="px-q">What's showing up?</h2>
        <div class="pgrid">${PATTERNS.map(([pid,pi,pn]) => `<button class="tile" data-x="pick" data-id="${pid}">${ic(pi)}<span>${pn}</span></button>`).join('')}<button class="tile" data-x="pick" data-id="general">${ic('circleHelp')}<span>I can't name it</span></button></div>
        <p class="hint center"><em>Notice without judging.</em></p>
      </div>`;
  }
  else if (X.phase === 'choose'){
    const w = waiting();
    h = `${topBar(false)}
      <div class="${sw} px-flow choose">
        <div class="px-icon">${ic('anchor')}</div>
        <h2 class="px-q">What would help right now?</h2>
        <div class="chooser">
          ${row('calmMenu','wind','Help me calm down')}
          ${row('work','refresh','Help me work through it')}
          ${row('lib','compass','Help me do something else')}
          ${w ? row('resume','play',`Back to ${esc(actOf(w.id)?.name || 'what I was doing')}`) : ''}
        </div>
        ${X.okay ? `<button class="px-go soft okay" data-x="close">I'm okay now</button>` : ''}
      </div>`;
  }
  else if (X.phase === 'calmMenu'){
    h = `${topBar()}
      <div class="${sw} px-flow choose">
        <div class="px-icon">${ic('wind')}</div>
        <h2 class="px-q">What would feel good?</h2>
        <div class="chooser">
          ${row('breathe','wind','Breathe with me')}
          ${row('g2','eye','Ground me')}
          ${row('b2','feather','Relax my body')}
        </div>
        <p class="hint center"><em>All optional. Stop whenever you like.</em></p>
      </div>`;
  }
  else if (X.phase === 'back'){
    const w = waiting();
    h = `${topBar()}
      <div class="${sw} px-flow center">
        <p class="px-done">You came back.<br>That counts.</p>
        ${w ? `<button class="px-go" data-x="resume">${ic('play')}Back to ${esc(actOf(w.id)?.name || 'it')}</button>` : ''}
        <button class="px-go${w ? ' soft' : ''}" data-x="lib">Choose something to do</button>
        <button class="px-go soft" data-x="close">Back to my day</button>
        <button class="px-link" data-x="again">It still feels like too much</button>
      </div>`;
  }
  else if (X.phase === 'help'){
    h = `${topBar()}
      <div class="${sw} px-flow center">
        <div class="px-icon">${ic('lifeBuoy')}</div>
        <p class="px-done">You don't have to do this alone.</p>
        <p class="px-sub">Call or message someone you trust.<br>If you might not be safe, call emergency services.</p>
        <a class="px-go" href="tel:112">Call 112</a>
        <button class="px-go soft" data-x="back">Back</button>
      </div>`;
  }
  else if (X.phase === 'need'){
    const o = X.entry.outcome;
    h = `${topBar()}
      <div class="${sw} px-flow">
        <h2 class="px-q">What do I need now?</h2>
        <div class="need">
          <button data-x="returned" aria-pressed="${o === 'returned'}">${ic('circleCheck')}<span>I returned to my life.</span></button>
          <button data-x="activated" aria-pressed="${o === 'activated'}">${ic('refresh')}<span>Still activated.</span></button>
          <button data-x="comfort" aria-pressed="${o === 'comfort'}">${ic('heart')}<span>I need comfort.</span></button>
        </div>
        <hr class="px-rule">
        <div class="gentle"><p class="g-t">A gentle reminder</p><p class="g-l">${esc(X.rem ||= pick(REMINDERS))}</p>${hills}</div>
      </div>`;
  }
  else if (X.phase === 'activated'){
    h = `${topBar()}
      <div class="${sw} px-flow">
        <h2 class="px-q">Let's soften it.</h2>
        <div class="need">
          <button data-x="ground">${ic('eye')}<span>Ground me.</span></button>
          <button data-x="body">${ic('feather')}<span>Relax my body.</span></button>
          <button data-x="break">${ic('pause')}<span>Take a break.</span></button>
        </div>
        <p class="hint center"><em>Still feeling it is not failing.</em></p>
      </div>`;
  }
  else if (X.phase === 'ground' || X.phase === 'body'){
    const L = X.phase === 'ground' ? GROUND : BODY;
    h = `${topBar()}
      <p class="px-title">${X.phase === 'ground' ? 'Ground' : 'Body'} · ${X.sub+1}/${L.length}</p>
      <div class="px-card short"><div class="${sw}">
        <div class="px-icon">${ic(X.phase === 'ground' ? 'eye' : 'feather')}</div>
        <p class="px-text big">${esc(L[X.sub])}</p></div></div>
      <button class="px-go" data-x="subnext">${X.sub + 1 < L.length ? 'Continue' : 'Done'} ${ic('arrowRight')}</button>`;
  }
  else if (X.phase === 'break'){
    h = `${topBar()}
      <div class="px-card short"><div class="${sw}">
        <div class="px-icon">${ic('pause')}</div>
        <h2 class="px-word">A break</h2><hr>
        <p class="px-text">Step away for a few minutes. Water, air, Jack. Nothing to solve.</p></div></div>
      <button class="px-go" data-x="backNeed">I'm back ${ic('arrowRight')}</button>`;
  }
  else if (X.phase === 'comfort'){
    const got = X.entry.comfort || [];
    h = `${topBar()}
      <div class="${sw} px-flow">
        <h2 class="px-q">What would comfort me?</h2>
        <div class="comfort">${COMFORT.map(([v,i,l]) => `<button class="tile" data-x="cf" data-v="${v}" aria-pressed="${got.includes(v)}">${ic(i)}<span>${l}</span></button>`).join('')}</div>
        <button class="px-go soft" data-x="close">Go gently</button>
      </div>`;
  }
  else if (X.phase === 'done'){
    h = `${topBar(false)}
      <div class="${sw} px-flow center">
        <div class="px-icon">${ic('circleCheck')}</div>
        <p class="px-done">You came back.<br>That counts.</p>
        <button class="px-go" data-x="returnTo">What would I like to return to?</button>
        <button class="px-go soft" data-x="close">Back to my day</button>
      </div>`;
  }
  if (X.dark && X.phase !== 'help') h += `<button class="px-help" data-x="help">${ic('lifeBuoy')}Need a person?</button>`;
  pxEl.innerHTML = `<div class="px-in">${h}</div>`;
  pxEl.scrollTop = 0;
}
function cameBack(){
  const E = X.entry; E.done = true; E.outcome = 'returned';
  const d = day(TODAY); d.returns = (d.returns || 0) + 1; d.practised ||= []; if (!d.practised.includes('back')) d.practised.push('back');
  save(); go('back');
}
function go(phase, dir=1){ X.phase = phase; X.sub = 0; X.dir = dir; drawPx(); }
pxEl.addEventListener('click', e => {
  const b = e.target.closest('[data-x]'); if (!b || !X) return;
  const E = X.entry, x = b.dataset.x;
  ({
    close: closePx,
    next: () => {
      if (X.step < 3){ X.step++; X.dir = 1; E.reached = Math.max(E.reached, X.step + 1); save(); drawPx(); }
      else if (X.dark) cameBack();
      else { E.done = true; save(); go('need'); }
    },
    name: () => go('name'),
    work: () => go('name'),
    calmMenu: () => go('calmMenu'),
    breathe: () => startBreathing(),
    g2: () => go('ground'),
    b2: () => go('body'),
    lib: () => { closePx(); openLibrary(); },
    resume: () => { closePx(); openResume(); },
    pick: () => {
      if (!X.entry){ X.entry = { at:Date.now(), date:TODAY, pattern:b.dataset.id, reached:1 }; PL.log.push(X.entry); }
      X.id = b.dataset.id; X.entry.pattern = X.id; X.step = 0; save(); go('steps');
    },
    help: () => { X.prev = X.phase; go('help'); },
    again: () => go('choose', -1),
    back: () => {
      if (X.phase === 'help') return go(X.prev, -1);
      if (X.dark && (X.phase === 'name' || X.phase === 'calmMenu')) return go('choose', -1);
      if (X.phase === 'name') return go('steps', -1);
      if (X.phase === 'back'){ X.phase = 'steps'; X.step = 3; X.dir = -1; return drawPx(); }
      if (X.dark && (X.phase === 'ground' || X.phase === 'body')) return go('calmMenu', -1);
      if (X.dark && X.phase === 'steps' && X.step === 0) return go('name', -1);
      if (X.phase === 'steps'){ if (X.step === 0) return closePx(); X.step--; X.dir = -1; drawPx(); }
      else if (X.phase === 'need'){ X.phase = 'steps'; X.step = 3; X.dir = -1; drawPx(); }
      else if (['ground','body','break'].includes(X.phase)) go('activated', -1);
      else go('need', -1);
    },
    idea: () => {
      const el = $('#pxIdea'), t = el?.value.trim(); if (!t) return el?.focus();
      S.ideas.push({ t, at:Date.now() }); save(); el.value = ''; el.blur(); toast('Parked. No need to act on it.');
    },
    returned: () => { E.outcome = 'returned'; save(); go('done'); },
    returnTo: () => openNow({ title:'What would I like to return to?' }),
    activated: () => { E.outcome = 'activated'; save(); go('activated'); },
    comfort: () => { E.outcome = 'comfort'; save(); go('comfort'); },
    ground: () => { (E.soothe ||= []).push('ground'); save(); go('ground'); },
    body: () => { (E.soothe ||= []).push('body'); save(); go('body'); },
    break: () => { (E.soothe ||= []).push('break'); save(); go('break'); },
    subnext: () => {
      const L = X.phase === 'ground' ? GROUND : BODY;
      if (X.sub + 1 < L.length){ X.sub++; X.dir = 1; drawPx(); } else if (X.dark){ X.okay = true; go('choose'); } else go('need');
    },
    backNeed: () => go('need'),
    cf: () => {
      const v = b.dataset.v, a = E.comfort ||= [], i = a.indexOf(v), c = COMFORT.find(o => o[0] === v);
      if (i >= 0) a.splice(i,1); else {
        a.push(v);
        if (c[3]){ const d = day(TODAY), care = d.care ||= []; if (!care.includes(c[3])) care.push(c[3]); }
        toast('Go gently.');
      }
      save(); b.setAttribute('aria-pressed', i < 0);
    },
  })[x]?.();
});
pxEl.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'pxIdea'){ e.preventDefault(); pxEl.querySelector('[data-x="idea"]').click(); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && X) closePx(); });

/* ---- progress numbers ---- */
function practiceCounts(){
  let people = 0, boundary = 0, imperfect = 0;
  Object.values(S.days).forEach(d => {
    const p = d.people || []; people += p.length; boundary += p.filter(x => BOUNDARY.has(x)).length;
    if ((d.practised || []).includes('done')) imperfect++;
  });
  const L = PL.log;
  return {
    returned: L.filter(x => x.outcome === 'returned').length,
    interrupted: L.filter(x => x.done && REACTIVE.has(x.pattern)).length,
    people, boundary,
    imperfect: imperfect + L.filter(x => x.done && (x.pattern === 'perfectionism' || x.pattern === 'shame')).length,
  };
}

/* ---------- DAILY PRACTICE ---------- */
const CATS = [['body','Body','person'],['home','Home','house'],['creative','Creative mastery','camera'],['financial','Financial stability','briefcase'],['learning','Learning','bookOpen'],['pleasure','Pleasure & connection','heart']];
const catName = c => (CATS.find(x => x[0] === c) || ['', ''])[1];
/* id, name, icon, area, why, [difficult, regular, good], [small, regular, long] */
const ACTS = [
  ['thai','Thai','languages','learning','Curiosity',[3,10,20],['Practise five words aloud.','Review ten words, then say three sentences aloud.','Do one lesson, then say what you learned out loud.']],
  ['yoga','Yoga & Pilates','person','body','Embodiment',[5,30,45],['Get onto the mat and begin with a gentle stretch.','One gentle class, or your own short flow.','A full class. Stop whenever your body says so.']],
  ['camera','Camera practice','camera','creative','Creative mastery',[5,30,60],['Film one ordinary object from three angles.','Shoot one object using three different compositions.','Go out and film one small story: five shots.']],
  ['workshop','Workshop','clapper','creative','Professional growth',[5,30,60],['Improve one slide.','Improve one section of the workshop.','Rehearse one part out loud and fix what feels clumsy.']],
  ['apartment','Apartment','house','home','Maintenance',[5,15,30],['Clear one surface.','Tidy one room, only the visible things.','One proper job: kitchen, bathroom or laundry.']],
  ['care','Personal care','droplets','body','Self-respect',[5,15,30],['Wash your face and put on something comfortable.','Shower and get properly dressed.','A slow shower, skincare, hair or nails.']],
  ['income','Income & offers','briefcase','financial','Financial stability',[10,30,60],['Write the first line of one message to a potential client.','Send one outreach message, or improve one offer.','Send two outreach messages, or finish one offer.']],
  ['reading','Reading','bookOpen','learning','Attention',['2 pages',10,30],['Read two pages.','Read for ten minutes, phone in another room.','Read one chapter.']],
  ['walk','Walking','footprints','body','Air',[5,20,40],['Put on your shoes and step outside.','Walk around the block, no podcast.','A long walk somewhere you like.']],
  ['jack','Time with Jack','dog','pleasure','Companionship',[5,15,30],['Sit with Jack for a few minutes.','Play with Jack, or take him out.','A proper walk or game with Jack.']],
  ['food','Preparing food','soup','home','Nourishment',[5,20,40],['Make a cup of tea or a small snack.','Make a simple meal.','Cook something you enjoy.']],
  ['music','Music','music','pleasure','Pleasure',[5,15,30],['Play one song you love and only listen.','Listen to music, nothing else.','Play an album from start to finish.']],
  ['create','Creative exploration','palette','creative','Play',[5,20,45],['Make one small thing: a sketch, a photo, a line.','Play with an idea that has no goal.','Make something just for you.']],
  ['connect','Connecting with someone','message','pleasure','Connection',[5,15,30],['Send one warm message to someone safe.','Call someone you like.','Meet someone, or have a long call.']],
  ['rest','Intentional rest','bed','pleasure','Rest',[5,15,30],['Lie down. Phone in another room. Breathe.','Rest with your eyes closed, no screens.','A proper nap or quiet time, no screens.']],
];
const DREM = [
  'Practise living, not performing.',
  'I want my attention back.',
  'Something counts.',
  'Rest is part of my life, too.',
  "I don't need to resolve the past before participating in the present.",
  'My life does not have to be impressive for me to take good care of it.',
  'Make myself bigger and the task smaller.'
];
const FRESH_LINE = "I don't have to make up for the time I've lost before using the time I have.";
const RETURN_CATS = { work:['financial','creative'], body:['body'], home:['home'], life:['pleasure'] };

S.daily ||= {}; const DP = S.daily;
DP.acts ||= ACTS.map(([id,name,icon,cat,sub,dur,steps]) => ({ id, name, icon, cat, sub, dur, steps, on:true }));
DP.log ||= []; DP.days ||= {};

const CAPS = [['difficult','Difficult day'],['regular','Regular day'],['good','Good day']];
const capOf = () => DP.days[TODAY]?.cap || ({ low:'difficult', ok:'regular', good:'good' })[day(TODAY).energy] || 'regular';
const capI = c => ({ difficult:0, regular:1, good:2 })[c] ?? 1;
const actOf = id => DP.acts.find(a => a.id === id);
const onActs = () => DP.acts.filter(a => a.on);
const lab = v => typeof v === 'number' ? `${v} min` : String(v);
const minsOf = v => typeof v === 'number' ? v : 5;
const doneToday = id => DP.log.some(x => x.date === TODAY && x.id === id && x.done);
const rnd = a => a[Math.floor(Math.random() * a.length)];

function pools(){
  const A = onActs().filter(a => !a.rare), g = new Date().getDay(), weekday = g >= 1 && g <= 5;
  let p0 = A.filter(a => a.cat === 'financial'); if (!weekday || !p0.length) p0 = A.filter(a => a.cat === 'learning');
  return [p0, A.filter(a => ['body','home','creative','learning'].includes(a.cat)), A.filter(a => a.cat === 'pleasure')];
}
function pickFrom(pool, ex = []){
  const ok = pool.filter(a => !ex.includes(a.id)), fresh = ok.filter(a => !doneToday(a.id)), L = fresh.length ? fresh : ok;
  return L.length ? rnd(L).id : null;
}
function fresh3(){ const out = []; pools().forEach(p => { const id = pickFrom(p, out); if (id) out.push(id); }); return out; }
function three(){
  const t = DP.days[TODAY] ||= {};
  if (!t.three || !t.three.length || t.three.some(id => !actOf(id)?.on || actOf(id).rare)){ t.three = fresh3(); save(); }
  return t.three;
}

/* ---- Today card ---- */
function dailyCard(){
  if (cur !== TODAY) return '';
  const cap = capOf(), ci = capI(cap), ids = three();
  const n = Math.round((dateOf(TODAY) - dateOf(START)) / 864e5);
  return `<section class="card daily">
    <h2 class="dh">A little every day.</h2>
    <p class="dsub">Build a life I want to participate in.</p>
    <div class="caps" role="group" aria-label="How much do I have today?">${CAPS.map(([v,l]) => `<button data-d="cap" data-v="${v}" aria-pressed="${v === cap}">${l}</button>`).join('')}</div>
    <div class="dtiles">${ids.map((id,i) => { const a = actOf(id), done = doneToday(id); return `<div class="dtile${done ? ' done' : ''}">
        <button class="dt-main" data-d="open" data-id="${id}">
          <span class="dt-top">${ic(a.icon)}<small>${done ? ic('check2') : esc(lab(a.dur[ci]))}</small></span>
          <b>${esc(a.name)}</b><span class="dt-sub">${esc(a.anchor || a.sub || catName(a.cat))}</span></button>
        <button class="dt-rot" data-d="rot" data-i="${i}" aria-label="Something else instead">${ic('shuffle')}</button></div>`; }).join('')}</div>
    <button class="dfresh" data-d="fresh">${ic('sunrise')}<span>Start from here.</span></button>
    <p class="dfoot"><em>${esc(DREM[((n % DREM.length) + DREM.length) % DREM.length])}</em><button data-d="lib">All practices</button></p>
  </section>`;
}


/* invitations: help her want to begin, not tell her what to do */
const INVITES = {
  care:     ['PERSONAL CARE', "Let's take a shower.", 'Warm water, freshly washed hair, clean clothes. Imagine how much more comfortable you might feel afterwards.', "We'll take it from there.", "Let's do that"],
  camera:   ['CREATIVE PRACTICE', "Let's play with the camera.", 'Pick an ordinary object and see if you can make it look cinematic.', 'Nothing to publish. Nobody to impress.', "Let's try it"],
  yoga:     ['BODY', "Let's get onto the mat.", 'Put on something comfortable and get onto the mat. Give your body some attention after spending so much time in your head.', '', "Let's try it"],
  apartment:['HOME', "Let's make one corner lovely.", "Let's make one little corner of your apartment feel lovely again.", 'Just one surface.', "Let's do that"],
  thai:     ['LEARNING', "Let's learn something new.", "Something completely unrelated to everything that's been weighing on you. Five new words.", 'See what you remember.', "Let's try it"],
  workshop: ['CREATIVE PRACTICE', "Let's experiment a little.", "Open the workshop and find one thing you're curious about making better. Experiment with it.", '', "Let's try it"],
  reading:  ['READING', "Let's get lost in a story.", "Make yourself comfortable and get lost in somebody else's story for a little while.", '', "Let's do that"],
  income:   ['CLIENT WORK', "Let's give it a chance.", "Let's give one potential opportunity a chance to exist. Work on one offer without needing to know where it will lead.", '', "Let's try it"],
  food:     ['COOKING', "Let's make something good.", 'Put on some music and make yourself something you would genuinely enjoy eating.', '', "Let's do that"],
  walk:     ['OUTSIDE', "Let's get some air.", 'Shoes on, out the door. Notice the light and the street.', 'See where you end up.', "Let's do that"],
  jack:     ['JACK', "Let's go find Jack.", 'A few minutes of his full attention, and yours.', "That's all.", "Let's do that"],
  music:    ['MUSIC', "Let's play something you love.", 'One song, properly. Nothing else on.', 'See what it brings back.', "Let's do that"],
  create:   ['CREATIVE PLAY', "Let's make something just for you.", 'A sketch, a photo, a few lines.', 'Nobody needs to see it.', "Let's try it"],
  connect:  ['CONNECTION', "Let's reach someone.", 'Send a warm message to someone safe, or call someone you like.', 'Just say hi.', "Let's do that"],
  files:    ['FILES', "Let's clear a little space.", '', 'Small, satisfying, done.', "Let's do that"],
  rest:     ['REST', "Let's rest properly.", 'Somewhere comfortable, phone in another room, for a set time.', "Then we'll see.", "Let's do that"],
};
const inviteOf = a => INVITES[a.id] || [catName(a.cat).toUpperCase(), `Let's do a little ${a.name.toLowerCase()}.`, 'Just this little part.', 'See what happens.', "Let's try it"];

/* three versions of every activity: not much / a little / quite a bit
   id: [direction, [titles], [minutes], [how I begin], [intros], name?, icon?, heading for "not much"?] */
const LEVELS = {
  camera:   ['work', ['Explore one setting','Practise a technique','Shoot a sequence'], [5,30,60],
    ['Pick one setting and see what it does.','Pick one technique and try it five ways.','Plan five shots and shoot them.'],
    ['Pick up your camera. Find something in the room that catches your eye. Try capturing it in three different ways.',
     'Choose one technique, a slow pan, shallow focus, a reveal, and play with it on something ordinary.',
     'Go out and shoot a little sequence: something wide, a detail, a movement, an ending.'], null, null, 'Get curious again.'],
  workshop: ['work', ['Tidy one slide','Improve one section','Develop a module'], [10,30,60],
    ['Open the workshop and pick one slide.','Pick one section and make it clearer.','Outline one new module.'],
    ["Open the workshop and find one slide you'd like to look nicer. Just that one.",
     "Find one section you're curious about making better. Experiment with it.",
     'Give one new module a shape: what people learn, what they try, what they take home.']],
  income:   ['work', ['Organise contacts','Send one message','Prepare an offer'], [10,30,60],
    ['Open your list of places to write to.','Write one message to one place.','Outline one offer, start to price.'],
    ['Put a few names in order. Who would you love to work with?',
     "Let's give one potential opportunity a chance to exist. One message, one place.",
     'Work on one offer without needing to know where it will lead.']],
  files:    ['work', ['Sort a few files','Clear one folder','Tidy the whole desktop'], [5,15,30],
    ['Open Downloads and sort five files.','Pick one folder and clear it.','Clear the desktop into folders.'],
    ['Open your downloads and give five files a proper home. Small, satisfying, done.',
     'Pick one messy folder and make it calm again.',
     'Clear the whole desktop. Everything gets a place.'], 'Sort files', 'folder'],
  apartment:['life', ['Clear one surface','Tidy one room','Deep clean'], [5,15,30],
    ['Clear one surface.','Tidy one room, only what you can see.','Choose one deep job: kitchen, bathroom or floors.'],
    ["Let's make one little corner of your apartment feel lovely again. Just one surface.",
     'Put some music on and give one room its calm back.',
     'Pick one proper job and enjoy how it looks afterwards.']],
  care:     ['life', ['Wash face','Shower','Full care routine'], [5,15,30],
    ['Wash your face with warm water.','Get into the shower.','Shower, then skin, hair or nails.'],
    ['Warm water on your face, a soft towel, something comfortable to put on.',
     'Warm water, freshly washed hair, clean clothes. Imagine how much more comfortable you might feel afterwards.',
     'A slow shower, then skin, hair, nails. Take your time with yourself.']],
  yoga:     ['life', ['Gentle stretching','15-minute Pilates','Full workout'], [5,15,45],
    ['Get onto the mat and stretch gently.','Put on a 15-minute Pilates class.','Do a full workout.'],
    ['Put on something comfortable and get onto the mat. Give your body some attention after spending so much time in your head.',
     'Fifteen minutes of Pilates. Your body leads, your head can rest.',
     'A full workout. Feel strong for a while.'], 'Movement'],
  food:     ['life', ['Tea or a snack','A simple meal','Cook something you love'], [5,20,40],
    ['Put the kettle on.','Make a simple meal.','Cook something you love.'],
    ['Put the kettle on. Something warm in your hands.',
     'Make yourself a simple, proper meal, and sit down to eat it.',
     'Put on some music and make yourself something you would genuinely enjoy eating.']],
  walk:     ['life', ['Round the block','A proper walk','A long walk'], [5,20,40],
    ['Shoes on, out the door.','Walk somewhere you like.','Take a long walk, no podcast.'],
    ['Shoes on, out the door, round the block. Notice the air.',
     'Walk somewhere you like. Notice the light and the street.',
     'A long walk with no plan. See where you end up.']],
  rest:     ['life', ['Close your eyes','Rest without screens','A proper nap'], [5,15,30],
    ['Sit somewhere comfortable and close your eyes.','Rest somewhere quiet, phone in another room.','Lie down for a proper nap, alarm set.'],
    ['Somewhere comfortable, eyes closed, a few slow breaths.',
     'Phone in another room, somewhere soft, for a set time.',
     'A proper nap, alarm set, so you wake up to something.']],
  thai:     ['personal', ['Review five words','One lesson','Conversation practice'], [3,10,20],
    ['Open the app and say five words aloud.','Do one lesson.','Practise a conversation out loud.'],
    ["Something completely unrelated to everything that's been weighing on you. Five words. See what you remember.",
     'One lesson. Say everything out loud.',
     'Have a little conversation: with an app, a recording or yourself.']],
  reading:  ['personal', ['Two pages','Ten minutes','A chapter'], ['2 pages',10,30],
    ['Read two pages.','Read for ten minutes, phone away.','Read one chapter.'],
    ["Two pages of somebody else's story. That's all.",
     "Make yourself comfortable and get lost in somebody else's story for a little while.",
     'A whole chapter. Somewhere cosy, phone in another room.']],
  jack:     ['personal', ['A cuddle','Play or a short walk','A real adventure'], [5,15,30],
    ['Call Jack over.','Play with Jack or take him out.','Take Jack somewhere new.'],
    ['A few minutes of his full attention, and yours.',
     "A game or a short walk. He'll make it fun.",
     'Somewhere new for both of you. Watch him explore.']],
  music:    ['personal', ['One song','An album side','Play or make music'], [5,15,30],
    ['Play one song you love.','Put on an album and only listen.','Play or make some music.'],
    ['One song you love, properly. Nothing else on.',
     'Half an album, start to finish. See what it brings back.',
     'Play something, make something, sing along. Badly is fine.']],
  create:   ['personal', ['One tiny sketch','Play with an idea','Make something for you'], [5,20,45],
    ['Put a pen and paper on the table.','Play with one idea, no goal.','Make something just for you.'],
    ['A sketch, a photo, a few lines. Nobody needs to see it.',
     'Take one idea and play with it. No goal, no audience.',
     'Make something just for you, for the joy of it.']],
  connect:  ['personal', ['One warm message','A call','Meet someone'], [5,15,30],
    ['Send one warm message to someone safe.','Call someone you like.','Make a plan to meet someone.'],
    ['A warm message to someone safe. Just say hi.',
     'Call someone you like. Ask how they are.',
     'Meet someone in person. Coffee, a walk, anything.']],
};
const DIR_OF_CAT = { financial:'work', creative:'work', body:'life', home:'life', learning:'personal', pleasure:'personal' };
const CAT_OF_DIR = { work:'creative', life:'home', personal:'pleasure' };
DP.dirs ||= [
  { id:'work', name:'Work', line:'Make something, move something forward.', icon:'briefcase' },
  { id:'life', name:'Life', line:'Look after yourself and your surroundings.', icon:'house' },
  { id:'personal', name:'Personal', line:'Explore, learn or enjoy something.', icon:'bookOpen' },
];
const dirOf = id => DP.dirs.find(d => d.id === id);
const ENERGY_LV = [
  ['Not much', 'Something easy to get me moving.', 'batteryLow', 'Something easy.', 'LOW ENERGY'],
  ['A little', 'I could do something manageable.', 'batteryMid', 'Something manageable.', 'MEDIUM ENERGY'],
  ['Quite a bit', "I'm ready to get into something.", 'batteryFull', 'Something to get into.', 'HIGH ENERGY'],
];
/* update saved activities: new versions only where she hasn't changed anything */
{
  const OLD = Object.fromEntries(ACTS.map(x => [x[0], x]));
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  if (!DP.acts.some(a => a.id === 'files')) DP.acts.push({ id:'files', name:'Sort files', icon:'folder', cat:'creative', sub:'A clear desk', dur:[5,15,30], steps:['','',''], on:true, fresh:true });
  DP.acts.forEach(a => {
    const L = LEVELS[a.id];
    if (!L){ a.dir ||= DIR_OF_CAT[a.cat] || 'personal'; a.titles ||= a.steps.map(s => s.replace(/\.$/, '')); a.intros ||= ['','','']; return; }
    if (a.titles) return;
    const [dir, titles, dur, steps, intros, name, icon] = L, o = OLD[a.id];
    a.dir = dir; a.titles = titles; a.intros = intros;
    if (!a.adj && (a.fresh || (o && same(a.dur, o[5])))) a.dur = dur;
    if (!a.adj && (a.fresh || (o && same(a.steps, o[6])))) a.steps = steps;
    if (name && (a.fresh || (o && a.name === o[1]))) a.name = name;
    if (icon) a.icon = icon;
    delete a.fresh;
  });
  save();
}
const headOf = (a, lv) => (lv === 0 && LEVELS[a.id]?.[7]) || inviteOf(a)[1];
const asideOf = (a, lv) => a.id === 'camera' && lv === 0 ? 'Nothing to publish. Nothing to prove. Just explore.' : inviteOf(a)[3];
const introOf = (a, lv) => a.intros?.[lv] || (lv === 1 && INVITES[a.id]?.[2]) || 'Just this little part. See what happens.';
function matchesFor(dir, lv){
  const A = onActs().filter(a => (a.dir || DIR_OF_CAT[a.cat]) === dir);
  return [...A.filter(a => !doneToday(a.id) && !a.rare), ...A.filter(a => !doneToday(a.id) && a.rare), ...A.filter(a => doneToday(a.id))];
}

/* a task she left on purpose stays waiting, with its time */
const waiting = () => DP.timer && DP.timer.away && DP.timer.mode === 'work' && !DP.timer.ended ? DP.timer : null;
function renderWaiting(){
  const el = $('#waiting'); if (!el) return;
  const w = waiting(), a = w && actOf(w.id);
  el.innerHTML = a ? `<div class="wait-card">${ic(a.icon)}<span><b>${esc(a.name)} is waiting</b><small>${mmss(dpLeft())} left</small></span>
      <button class="wait-go" data-w="resume">Back to it</button><button class="wait-x" data-w="drop">Let it go</button></div>` : '';
}
$('#waiting').addEventListener('click', e => {
  const b = e.target.closest('[data-w]'); if (!b) return;
  if (b.dataset.w === 'resume') return openResume();
  const T = DP.timer; signal(T.id); const en = logEntry(); if (en && !en.done) DP.log.splice(DP.log.indexOf(en), 1);
  DP.timer = null; save(); renderWaiting(); renderCheckin();
});
function openResume(){
  const T = waiting(); if (!T) return openLibrary();
  if (X) closePx();
  N = { mode:'now', id:T.id, resume:true, small:true, tiny:false, seen:[T.id] };
  if (dpEl.hidden) showDp(); else drawDp();
}
function openLibrary(){
  if (X) closePx();
  N = { mode:'dir' };
  if (dpEl.hidden) showDp(); else drawDp();
}
function baseN(id, o = {}){
  const a = actOf(id);
  return { mode:'now', id, lv: o.lv ?? capI(capOf()), tiny:false, mins:null, line:o.line || '', from:o.from || '', back:o.back || null, seen:[id, ...(o.seen || [])] };
}

/* ---- "What can I do now?" ---- */
const dpEl = $('#dp');
let N = null; // { mode, id, chip, tiny, title, line, seen }
const levelOf = chip => chip >= 30 ? 2 : chip >= 10 ? 1 : 0;
const chipFromCap = () => [5,10,30][capI(capOf())];
const curLv = () => actOf(N.id)?.start ? 0 : (N.lv ?? 1);
const dpTop = back => `<div class="px-top">${back ? `<button data-n="back" aria-label="Back">${ic('arrowLeft')}</button>` : '<span></span>'}<span class="px-brand">plia.</span><button data-n="close" aria-label="Close">${ic('x')}</button></div>`;
function sessionOf(){
  const a = actOf(N.id), lv = curLv();
  if (N.resume){ const T = DP.timer; return { mins: Math.max(1, Math.ceil(dpLeft() / 60)), text: withRoutine(a, a.steps[0]), left: dpLeft() }; }
  const def = N.tiny ? 2 : minsOf(a.dur[lv]);
  const text = N.tiny ? 'Just begin. Two minutes, then decide.' : (a.steps[lv] || a.steps[0]);
  return { mins: N.mins ?? def, text: withRoutine(a, text) };
}
const withRoutine = (a, t) => a.anchor ? `${a.anchor}: ${t.charAt(0).toLowerCase()}${t.slice(1)}` : t;
function suggest(cats, ex = []){
  const pool = onActs().filter(a => (!cats || cats.includes(a.cat)) && (!a.rare || Math.random() < .25));
  return pickFrom(pool.length ? pool : onActs(), ex) || pickFrom(onActs());
}
function openNow(o = {}){
  if (X) closePx();
  const ids = three();
  const id = o.id || (o.cats ? suggest(o.cats) : o.any ? suggest() : ids.find(i => !doneToday(i)) || suggest());
  if (!id) return toast('Switch on one practice first.');
  N = baseN(id, o);
  showDp();
}
function showDp(){
  dpEl.hidden = false; drawDp(); clearTimeout(closeDp.t);
  requestAnimationFrame(() => requestAnimationFrame(() => dpEl.classList.add('show')));
  document.documentElement.classList.add('locked');
}
function closeDp(){
  dpEl.classList.remove('show'); document.documentElement.classList.remove('locked'); N = null;
  closeDp.t = setTimeout(() => { dpEl.hidden = true; dpEl.innerHTML = ''; dpEl.classList.remove('dark'); }, 450);
  render(); renderCheckin(); renderWaiting();
}
const mmss = s => { s = Math.max(0, Math.ceil(s)); return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`; };
function drawDp(){
  const T = DP.timer;
  dpEl.classList.toggle('dark', ['timer','end','now'].includes(N.mode));
  let h;
  if (N.mode === 'check') h = drawCheck();
  else if (N.mode === 'dir'){
    const w = waiting();
    h = `${dpTop(false)}
      <h2 class="lib-h">Let's do something else.</h2>
      <div class="rows3">${DP.dirs.map(d => `<button data-n="dir" data-v="${d.id}">${ic(d.icon)}<span><b>${esc(d.name)}</b><small>${esc(d.line)}</small></span>${ic('right')}</button>`).join('')}</div>
      <div class="sec-links">
        <button data-n="random">${ic('shuffle')}Pick something for me</button>
        ${w ? `<button data-n="resume">${ic('play')}Back to ${esc(actOf(w.id)?.name || 'it')} · ${mmss(dpLeft())} left</button>` : ''}
      </div>`;
  }
  else if (N.mode === 'energy'){
    h = `${dpTop(true)}
      <h2 class="lib-h">How much have you got in you?</h2>
      <div class="rows3">${ENERGY_LV.map(([t,l,i],k) => `<button data-n="lv" data-v="${k}">${ic(i)}<span><b>${t}</b><small>${l}</small></span></button>`).join('')}</div>`;
  }
  else if (N.mode === 'match'){
    const L = matchesFor(N.dir, N.lv), n = L.length, start = n ? (N.page * 3) % n : 0;
    const items = n <= 3 ? L : [0,1,2].map(k => L[(start + k) % n]);
    h = `${dpTop(true)}
      <p class="m-kick">${esc((dirOf(N.dir)?.name || '').toUpperCase())} · ${ENERGY_LV[N.lv][4]}</p>
      <h2 class="lib-h">${ENERGY_LV[N.lv][3]}</h2>
      <div class="rows3">${items.map(a => `<button data-n="pickAct" data-id="${a.id}">${ic(a.icon)}<span><b>${esc(a.titles?.[N.lv] || a.name)}</b><small>${esc(lab(a.dur[N.lv]))}</small></span>${ic('right')}</button>`).join('')}</div>
      ${n > 3 ? `<button class="m-more" data-n="more">${ic('refresh')}Something else</button>` : ''}
      ${!n ? '<p class="hint center">Nothing here yet. You can add one in All practices, behind ···.</p>' : ''}`;
  }
  else if (N.mode === 'now'){
    const a = actOf(N.id), ses = sessionOf(), lv = curLv(), aside = asideOf(a, lv);
    h = `${dpTop(['match','random'].includes(N.from) || N.resume)}
      ${N.line ? `<p class="dp-line"><em>${esc(N.line)}</em></p>` : ''}
      <div class="inv2"><div class="swap">
        <div class="px-icon">${ic(a.icon)}</div>
        <p class="inv-kick">${esc(N.resume ? a.name : N.tiny ? 'Just begin' : (a.titles?.[lv] || a.name))}</p>
        <h2 class="inv-h">${N.resume ? "Let's get back to it." : N.tiny ? 'Just this little part.' : esc(headOf(a, lv))}</h2>
        <p class="inv-t">${esc(N.resume ? ses.text : N.tiny ? 'Just begin. Two minutes, then decide.' : introOf(a, lv))}</p>
        ${!N.tiny && !N.resume && aside ? `<p class="inv-a"><em>${esc(aside)}</em></p>` : ''}
        ${a.enjoy ? `<p class="inv-e"><em>What you enjoy about it: ${esc(a.enjoy)}</em></p>` : ''}
      </div></div>
      ${N.resume
        ? `<button class="px-go" data-n="back2it">${ic('play')}Back to it · ${mmss(ses.left)} left</button>`
        : `<div class="inv-mins"><button data-n="minus" aria-label="Less time">${ic('minus')}</button><span>${ses.mins} min</span><button data-n="plus" aria-label="More time">${ic('plus')}</button></div>
           <button class="px-go" data-n="start">Start · ${ses.mins} min</button>
           <div class="inv-links"><button data-n="smaller" ${N.tiny ? 'disabled' : ''}>Make it easier</button><span aria-hidden="true">·</span><button data-n="else">Something else</button></div>
           <button class="px-link" data-n="notimer">No timer, I'll just start</button>
           <button class="px-link quiet" data-n="notworking">This one isn't working for me</button>`}`;
  } else {
    const a = actOf(T.id) || { name:'Practice', icon:'timer' }, brk = T.mode === 'break';
    const over = N.mode === 'end';
    h = `<div class="px-top"><span></span><span class="dp-kick">${brk ? 'A SHORT BREAK' : 'ONE THING AT A TIME'}</span><button data-n="exit" aria-label="${T.mode === 'work' && !over ? 'Pause and leave' : 'Close'}">${ic('x')}</button></div>
      <div class="dt-body">
        <p class="dt-name">${brk ? 'Rest. Water. Jack.' : esc(a.name)}</p>
        ${brk ? '' : `<p class="dt-text">${esc(T.text)}</p>`}
        <div class="ring dt-ring"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="88" class="track"/><circle cx="100" cy="100" r="88" class="prog" id="dpProg"/></svg>
          <span class="rt"><b id="dpTime">${over ? '00:00' : mmss(dpLeft())}</b><small>${over ? (brk ? 'Break over.' : 'Something counts.') : T.paused ? 'Paused.' : 'Nothing else right now.'}</small></span></div>
        ${over
          ? (brk
            ? `<div class="tbtns"><button class="tb main" data-n="again">${ic('play')}Back to it</button><button class="tb" data-n="doneNow">Done for now</button></div>`
            : `<div class="tbtns four"><button class="tb main" data-n="again">Continue</button><button class="tb" data-n="rotate">Something else</button><button class="tb" data-n="break">Take a break</button><button class="tb" data-n="doneNow">Done for now</button></div>`)
          : `<div class="tbtns"><button class="tb main" data-n="pause">${T.paused ? `${ic('play')}Resume` : `${ic('pause')}Pause`}</button><button class="tb" data-n="plus5">+5 min</button>
             ${brk ? '' : '<button class="tb wide" data-n="early">Finish early</button>'}</div>`}
        <p class="dt-rem"><em>${esc(N.rem ||= rnd(DREM))}</em></p>
      </div>`;
  }
  dpEl.innerHTML = `<div class="px-in">${h}</div>`;
  if (N.mode === 'timer') tickDp();
}

/* ---- timer ---- */
const CIRC2 = 2 * Math.PI * 88;
function dpLeft(){ const T = DP.timer; if (!T) return 0; return T.mins * 60 - ((T.paused || Date.now()) - T.start - (T.pausedMs || 0)) / 1000; }
function logEntry(){ const T = DP.timer; return T && DP.log.find(x => x.at === T.logAt); }
function startDp(id, mins, text, mode = 'work', keepLog){
  let logAt = keepLog;
  if (mode === 'work' && !logAt){ const a = actOf(id); logAt = Date.now(); DP.log.push({ at:logAt, date:TODAY, id, cat:a.cat, mins:0, done:false }); }
  DP.timer = { id, mins, text, mode, start:Date.now(), paused:null, pausedMs:0, logAt, len:mins };
  save(); N = N || {}; N.mode = 'timer'; N.rem = null;
  if (dpEl.hidden) showDp(); else drawDp();
}
function finishWork(){
  const T = DP.timer, e = logEntry();
  if (e && T.mode === 'work'){ e.done = true; e.mins += Math.max(1, Math.round((T.mins * 60 - Math.max(0, dpLeft())) / 60)); }
  T.ended = true; save();
}
function tickDp(){
  clearInterval(tickDp.h);
  const step = () => {
    const T = DP.timer;
    if (!T || !N || N.mode !== 'timer') return clearInterval(tickDp.h);
    const left = dpLeft(), el = $('#dpTime'), pr = $('#dpProg');
    if (el) el.textContent = mmss(left);
    if (pr){ pr.style.strokeDasharray = CIRC2; pr.style.strokeDashoffset = CIRC2 * (1 - Math.max(0, left) / (T.mins * 60)); }
    if (left <= 0 && !T.ended){ if (T.mode === 'work') finishWork(); else { T.ended = true; save(); } N.mode = 'end'; clearInterval(tickDp.h); drawDp(); try { navigator.vibrate?.(200); } catch {} }
  };
  step(); tickDp.h = setInterval(step, 500);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && N && N.mode === 'timer') tickDp(); });

dpEl.addEventListener('click', e => {
  const b = e.target.closest('[data-n]'); if (!b || !N) return;
  const T = DP.timer;
  ({
    close: closeDp,
    notworking: () => openCheck(N.id),
    chip: () => { N.chip = +b.dataset.v; N.tiny = false; drawDp(); },
    smaller: () => { N.mins = null; if (curLv() > 0) N.lv = curLv() - 1; else N.tiny = true; drawDp(); },
    else: () => {
      signal(N.id);
      if (N.from === 'match' && N.back){ N = { mode:'match', ...N.back, page:(N.back.page || 0) + 1 }; return drawDp(); }
      if (N.from !== 'random'){ N = { mode:'dir' }; return drawDp(); }
      const id = suggest(null, N.seen) || suggest(null, [N.id]);
      if (id){ N = baseN(id, { lv:1, from:'random', seen:N.seen.slice(-5) }); }
      drawDp();
    },
    rest: () => {
      const r = actOf('rest')?.on ? 'rest' : suggest(['pleasure'], [N.id]);
      if (r){ N.id = r; N.tiny = false; N.line = 'Rest is part of my life, too.'; }
      drawDp();
    },
    start: () => { const s = sessionOf(); if (DP.timer?.away){ const en = logEntry(); if (en && !en.done) DP.log.splice(DP.log.indexOf(en), 1); DP.timer = null; } startDp(N.id, s.mins, s.text); },
    pause: () => { if (T.paused){ T.pausedMs += Date.now() - T.paused; T.paused = null; } else T.paused = Date.now(); save(); drawDp(); },
    plus5: () => { T.mins += 5; save(); drawDp(); },
    early: () => { finishWork(); DP.timer = null; save(); closeDp(); toast('Something counts.'); },
    exit: () => {
      if (T && T.mode === 'work' && !T.ended){ T.paused ||= Date.now(); T.away = true; save(); closeDp(); toast("It'll be here when you want it."); return; }
      DP.timer = null; save(); closeDp();
    },
    grid: () => { N = { mode:'dir' }; drawDp(); },
    dir: () => { N = { mode:'energy', dir:b.dataset.v }; drawDp(); },
    lv: () => { N = { mode:'match', dir:N.dir, lv:+b.dataset.v, page:0 }; drawDp(); },
    more: () => { N.page++; drawDp(); },
    pickAct: () => { N = baseN(b.dataset.id, { lv:N.lv, from:'match', back:{ dir:N.dir, lv:N.lv, page:N.page } }); drawDp(); },
    random: () => { const id = suggest(); if (id){ N = baseN(id, { lv:1, from:'random' }); drawDp(); } },
    back: () => {
      if (N.mode === 'energy'){ N = { mode:'dir' }; return drawDp(); }
      if (N.mode === 'match'){ N = { mode:'energy', dir:N.dir }; return drawDp(); }
      if (N.mode === 'now' && N.from === 'match' && N.back){ N = { mode:'match', ...N.back }; return drawDp(); }
      N = { mode:'dir' }; drawDp();
    },
    notimer: () => { const a = actOf(N.id); DP.log.push({ at:Date.now(), date:TODAY, id:a.id, cat:a.cat, mins:0, done:true }); save(); closeDp(); toast('Enjoy it.'); },
    resume: () => openResume(),
    minus: () => { const m = sessionOf().mins; N.mins = Math.max(2, m <= 5 ? m - 1 : m - 5); drawDp(); },
    plus: () => { const m = sessionOf().mins; N.mins = Math.min(120, m < 5 ? m + 1 : m + 5); drawDp(); },
    back2it: () => { T.pausedMs += Date.now() - T.paused; T.paused = null; T.away = false; save(); N = { mode:'timer' }; drawDp(); },
    again: () => {
      if (T.mode === 'break' && T.prev) return startDp(T.prev.id, T.prev.mins, T.prev.text, 'work', T.prev.logAt);
      startDp(T.id, T.len, T.text, 'work', T.logAt);
    },
    rotate: () => { DP.timer = null; save(); N = { mode:'dir' }; drawDp(); },
    break: () => { const prev = { id:T.id, mins:T.len, text:T.text, logAt:T.logAt }; startDp(T.id, 5, '', 'break'); DP.timer.prev = prev; save(); },
    doneNow: () => { DP.timer = null; save(); closeDp(); toast('Something counts.'); },
  })[b.dataset.n]?.();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && N && ['now','dir','energy','match','check'].includes(N.mode)) closeDp(); });
$('#nowBtn').addEventListener('click', () => DP.timer && !DP.timer.away ? (N = { mode: DP.timer.ended ? 'end' : 'timer' }, showDp()) : openLibrary());

/* ---- Today card taps ---- */
view.addEventListener('click', e => {
  const b = e.target.closest('[data-d]'); if (!b) return;
  const t = DP.days[TODAY] ||= {};
  ({
    cap: () => { t.cap = b.dataset.v; save(); render(); },
    open: () => openNow({ id:b.dataset.id }),
    rot: () => { signal(t.three[+b.dataset.i]); const i = +b.dataset.i, P = pools()[i] || onActs(); const id = pickFrom(P, t.three) || pickFrom(onActs(), t.three); if (id) t.three[i] = id; save(); render(); },
    fresh: () => { t.three = fresh3(); t.fresh = Date.now(); save(); render(); openNow({ line:FRESH_LINE }); },
    lib: openLib,
  })[b.dataset.d]?.();
});

/* ---- All practices ---- */
let ED = null;
function openLib(){
  ED = null;
  showSheet(`<div class="grab"></div><section class="card"><h2>${ic('sprout')}All practices</h2>
    <p class="flabel" style="margin-top:0">Your three directions</p>
    <div class="dirs-edit">${DP.dirs.map((d,i) => `<div class="dir-edit">${ic(d.icon)}<input class="field" data-dirname="${i}" maxlength="20" value="${esc(d.name)}" aria-label="Direction name"><input class="field" data-dirline="${i}" maxlength="60" value="${esc(d.line)}" aria-label="Direction line"></div>`).join('')}</div>
    <p class="hint">Tap the circle to keep a practice in or out of the suggestions.</p>
    <div class="lib">${DP.acts.map(a => `<div class="lib-row${a.on ? '' : ' off'}">
        <button class="pp-check" data-d="toggle" data-id="${a.id}" role="checkbox" aria-checked="${a.on}" aria-label="In rotation: ${esc(a.name)}"><span class="box">${ic('check2')}</span></button>
        <button class="lib-main" data-d="edit" data-id="${a.id}">${ic(a.icon)}<span><b>${esc(a.name)}</b><small>${esc(dirOf(a.dir)?.name || '')} · ${a.dur.map(v => esc(typeof v === 'number' ? v : v)).join(' · ')}${a.dur.every(v => typeof v === 'number') ? ' min' : ''}${a.adj ? ` · ${esc(adjLabel(a))}` : ''}</small></span>${ic('edit')}</button>${a.adj ? `<button class="lib-undo" data-d="undo" data-id="${a.id}">Undo</button>` : ''}</div>`).join('')}</div>
    <button class="big-btn soft" data-d="new" style="margin-top:12px">${ic('plus')}Add your own</button></section>`);
}
function openEdit(id){
  const a = id ? actOf(id) : { id:'', name:'', icon:'circleDot', cat:'creative', dir:'personal', sub:'', dur:[5,15,30], steps:['','',''], titles:['','',''], intros:['','',''], on:true, custom:true };
  ED = { ...a, dur:[...a.dur], steps:[...a.steps], titles:[...(a.titles || a.steps)], isNew:!id };
  showSheet(`<div class="grab"></div><section class="card"><h2>${ic(a.icon)}${id ? 'Edit practice' : 'Add your own'}</h2>
    <label class="flabel">Name</label><input class="field" id="lName" maxlength="40" value="${esc(ED.name)}" placeholder="Pottery, Guitar, Swimming…">
    <label class="flabel">Direction</label><div class="caps areas-pick">${DP.dirs.map(d => `<button data-d="dirpick" data-v="${d.id}" aria-pressed="${ED.dir === d.id}">${esc(d.name)}</button>`).join('')}</div>
    ${ENERGY_LV.map(([t],k) => `<div class="lvl"><p class="flabel">${t}</p>
      <div class="lvl-row"><input class="field" id="t${k}" maxlength="40" value="${esc(ED.titles[k] || '')}" placeholder="What, e.g. Explore one setting"><input class="field mins" id="l${k}" maxlength="12" value="${esc(ED.dur[k])}" aria-label="Minutes"></div>
      <input class="field" id="s${k}" maxlength="90" value="${esc(ED.steps[k] || '')}" placeholder="How I begin"></div>`).join('')}
    <label class="flabel">What do you enjoy about this? (optional)</label><input class="field" id="lEnjoy" maxlength="90" value="${esc(ED.enjoy || '')}" placeholder="Beautiful light, experimenting…">
    <div class="sheet-actions" style="margin-top:14px">
      <button class="btn ghost" data-d="${a.custom && id ? 'del' : 'lib'}">${a.custom && id ? 'Delete' : 'Back'}</button>
      <button class="btn" data-d="saveAct">Save</button></div></section>`);
}
$('#sheet').addEventListener('click', e => {
  const b = e.target.closest('[data-d]'); if (!b) return;
  const f = b.dataset.d;
  if (f === 'toggle'){ const a = actOf(b.dataset.id); a.on = !a.on; save(); b.setAttribute('aria-checked', a.on); b.parentElement.classList.toggle('off', !a.on); render(); return; }
  if (f === 'undo'){ revert(actOf(b.dataset.id)); save(); render(); toast('Back as it was.'); return openLib(); }
  if (f === 'edit') return openEdit(b.dataset.id);
  if (f === 'new') return openEdit(null);
  if (f === 'lib') return openLib();
  if (f === 'dirpick'){ ED.dir = b.dataset.v; $('#sheet').querySelectorAll('[data-d="dirpick"]').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === ED.dir)); return; }
  if (f === 'area'){ ED.cat = b.dataset.v; $('#sheet').querySelectorAll('[data-d="area"]').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === ED.cat)); return; }
  if (f === 'del'){
    if (!b.dataset.sure){ b.dataset.sure = 1; b.textContent = 'Sure?'; return; }
    DP.acts = DP.acts.filter(x => x.id !== ED.id); save(); render(); return openLib();
  }
  if (f === 'saveAct'){
    const name = $('#lName').value.trim(); if (!name) return $('#lName').focus();
    const dur = [0,1,2].map(i => { const v = $('#l' + i).value.trim(); return /^\d+$/.test(v) ? Math.max(1, +v) : (v || ED.dur[i]); });
    const steps = [0,1,2].map(i => $('#s' + i).value.trim() || ED.steps[i] || 'Begin with the smallest part.');
    const titles = [0,1,2].map(i => $('#t' + i).value.trim() || ED.titles[i] || name);
    const enjoy = $('#lEnjoy').value.trim();
    const cat = ED.custom ? CAT_OF_DIR[ED.dir] : ED.cat;
    const { isNew, ...a } = { ...ED, name, dur, steps, titles, enjoy, cat, sub: ED.custom ? (dirOf(ED.dir)?.name || '') : ED.sub };
    if (isNew){ a.id = 'c' + Date.now().toString(36); DP.acts.push(a); }
    else Object.assign(actOf(ED.id), a);
    save(); render(); toast('Saved'); openLib();
  }
});

$('#sheet').addEventListener('input', e => {
  const t = e.target, n = t.dataset.dirname, l = t.dataset.dirline;
  if (n !== undefined && t.value.trim()){ DP.dirs[+n].name = t.value.trim(); save(); }
  if (l !== undefined){ DP.dirs[+l].line = t.value.trim(); save(); }
});

/* ---- Progress: areas ---- */
function areasCard(){
  const days = experimentDays();
  return `<section class="card"><h2>${ic('compass')}Areas of my life</h2><div class="areas">${CATS.map(([c,l,i]) => {
    const hit = new Set(DP.log.filter(x => x.done && x.cat === c).map(x => x.date));
    return `<div class="area"><span class="area-l">${ic(i)}${l}</span><i class="adots">${days.map(k => `<b class="${hit.has(k) ? 'on' : ''}${k === TODAY ? ' t' : ''}"></b>`).join('')}</i></div>`;
  }).join('')}</div>
  <p class="hint center"><em>A missed practice is simply another opportunity to begin.</em></p></section>`;
}


/* ---------- gentle check-in: adjust, rather than abandon ---------- */
DP.friction ||= {}; DP.quiet ||= {};
const DAY = 864e5;
const REASONS = [
  ['much','layers',"It feels like too much"],
  ['enjoy','heart',"I don't enjoy it"],
  ['start','footprints',"I don't know how to start"],
  ['forget','clock',"I keep forgetting"],
  ['tired','batteryLow',"I'm too exhausted"],
  ['pressure','wind',"I feel pressured"],
  ['matter','feather',"It's not important to me anymore"],
];
const IDEAS = { much:['shorter','simpler'], enjoy:['swap','restful','letgo'], start:['simpler','shorter'], forget:['pair','rare'], tired:['restful','shorter'], pressure:['rare','shorter'], matter:['letgo','swap'] };
const STARTERS = {
  thai:'Open the app and say one word.', yoga:"Roll out the mat. That's all.", camera:'Take the camera out and turn it on.',
  workshop:'Open the workshop file.', apartment:'Put one thing back where it belongs.', care:'Wash your hands and face.',
  income:'Open your list of places to write to.', reading:"Put the book where you'll see it and read one line.",
  walk:'Put your shoes by the door.', jack:'Call Jack over.', food:'Put the kettle on.', music:'Pick one song.',
  create:'Put a pen and paper on the table.', connect:'Open the chat with someone you like.', rest:'Sit down and close your eyes.'
};
const ROUTINES = ['After coffee','After a shower','After walking Jack','Before bed'];
const IDEA_ICON = { shorter:'smaller', simpler:'footprints', swap:'shuffle', restful:'bed', pair:'link', rare:'feather', letgo:'archive' };
const shortDate = t => new Date(t).toLocaleDateString('en-GB', { day:'numeric', month:'short' });

/* only taps she actually made count: "something else", the shuffle, leaving a timer early */
function signal(id){ if (!id) return; const a = (DP.friction[id] ||= []); a.push(Date.now()); if (a.length > 12) a.shift(); save(); }
const lastDoneAt = id => Math.max(0, ...DP.log.filter(x => x.id === id && x.done).map(x => x.at));
function frictionOf(id){
  const since = Math.max(Date.now() - 14 * DAY, lastDoneAt(id), DP.quiet[id] || 0);
  return (DP.friction[id] || []).filter(t => t > since).length;
}
const silenced = id => DP.quiet[id] && Date.now() - DP.quiet[id] < 14 * DAY;
function candidate(){
  if (DP.timer) return null;
  const c = DP.checkDay;
  if (c && c.date === TODAY) return c.done ? null : actOf(c.id)?.on ? c.id : null;
  const a = onActs().find(x => !silenced(x.id) && frictionOf(x.id) >= 3);
  if (!a) return null;
  DP.checkDay = { date:TODAY, id:a.id }; save();
  return a.id;
}
function renderCheckin(){
  const el = $('#checkin'); if (!el) return;
  const id = candidate(), a = id && actOf(id);
  el.innerHTML = a ? `<div class="ci-card">
      <button class="ci-main" data-ci="open">
        <span class="ci-kick">A LITTLE CHECK-IN</span>
        ${ic(a.icon)}
        <b>${esc(a.name)} isn't quite happening.</b>
        <span class="ci-q">What's getting in the way?</span></button>
      <button class="ci-x" data-ci="dismiss" aria-label="Not now">${ic('x')}</button></div>` : '';
}
$('#checkin').addEventListener('click', e => {
  const b = e.target.closest('[data-ci]'); if (!b) return;
  const id = DP.checkDay?.id;
  if (b.dataset.ci === 'dismiss'){ DP.quiet[id] = Date.now(); DP.checkDay.done = true; save(); renderCheckin(); }
  else openCheck(id);
});

function openCheck(id){
  if (!actOf(id)) return;
  DP.quiet[id] = Date.now();
  if (DP.checkDay?.id === id) DP.checkDay.done = true;
  save();
  N = { mode:'check', id, step:'why' };
  if (dpEl.hidden) showDp(); else drawDp();
}
function ideasFor(a, why){
  return IDEAS[why].filter(k => {
    if (k === 'shorter') return a.dur.some(v => typeof v === 'number' && v > 2);
    if (k === 'swap') return !!swapFor(a);
    if (k === 'restful') return a.id !== 'rest' && !!actOf('rest');
    return true;
  });
}
function swapFor(a){
  const same = DP.acts.filter(x => x.id !== a.id && x.cat === a.cat && !x.rare);
  const L = same.length ? same : DP.acts.filter(x => x.id !== a.id && x.cat === 'pleasure');
  return L.find(x => !x.on) || L[0] || null;
}
const halved = a => a.dur.map(v => typeof v === 'number' ? Math.max(2, Math.round(v / 2)) : v);
const durText = d => d.map(v => typeof v === 'number' ? v : v).join(' · ') + (d.every(v => typeof v === 'number') ? ' min' : '');
function ideaCard(a, k){
  const n = esc(a.name);
  return ({
    shorter: ['Make it shorter.', `${n} becomes ${esc(durText(halved(a)))}.`],
    simpler: ['Make the start tiny.', `Start with: ${esc(STARTERS[a.id] || 'Put what you need where you can see it.')}`],
    swap:    ['Swap it, for now.', `${esc(swapFor(a)?.name)} takes the place of ${n}.`],
    restful: ['Something restful instead.', `${n} steps back, and Intentional rest takes its place.`],
    pair:    ['Pair it with something you already do.', 'Pick one:'],
    rare:    ['Only now and then.', `${n} leaves the daily three and comes up only now and then. Never a must.`],
    letgo:   ['Let it go.', `${n} leaves the suggestions. It stays in All practices if you want it back.`],
  })[k];
}
function drawCheck(){
  const a = actOf(N.id);
  if (N.step === 'why') return `<div class="px-top"><span></span><span class="px-brand">plia.</span><button data-n="close" aria-label="Close">${ic('x')}</button></div>
    <div class="ci-full swap">
      <p class="ci-kick">A LITTLE CHECK-IN</p>
      <div class="ci-icon">${ic(a.icon)}</div>
      <h2 class="ci-h">${esc(a.name)} isn't quite happening.</h2>
      <p class="ci-sub">What's getting in the way?</p>
      <div class="ci-rows">${REASONS.map(([v,i,t]) => `<button data-n="why" data-v="${v}">${ic(i)}<span>${t}</span></button>`).join('')}</div>
    </div>`;
  const L = ideasFor(a, N.why), k = L[N.i], [title, text] = ideaCard(a, k), last = N.i >= L.length - 1;
  return `<div class="px-top"><button data-n="ciback" aria-label="Back">${ic('arrowLeft')}</button><span class="px-brand">plia.</span><button data-n="close" aria-label="Close">${ic('x')}</button></div>
    <div class="ci-full">
      <p class="ci-kick">ONE IDEA</p>
      <div class="dp-card"><div class="swap">
        <div class="px-icon">${ic(IDEA_ICON[k])}</div>
        <h3>${title}</h3><p>${text}</p>
        ${k === 'pair' ? `<div class="ci-chips">${ROUTINES.map(r => `<button data-n="routine" data-v="${r}" aria-pressed="${N.routine === r}">${r}</button>`).join('')}</div>` : ''}
      </div></div>
      <button class="px-go" data-n="accept" data-v="temp" ${k === 'pair' && !N.routine ? 'disabled' : ''}>Try it for two weeks</button>
      <button class="px-go soft" data-n="accept" data-v="keep" ${k === 'pair' && !N.routine ? 'disabled' : ''}>Keep it this way</button>
      <button class="px-link" data-n="${last ? 'close' : 'another'}">${last ? 'Leave it as it is' : 'Another idea'}</button>
    </div>`;
}
function applyIdea(a, k, temp){
  if (a.adj) revert(a);
  const prev = { dur:[...a.dur], steps:[...a.steps], on:a.on, rare:!!a.rare, start:!!a.start, anchor:a.anchor || '' };
  let alt = null;
  if (k === 'shorter') a.dur = halved(a);
  if (k === 'simpler'){ a.steps = [STARTERS[a.id] || 'Put what you need where you can see it.', ...a.steps.slice(1)]; a.start = true; }
  if (k === 'swap'){ const s = swapFor(a); alt = { id:s.id, on:s.on }; a.on = false; s.on = true; }
  if (k === 'restful'){ const r = actOf('rest'); alt = { id:'rest', on:r.on }; a.on = false; r.on = true; }
  if (k === 'pair') a.anchor = N.routine;
  if (k === 'rare') a.rare = true;
  if (k === 'letgo') a.on = false;
  a.adj = { kind:k, until: temp ? Date.now() + 14 * DAY : null, prev, alt };
  DP.friction[a.id] = [];
  const t = DP.days[TODAY]; if (t?.three?.includes(a.id)) t.three = null;
  save();
}
function revert(a){
  const j = a.adj; if (!j) return;
  Object.assign(a, { dur:j.prev.dur, steps:j.prev.steps, on:j.prev.on, rare:j.prev.rare, start:j.prev.start, anchor:j.prev.anchor });
  if (j.alt && actOf(j.alt.id)) actOf(j.alt.id).on = j.alt.on;
  delete a.adj;
}
function adjLabel(a){
  const j = a.adj; if (!j) return '';
  const what = ({ shorter:'Shorter', simpler:'Tiny start', swap:`Swapped for ${actOf(j.alt?.id)?.name || 'another'}`, restful:'Resting', pair:a.anchor, rare:'Now and then', letgo:'Let go' })[j.kind];
  return what + (j.until ? ` until ${shortDate(j.until)}` : '');
}
/* two-week changes come back by themselves */
{ let ch = false; DP.acts.forEach(a => { if (a.adj?.until && Date.now() > a.adj.until){ revert(a); ch = true; } }); if (ch) save(); }

dpEl.addEventListener('click', e => {
  const b = e.target.closest('[data-n]'); if (!b || !N || N.mode !== 'check') return;
  const a = actOf(N.id);
  ({
    why: () => { N.why = b.dataset.v; N.i = 0; N.step = 'idea'; N.routine = ''; drawDp(); },
    ciback: () => { N.step = 'why'; drawDp(); },
    another: () => { N.i++; N.routine = ''; drawDp(); },
    routine: () => { N.routine = b.dataset.v; drawDp(); },
    accept: () => { applyIdea(a, ideasFor(a, N.why)[N.i], b.dataset.v === 'temp'); closeDp(); toast('Changed. You can undo it in All practices.'); },
  })[b.dataset.n]?.();
});
renderCheckin();

/* resume a running timer after the app was closed */
if (DP.timer && !DP.timer.away){ N = { mode: DP.timer.ended ? 'end' : 'timer' }; showDp(); }
renderWaiting();

/* ---------- go ---------- */
renderTabs(); render(true);
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
