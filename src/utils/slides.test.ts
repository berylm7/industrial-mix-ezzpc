import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_SLIDES, TOTAL_SLIDES_COUNT } from '../data/allSlides';
import {
  deriveConciseBullets,
  formatAcademicBreadcrumb,
  getSlideVisualWidgetType,
} from './presentationHelpers';

test('Presentation has exactly 8 sequential slides (1..8) with exact cover title and subtitle', () => {
  assert.equal(ALL_SLIDES.length, 8);
  assert.equal(TOTAL_SLIDES_COUNT, 8);
  assert.equal(ALL_SLIDES[0].title, 'المزيج التسويقي الصناعي الرقمي');
  assert.equal(ALL_SLIDES[0].subtitle, 'من النموذج التقليدي (4Ps) إلى استراتيجيات B2B الذكية');

  ALL_SLIDES.forEach((slide, idx) => {
    assert.equal(slide.id, idx + 1);
    assert.ok(slide.title.trim().length > 0);
    assert.ok(slide.sectionTitle.trim().length > 0);
  });
});

test('Zero legacy PM Standards, Battle Game, or Phantom Blade terms remain', () => {
  const forbidden = [
    'معركة المعايير',
    'زومبي',
    'PMBOK',
    'PRINCE2',
    'IPMA',
    'ISO 21502',
    'Scrum',
    '5273',
    'Phantom Blade',
    'Steam',
  ];
  const serialized = JSON.stringify(ALL_SLIDES);
  for (const term of forbidden) {
    assert.equal(serialized.includes(term), false, `Forbidden legacy term found: ${term}`);
  }
});

test('Every slide has 3 to 4 distinct open bullets and maps to a dedicated visual diagram', () => {
  const seenTitles = new Set<string>();
  for (const slide of ALL_SLIDES) {
    assert.equal(seenTitles.has(slide.title), false, `Duplicate slide title: ${slide.title}`);
    seenTitles.add(slide.title);

    const bullets = deriveConciseBullets(slide);
    assert.ok(bullets.length >= 3 && bullets.length <= 4, `Slide ${slide.id} should have 3-4 bullets`);
    assert.ok(formatAcademicBreadcrumb(slide).length > 3);
    assert.ok(getSlideVisualWidgetType(slide).length > 0);
  }
});
