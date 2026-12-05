export type SlideLayoutType =
  | 'cover'
  | 'cards-grid'
  | 'comparison-table'
  | 'flow-rtl'
  | 'closing';

export interface ContentCard {
  title: string;
  subtitle?: string;
  points: string[];
  tag?: string;
}

export interface SlideData {
  id: number;
  sectionNumber: number; // 1 to 4
  sectionTitle: string;
  subSectionTitle?: string;
  presenterStudent: string;
  layout: SlideLayoutType;
  title: string;
  subtitle: string;
  academicCitation?: string;
  leadParagraph?: string;
  cards?: ContentCard[];
  keyTakeaway?: string;
}
