import { SlideData } from '../types/slides';
import { INDUSTRIAL_MIX_SLIDES } from './slidesData';

export const ALL_SLIDES: SlideData[] = INDUSTRIAL_MIX_SLIDES.map((slide, idx) => ({
  ...slide,
  id: idx + 1,
}));

export const TOTAL_SLIDES_COUNT = ALL_SLIDES.length;

export function getSlideByNumber(slideNumber: number): SlideData {
  const index = Math.max(0, Math.min(ALL_SLIDES.length - 1, slideNumber - 1));
  return ALL_SLIDES[index];
}
