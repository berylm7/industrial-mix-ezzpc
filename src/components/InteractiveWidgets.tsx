import React from 'react';
import { Table2, Users } from 'lucide-react';
import { BidiText } from './BidiText';

/**
 * SLIDE 3 — Chapter 1 / Req 1:
 * Combined Open Comparison Table (B2C vs B2B) + Buying Center (مركز الشراء) Animated SVG
 */
export const B2bMarketAndBuyingCenterVisual: React.FC = () => {
  const rows = [
    {
      criterion: 'نوع الطلب',
      b2c: 'طلب مباشر نهائي',
      b2b: 'طلب مشتق (Derived Demand)',
    },
    {
      criterion: 'عدد المشترين',
      b2c: 'كبير جداً ومنتشر',
      b2b: 'محدود ومتركّز جغرافياً',
    },
    {
      criterion: 'قيمة الصفقة',
      b2c: 'منخفضة إلى متوسطة',
      b2b: 'مرتفعة وعقود طويلة الأمد',
    },
    {
      criterion: 'طول دورة الشراء',
      b2c: 'قصيرة وسريعة غالباً',
      b2b: 'طويلة وتمر بموافقات تقنية ومالية',
    },
  ];

  return (
    <div
      dir="rtl"
      className="w-full h-full rounded-2xl bg-[#27272A] border border-[#3F3F46] p-3.5 sm:p-4 flex flex-col justify-between gap-3 shadow-lg slide-visual-reveal"
    >
      {/* Part A: Open B2C vs B2B Comparison Table */}
      <div className="space-y-2 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs sm:text-sm font-black text-[#FFFFFF] flex items-center gap-1.5">
            <Table2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
            مقارنة مفتوحة: السوق الاستهلاكي (B2C) مقابل الصناعي (B2B)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse rounded-xl overflow-hidden bg-[#18181B] border border-[#3F3F46] text-[11.5px]">
            <thead>
              <tr className="bg-[#202024] border-b border-[#3F3F46]">
                <th className="p-2 font-black text-[#A1A1AA]">المعيار</th>
                <th className="p-2 font-black text-[#F59E0B]">السوق الاستهلاكي (B2C)</th>
                <th className="p-2 font-black text-[#38BDF8]">السوق الصناعي (B2B)</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, idx) => (
                <tr key={idx} className="border-b border-[#27272A] last:border-0">
                  <td className="p-2 font-black text-[#FFFFFF] whitespace-nowrap">{r.criterion}</td>
                  <td className="p-2 text-[#D4D4D8]">{r.b2c}</td>
                  <td className="p-2 text-[#E0F2FE] font-bold">
                    <BidiText text={r.b2b} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Part B: Buying Center (مركز الشراء) Animated SVG */}
      <div className="rounded-xl bg-[#18181B] border border-[#3F3F46] p-3 flex-1 flex flex-col justify-between gap-1.5 min-h-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-black text-[#10B981] flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 shrink-0" />
            مخطط مركز الشراء (Buying Center — 5 أدوار)
          </span>
          <span className="text-[10px] font-bold text-[#A1A1AA]">قرار شرائي جماعي</span>
        </div>

        <svg
          viewBox="0 0 540 105"
          className="w-full h-auto max-h-[104px] select-none my-auto"
          role="img"
          aria-label="أدوار مركز الشراء الخمسة"
        >
          {/* Flowing RTL connecting line across all 5 roles */}
          <line x1="490" y1="44" x2="50" y2="44" stroke="#38BDF8" strokeWidth="2.4" className="animate-svg-flow" />
          <circle r="4" fill="#10B981">
            <animateMotion dur="2.8s" repeatCount="indefinite" path="M 490 44 L 50 44" />
          </circle>

          {[
            { x: 486, label: 'المبادر', sub: 'Initiator', color: '#38BDF8' },
            { x: 378, label: 'المؤثر التقني', sub: 'Influencer', color: '#A855F7' },
            { x: 270, label: 'المشتري', sub: 'Buyer', color: '#F59E0B' },
            { x: 162, label: 'صاحب القرار', sub: 'Decider', color: '#10B981' },
            { x: 54, label: 'المستخدم', sub: 'User', color: '#38BDF8' },
          ].map((role, i) => (
            <g key={role.label}>
              <rect
                x={role.x - 46}
                y="14"
                width="92"
                height="62"
                rx="10"
                fill="#27272A"
                stroke={role.color}
                strokeWidth="1.8"
              />
              <text x={role.x} y="36" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
                {role.label}
              </text>
              <text x={role.x} y="54" textAnchor="middle" fill={role.color} fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                {role.sub}
              </text>
              <text x={role.x} y="92" textAnchor="middle" fill="#A1A1AA" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                0{i + 1}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};
