export type FaqItem = {
  id: string;
  question: { en: string; sr: string };
  answer: { en: string; sr: string };
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'formats',
    question: { en: 'Which file formats do you accept?', sr: 'Koje formate fajlova prihvatate?' },
    answer: {
      en: 'RAW files are preferred (DNG, CR2/CR3, NEF, ARW and similar), but high-quality TIFF/JPEG files are also accepted when RAW is not available.',
      sr: 'Prednost imaju RAW fajlovi (DNG, CR2/CR3, NEF, ARW i slično), ali prihvatam i visokokvalitetne TIFF/JPEG fajlove kada RAW nije dostupan.',
    },
  },
  {
    id: 'turnaround',
    question: { en: 'What is the turnaround for a series?', sr: 'Koji je rok za seriju fotografija?' },
    answer: {
      en: 'It depends on volume and consistency requirements. A small series is usually delivered within a few business days after the brief and sample approval.',
      sr: 'Zavisi od obima i zahteva za konzistentnošću. Manja serija se obično isporučuje u roku od nekoliko radnih dana nakon upita i odobrenja uzorka.',
    },
  },
  {
    id: 'test-edit',
    question: { en: 'Can I request a single-photo test edit?', sr: 'Mogu li da tražim probnu obradu jedne fotografije?' },
    answer: {
      en: 'Yes. A single-photo test is a good way to confirm direction, color taste, and the level of intervention before committing to a full set.',
      sr: 'Da. Probna obrada jedne fotografije je dobar način da se potvrdi pravac, osećaj za boju i nivo intervencije pre obrade celog seta.',
    },
  },
  {
    id: 'revisions',
    question: { en: 'How do revisions work?', sr: 'Kako funkcionišu revizije?' },
    answer: {
      en: 'Revisions are focused on the agreed direction. We refine tone, color balance, and consistency while keeping the result natural and clean.',
      sr: 'Revizije su fokusirane na dogovoreni pravac. Doterujemo ton, balans boja i konzistentnost, uz zadržavanje prirodnog i čistog rezultata.',
    },
  },
];
