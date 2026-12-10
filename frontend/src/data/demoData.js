import { venusFilms, VENUS_YOUTUBE_CHANNEL } from './venusFilms.js';
const img = name => '/assets/' + name + '.jpg';
export const initial = {
  settings: { name: 'Venus Creation', email: '', phone: '', whatsapp: '', address: '', hours: '', instagram: '', facebook: '', youtube: VENUS_YOUTUBE_CHANNEL, tiktok: '', currency: 'USD', eventsCovered: '', happyClients: '', yearsExperience: '', clientSatisfaction: '', story: 'Venus Creation was born from a passion for storytelling through the lens. We capture life’s most meaningful moments for individuals, families and brands.', vision: 'To be a leading creative studio known for timeless stories and cinematic excellence.', mission: 'To capture, create and preserve your most valuable moments.', values: 'Creativity, quality, trust and client happiness.' },
  services: [['Wedding & Engagement', 'Camera', 'wedding'], ['Event Coverage', 'Video', 'event'], ['Portrait & Lifestyle', 'Users', 'portrait'], ['Commercial & Brand Films', 'Clapperboard', 'commercial'], ['Aerial & Drone Shots', 'Plane', 'drone'], ['Cinematic Editing', 'Film', 'product1']].map((x, i) => ({ id: 's' + i, title: x[0], icon: x[1], image: img(x[2]), features: ['Candid and traditional coverage\nCeremony and reception storytelling\nEdited high-resolution photographs\nCinematic highlight options', 'Birthday, cultural and corporate events\nKey moments and candid coverage\nEvent highlight video\nEdited digital delivery', 'Individual and family portraits\nOutdoor or studio concepts\nCreative direction and posing support\nProfessional photo retouching', 'Product and brand photography\nPromotional video concepts\nVisual storytelling for social media\nEdited digital deliverables', 'Aerial establishing shots\nScenic and venue perspectives\nSubject to permissions and weather\nEdited footage options', 'Color grading and correction\nCinematic highlight editing\nSound and music integration\nExport for your intended platform'][i], description: ['Authentic moments, beautifully captured.', 'Photography and films for your celebrations.', 'Expressive portraits for every story.', 'Creative visual content for your brand.', 'A unique perspective from above.', 'Professional color grading and editing.'][i] })),
  packages: [['Wedding Package', 'wedding', 'Complete photography & videography coverage for your big day.', 'Event coverage\nCinematic highlights\nProfessional editing\nOnline gallery'], ['Pre-Wedding Package', 'prewedding', 'A creative and personalized shoot to celebrate your love story.', 'Concept planning\nOutdoor / indoor shoot\nCinematic teaser\nEdited high-resolution photos'], ['Event Package', 'event', 'Perfect for engagements, parties, corporate events and more.', 'Full event coverage\nMulti-camera setup\nHighlight video\nEdited deliverables']].map((x, i) => ({ id: 'p' + i, title: x[0], image: img(x[1]), description: x[2], features: x[3] })),
  products: [['Cinematic LUTs Pack', 'LUTs', '10+ Looks', 19], ['Film SFX Collection', 'SFX', '100+ Sounds', 14], ['Light Leaks & Overlays', 'Overlays', '50+ Assets', 10], ['Cinematic Presets', 'Presets', 'Photo Editing', 12], ['Film Templates', 'Templates', 'Video templates', 16]].map((x, i) => ({ id: 'd' + i, title: x[0], category: x[1], description: x[2], price: x[3], image: img('product' + (i + 1)), file: '' })),
  moments: ['Wedding', 'Pre-Wedding', 'Wedding', 'Wedding', 'Wedding', 'Wedding', 'Commercial', 'Events', 'Commercial', 'Commercial'].map((cat, i) => ({ id: 'm' + i, title: ['Bridal moments', 'Outdoor portraits', 'A joyful celebration', 'Wedding embrace', 'Wedding reception', 'The little details', 'Quiet landscapes', 'Live event', 'Lakeside film', 'Behind the lens'][i], category: cat, image: img('moment' + (i + 1)), video: '' })).concat(venusFilms),
  reviews: [{ id: 'r1', name: 'Sample client', rating: 5, description: 'Venus Creation captured our wedding day beautifully. Every moment felt real, emotional and timeless.', image: img('review1') }, { id: 'r2', name: 'Sample client', rating: 5, description: 'A creative team and a wonderful experience from planning to final delivery.', image: img('review2') }, { id: 'r3', name: 'Sample client', rating: 5, description: 'The photos and cinematic highlights were beautifully presented.', image: img('review3') }],
  team: ['Videographers', 'Photographers', 'Editors', 'Creative Team'].map((title, i) => ({ id: 't' + i, title, image: img('team' + (i + 1)), description: '' })),
  filmsSeedVersion: 1,
  bookings: [], orders: [], enquiries: [], customers: [], slots: [], cart: []
};
export const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem('venus-demo-v1') || '{}');
    const db = { ...initial, ...saved };
    if (!saved.filmsSeedVersion && Array.isArray(saved.moments)) {
      db.moments = [...saved.moments, ...venusFilms.filter(film => !saved.moments.some(m => m.id === film.id || m.video === film.video))];
    }
    db.filmsSeedVersion = 1;
    return db;
  }
  catch {
    return initial;
  }
};
export const uid = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
export const today = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
