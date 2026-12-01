import React from 'react';

interface ExamIllustrationProps {
  id: string;
}

export const ExamIllustration: React.FC<ExamIllustrationProps> = ({ id }) => {
  switch (id) {
    case 'de1-tn-3':
      return (
        <svg viewBox="0 0 280 120" className="exam-svg max-w-[260px]" role="img" aria-label="Canh Thìn 2000">
          <defs>
            <linearGradient id="redCard" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>
          </defs>
          <rect x="20" y="14" width="240" height="92" rx="12" fill="url(#redCard)" stroke="#f59e0b" strokeWidth="3" />
          <rect x="28" y="22" width="224" height="76" rx="8" fill="none" stroke="#fde68a" strokeWidth="1.5" strokeDasharray="5 3" />
          <text x="140" y="54" textAnchor="middle" fill="#fef08a" fontSize="22" fontWeight="800" fontFamily="serif">
            Canh Thìn
          </text>
          <text x="140" y="84" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="800">
            2000
          </text>
        </svg>
      );

    case 'de1-tn-4':
      return (
        <svg viewBox="0 0 540 160" className="exam-svg max-w-[540px]" role="img" aria-label="Ba khoảng sân A, B, C">
          {/* A: 9m x 3m */}
          <rect x="20" y="34" width="144" height="48" fill="#4ade80" stroke="#16a34a" strokeWidth="2" rx="2" />
          <text x="92" y="24" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1e293b">9m</text>
          <text x="176" y="62" textAnchor="start" fontSize="14" fontWeight="700" fill="#1e293b">3m</text>
          <text x="92" y="138" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a">A</text>

          {/* B: 8m x 4m */}
          <rect x="225" y="28" width="128" height="64" fill="#fde047" stroke="#ca8a04" strokeWidth="2" rx="2" />
          <text x="289" y="20" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1e293b">8m</text>
          <text x="216" y="64" textAnchor="end" fontSize="14" fontWeight="700" fill="#1e293b">4m</text>
          <text x="289" y="138" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a">B</text>

          {/* C: 5m x 5m */}
          <rect x="415" y="24" width="80" height="80" fill="#7dd3fc" stroke="#0284c7" strokeWidth="2" rx="2" />
          <text x="455" y="17" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1e293b">5m</text>
          <text x="406" y="68" textAnchor="end" fontSize="14" fontWeight="700" fill="#1e293b">5m</text>
          <text x="455" y="138" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f172a">C</text>
        </svg>
      );

    case 'de1-tn-5': {
      // 6x8 grid (26px step) so square GIKM is 4x4 and roof GHI is 2 units high (angle GHI = 90 deg)
      const step = 28;
      const ox = 20;
      const oy = 18;
      const gx = (c: number) => ox + c * step;
      const gy = (r: number) => oy + r * step;
      return (
        <svg viewBox="0 0 210 245" className="exam-svg max-w-[210px]" role="img" aria-label="Hình GHIKM trên lưới ô vuông">
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={`v${i}`} x1={gx(i)} y1={gy(0)} x2={gx(i)} y2={gy(7)} stroke="#cbd5e1" strokeWidth="1" />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={`h${i}`} x1={gx(0)} y1={gy(i)} x2={gx(6)} y2={gy(i)} stroke="#cbd5e1" strokeWidth="1" />
          ))}
          <polygon
            points={`${gx(1)},${gy(3)} ${gx(3)},${gy(1)} ${gx(5)},${gy(3)} ${gx(5)},${gy(7)} ${gx(1)},${gy(7)}`}
            fill="#eff6ff"
            fillOpacity="0.45"
            stroke="#1e293b"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <line x1={gx(1)} y1={gy(3)} x2={gx(5)} y2={gy(3)} stroke="#1e293b" strokeWidth="2.2" />
          <text x={gx(3)} y={gy(1) - 8} textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">H</text>
          <text x={gx(1) - 10} y={gy(3) + 4} textAnchor="end" fontSize="15" fontWeight="700" fill="#0f172a">G</text>
          <text x={gx(5) + 10} y={gy(3) + 4} textAnchor="start" fontSize="15" fontWeight="700" fill="#0f172a">I</text>
          <text x={gx(1) - 6} y={gy(7) + 18} textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">M</text>
          <text x={gx(5) + 6} y={gy(7) + 18} textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">K</text>
        </svg>
      );
    }

    case 'de1-tl-5':
      return (
        <svg viewBox="0 0 200 200" className="exam-svg max-w-[190px]" role="img" aria-label="Hình ngôi sao sáu cánh">
          {/* Upward equilateral triangle */}
          <polygon
            points="100,20 169,140 31,140"
            fill="none"
            stroke="#1d4ed8"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Downward equilateral triangle */}
          <polygon
            points="100,180 31,60 169,60"
            fill="none"
            stroke="#1d4ed8"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'de2-tn-4':
      return (
        <svg viewBox="0 0 560 135" className="exam-svg max-w-[560px]" role="img" aria-label="Bốn hình tứ giác A, B, C, D">
          {/* A: Isosceles trapezoid */}
          <text x="20" y="30" fontSize="17" fontWeight="800" fill="#dc2626">A.</text>
          <polygon points="48,32 108,32 126,98 30,98" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.2" />

          {/* B: Parallelogram */}
          <text x="155" y="30" fontSize="17" fontWeight="800" fill="#dc2626">B.</text>
          <polygon points="182,32 268,32 252,98 166,98" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.2" />

          {/* C: Right trapezoid */}
          <text x="295" y="30" fontSize="17" fontWeight="800" fill="#dc2626">C.</text>
          <polygon points="315,44 375,26 375,98 315,98" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.2" />

          {/* D: Inverted trapezoid */}
          <text x="405" y="30" fontSize="17" fontWeight="800" fill="#dc2626">D.</text>
          <polygon points="424,32 542,32 508,98 456,98" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.2" />
        </svg>
      );

    case 'de3-tl-3': {
      const s = 28;
      const ox = 16;
      const oy = 14;
      const px = (c: number) => ox + c * s;
      const py = (r: number) => oy + r * s;
      const pts = [
        { label: 'A', x: 1, y: 1, dx: 0, dy: -8 },
        { label: 'B', x: 3, y: 4, dx: 0, dy: 16 },
        { label: 'C', x: 5, y: 3, dx: 8, dy: 14 },
        { label: 'D', x: 6, y: 1, dx: 0, dy: -8 },
        { label: 'E', x: 8, y: 2, dx: 0, dy: 16 },
        { label: 'G', x: 10, y: 1, dx: 0, dy: -8 },
        { label: 'H', x: 11, y: 3, dx: 0, dy: 16 },
        { label: 'K', x: 13, y: 2, dx: 6, dy: -6 },
      ];
      const polyPoints = pts.map((p) => `${px(p.x)},${py(p.y)}`).join(' ');
      return (
        <svg viewBox="0 0 425 170" className="exam-svg max-w-[440px]" role="img" aria-label="Đường gấp khúc ABCDEGHK trên lưới ô vuông">
          {Array.from({ length: 15 }).map((_, i) => (
            <line key={`v${i}`} x1={px(i)} y1={py(0)} x2={px(i)} y2={py(5)} stroke="#cbd5e1" strokeWidth="1" />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`h${i}`} x1={px(0)} y1={py(i)} x2={px(14)} y2={py(i)} stroke="#cbd5e1" strokeWidth="1" />
          ))}
          <polyline points={polyPoints} fill="none" stroke="#0284c7" strokeWidth="2.8" strokeLinejoin="round" />
          {pts.map((p) => (
            <g key={p.label}>
              <circle cx={px(p.x)} cy={py(p.y)} r="3.5" fill="#0369a1" />
              <text x={px(p.x) + p.dx} y={py(p.y) + p.dy} textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
                {p.label}
              </text>
            </g>
          ))}
        </svg>
      );
    }

    case 'de4-tn-4':
      return (
        <svg viewBox="0 0 280 140" className="exam-svg max-w-[280px]" role="img" aria-label="Hình bình hành ABCD với đường cao CH">
          <polygon points="40,26 190,26 240,110 90,110" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.2" />
          <line x1="190" y1="26" x2="190" y2="110" stroke="#0f172a" strokeWidth="2" />
          {/* Right angle mark at H */}
          <polyline points="190,96 176,96 176,110" fill="none" stroke="#0f172a" strokeWidth="1.6" />
          <text x="32" y="24" textAnchor="end" fontSize="15" fontWeight="700" fill="#0f172a">B</text>
          <text x="195" y="24" textAnchor="start" fontSize="15" fontWeight="700" fill="#0f172a">C</text>
          <text x="248" y="118" textAnchor="start" fontSize="15" fontWeight="700" fill="#0f172a">D</text>
          <text x="84" y="122" textAnchor="end" fontSize="15" fontWeight="700" fill="#0f172a">A</text>
          <text x="190" y="128" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">H</text>
        </svg>
      );

    case 'de6-tn-5':
      return (
        <svg viewBox="0 0 540 160" className="exam-svg max-w-[540px]" role="img" aria-label="Ba hình A, B, C với các số đo diện tích">
          {/* A: Triangle */}
          <polygon points="85,20 35,110 135,110" fill="#fed7aa" stroke="#475569" strokeWidth="2" />
          <text x="85" y="142" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">A. 2 m² 3 cm²</text>

          {/* B: Square */}
          <rect x="225" y="24" width="84" height="84" fill="#bbf7d0" stroke="#475569" strokeWidth="2" />
          <text x="267" y="142" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">B. 200 dm² 30 mm²</text>

          {/* C: Rectangle */}
          <rect x="385" y="34" width="130" height="66" fill="#fef08a" stroke="#475569" strokeWidth="2" />
          <text x="450" y="142" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">C. 2 m² 3 dm²</text>
        </svg>
      );

    case 'de6-tn-6':
      return (
        <svg viewBox="0 0 580 185" className="exam-svg max-w-[560px]" role="img" aria-label="Hai chiếc cân thăng bằng với chó, mèo và quả cân">
          {/* Left Scale: Cat + Dog = 15kg + 8kg */}
          <g transform="translate(10, 10)">
            <rect x="10" y="145" width="250" height="14" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
            <rect x="122" y="122" width="26" height="23" rx="3" fill="#fde047" stroke="#ca8a04" strokeWidth="1.5" />
            <line x1="135" y1="126" x2="135" y2="140" stroke="#b91c1c" strokeWidth="2.5" />
            {/* Left Pan */}
            <rect x="20" y="114" width="102" height="8" rx="4" fill="#60a5fa" />
            <rect x="65" y="122" width="12" height="23" fill="#94a3b8" />
            {/* Dog + Cat icons */}
            <circle cx="84" cy="72" r="22" fill="#b45309" />
            <ellipse cx="84" cy="96" rx="18" ry="18" fill="#b45309" />
            <circle cx="77" cy="68" r="2.5" fill="#fff" />
            <circle cx="91" cy="68" r="2.5" fill="#fff" />
            <text x="84" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">Chó</text>
            <circle cx="43" cy="84" r="14" fill="#94a3b8" />
            <ellipse cx="43" cy="102" rx="12" ry="12" fill="#94a3b8" />
            <polygon points="32,74 36,62 42,72" fill="#94a3b8" />
            <polygon points="44,72 50,62 54,74" fill="#94a3b8" />
            <text x="43" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">Mèo</text>

            {/* Right Pan */}
            <rect x="150" y="114" width="102" height="8" rx="4" fill="#60a5fa" />
            <rect x="195" y="122" width="12" height="23" fill="#94a3b8" />
            {/* 15kg weight */}
            <rect x="164" y="66" width="38" height="48" rx="4" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
            <text x="183" y="58" textAnchor="middle" fontSize="13" fontWeight="700" fill="#334155">15 kg</text>
            {/* 8kg weight */}
            <rect x="210" y="80" width="32" height="34" rx="4" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
            <text x="226" y="72" textAnchor="middle" fontSize="13" fontWeight="700" fill="#334155">8 kg</text>
            <text x="135" y="172" textAnchor="middle" fontSize="12" fontWeight="600" fill="#475569">Cân 1 (thăng bằng)</text>
          </g>

          {/* Right Scale: Dog = 15kg + Cat */}
          <g transform="translate(305, 10)">
            <rect x="10" y="145" width="250" height="14" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
            <rect x="122" y="122" width="26" height="23" rx="3" fill="#fde047" stroke="#ca8a04" strokeWidth="1.5" />
            <line x1="135" y1="126" x2="135" y2="140" stroke="#b91c1c" strokeWidth="2.5" />
            {/* Left Pan */}
            <rect x="20" y="114" width="102" height="8" rx="4" fill="#60a5fa" />
            <rect x="65" y="122" width="12" height="23" fill="#94a3b8" />
            <circle cx="71" cy="70" r="22" fill="#b45309" />
            <ellipse cx="71" cy="96" rx="18" ry="18" fill="#b45309" />
            <circle cx="64" cy="66" r="2.5" fill="#fff" />
            <circle cx="78" cy="66" r="2.5" fill="#fff" />
            <text x="71" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">Chó</text>

            {/* Right Pan */}
            <rect x="150" y="114" width="102" height="8" rx="4" fill="#60a5fa" />
            <rect x="195" y="122" width="12" height="23" fill="#94a3b8" />
            <rect x="160" y="66" width="38" height="48" rx="4" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
            <text x="179" y="58" textAnchor="middle" fontSize="13" fontWeight="700" fill="#334155">15 kg</text>
            <circle cx="226" cy="84" r="14" fill="#94a3b8" />
            <ellipse cx="226" cy="102" rx="12" ry="12" fill="#94a3b8" />
            <polygon points="215,74 219,62 225,72" fill="#94a3b8" />
            <polygon points="227,72 233,62 237,74" fill="#94a3b8" />
            <text x="226" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">Mèo</text>
            <text x="135" y="172" textAnchor="middle" fontSize="12" fontWeight="600" fill="#475569">Cân 2 (thăng bằng)</text>
          </g>
        </svg>
      );

    case 'de6-tl-3': {
      // 2-row equilateral triangle grid trapezoid: side=64, h=55.4
      const side = 64;
      const h = Math.round(side * 0.866);
      const cx = 150;
      const y0 = 18;
      const y1 = y0 + h;
      const y2 = y1 + h;
      // Top row points: x = cx - 32, cx + 32
      // Mid row points: x = cx - 64, cx, cx + 64
      // Bot row points: x = cx - 96, cx - 32, cx + 32, cx + 96
      const p = (x: number, y: number) => `${x},${y}`;
      const tris = [
        // Top row
        { pts: `${p(cx - 32, y0)} ${p(cx + 32, y0)} ${p(cx, y1)}`, fill: '#22c55e' },
        { pts: `${p(cx - 32, y0)} ${p(cx - 64, y1)} ${p(cx, y1)}`, fill: '#fde047' },
        { pts: `${p(cx + 32, y0)} ${p(cx, y1)} ${p(cx + 64, y1)}`, fill: '#fef08a' },
        // Bottom row
        { pts: `${p(cx - 64, y1)} ${p(cx - 96, y2)} ${p(cx - 32, y2)}`, fill: '#fdba74' },
        { pts: `${p(cx - 64, y1)} ${p(cx, y1)} ${p(cx - 32, y2)}`, fill: '#f87171' },
        { pts: `${p(cx, y1)} ${p(cx - 32, y2)} ${p(cx + 32, y2)}`, fill: '#bbf7d0' },
        { pts: `${p(cx, y1)} ${p(cx + 64, y1)} ${p(cx + 32, y2)}`, fill: '#f472b6' },
        { pts: `${p(cx + 64, y1)} ${p(cx + 32, y2)} ${p(cx + 96, y2)}`, fill: '#38bdf8' },
      ];
      return (
        <svg viewBox="0 0 300 150" className="exam-svg max-w-[280px]" role="img" aria-label="Hình thang gồm các tam giác đều">
          {tris.map((t, idx) => (
            <polygon key={idx} points={t.pts} fill={t.fill} stroke="#334155" strokeWidth="1.8" strokeLinejoin="round" />
          ))}
        </svg>
      );
    }

    case 'de7-tn-5':
      return (
        <svg viewBox="0 0 280 150" className="exam-svg max-w-[270px]" role="img" aria-label="Các đường thẳng a, b, c, d">
          <line x1="25" y1="68" x2="255" y2="68" stroke="#1e293b" strokeWidth="2.2" />
          <line x1="25" y1="98" x2="255" y2="98" stroke="#1e293b" strokeWidth="2.2" />
          <line x1="195" y1="16" x2="195" y2="136" stroke="#1e293b" strokeWidth="2.2" />
          <line x1="50" y1="132" x2="245" y2="24" stroke="#1e293b" strokeWidth="2.2" />
          {/* Right angle symbols */}
          <polyline points="195,58 185,58 185,68" fill="none" stroke="#475569" strokeWidth="1.4" />
          <polyline points="195,88 185,88 185,98" fill="none" stroke="#475569" strokeWidth="1.4" />
          <text x="26" y="58" fontSize="16" fontWeight="700" fill="#0f172a">a</text>
          <text x="26" y="118" fontSize="16" fontWeight="700" fill="#0f172a">b</text>
          <text x="234" y="24" fontSize="16" fontWeight="700" fill="#0f172a">c</text>
          <text x="176" y="30" fontSize="16" fontWeight="700" fill="#0f172a">d</text>
        </svg>
      );

    case 'de8-tl-4':
      return (
        <svg viewBox="0 0 280 165" className="exam-svg max-w-[260px]" role="img" aria-label="Các đường thẳng song song và vuông góc AB, MN, DC, AD, BC">
          {/* Horizontal lines */}
          <line x1="28" y1="36" x2="248" y2="36" stroke="#1e293b" strokeWidth="2.2" />
          <line x1="28" y1="84" x2="248" y2="84" stroke="#1e293b" strokeWidth="2.2" />
          <line x1="28" y1="132" x2="248" y2="132" stroke="#1e293b" strokeWidth="2.2" />
          {/* Vertical lines */}
          <line x1="88" y1="12" x2="88" y2="154" stroke="#1e293b" strokeWidth="2.2" />
          <line x1="188" y1="12" x2="188" y2="154" stroke="#1e293b" strokeWidth="2.2" />
          <text x="76" y="30" textAnchor="end" fontSize="15" fontWeight="700" fill="#0f172a">A</text>
          <text x="196" y="30" textAnchor="start" fontSize="15" fontWeight="700" fill="#0f172a">B</text>
          <text x="76" y="78" textAnchor="end" fontSize="15" fontWeight="700" fill="#0f172a">M</text>
          <text x="196" y="78" textAnchor="start" fontSize="15" fontWeight="700" fill="#0f172a">N</text>
          <text x="76" y="126" textAnchor="end" fontSize="15" fontWeight="700" fill="#0f172a">D</text>
          <text x="196" y="126" textAnchor="start" fontSize="15" fontWeight="700" fill="#0f172a">C</text>
        </svg>
      );

    case 'de9-tn-5':
      return (
        <svg viewBox="0 0 260 120" className="exam-svg max-w-[250px]" role="img" aria-label="Hình bình hành ABCD có đoạn thẳng EG">
          <polygon points="64,26 218,26 178,94 24,94" fill="#f8fafc" stroke="#1e293b" strokeWidth="2.2" />
          <line x1="126" y1="26" x2="86" y2="94" stroke="#1e293b" strokeWidth="2.2" />
          <text x="58" y="22" textAnchor="end" fontSize="15" fontWeight="700" fill="#0f172a">A</text>
          <text x="126" y="20" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">E</text>
          <text x="224" y="22" textAnchor="start" fontSize="15" fontWeight="700" fill="#0f172a">D</text>
          <text x="18" y="106" textAnchor="end" fontSize="15" fontWeight="700" fill="#0f172a">B</text>
          <text x="86" y="112" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">G</text>
          <text x="184" y="106" textAnchor="start" fontSize="15" fontWeight="700" fill="#0f172a">C</text>
        </svg>
      );

    case 'de10-tn-3': {
      const s = 24;
      const ox = 16;
      const oy = 12;
      const px = (c: number) => ox + c * s;
      const py = (r: number) => oy + r * s;
      return (
        <svg viewBox="0 0 470 130" className="exam-svg max-w-[470px]" role="img" aria-label="Các hình (1), (2), (3), (4) trên lưới ô vuông">
          {Array.from({ length: 19 }).map((_, i) => (
            <line key={`v${i}`} x1={px(i)} y1={py(0)} x2={px(i)} y2={py(4)} stroke="#cbd5e1" strokeWidth="1" />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={`h${i}`} x1={px(0)} y1={py(i)} x2={px(18)} y2={py(i)} stroke="#cbd5e1" strokeWidth="1" />
          ))}
          {/* (1) Parallelogram */}
          <polygon points={`${px(2)},${py(1)} ${px(4.5)},${py(1)} ${px(3.5)},${py(3)} ${px(1)},${py(3)}`} fill="#fde047" stroke="#1e293b" strokeWidth="2" />
          <text x={px(2.3)} y={py(3.7)} textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">(1)</text>

          {/* (2) Trapezoid */}
          <polygon points={`${px(6)},${py(0.5)} ${px(8.5)},${py(0.5)} ${px(8.5)},${py(3)} ${px(5)},${py(3)}`} fill="#9a3412" stroke="#1e293b" strokeWidth="2" />
          <text x={px(6.7)} y={py(3.7)} textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">(2)</text>

          {/* (3) Rhombus */}
          <polygon points={`${px(12)},${py(1)} ${px(14)},${py(2)} ${px(12)},${py(3)} ${px(10)},${py(2)}`} fill="#0284c7" stroke="#1e293b" strokeWidth="2" />
          <text x={px(12)} y={py(3.7)} textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">(3)</text>

          {/* (4) Rotated Parallelogram */}
          <polygon points={`${px(15)},${py(0)} ${px(16.5)},${py(1)} ${px(16.5)},${py(4)} ${px(15)},${py(3)}`} fill="#dc2626" stroke="#1e293b" strokeWidth="2" />
          <text x={px(15.2)} y={py(3.85)} textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">(4)</text>
        </svg>
      );
    }

    case 'de10-tn-4':
      return (
        <svg viewBox="0 0 540 115" className="exam-svg max-w-[540px]" role="img" aria-label="Bốn góc O, M, N, P">
          {/* Góc O: 90 deg */}
          <polyline points="40,20 40,86 112,86" fill="none" stroke="#1e293b" strokeWidth="2.4" />
          <text x="36" y="102" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">O</text>

          {/* Góc M: obtuse */}
          <polyline points="145,28 175,86 248,86" fill="none" stroke="#1e293b" strokeWidth="2.4" />
          <text x="175" y="104" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">M</text>

          {/* Góc N: acute */}
          <polyline points="325,22 292,86 368,62" fill="none" stroke="#1e293b" strokeWidth="2.4" />
          <text x="288" y="104" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">N</text>

          {/* Góc P: straight 180 deg */}
          <line x1="406" y1="68" x2="516" y2="68" stroke="#1e293b" strokeWidth="2.4" />
          <circle cx="461" cy="68" r="3.5" fill="#1e293b" />
          <text x="461" y="90" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">P</text>
        </svg>
      );

    case 'de10-tl-4':
      return (
        <svg viewBox="0 0 260 175" className="exam-svg max-w-[260px]" role="img" aria-label="Tam giác ABC với các điểm D, E, P">
          {/* A(50,145), B(50,25), C(220,145) */}
          <polygon points="50,25 50,145 220,145" fill="#f8fafc" stroke="#1e293b" strokeWidth="2.2" strokeLinejoin="round" />
          {/* D(50,85), E(135,85), P(135,145) */}
          <line x1="50" y1="85" x2="135" y2="85" stroke="#1e293b" strokeWidth="1.8" />
          <line x1="135" y1="85" x2="135" y2="145" stroke="#1e293b" strokeWidth="1.8" />
          <line x1="50" y1="145" x2="135" y2="85" stroke="#1e293b" strokeWidth="1.6" />
          <line x1="50" y1="85" x2="135" y2="145" stroke="#1e293b" strokeWidth="1.6" />
          <text x="46" y="18" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">B</text>
          <text x="36" y="89" textAnchor="end" fontSize="14" fontWeight="700" fill="#0f172a">D</text>
          <text x="38" y="156" textAnchor="end" fontSize="14" fontWeight="700" fill="#0f172a">A</text>
          <text x="144" y="82" textAnchor="start" fontSize="14" fontWeight="700" fill="#0f172a">E</text>
          <text x="135" y="164" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">P</text>
          <text x="228" y="156" textAnchor="start" fontSize="14" fontWeight="700" fill="#0f172a">C</text>
        </svg>
      );

    default:
      return null;
  }
};
