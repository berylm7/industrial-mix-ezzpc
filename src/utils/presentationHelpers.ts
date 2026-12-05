import { SlideData } from '../types/slides';

export interface SubheadingCardItem {
  id: string;
  indexNumber: number;
  title: string;
  microExplanation: string;
  metricBadge?: string;
}

export interface SpeakerNotesData {
  detailedExplanation: string;
  talkingPoints: string[];
  academicCitation: string;
}

export function formatAcademicBreadcrumb(slide: SlideData): string {
  if (slide.subSectionTitle && slide.subSectionTitle !== slide.sectionTitle) {
    return `${slide.sectionTitle} ◄ ${slide.subSectionTitle}`;
  }
  return slide.sectionTitle;
}

export function deriveConciseBullets(slide: SlideData): SubheadingCardItem[] {
  const items: SubheadingCardItem[] = [];
  if (slide.cards && slide.cards.length > 0) {
    slide.cards.slice(0, 4).forEach((card, idx) => {
      const cleanTitle = card.title.replace(/^\d+[.)\s-]*/, '').trim();
      const text = (card.points[0] || card.subtitle || '').trim();
      const rawBadge = card.tag || card.subtitle;
      const badgeIsRedundant =
        !rawBadge || cleanTitle.includes(rawBadge) || text.includes(rawBadge);

      items.push({
        id: `card-${slide.id}-${idx}`,
        indexNumber: idx + 1,
        title: cleanTitle,
        microExplanation: text,
        metricBadge: badgeIsRedundant ? undefined : rawBadge,
      });
    });
  }
  return items;
}

export function deriveSpeakerNotes(slide: SlideData): SpeakerNotesData {
  const talkingPoints: string[] = [];
  if (slide.cards) {
    slide.cards.forEach((c) => {
      c.points.forEach((pt) => talkingPoints.push(`${c.title}: ${pt}`));
    });
  }

  return {
    detailedExplanation: slide.leadParagraph || slide.subtitle,
    talkingPoints: talkingPoints.slice(0, 6),
    academicCitation:
      slide.academicCitation ||
      'Kotler & Pfoertsch B2B Marketing · Gartner B2B Buying Journey · Siemens Xcelerator · Maersk',
  };
}

export type LeftVisualWidgetType =
  | 'intro-industrial-flow'
  | 'b2b-market-buying-center'
  | 'four-ps-transform'
  | 'digital-pricing-models'
  | 'digital-distribution-flow'
  | 'b2b-digital-funnel'
  | 'conclusion-recs'
  | 'clean-fallback';

export function getSlideVisualWidgetType(slide: SlideData): LeftVisualWidgetType {
  if (slide.id === 2) return 'intro-industrial-flow';
  if (slide.id === 3) return 'b2b-market-buying-center';
  if (slide.id === 4) return 'four-ps-transform';
  if (slide.id === 5) return 'digital-pricing-models';
  if (slide.id === 6) return 'digital-distribution-flow';
  if (slide.id === 7) return 'b2b-digital-funnel';
  if (slide.id === 8) return 'conclusion-recs';
  return 'clean-fallback';
}
