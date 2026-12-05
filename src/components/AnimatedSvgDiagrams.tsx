import React from 'react';
import { BidiText } from './BidiText';
import {
  Sparkles,
  CheckCircle2,
  Award,
  Layers,
  TrendingUp,
  Cpu,
  Truck,
  Megaphone,
} from 'lucide-react';

/**
 * SLIDE 2 — Introduction: Auto-Animated RTL Flowchart
 * (تغير سلوك المشتري الصناعي -> رقمنة عناصر المزيج الأربعة -> بناء ميزة تنافسية واستدامة العقود)
 */
export const IntroIndustrialFlowDiagram: React.FC = () => (
  <div
    dir="rtl"
    className="w-full h-full rounded-2xl bg-[#27272A] border border-[#3F3F46] p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-lg slide-visual-reveal"
  >
    <div className="flex items-center justify-between border-b border-[#3F3F46] pb-2.5 shrink-0">
      <span className="text-xs sm:text-sm font-black text-[#FFFFFF]">
        مسار التحول الرقمي في التسويق الصناعي (B2B)
      </span>
      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#18181B] border border-[#38BDF8]/40 text-[#38BDF8]">
        مخطط سهمي تلقائي
      </span>
    </div>

    <div className="flex-1 flex items-center justify-center min-h-0">
      <svg
        viewBox="0 0 540 245"
        className="w-full h-auto max-h-[255px] select-none"
        role="img"
        aria-label="مخطط التحول من تغير سلوك المشتري إلى رقمنة المزيج والميزة التنافسية"
      >
        {/* 1. Buyer Behavior Shift (Right) */}
        <rect x="372" y="36" width="154" height="168" rx="16" fill="#18181B" stroke="#F59E0B" strokeWidth="2.2" />
        <text x="449" y="68" textAnchor="middle" fill="#F59E0B" fontSize="12.5" fontWeight="800">
          1. تغير سلوك المشتري
        </text>
        <text x="449" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="11">
          • بحث رقمي قبل التفاوض
        </text>
        <text x="449" y="122" textAnchor="middle" fill="#FFFFFF" fontSize="11">
          • مقارنة فورية للمواصفات
        </text>
        <text x="449" y="148" textAnchor="middle" fill="#FFFFFF" fontSize="11">
          • تفضيل الخدمة الذاتية
        </text>
        <text x="449" y="182" textAnchor="middle" fill="#FCD34D" fontSize="10" fontWeight="700">
          (تراجع البيع التقليدي وحده)
        </text>

        {/* Animated Arrow 1 -> 2 */}
        <line x1="368" y1="120" x2="342" y2="120" stroke="#38BDF8" strokeWidth="3" className="animate-svg-flow" />
        <polygon points="338,120 349,113 349,127" fill="#38BDF8" />
        <circle r="4.5" fill="#38BDF8">
          <animateMotion dur="1.7s" repeatCount="indefinite" path="M 368 120 L 340 120" />
        </circle>

        {/* 2. Digitizing the 4Ps (Center) */}
        <rect x="192" y="24" width="144" height="192" rx="16" fill="#18181B" stroke="#38BDF8" strokeWidth="2.6" />
        <text x="264" y="54" textAnchor="middle" fill="#38BDF8" fontSize="12.5" fontWeight="800">
          2. رقمنة المزيج (4Ps)
        </text>
        <rect x="208" y="68" width="112" height="24" rx="6" fill="#27272A" />
        <text x="264" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
          منتج ذكي (IoT / SaaS)
        </text>
        <rect x="208" y="98" width="112" height="24" rx="6" fill="#27272A" />
        <text x="264" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
          تسعير مرن (CPQ)
        </text>
        <rect x="208" y="128" width="112" height="24" rx="6" fill="#27272A" />
        <text x="264" y="144" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
          توزيع B2B وEDI/ERP
        </text>
        <rect x="208" y="158" width="112" height="24" rx="6" fill="#27272A" />
        <text x="264" y="174" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
          ترويج LinkedIn وABM
        </text>
        <text x="264" y="202" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontWeight="700">
          (منظومة بيانات متكاملة)
        </text>

        {/* Animated Arrow 2 -> 3 */}
        <line x1="188" y1="120" x2="162" y2="120" stroke="#10B981" strokeWidth="3" className="animate-svg-flow" />
        <polygon points="158,120 169,113 169,127" fill="#10B981" />
        <circle r="4.5" fill="#10B981">
          <animateMotion dur="1.7s" begin="0.5s" repeatCount="indefinite" path="M 188 120 L 160 120" />
        </circle>

        {/* 3. Competitive Advantage & Contract Sustainability (Left) */}
        <rect x="14" y="36" width="142" height="168" rx="16" fill="#18181B" stroke="#10B981" strokeWidth="2.4" />
        <text x="85" y="68" textAnchor="middle" fill="#10B981" fontSize="12.5" fontWeight="800">
          3. الميزة التنافسية
        </text>
        <text x="85" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="11">
          • تسريع إغلاق الصفقات
        </text>
        <text x="85" y="122" textAnchor="middle" fill="#FFFFFF" fontSize="11">
          • رفع القيمة المضافة
        </text>
        <text x="85" y="148" textAnchor="middle" fill="#FFFFFF" fontSize="11">
          • استدامة عقود B2B
        </text>
        <text x="85" y="182" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="700">
          (شراكة طويلة الأمد)
        </text>
      </svg>
    </div>

    <div className="rounded-xl bg-[#18181B] border border-[#3F3F46] px-3.5 py-2 text-xs text-[#F4F4F5] flex items-center gap-2 shrink-0">
      <Sparkles className="w-4 h-4 text-[#F59E0B] shrink-0" />
      <span>التحول الرقمي لا يُلغي العلاقة التجارية في B2B، بل يعزّزها بالسرعة والشفافية والبيانات.</span>
    </div>
  </div>
);

/**
 * SLIDE 4 — Chapter 1 / Req 2: 4Ps Traditional -> Digital Modern Transformation Flowchart
 */
export const FourPsTransformationDiagram: React.FC = () => {
  const rows = [
    {
      traditional: 'المنتج (Product)',
      tradSub: 'آلة أو مادة خام ثابتة',
      digital: 'حلول ذكية متصلة (IoT / SaaS) وتخصيص رقمي',
      color: '#38BDF8',
    },
    {
      traditional: 'السعر (Price)',
      tradSub: 'تسعير تقليدي جامد',
      digital: 'تسعير ديناميكي مرن، اشتراكات، وأنظمة CPQ آلية',
      color: '#10B981',
    },
    {
      traditional: 'التوزيع (Place)',
      tradSub: 'وسطاء ومندوبون فقط',
      digital: 'بوابات B2B ذاتية الخدمة وسلاسل إمداد رقمية',
      color: '#F59E0B',
    },
    {
      traditional: 'الترويج (Promotion)',
      tradSub: 'معارض واتصال مباشر',
      digital: 'محتوى تقني، LinkedIn، وتسويق قائم على الحسابات (ABM)',
      color: '#A855F7',
    },
  ];

  return (
    <div
      dir="rtl"
      className="w-full h-full rounded-2xl bg-[#27272A] border border-[#3F3F46] p-4 sm:p-5 flex flex-col justify-between gap-2.5 shadow-lg slide-visual-reveal"
    >
      <div className="flex items-center justify-between border-b border-[#3F3F46] pb-2 shrink-0">
        <span className="text-xs sm:text-sm font-black text-[#FFFFFF]">
          مخطط التحول البصري: من 4Ps التقليدي ◄ المزيج الصناعي الرقمي
        </span>
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#18181B] border border-[#38BDF8]/40 text-[#38BDF8]">
          4 تحولات جوهرية
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-2.5 min-h-0">
        {rows.map((row, idx) => (
          <div
            key={row.traditional}
            className={`grid grid-cols-12 items-center gap-2 slide-stagger-${idx + 1}`}
          >
            {/* Traditional Box (Right) */}
            <div className="col-span-4 rounded-xl bg-[#18181B] border border-[#3F3F46] px-3 py-2">
              <div className="text-xs font-black text-[#FFFFFF]">
                <BidiText text={row.traditional} />
              </div>
              <div className="text-[10.5px] text-[#A1A1AA]">{row.tradSub}</div>
            </div>

            {/* Flowing Animated SVG Arrow (Center) */}
            <div className="col-span-1 flex items-center justify-center">
              <svg viewBox="0 0 42 20" className="w-full h-5 select-none">
                <line x1="40" y1="10" x2="8" y2="10" stroke={row.color} strokeWidth="2.6" className="animate-svg-flow" />
                <polygon points="3,10 12,5 12,15" fill={row.color} />
              </svg>
            </div>

            {/* Modern Digital Box (Left) */}
            <div
              className="col-span-7 rounded-xl bg-[#18181B] border px-3 py-2.5 shadow-sm"
              style={{ borderColor: `${row.color}88` }}
            >
              <div className="text-xs sm:text-[13px] font-bold text-[#FFFFFF] leading-snug">
                <BidiText text={row.digital} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * SLIDE 5 — Chapter 2 / Req 1: 3 Flexible Digital B2B Pricing Models Comparison
 */
export const DigitalPricingModelsDiagram: React.FC = () => {
  const models = [
    {
      badge: 'Usage-Based',
      title: '1. التسعير حسب الاستخدام والقيمة',
      desc: 'يدفع العميل مقابل ساعات التشغيل الفعلية أو حجم الإنتاج المحقق بدلاً من شراء الأصل بالكامل.',
      example: 'مثال: الدفع مقابل ساعة تشغيل محرك أو طن إنتاج.',
      color: '#38BDF8',
    },
    {
      badge: 'SaaS / PaaS',
      title: '2. نماذج الاشتراك السحابي الدوري',
      desc: 'اشتراك شهري أو سنوي يشمل البرمجيات الصناعية، التحديثات، ولوحات الصيانة التنبؤية (IoT).',
      example: 'مثال: اشتراكات منصة Siemens Xcelerator.',
      color: '#10B981',
    },
    {
      badge: 'CPQ Systems',
      title: '3. أنظمة التخصيص والتسعير الآلي الفوري',
      desc: 'تكوين المواصفات التقنية المعقدة وحساب السعر وإصدار عرض رسمي دقيق خلال دقائق بدون أخطاء.',
      example: 'Configure · Price · Quote في الصفقات المخصصة.',
      color: '#F59E0B',
    },
  ];

  return (
    <div
      dir="rtl"
      className="w-full h-full rounded-2xl bg-[#27272A] border border-[#3F3F46] p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-lg slide-visual-reveal"
    >
      <div className="flex items-center justify-between border-b border-[#3F3F46] pb-2.5 shrink-0">
        <span className="text-xs sm:text-sm font-black text-[#FFFFFF] flex items-center gap-2">
          <Cpu className="w-4 h-4 text-[#10B981]" />
          مقارنة نماذج التسعير الصناعي الرقمي المرن (3 نماذج)
        </span>
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#18181B] border border-[#F59E0B]/40 text-[#F59E0B]">
          تسعير القيمة
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-2.5 min-h-0">
        {models.map((m, idx) => (
          <div
            key={m.badge}
            className={`rounded-xl bg-[#18181B] border p-3 flex flex-col gap-1 slide-stagger-${idx + 1}`}
            style={{ borderColor: `${m.color}66` }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-black text-[#FFFFFF]">{m.title}</span>
              <span
                dir="ltr"
                className="font-mono text-[10.5px] font-black px-2 py-0.5 rounded bg-[#27272A] border shrink-0"
                style={{ color: m.color, borderColor: `${m.color}66` }}
              >
                {m.badge}
              </span>
            </div>
            <p className="text-xs text-[#E4E4E7] leading-relaxed">
              <BidiText text={m.desc} />
            </p>
            <div className="text-[11px] font-bold" style={{ color: m.color }}>
              <BidiText text={m.example} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * SLIDE 6 — Chapter 2 / Req 2: Auto-Animated Digital Distribution Path (Portals / Marketplaces / EDI+ERP)
 */
export const DigitalDistributionFlowDiagram: React.FC = () => (
  <div
    dir="rtl"
    className="w-full h-full rounded-2xl bg-[#27272A] border border-[#3F3F46] p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-lg slide-visual-reveal"
  >
    <div className="flex items-center justify-between border-b border-[#3F3F46] pb-2.5 shrink-0">
      <span className="text-xs sm:text-sm font-black text-[#FFFFFF] flex items-center gap-2">
        <Truck className="w-4 h-4 text-[#F59E0B]" />
        مسار التوزيع الصناعي الرقمي وسلاسل الإمداد الذكية
      </span>
      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#18181B] border border-[#F59E0B]/40 text-[#F59E0B]">
        مثال: Maersk
      </span>
    </div>

    <div className="flex-1 flex items-center justify-center min-h-0">
      <svg
        viewBox="0 0 540 245"
        className="w-full h-auto max-h-[255px] select-none"
        role="img"
        aria-label="مسار التوزيع الصناعي الرقمي بين المصنع والمشتري"
      >
        {/* Right: Industrial Supplier ERP */}
        <rect x="412" y="64" width="114" height="116" rx="14" fill="#18181B" stroke="#38BDF8" strokeWidth="2.4" />
        <text x="469" y="96" textAnchor="middle" fill="#38BDF8" fontSize="12" fontWeight="800">
          المورّد / المصنع
        </text>
        <text x="469" y="120" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          Supplier ERP
        </text>
        <text x="469" y="144" textAnchor="middle" fill="#D4D4D8" fontSize="9.5">
          مخزون + إنتاج
        </text>
        <text x="469" y="164" textAnchor="middle" fill="#7DD3FC" fontSize="9.5">
          مزامنة لحظية
        </text>

        {/* Center 3 Digital Channels */}
        {/* Channel 1: Self-Service Portals */}
        <rect x="176" y="14" width="188" height="62" rx="12" fill="#18181B" stroke="#10B981" strokeWidth="2.2" />
        <text x="270" y="38" textAnchor="middle" fill="#10B981" fontSize="11.5" fontWeight="800">
          1. بوابات B2B الذاتية
        </text>
        <text x="270" y="58" textAnchor="middle" fill="#F4F4F5" fontSize="10">
          B2B Self-Service Portals (24/7)
        </text>

        {/* Channel 2: Global B2B Marketplaces */}
        <rect x="176" y="92" width="188" height="62" rx="12" fill="#18181B" stroke="#F59E0B" strokeWidth="2.2" />
        <text x="270" y="116" textAnchor="middle" fill="#F59E0B" fontSize="11.5" fontWeight="800">
          2. الأسواق الصناعية العالمية
        </text>
        <text x="270" y="136" textAnchor="middle" fill="#F4F4F5" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          Alibaba B2B · Thomasnet
        </text>

        {/* Channel 3: EDI + Direct ERP Integration */}
        <rect x="176" y="170" width="188" height="62" rx="12" fill="#18181B" stroke="#A855F7" strokeWidth="2.2" />
        <text x="270" y="194" textAnchor="middle" fill="#A855F7" fontSize="11.5" fontWeight="800">
          3. الربط الآلي (EDI + ERP)
        </text>
        <text x="270" y="214" textAnchor="middle" fill="#F4F4F5" fontSize="10">
          سلاسل شحن ذكية (مثال: Maersk)
        </text>

        {/* Left: Industrial Buyer ERP */}
        <rect x="14" y="64" width="114" height="116" rx="14" fill="#18181B" stroke="#10B981" strokeWidth="2.4" />
        <text x="71" y="96" textAnchor="middle" fill="#10B981" fontSize="12" fontWeight="800">
          المشتري الصناعي
        </text>
        <text x="71" y="120" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          Buyer ERP
        </text>
        <text x="71" y="144" textAnchor="middle" fill="#D4D4D8" fontSize="9.5">
          توريد تلقائي
        </text>
        <text x="71" y="164" textAnchor="middle" fill="#6EE7B7" fontSize="9.5">
          تتبع مباشر للشحن
        </text>

        {/* Animated Connectors Supplier -> Channels -> Buyer */}
        <line x1="410" y1="98" x2="366" y2="46" stroke="#10B981" strokeWidth="2.2" className="animate-svg-flow" />
        <line x1="410" y1="122" x2="366" y2="122" stroke="#F59E0B" strokeWidth="2.4" className="animate-svg-flow" />
        <line x1="410" y1="146" x2="366" y2="198" stroke="#A855F7" strokeWidth="2.2" className="animate-svg-flow" />

        <line x1="174" y1="46" x2="130" y2="98" stroke="#10B981" strokeWidth="2.2" className="animate-svg-flow" />
        <line x1="174" y1="122" x2="130" y2="122" stroke="#F59E0B" strokeWidth="2.4" className="animate-svg-flow" />
        <line x1="174" y1="198" x2="130" y2="146" stroke="#A855F7" strokeWidth="2.2" className="animate-svg-flow" />

        <circle r="4" fill="#F59E0B">
          <animateMotion dur="2s" repeatCount="indefinite" path="M 410 122 L 130 122" />
        </circle>
      </svg>
    </div>
  </div>
);

/**
 * SLIDE 7 — Chapter 2 / Req 3: Auto-Animated B2B Digital Promotion Funnel
 */
export const B2bDigitalFunnelDiagram: React.FC = () => (
  <div
    dir="rtl"
    className="w-full h-full rounded-2xl bg-[#27272A] border border-[#3F3F46] p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-lg slide-visual-reveal"
  >
    <div className="flex items-center justify-between border-b border-[#3F3F46] pb-2.5 shrink-0">
      <span className="text-xs sm:text-sm font-black text-[#FFFFFF] flex items-center gap-2">
        <Megaphone className="w-4 h-4 text-[#A855F7]" />
        قمع الترويج الصناعي الرقمي (B2B Digital Funnel)
      </span>
      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#18181B] border border-[#A855F7]/40 text-[#A855F7]">
        من الوعي إلى العقد
      </span>
    </div>

    <div className="flex-1 flex items-center justify-center min-h-0">
      <svg
        viewBox="0 0 540 248"
        className="w-full h-auto max-h-[255px] select-none"
        role="img"
        aria-label="قمع الترويج الصناعي الرقمي B2B"
      >
        {/* Stage 1 (Top / Widest): Technical Content */}
        <polygon points="34,14 506,14 470,76 70,76" fill="#18181B" stroke="#38BDF8" strokeWidth="2.4" />
        <text x="270" y="38" textAnchor="middle" fill="#38BDF8" fontSize="13" fontWeight="800">
          1. التسويق بالمحتوى التقني (جذب وبناء الثقة)
        </text>
        <text x="270" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="11">
          الكتيبات البيضاء (Whitepapers) · دراسات الحالة · الندوات الافتراضية (Webinars)
        </text>

        {/* Flow Arrow 1 -> 2 */}
        <line x1="270" y1="78" x2="270" y2="94" stroke="#38BDF8" strokeWidth="3" className="animate-svg-flow" />
        <polygon points="270,97 263,88 277,88" fill="#38BDF8" />

        {/* Stage 2 (Middle): LinkedIn Professional Targeting */}
        <polygon points="78,98 462,98 424,158 116,158" fill="#18181B" stroke="#A855F7" strokeWidth="2.4" />
        <text x="270" y="122" textAnchor="middle" fill="#A855F7" fontSize="13" fontWeight="800">
          2. منصة LinkedIn والاستهداف المهني الدقيق
        </text>
        <text x="270" y="144" textAnchor="middle" fill="#FFFFFF" fontSize="11">
          استهداف صناع القرار حسب المسمى الوظيفي · القطاع · حجم المؤسسة
        </text>

        {/* Flow Arrow 2 -> 3 */}
        <line x1="270" y1="160" x2="270" y2="176" stroke="#10B981" strokeWidth="3" className="animate-svg-flow" />
        <polygon points="270,179 263,170 277,170" fill="#10B981" />

        {/* Stage 3 (Bottom / Focused): ABM + CRM Automation */}
        <polygon points="124,180 416,180 384,238 156,238" fill="#18181B" stroke="#10B981" strokeWidth="2.6" />
        <text x="270" y="204" textAnchor="middle" fill="#10B981" fontSize="13" fontWeight="800">
          3. التسويق القائم على الحسابات (ABM)
        </text>
        <text x="270" y="225" textAnchor="middle" fill="#FFFFFF" fontSize="10.5">
          شركات عالية القيمة بدعم CRM وأتمتة التسويق ◄ إغلاق العقد
        </text>

        {/* Animated Flowing Particle Down the Funnel */}
        <circle r="4.5" fill="#F59E0B">
          <animateMotion dur="2.6s" repeatCount="indefinite" path="M 270 30 L 270 226" />
        </circle>
      </svg>
    </div>
  </div>
);

/**
 * SLIDE 8 — Conclusion Left Column: 3 Open Practical Recommendations (Zero Duplication!)
 */
export const ConclusionRecommendationsPanel: React.FC = () => {
  const recs = [
    {
      num: '01',
      title: 'اعتماد بوابات طلب ذاتية وأنظمة CPQ',
      desc: 'تمكين العملاء الصناعيين من تخصيص المواصفات والحصول على عروض أسعار فورية وإعادة الطلب آلياً.',
      color: '#38BDF8',
    },
    {
      num: '02',
      title: 'مواءمة التسويق والمبيعات عبر CRM وABM',
      desc: 'توحيد بيانات الحسابات الاستراتيجية بين فريقي التسويق والمبيعات لرفع معدل إغلاق الصفقات الكبرى.',
      color: '#10B981',
    },
    {
      num: '03',
      title: 'إنتاج محتوى تقني يخاطب مركز الشراء كاملاً',
      desc: 'تقديم كتيبات بيضاء ودراسات حالة تجيب عن تساؤلات المهندسين (تقنياً) والمديرين (مالياً واستراتيجياً).',
      color: '#F59E0B',
    },
  ];

  return (
    <div
      dir="rtl"
      className="w-full h-full rounded-2xl bg-[#27272A] border border-[#3F3F46] p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-lg slide-visual-reveal"
    >
      <div className="flex items-center justify-between border-b border-[#3F3F46] pb-2.5 shrink-0">
        <span className="text-xs sm:text-sm font-black text-[#FFFFFF] flex items-center gap-2">
          <Award className="w-4 h-4 text-[#F59E0B]" />
          التوصيات العملية (3 محاور تطبيقية)
        </span>
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#18181B] border border-[#10B981]/40 text-[#10B981]">
          خارطة عمل B2B
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-2.5">
        {recs.map((rec, idx) => (
          <div
            key={rec.num}
            className={`rounded-xl bg-[#18181B] border border-[#3F3F46] p-3.5 flex items-start gap-3 slide-stagger-${
              idx + 1
            }`}
          >
            <span
              className="w-7 h-7 rounded-lg font-mono text-xs font-black flex items-center justify-center shrink-0 border"
              style={{ color: rec.color, borderColor: rec.color, backgroundColor: '#27272A' }}
            >
              {rec.num}
            </span>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-black text-[#FFFFFF] mb-0.5">
                <BidiText text={rec.title} />
              </div>
              <p className="text-xs text-[#D4D4D8] leading-relaxed">
                <BidiText text={rec.desc} />
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-[#18181B] border border-[#10B981]/40 px-3 py-2 text-xs text-[#F4F4F5] flex items-center justify-between gap-2 shrink-0">
        <span className="flex items-center gap-1.5 font-bold">
          <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
          شكراً لحسن الإصغاء — نرحب بأسئلتكم ومناقشاتكم.
        </span>
        <TrendingUp className="w-4 h-4 text-[#38BDF8] shrink-0" />
      </div>
    </div>
  );
};

export const CleanVisualFallback: React.FC<{ title: string; subtitle: string }> = ({
  title,
  subtitle,
}) => (
  <div
    dir="rtl"
    className="w-full h-full rounded-2xl bg-[#27272A] border border-[#3F3F46] p-5 flex flex-col items-center justify-center text-center gap-3 shadow-lg slide-visual-reveal"
  >
    <div className="w-12 h-12 rounded-xl bg-[#18181B] border border-[#38BDF8]/50 flex items-center justify-center">
      <Layers className="w-6 h-6 text-[#38BDF8]" />
    </div>
    <h3 className="text-base font-black text-[#FFFFFF]">
      <BidiText text={title} />
    </h3>
    <p className="text-xs text-[#D4D4D8] max-w-sm">
      <BidiText text={subtitle} />
    </p>
  </div>
);
