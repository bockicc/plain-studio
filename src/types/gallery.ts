export type GalleryCategory = 'all' | 'landscapes' | 'architecture' | 'color-fixes';

export type GalleryMedia = {
  src: string;
  fallbackSrc?: string;
  alt: {
    en: string;
    sr: string;
  };
  width: number;
  height: number;
};

export type GalleryItem = {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: { en: string; sr: string };
  location: { en: string; sr: string };
  note: { en: string; sr: string };
  aspect: 'portrait' | 'landscape' | 'square';
  image: GalleryMedia;
  // Future-ready: plug in inline BeforeAfterSlider or a lightbox compare view.
  compare?: {
    before: GalleryMedia;
    after: GalleryMedia;
  };
};
