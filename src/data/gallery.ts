import type { GalleryItem } from '../types';

export const GALLERY_CATEGORIES = ['all', 'landscapes', 'architecture', 'color-fixes'] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-01',
    category: 'landscapes',
    title: { en: 'Overcast Crossing', sr: 'Oblačni prelaz' },
    location: { en: 'BRIDGE & BAY', sr: 'MOST I ZALIV' },
    note: { en: 'Balanced sky tones, restrained contrast on red steel', sr: 'Uravnoteženi tonovi neba, smiren kontrast crvenog čelika' },
    aspect: 'landscape',
    image: {
      src: './images/gallery/g-01.jpg',
      alt: { en: 'Golden Gate Bridge with a cargo ship under overcast clouds', sr: 'Golden Gate most sa teretnim brodom pod oblačnim nebom' },
      width: 1024,
      height: 683,
    },
  },
  {
    id: 'g-02',
    category: 'landscapes',
    title: { en: 'View from the Shore', sr: 'Pogled sa obale' },
    location: { en: 'RIVER & FALLS', sr: 'REKA I VODOPADI' },
    note: { en: 'Clean water highlights, natural depth in the blue sky', sr: 'Čiste beline vode, prirodna dubina plavog neba' },
    aspect: 'landscape',
    image: {
      src: './images/gallery/g-02.jpg',
      alt: { en: 'Niagara Falls with arched bridge, river, and city skyline under blue sky', sr: 'Nijagarini vodopadi sa lučnim mostom, rekom i panoramom grada pod plavim nebom' },
      width: 1024,
      height: 683,
    },
  },
  {
    id: 'g-03',
    category: 'color-fixes',
    title: { en: 'Quiet Harbor', sr: 'Mirna luka' },
    location: { en: 'CITY SKYLINE', sr: 'OBZOR GRADA' },
    note: { en: 'Recovered shadow detail, calm blue-grey palette', sr: 'Vraćeni detalji u senkama, smirene plave nijanse' },
    aspect: 'landscape',
    image: {
      src: './images/gallery/g-03.jpg',
      alt: { en: 'San Francisco hillside skyline across the water under a calm blue-grey sky', sr: 'Panorama San Franciska na brdu preko vode pod mirnim plavo-sivim nebom' },
      width: 1024,
      height: 683,
    },
  },
  {
    id: 'g-04',
    category: 'architecture',
    title: { en: 'Passage Symmetry', sr: 'Simetrija prolaza' },
    location: { en: 'COURTYARD & PALMS', sr: 'DVORIŠTE I PALME' },
    note: { en: 'Natural stone and facade tones, clean perspective', sr: 'Prirodna boja kamena i fasada, čista perspektiva' },
    aspect: 'landscape',
    image: {
      src: './images/gallery/g-04.jpg',
      alt: { en: 'Symmetrical stone walkway lined with palm trees between two terracotta-roofed buildings', sr: 'Simetrična kamena staza sa palmama između dve zgrade sa krovovima od terakote' },
      width: 1024,
      height: 683,
    },
  },
  {
    id: 'g-05',
    category: 'architecture',
    title: { en: 'Clear Afternoon', sr: 'Vedro popodne' },
    location: { en: 'COAST & STRUCTURE', sr: 'OBALA I KONSTRUKCIJA' },
    note: { en: 'No HDR look, balanced sky and ocean tones', sr: 'Bez HDR izgleda, uravnotežen odnos neba i okeana' },
    aspect: 'landscape',
    image: {
      src: './images/gallery/g-05.jpg',
      alt: { en: 'Golden Gate Bridge viewed from the coastal fort side under a bright blue sky with scattered clouds', sr: 'Golden Gate most gledan sa strane obalske tvrđave pod vedrim plavim nebom sa rasutim oblacima' },
      width: 1024,
      height: 683,
    },
  },
  {
    id: 'g-06',
    category: 'color-fixes',
    title: { en: 'Light on the Cliffs', sr: 'Sunce nad stenama' },
    location: { en: 'CANYON & STORM', sr: 'KANJON I OLUJA' },
    note: { en: 'Natural warm rock tones, restrained storm clouds', sr: 'Prirodna toplina kamena, smireni oblaci bez saturacije' },
    aspect: 'landscape',
    image: {
      src: './images/gallery/g-06.jpg',
      alt: { en: 'Red rock canyon vista with sunlit orange cliffs and dramatic storm clouds', sr: 'Pogled na kanjon crvenih stena sa osunčanim narandžastim liticama i dramatičnim olujnim oblacima' },
      width: 1024,
      height: 683,
    },
  },
];
