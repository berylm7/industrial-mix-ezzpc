import React from 'react';
import { SlideData } from '../types/slides';
import { BidiText } from './BidiText';
import {
  deriveConciseBullets,
  formatAcademicBreadcrumb,
  getSlideVisualWidgetType,
} from '../utils/presentationHelpers';
import { B2bMarketAndBuyingCenterVisual } from './InteractiveWidgets';
import {
  IntroIndustrialFlowDiagram,
  FourPsTransformationDiagram,
  DigitalPricingModelsDiagram,
  DigitalDistributionFlowDiagram,
  B2bDigitalFunnelDiagram,
  ConclusionRecommendationsPanel,
  CleanVisualFallback,
} from './AnimatedSvgDiagrams';
import {
  Sparkles,
  BookOpen,
  Lightbulb,
  CheckCircle2,
  User,
  Compass,
  ChevronLeft,
} from 'lucide-react';

interface SlideCanvasProps {
  slide: SlideData;
  onSelectSlide?: (slideIndex: number) => void;
}

const ACCENT_COLORS = ['#38BDF8', '#10B981', '#F59E0B', '#A855F7'] as const;
const STAGGER_CLASSES = [
  'slide-stagger-1',
  'slide-stagger-2',
  'slide-stagger-3',
  'slide-stagger-4',
] as const;

export const SlideCanvas: React.FC<SlideCanvasProps> = ({ slide, onSelectSlide }) => {
  const conciseBullets = deriveConciseBullets(slide);
  const breadcrumb = formatAcademicBreadcrumb(slide);
  const widgetType = getSlideVisualWidgetType(slide);

  const renderLeftVisualContent = () => {
    switch (widgetType) {
      case 'intro-industrial-flow':
        return <IntroIndustrialFlowDiagram />;
      case 'b2b-market-buying-center':
        return <B2bMarketAndBuyingCenterVisual />;
      case 'four-ps-transform':
        return <FourPsTransformationDiagram />;
      case 'digital-pricing-models':
        return <DigitalPricingModelsDiagram />;
      case 'digital-distribution-flow':
        return <DigitalDistributionFlowDiagram />;
      case 'b2b-digital-funnel':
        return <B2bDigitalFunnelDiagram />;
      case 'conclusion-recs':
        return <ConclusionRecommendationsPanel />;
      case 'clean-fallback':
      default:
        return <CleanVisualFallback title={slide.title} subtitle={slide.subtitle} />;
    }
  };

  // SLIDE 1 — Cover Slide with Open Visual Navigation Roadmap
  if (slide.layout === 'cover') {
    const roadmapTargets = [1, 2, 4, 7]; // Slide indices: Intro(2), Ch1(3), Ch2(5), Conclusion(8)
    const coverPillars = conciseBullets.slice(0, 4);

    return (
      <div className="w-full max-w-full min-h-full lg:h-full flex flex-col justify-start lg:justify-between p-4 md:p-6 lg:p-8 relative overflow-x-hidden bg-[#18181B] select-none animate-fadeIn gap-4 lg:gap-0">
        {/* Top Academic Header */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#3F3F46] pb-3 shrink-0">
          <div className="flex items-center gap-2 bg-[#27272A] border border-[#3F3F46] px-3 sm:px-3.5 py-1.5 rounded-lg max-w-full">
            <BookOpen className="w-4 h-4 text-[#38BDF8] shrink-0" />
            <span className="text-xs sm:text-sm font-bold text-[#FFFFFF]">
              عرض تقديمي أكاديمي — التسويق الصناعي الرقمي (B2B)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {slide.academicCitation && (
              <div className="hidden md:flex items-center gap-2 bg-[#27272A] px-3 py-1 rounded-lg border border-[#3F3F46] text-xs text-[#F4F4F5] font-medium">
                <BidiText text={slide.academicCitation} />
              </div>
            )}
            <div className="inline-flex items-center gap-1.5 bg-[#27272A] border border-[#38BDF8]/50 px-2.5 py-1 rounded-lg text-xs font-black text-[#38BDF8] shrink-0">
              <User className="w-3.5 h-3.5 shrink-0" />
              <span>{slide.presenterStudent}</span>
            </div>
          </div>
        </div>

        {/* Main Cover Content */}
        <div className="relative z-10 lg:my-auto py-1 lg:py-3 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch w-full max-w-full">
          {/* Right: Title + Subtitle + 4 Open Visual Navigation Cards */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4 text-right min-w-0">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#27272A] border border-[#3F3F46] text-[#FFFFFF] text-xs font-bold max-w-full">
                <Sparkles className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                <span>بحث أكاديمي منظم — 8 شرائح مركزة ومخططات تلقائية</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#FFFFFF] leading-tight tracking-tight break-words">
                {slide.title}
              </h1>

              <p className="text-sm sm:text-lg text-[#38BDF8] font-bold leading-relaxed break-words">
                <BidiText text={slide.subtitle} />
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
              {coverPillars.map((pillar, i) => {
                const badgeColor = ACCENT_COLORS[i % ACCENT_COLORS.length];
                const stagger = STAGGER_CLASSES[i % STAGGER_CLASSES.length];
                const targetIdx = roadmapTargets[i] ?? 1;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => onSelectSlide?.(targetIdx)}
                    className={`text-right bg-[#27272A] border border-[#3F3F46] hover:border-[#71717A] rounded-xl p-3.5 flex flex-col gap-1.5 shadow-md transition-all cursor-pointer min-w-0 group ${stagger}`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-6 h-6 rounded-md bg-[#18181B] border font-mono text-xs font-black flex items-center justify-center shrink-0"
                          style={{ color: badgeColor, borderColor: badgeColor }}
                        >
                          0{i + 1}
                        </span>
                        <h3 className="text-sm font-black text-[#FFFFFF] break-words">
                          <BidiText text={pillar.title} />
                        </h3>
                      </div>
                      <ChevronLeft className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#FFFFFF] shrink-0 transition-transform group-hover:-translate-x-0.5" />
                    </div>
                    <p className="text-xs sm:text-sm text-[#E4E4E7] leading-relaxed pr-0 sm:pr-8 break-words">
                      <BidiText text={pillar.microExplanation} />
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Left: Visual Navigation Map of the 4 Digital Industrial Pillars */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#27272A] border border-[#3F3F46] rounded-2xl p-4 lg:p-5 shadow-xl min-w-0 gap-3 slide-visual-reveal">
            <div className="rounded-xl bg-[#18181B] border border-[#3F3F46] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-[#3F3F46] pb-2.5">
                <span className="text-xs font-black text-[#F59E0B] flex items-center gap-1.5">
                  <Compass className="w-4 h-4 shrink-0" />
                  خريطة محاور البحث السريعة (Digital 4Ps)
                </span>
                <span dir="ltr" className="text-[11px] font-mono font-bold text-[#10B981] bg-[#27272A] px-2 py-0.5 rounded border border-[#10B981]/40">
                  B2B 4.0
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { code: 'Product', label: 'حلول IoT والتوأم الرقمي', slideIdx: 4, color: '#38BDF8' },
                  { code: 'Price', label: 'تسعير مرن وCPQ', slideIdx: 4, color: '#10B981' },
                  { code: 'Place', label: 'بوابات B2B وEDI/ERP', slideIdx: 5, color: '#F59E0B' },
                  { code: 'Promotion', label: 'محتوى وLinkedIn وABM', slideIdx: 6, color: '#A855F7' },
                ].map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onSelectSlide?.(item.slideIdx)}
                    className="bg-[#27272A] hover:bg-[#323238] border border-[#3F3F46] rounded-xl p-2.5 text-right transition-colors cursor-pointer"
                  >
                    <div dir="ltr" className="text-xs font-black font-mono" style={{ color: item.color }}>
                      {item.code}
                    </div>
                    <div className="text-[11px] text-[#F4F4F5] font-bold mt-0.5 leading-snug">
                      <BidiText text={item.label} />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {slide.leadParagraph && (
              <div className="bg-[#18181B] border border-[#3F3F46] rounded-xl p-3.5">
                <div className="text-xs font-black text-[#FFFFFF] mb-1">
                  نطاق الدراسة المختصر:
                </div>
                <p className="text-xs sm:text-sm text-[#F4F4F5] leading-relaxed break-words">
                  <BidiText text={slide.leadParagraph} />
                </p>
              </div>
            )}

            {slide.keyTakeaway && (
              <div className="bg-[#18181B] border border-[#3F3F46] rounded-xl p-3 flex items-center gap-2.5">
                <Lightbulb className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <p className="text-xs sm:text-sm font-bold text-[#FFFFFF] leading-snug break-words">
                  <BidiText text={slide.keyTakeaway} />
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Standard Clean Academic Slide Layout (100% Open, Auto-Staggered, Zero Accordions, Zero Duplication)
  return (
    <div className="w-full max-w-full min-h-full lg:h-full flex flex-col justify-start lg:justify-between p-4 md:p-6 lg:px-8 lg:py-5 bg-[#18181B] overflow-x-hidden select-none animate-fadeIn gap-3 lg:gap-0">
      {/* HEADER */}
      <header className="flex flex-col gap-1.5 border-b border-[#3F3F46] pb-2.5 shrink-0 w-full max-w-full">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 bg-[#27272A] border border-[#3F3F46] px-3 py-1 rounded-lg max-w-full">
            <span className="w-2 h-2 rounded-full bg-[#38BDF8] shrink-0" />
            <span className="text-xs sm:text-sm font-bold text-[#FFFFFF] tracking-wide break-words">
              <BidiText text={breadcrumb} />
            </span>
          </div>

          <div className="flex items-center gap-2">
            {slide.academicCitation && (
              <div className="hidden md:flex items-center gap-1.5 text-xs font-medium text-[#F4F4F5] bg-[#27272A] px-2.5 py-1 rounded-lg border border-[#3F3F46] max-w-full">
                <span className="shrink-0">المرجع:</span>
                <span className="text-[#FFFFFF] font-bold truncate max-w-[260px] lg:max-w-[340px]">
                  <BidiText text={slide.academicCitation} />
                </span>
              </div>
            )}

            <div className="inline-flex items-center gap-1.5 text-xs font-black text-[#38BDF8] bg-[#27272A] px-2.5 py-1 rounded-lg border border-[#38BDF8]/50 shrink-0">
              <User className="w-3.5 h-3.5 shrink-0" />
              <span>{slide.presenterStudent}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-1 lg:gap-4 min-w-0">
          <h1 className="text-lg sm:text-xl md:text-2xl lg:text-[25px] font-black text-[#FFFFFF] leading-snug tracking-tight break-words">
            <BidiText text={slide.title} />
          </h1>
          {slide.subtitle && (
            <p className="text-xs sm:text-sm text-[#D4D4D8] font-medium lg:shrink-0 lg:max-w-[44%] lg:line-clamp-1 break-words">
              <BidiText text={slide.subtitle} />
            </p>
          )}
        </div>
      </header>

      {/* MAIN SPLIT SCREEN (RTL): Right = Crisp Open Bullets (5 cols) | Left = Dedicated Visual Diagram (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 lg:my-auto py-1 lg:py-2.5 flex-1 min-h-0 items-stretch w-full max-w-full">
        {/* RIGHT PANEL (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-2.5 min-h-0 min-w-0">
          <div className="flex flex-col gap-2.5 my-auto">
            {conciseBullets.map((item, idx) => {
              const accentColor = ACCENT_COLORS[idx % ACCENT_COLORS.length];
              const stagger = STAGGER_CLASSES[idx % STAGGER_CLASSES.length];

              return (
                <div
                  key={item.id}
                  className={`relative rounded-xl p-3 sm:p-3.5 flex flex-col gap-1.5 shadow-sm bg-[#27272A] border border-[#3F3F46] min-w-0 ${stagger}`}
                >
                  <div
                    className="absolute top-2.5 bottom-2.5 right-0 w-1 rounded-l-full"
                    style={{ backgroundColor: accentColor }}
                  />

                  <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 pr-2.5 min-w-0">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <span
                        className="w-6 h-6 rounded-lg text-xs font-mono font-black flex items-center justify-center shrink-0 border"
                        style={{
                          backgroundColor: '#18181B',
                          color: accentColor,
                          borderColor: accentColor,
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <h2 className="text-sm sm:text-base font-black text-[#FFFFFF] leading-snug break-words min-w-0">
                        <BidiText text={item.title} />
                      </h2>
                    </div>

                    {item.metricBadge && (
                      <span
                        dir="ltr"
                        className="text-[11px] font-mono font-black bg-[#18181B] px-2 py-0.5 rounded-md border shrink-0"
                        style={{
                          color: accentColor,
                          borderColor: `${accentColor}66`,
                        }}
                      >
                        {item.metricBadge}
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-[#F4F4F5] leading-relaxed pr-8 font-normal break-words">
                    <BidiText text={item.microExplanation} />
                  </p>
                </div>
              );
            })}
          </div>

          {slide.keyTakeaway && (
            <div className="bg-[#27272A] border border-[#3F3F46] rounded-xl px-3.5 py-2.5 flex items-center gap-3 shrink-0 shadow-sm min-w-0 slide-stagger-4">
              <div className="w-8 h-8 rounded-lg bg-[#18181B] border border-[#10B981]/50 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-black text-[#10B981] block">
                  الخلاصة السريعة:
                </span>
                <p className="text-xs sm:text-sm font-bold text-[#FFFFFF] leading-snug break-words">
                  <BidiText text={slide.keyTakeaway} />
                </p>
              </div>
            </div>
          )}
        </div>

        {/* LEFT PANEL (7 cols) */}
        <div className="lg:col-span-7 flex flex-col w-full max-w-full min-h-[290px] sm:min-h-[320px] lg:min-h-0 lg:h-full min-w-0 pb-2 lg:pb-0">
          {renderLeftVisualContent()}
        </div>
      </div>
    </div>
  );
};
