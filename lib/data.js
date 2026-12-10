export const CFG = {
  whatsapp: '2349011118393',
  instagram: 'https://instagram.com/akure.airport.hotel',
  tiktok: 'https://www.tiktok.com/@airpot.hotel.akure',
  facebook: "", // add the real Facebook page link here
  website: 'https://akureairporthotel.com',
  shareUrl: 'https://akureairporthotel.vercel.app/', // the link shared alongside the QR code
  gmaps: 'https://maps.app.goo.gl/jRFC3DsgatwmwQeS8',
  apple: 'https://maps.apple.com/?q=Akure+Airport+Hotel',
  bolt: 'https://bolt.eu/en-ng/',
  place: 'Akure Airport Hotel, Akure',
};
export const HOOKS = ['Landing in Akure? Your bed is waiting.', 'Your next favourite place in Akure is one scan away.', 'Planning a celebration? Start here.', 'Business trip? Skip the stress.', 'Wait until you see your room.', 'One scan. One message. Your room.'];
export const INTENTS = [
  { icon: '🌴', title: 'A getaway', sub: 'Rest, relax and reconnect.', body: 'Slow down for a night or a weekend. See the rooms, then ask for your dates.', href: '#rooms', cta: 'See rooms' },
  { icon: '💼', title: 'Business trip', sub: 'Comfortable and close.', body: 'A quiet room near the airport with a desk to work at. Ask about rates for teams.', href: '#enquire', cta: 'Ask for a corporate rate' },
  { icon: '🎉', title: 'Celebration', sub: 'Make it memorable.', body: 'Birthdays, anniversaries and private dinners. Tell us the occasion and the team will suggest a package.', href: '#enquire', cta: 'Plan my occasion' },
  { icon: '🤝', title: 'Events & meetings', sub: 'Bring people together.', body: 'Looking for space for a meeting or event? Send your date and number of guests.', href: '#enquire', cta: 'Ask about event space' },
];
export const ROOMS = [
  ['Diplomatic', 'Tufted headboard and a bed made for rest.'], ['Diplomatic', 'A living area to unwind in.'], ['Diplomatic', 'Work desk, TV and quiet corners.'],
  ['Executive', 'Crisp linen, warm wood, calm light.'], ['Executive', 'Everything within reach.'], ['Executive', 'Wardrobe and a reading chair.'],
  ['Hotel room', 'Comfort after a long journey.'], ['Hotel room', 'Desk, sofa and daylight.'],
].map(([cat, txt], i) => ({ src: `/rooms/${i + 1}.jpg`, cat, txt }));

// Follow buttons, in the order they appear. Facebook falls back to a page search until CFG.facebook is filled in.
export const SOC = [
  { key: 'facebook', name: 'Facebook', sub: 'Like and follow our page', cta: 'Like page', url: CFG.facebook || 'https://www.facebook.com/search/top?q=Akure%20Airport%20Hotel' },
  { key: 'instagram', name: 'Instagram', sub: 'Room tours and moments', cta: 'Follow', url: CFG.instagram },
  { key: 'tiktok', name: 'TikTok', sub: 'Short clips from the hotel', cta: 'Follow', url: CFG.tiktok },
];
