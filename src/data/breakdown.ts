export type BreakdownMedia = {
  src: string;
  fallbackSrc?: string;
  alt: { en: string; sr: string };
};

export type BreakdownCase = {
  id: string;
  title: { en: string; sr: string };
  before: BreakdownMedia;
  after: BreakdownMedia;
  problem: { en: string; sr: string };
  adjustments: { en: string[]; sr: string[] };
  result: { en: string; sr: string };
};

export const BREAKDOWN_CASES: BreakdownCase[] = [
  {
    id: 'case-01',
    title: { en: 'Overcast Crossing', sr: 'Oblačni prelaz' },
    before: {
      src: './images/breakdown/case-01-before.jpg',
      fallbackSrc: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1400&q=70&sat=-30&con=-10',
      alt: { en: 'Golden Gate Bridge with a cargo ship under overcast clouds before color correction', sr: 'Golden Gate most sa teretnim brodom pod oblačnim nebom pre korekcije boja' },
    },
    after: {
      src: './images/breakdown/case-01-after.jpg',
      fallbackSrc: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1400&q=82',
      alt: { en: 'Golden Gate Bridge with a cargo ship under overcast clouds after natural color correction', sr: 'Golden Gate most sa teretnim brodom pod oblačnim nebom posle prirodne korekcije boja' },
    },
    problem: {
      en: 'Flat overcast light muted the red structure and left the sky and water without clean tonal separation.',
      sr: 'Ravno oblačno svetlo prigušilo je crvenu konstrukciju i ostavilo nebo i vodu bez čistog tonskog razdvajanja.',
    },
    adjustments: {
      en: ['Balanced sky and water luminance', 'Controlled contrast on red steel', 'Subtle shadow cleanup for a natural finish'],
      sr: ['Balans luminanse neba i vode', 'Kontrolisan kontrast na crvenom čeliku', 'Suptilno čišćenje senki za prirodan završetak'],
    },
    result: {
      en: 'A calmer frame with readable structure, natural clouds, and restrained color.',
      sr: 'Mirniji kadar sa čitljivom strukturom, prirodnim oblacima i suzdržanom bojom.',
    },
  },
  {
    id: 'case-02',
    title: { en: 'Quiet Harbor', sr: 'Mirna luka' },
    before: {
      src: './images/breakdown/case-02-before.jpg',
      fallbackSrc: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=65&con=10',
      alt: { en: 'City skyline across the water before color correction', sr: 'Panorama grada preko vode pre korekcije boja' },
    },
    after: {
      src: './images/breakdown/case-02-after.jpg',
      fallbackSrc: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=82',
      alt: { en: 'City skyline across the water after natural color correction', sr: 'Panorama grada preko vode posle prirodne korekcije boja' },
    },
    problem: {
      en: 'Haze and uneven exposure softened the skyline and pushed the blue-grey tones out of balance.',
      sr: 'Izmaglica i neravnomerna ekspozicija smekšali su panoramu i pomerili plavo-sive tonove iz balansa.',
    },
    adjustments: {
      en: ['Recovered shadow detail in buildings', 'Refined blue-grey color balance', 'Gentle contrast and haze control'],
      sr: ['Vraćeni detalji u senkama zgrada', 'Fino podešen plavo-sivi balans boja', 'Nežna kontrola kontrasta i izmaglice'],
    },
    result: {
      en: 'Clearer depth across the water with calm tones and preserved atmosphere.',
      sr: 'Jasnija dubina preko vode, sa mirnim tonovima i sačuvanom atmosferom.',
    },
  },
  {
    id: 'case-03',
    title: { en: 'Clear Afternoon', sr: 'Vedro popodne' },
    before: {
      src: './images/breakdown/case-03-before.jpg',
      fallbackSrc: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=68&sat=30',
      alt: { en: 'Golden Gate Bridge viewed from the coastal side before color correction', sr: 'Golden Gate most gledan sa obalske strane pre korekcije boja' },
    },
    after: {
      src: './images/breakdown/case-03-after.jpg',
      fallbackSrc: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=82&sat=-8',
      alt: { en: 'Golden Gate Bridge viewed from the coastal side after natural color correction', sr: 'Golden Gate most gledan sa obalske strane posle prirodne korekcije boja' },
    },
    problem: {
      en: 'Bright sun and mixed light risked harsh contrast and oversaturated blues between sky, ocean, and structure.',
      sr: 'Jako sunce i mešovito svetlo preteli su oštrim kontrastom i prezasivenim plavim tonovima između neba, okeana i konstrukcije.',
    },
    adjustments: {
      en: ['Highlight control in sky and clouds', 'Balanced blue saturation in ocean tones', 'Natural midtone contrast without HDR look'],
      sr: ['Kontrola hajlajta u nebu i oblacima', 'Uravnotežena saturacija plavih tonova okeana', 'Prirodan kontrast srednjih tonova bez HDR izgleda'],
    },
    result: {
      en: 'A clean, believable daylight frame with balanced structure and natural color.',
      sr: 'Čist i uverljiv dnevni kadar sa uravnoteženom strukturom i prirodnim bojama.',
    },
  },
];
