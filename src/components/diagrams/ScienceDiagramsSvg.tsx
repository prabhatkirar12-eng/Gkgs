import type { VisualDiagramKind } from '../../types/lecture';

export type ScienceDiagramKind = Extract<
  VisualDiagramKind,
  | 'matter-states'
  | 'atom-structure'
  | 'ph-scale'
  | 'cell-organelles'
  | 'human-heart'
  | 'digestive-tract'
  | 'nephron-kidney'
  | 'plant-vascular'
  | 'genetics-mendel'
>;

export function ScienceDiagramSvg({ kind }: { kind: ScienceDiagramKind }) {
  switch (kind) {
    case 'matter-states':
      return (
        <svg viewBox="0 0 640 340" className="w-full h-auto max-h-[360px] mx-auto" role="img" aria-label="पदार्थ की अवस्थाएँ एवं अवस्था परिवर्तन">
          <defs>
            <marker id="arrowHeadSci" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <polygon points="0 0, 7 3, 0 6" fill="#331722" />
            </marker>
          </defs>
          <rect x="4" y="4" width="632" height="332" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          {/* Top 3 classical states */}
          {[
            { x: 40, y: 40, title: 'ठोस', sub: 'निश्चित आकार व आयतन', fill: '#F8D4DD', dots: 9 },
            { x: 245, y: 40, title: 'द्रव', sub: 'निश्चित आयतन, अनिश्चित आकार', fill: '#D9ECFB', dots: 6 },
            { x: 450, y: 40, title: 'गैस', sub: 'उच्च गतिज ऊर्जा व संपीड्यता', fill: '#DCF5E8', dots: 3 },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={b.y} width="150" height="124" rx="16" fill={b.fill} stroke="#B82D5B" strokeWidth="1.5" />
              <text x={b.x + 75} y={b.y + 26} textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">{b.title}</text>
              <text x={b.x + 75} y={b.y + 44} textAnchor="middle" fill="#5B3343" fontSize="9.5" fontWeight="600">{b.sub}</text>
              {Array.from({ length: b.dots }).map((_, di) => {
                const col = di % 3;
                const row = Math.floor(di / 3);
                const dx = b.dots === 9 ? 54 + col * 20 : b.dots === 6 ? 48 + col * 26 : 38 + di * 36;
                const dy = b.dots === 9 ? 68 + row * 18 : b.dots === 6 ? 70 + row * 26 : 90 + (di % 2) * 16;
                return <circle key={di} cx={b.x + dx} cy={b.y + dy} r="6.5" fill="#B82D5B" opacity="0.82" />;
              })}
            </g>
          ))}
          {/* Arrows between states */}
          <path d="M 192 84 L 240 84" stroke="#331722" strokeWidth="2" markerEnd="url(#arrowHeadSci)" />
          <text x="216" y="76" textAnchor="middle" fill="#331722" fontSize="9.5" fontWeight="700">गलन</text>
          <path d="M 240 116 L 192 116" stroke="#0284C7" strokeWidth="2" />
          <text x="216" y="131" textAnchor="middle" fill="#0369A1" fontSize="9.5" fontWeight="700">हिमीकरण</text>

          <path d="M 397 84 L 445 84" stroke="#331722" strokeWidth="2" />
          <text x="421" y="76" textAnchor="middle" fill="#331722" fontSize="9.5" fontWeight="700">वाष्पन</text>
          <path d="M 445 116 L 397 116" stroke="#0284C7" strokeWidth="2" />
          <text x="421" y="131" textAnchor="middle" fill="#0369A1" fontSize="9.5" fontWeight="700">संघनन</text>

          {/* Sublimation / Deposition arc */}
          <path d="M 115 170 Q 320 225 525 170" fill="none" stroke="#8E4B12" strokeWidth="2.2" strokeDasharray="5 3" />
          <text x="320" y="190" textAnchor="middle" fill="#8E4B12" fontSize="11" fontWeight="800">
            ठोस → गैस: ऊर्ध्वपातन (कपूर, नेफ़्थलीन) · गैस → ठोस: निक्षेपण
          </text>

          {/* Plasma & BEC cards */}
          <rect x="70" y="232" width="230" height="78" rx="16" fill="#FCE7CC" stroke="#8E4B12" strokeWidth="1.4" />
          <text x="185" y="258" textAnchor="middle" fill="#331722" fontSize="13.5" fontWeight="800">4. प्लाज्मा</text>
          <text x="185" y="278" textAnchor="middle" fill="#5B3343" fontSize="10.5">अति उच्च ताप, आयनित गैस (सूर्य व तारे)</text>
          <text x="185" y="295" textAnchor="middle" fill="#8E4B12" fontSize="9.5" fontWeight="700">नियॉन व फ्लोरोसेंट ट्यूब</text>

          <rect x="340" y="232" width="230" height="78" rx="16" fill="#E3E6FC" stroke="#4F46E5" strokeWidth="1.4" />
          <text x="455" y="258" textAnchor="middle" fill="#331722" fontSize="13.5" fontWeight="800">5. बोस-आइंस्टीन संघनित (BEC)</text>
          <text x="455" y="278" textAnchor="middle" fill="#5B3343" fontSize="10.5">परम शून्य (-273.15°C) के निकट अति शीतित</text>
          <text x="455" y="295" textAnchor="middle" fill="#4338CA" fontSize="9.5" fontWeight="700">सत्येंद्रनाथ बोस व अल्बर्ट आइंस्टीन</text>
        </svg>
      );

    case 'atom-structure':
      return (
        <svg viewBox="0 0 640 340" className="w-full h-auto max-h-[360px] mx-auto" role="img" aria-label="परमाणु संरचना और कक्ष">
          <rect x="4" y="4" width="632" height="332" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          {/* Shells */}
          {[
            { r: 128, label: 'N (n=4, 32e⁻)', angle: -25 },
            { r: 98, label: 'M (n=3, 18e⁻)', angle: 20 },
            { r: 68, label: 'L (n=2, 8e⁻)', angle: -55 },
            { r: 40, label: 'K (n=1, 2e⁻)', angle: 55 },
          ].map((s, idx) => (
            <g key={idx}>
              <circle cx="230" cy="170" r={s.r} fill="none" stroke="#B82D5B" strokeDasharray={idx === 0 ? '4 4' : undefined} strokeWidth="1.6" opacity={0.9 - idx * 0.1} />
              <circle cx={230 + s.r * Math.cos((s.angle * Math.PI) / 180)} cy={170 + s.r * Math.sin((s.angle * Math.PI) / 180)} r="6" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.5" />
              <text x={230 + s.r + 6} y={156 - idx * 20} fill="#331722" fontSize="10.5" fontWeight="700">{s.label}</text>
            </g>
          ))}
          {/* Nucleus */}
          <circle cx="230" cy="170" r="22" fill="#B82D5B" />
          <text x="230" y="167" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">नाभिक</text>
          <text x="230" y="180" textAnchor="middle" fill="#FFE4EB" fontSize="9.5" fontWeight="700">p⁺ + n⁰</text>

          {/* Info box on right */}
          <rect x="410" y="34" width="206" height="272" rx="16" fill="#FAECEE" stroke="#DFB9BE" strokeWidth="1.4" />
          <text x="513" y="60" textAnchor="middle" fill="#B82D5B" fontSize="13.5" fontWeight="800">परमाणु के तीन मूल कण</text>
          <text x="424" y="88" fill="#331722" fontSize="11.5" fontWeight="700">1. प्रोटॉन (p⁺)</text>
          <text x="424" y="105" fill="#5B3343" fontSize="10">खोज: रदरफोर्ड / गोल्डस्टीन</text>
          <text x="424" y="128" fill="#331722" fontSize="11.5" fontWeight="700">2. न्यूट्रॉन (n⁰)</text>
          <text x="424" y="145" fill="#5B3343" fontSize="10">खोज: जेम्स चैडविक (1932)</text>
          <text x="424" y="168" fill="#331722" fontSize="11.5" fontWeight="700">3. इलेक्ट्रॉन (e⁻)</text>
          <text x="424" y="185" fill="#5B3343" fontSize="10">खोज: जे.जे. थॉमसन (1897)</text>
          <line x1="424" y1="204" x2="600" y2="204" stroke="#DFB9BE" />
          <text x="424" y="226" fill="#331722" fontSize="11" fontWeight="800">बोर नियम: अधिकतम e⁻ = 2n²</text>
          <text x="424" y="248" fill="#5B3343" fontSize="10">परमाणु क्रमांक (Z) = p⁺ संख्या</text>
          <text x="424" y="268" fill="#5B3343" fontSize="10">द्रव्यमान संख्या (A) = p⁺ + n⁰</text>
          <text x="424" y="288" fill="#196B4B" fontSize="10" fontWeight="700">समस्थानिक: समान Z, भिन्न A</text>
        </svg>
      );

    case 'ph-scale':
      return (
        <svg viewBox="0 0 640 320" className="w-full h-auto max-h-[340px] mx-auto" role="img" aria-label="pH पैमाना 0 से 14">
          <rect x="4" y="4" width="632" height="312" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="38" textAnchor="middle" fill="#331722" fontSize="16" fontWeight="800">pH पैमाना (सोरेनसन 1909) — अम्ल, उदासीन व क्षार</text>
          <defs>
            <linearGradient id="phGradBar" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#DC2626" />
              <stop offset="35%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#16A34A" />
              <stop offset="70%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>
          </defs>
          <rect x="44" y="72" width="552" height="36" rx="10" fill="url(#phGradBar)" />
          {Array.from({ length: 15 }).map((_, i) => {
            const x = 44 + (i * 552) / 14;
            return (
              <g key={i}>
                <line x1={x} y1="72" x2={x} y2="116" stroke="#331722" strokeWidth="1.2" />
                <text x={x} y="132" textAnchor="middle" fill="#331722" fontSize="11.5" fontWeight="800">{i}</text>
              </g>
            );
          })}
          {/* Markers */}
          <text x="115" y="164" textAnchor="middle" fill="#B91C1C" fontSize="12" fontWeight="800">प्रबल अम्ल (H⁺ अधिक)</text>
          <text x="320" y="164" textAnchor="middle" fill="#15803D" fontSize="12" fontWeight="800">उदासीन (pH = 7)</text>
          <text x="525" y="164" textAnchor="middle" fill="#5B21B6" fontSize="12" fontWeight="800">प्रबल क्षार (OH⁻ अधिक)</text>

          {/* Example boxes */}
          {[
            { x: 32, t: 'जठर रस / HCl', v: 'pH 1.2 – 1.6', c: '#FEE2E2' },
            { x: 154, t: 'नींबू व सिरका', v: 'pH 2.2 – 3.0', c: '#FEF3C7' },
            { x: 276, t: 'शुद्ध जल / रक्त', v: '7.0 / 7.4', c: '#DCFCE7' },
            { x: 398, t: 'मिल्क ऑफ मैग्नीशिया', v: 'pH 10.5', c: '#E0F2FE' },
            { x: 516, t: 'NaOH / कॉस्टिक सोडा', v: 'pH 14.0', c: '#EDE9FE' },
          ].map((ex, idx) => (
            <g key={idx}>
              <rect x={ex.x} y="192" width="110" height="72" rx="12" fill={ex.c} stroke="#DFB9BE" />
              <text x={ex.x + 55} y="220" textAnchor="middle" fill="#331722" fontSize="10" fontWeight="800">{ex.t}</text>
              <text x={ex.x + 55} y="242" textAnchor="middle" fill="#5B3343" fontSize="10.5" fontWeight="700">{ex.v}</text>
            </g>
          ))}
          <text x="320" y="294" textAnchor="middle" fill="#5B3343" fontSize="11" fontWeight="700">
            दंत क्षय &lt; pH 5.5 · अम्लीय वर्षा &lt; pH 5.6 · लिटमस: अम्ल नीले को लाल, क्षार लाल को नीला करता है
          </text>
        </svg>
      );

    case 'cell-organelles':
      return (
        <svg viewBox="0 0 640 340" className="w-full h-auto max-h-[360px] mx-auto" role="img" aria-label="यूकैरियोटिक कोशिकांग आरेख">
          <rect x="4" y="4" width="632" height="332" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          {/* Cell wall + plasma membrane */}
          <rect x="48" y="34" width="330" height="272" rx="44" fill="#E8F5E9" stroke="#196B4B" strokeWidth="4" />
          <rect x="60" y="46" width="306" height="248" rx="36" fill="#FDF4F5" stroke="#B82D5B" strokeWidth="2" />
          {/* Vacuole */}
          <ellipse cx="282" cy="128" rx="64" ry="52" fill="#D9ECFB" stroke="#0284C7" strokeWidth="1.8" />
          <text x="282" y="126" textAnchor="middle" fill="#0369A1" fontSize="11.5" fontWeight="800">रसधानी</text>
          <text x="282" y="142" textAnchor="middle" fill="#5B3343" fontSize="9.5">50–90% आयतन (स्फीति)</text>
          {/* Nucleus */}
          <circle cx="146" cy="144" r="46" fill="#F8D4DD" stroke="#B82D5B" strokeWidth="2.2" />
          <circle cx="146" cy="144" r="15" fill="#B82D5B" />
          <text x="146" y="176" textAnchor="middle" fill="#331722" fontSize="11" fontWeight="800">केन्द्रक</text>
          {/* Mitochondria */}
          <ellipse cx="136" cy="242" rx="34" ry="17" fill="#FDE68A" stroke="#8E4B12" strokeWidth="1.8" />
          <path d="M 110 242 Q 122 232 132 242 T 156 242" fill="none" stroke="#8E4B12" strokeWidth="1.5" />
          <text x="136" y="274" textAnchor="middle" fill="#331722" fontSize="10" fontWeight="700">माइटोकॉन्ड्रिया (ATP)</text>
          {/* Golgi */}
          <path d="M 235 215 Q 260 205 285 215 M 230 227 Q 260 217 290 227 M 238 239 Q 260 229 282 239" fill="none" stroke="#7C3AED" strokeWidth="3.5" strokeLinecap="round" />
          <text x="260" y="260" textAnchor="middle" fill="#331722" fontSize="10" fontWeight="700">गॉल्जीकाय</text>
          {/* Lysosome */}
          <circle cx="326" cy="228" r="15" fill="#FCA5A5" stroke="#B91C1C" strokeWidth="1.6" />
          <text x="326" y="256" textAnchor="middle" fill="#B91C1C" fontSize="9.5" fontWeight="700">लाइसोसोम</text>

          {/* Right legend panel */}
          <rect x="404" y="34" width="212" height="272" rx="16" fill="#FAECEE" stroke="#DFB9BE" />
          <text x="510" y="60" textAnchor="middle" fill="#B82D5B" fontSize="13" fontWeight="800">कोशिकांग व खोजकर्ता</text>
          {[
            'कोशिका भित्ति: सेल्यूलोज / काइटिन',
            'झिल्ली: 50% प्रोटीन + लिपिड',
            'केन्द्रक (रॉबर्ट ब्राउन): नियंत्रण कक्ष',
            'RER: राइबोसोम द्वारा प्रोटीन',
            'SER: वसा व लिपिड संश्लेषण',
            'गॉल्जीकाय: पैकेजिंग व डाकघर',
            'लाइसोसोम: आत्मघाती थैली',
            'माइटोकॉन्ड्रिया: 36 ATP + एपॉप्टोसिस',
          ].map((line, i) => (
            <text key={i} x="418" y={88 + i * 26} fill="#331722" fontSize="10.2" fontWeight="600">{line}</text>
          ))}
        </svg>
      );

    case 'human-heart':
      return (
        <svg viewBox="0 0 640 340" className="w-full h-auto max-h-[360px] mx-auto" role="img" aria-label="मानव हृदय एवं दोहरा परिसंचरण">
          <rect x="4" y="4" width="632" height="332" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          {/* 4 chambers */}
          <rect x="130" y="72" width="136" height="82" rx="16" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
          <text x="198" y="106" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="800">दायाँ आलिंद (RA)</text>
          <text x="198" y="124" textAnchor="middle" fill="#331722" fontSize="9.5">अशुद्ध रक्त (SVC/IVC)</text>
          <circle cx="152" cy="92" r="8" fill="#F59E0B" />
          <text x="152" y="78" textAnchor="middle" fill="#8E4B12" fontSize="8.5" fontWeight="800">SA नोड</text>

          <rect x="130" y="180" width="136" height="96" rx="16" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="2" />
          <text x="198" y="218" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="800">दायाँ निलय (RV)</text>
          <text x="198" y="236" textAnchor="middle" fill="#331722" fontSize="9.5">फुफ्फुसीय धमनी → फेफड़े</text>

          <rect x="294" y="72" width="136" height="82" rx="16" fill="#FECDD3" stroke="#B82D5B" strokeWidth="2" />
          <text x="362" y="106" textAnchor="middle" fill="#881337" fontSize="13" fontWeight="800">बायाँ आलिंद (LA)</text>
          <text x="362" y="124" textAnchor="middle" fill="#331722" fontSize="9.5">शुद्ध रक्त (फुफ्फुसीय शिरा)</text>

          <rect x="294" y="180" width="136" height="96" rx="16" fill="#FDA4AF" stroke="#B82D5B" strokeWidth="2.4" />
          <text x="362" y="218" textAnchor="middle" fill="#881337" fontSize="13" fontWeight="800">बायाँ निलय (LV)</text>
          <text x="362" y="236" textAnchor="middle" fill="#331722" fontSize="9.5">महाधमनी → सम्पूर्ण शरीर</text>

          {/* Valves */}
          <rect x="166" y="156" width="64" height="22" rx="8" fill="#FFF7F8" stroke="#331722" />
          <text x="198" y="170" textAnchor="middle" fill="#331722" fontSize="9" fontWeight="800">त्रिवलन कपाट</text>

          <rect x="326" y="156" width="74" height="22" rx="8" fill="#FFF7F8" stroke="#331722" />
          <text x="363" y="170" textAnchor="middle" fill="#331722" fontSize="9" fontWeight="800">माइट्रल (द्विवलन)</text>

          {/* Side summary */}
          <rect x="454" y="54" width="164" height="232" rx="16" fill="#FAECEE" stroke="#DFB9BE" />
          <text x="536" y="80" textAnchor="middle" fill="#B82D5B" fontSize="12.5" fontWeight="800">दोहरा परिसंचरण</text>
          <text x="466" y="108" fill="#331722" fontSize="10">• पेरिकार्डियम: सुरक्षा झिल्ली</text>
          <text x="466" y="132" fill="#331722" fontSize="10">• SA नोड: प्राकृतिक पेसमेकर</text>
          <text x="466" y="156" fill="#331722" fontSize="10">• धमनी: मोटी भित्ति, कपाट रहित</text>
          <text x="466" y="180" fill="#331722" fontSize="10">• शिरा: पतली भित्ति, कपाट युक्त</text>
          <text x="466" y="204" fill="#B82D5B" fontSize="10" fontWeight="700">• अपवाद: फुफ्फुसीय धमनी/शिरा</text>
          <text x="466" y="228" fill="#331722" fontSize="10">• थक्का: फाइब्रिनोजन + Vit K</text>
          <text x="466" y="252" fill="#196B4B" fontSize="10" fontWeight="700">• मगरमच्छ: 4-कक्षीय सरीसृप</text>
        </svg>
      );

    case 'digestive-tract':
      return (
        <svg viewBox="0 0 640 340" className="w-full h-auto max-h-[360px] mx-auto" role="img" aria-label="मानव पाचन तंत्र पथ">
          <rect x="4" y="4" width="632" height="332" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">आहार नाल एवं पाचक एंजाइम प्रवाह</text>
          {[
            { x: 26, y: 60, w: 128, t: '1. मुखगुहा', s: 'लार एमाइलेज (स्टार्च)', c: '#FDE68A' },
            { x: 178, y: 60, w: 128, t: '2. ग्रासनली', s: 'क्रमाकुंचन (पेरिस्टैल्सिस)', c: '#F8D4DD' },
            { x: 330, y: 60, w: 142, t: '3. आमाशय', s: 'HCl (pH 1.6) + पेप्सिन + श्लेष्मा', c: '#FECDD3' },
            { x: 496, y: 60, w: 120, t: 'यकृत व पित्ताशय', s: 'पित्त: वसा पायसीकरण', c: '#DCFCE7' },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={b.y} width={b.w} height="76" rx="14" fill={b.c} stroke="#B82D5B" strokeWidth="1.4" />
              <text x={b.x + b.w / 2} y={b.y + 30} textAnchor="middle" fill="#331722" fontSize="12" fontWeight="800">{b.t}</text>
              <text x={b.x + b.w / 2} y={b.y + 52} textAnchor="middle" fill="#5B3343" fontSize="9.5" fontWeight="600">{b.s}</text>
            </g>
          ))}
          <rect x="50" y="172" width="166" height="82" rx="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.4" />
          <text x="133" y="200" textAnchor="middle" fill="#0369A1" fontSize="12.5" fontWeight="800">4. अग्न्याशय</text>
          <text x="133" y="220" textAnchor="middle" fill="#331722" fontSize="10">ट्रिप्सिन (प्रोटीन) · लाइपेज (वसा)</text>
          <text x="133" y="238" textAnchor="middle" fill="#5B3343" fontSize="9.5">इंसुलिन (β) व ग्लूकागन (α)</text>

          <rect x="240" y="172" width="180" height="82" rx="14" fill="#FCE7CC" stroke="#8E4B12" strokeWidth="1.4" />
          <text x="330" y="200" textAnchor="middle" fill="#8E4B12" fontSize="12.5" fontWeight="800">5. छोटी आँत (7–8 मी)</text>
          <text x="330" y="220" textAnchor="middle" fill="#331722" fontSize="10">ग्रहणी · मध्यांत्र · शेषांत्र</text>
          <text x="330" y="238" textAnchor="middle" fill="#5B3343" fontSize="9.5">विलाई द्वारा पूर्ण पाचन व अवशोषण</text>

          <rect x="444" y="172" width="166" height="82" rx="14" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="1.4" />
          <text x="527" y="200" textAnchor="middle" fill="#5B21B6" fontSize="12.5" fontWeight="800">6. बड़ी आँत (1–2 मी)</text>
          <text x="527" y="220" textAnchor="middle" fill="#331722" fontSize="10">सीकम · कोलन · मलाशय</text>
          <text x="527" y="238" textAnchor="middle" fill="#5B3343" fontSize="9.5">जल अवशोषण (विलाई नहीं)</text>

          <text x="320" y="294" textAnchor="middle" fill="#331722" fontSize="11" fontWeight="700">
            भूख हार्मोन: घ्रेलिन · प्रतिअम्ल: Mg(OH)₂ / NaHCO₃ · कुपफर कोशिकाएँ: यकृत
          </text>
        </svg>
      );

    case 'nephron-kidney':
      return (
        <svg viewBox="0 0 640 340" className="w-full h-auto max-h-[360px] mx-auto" role="img" aria-label="वृक्क और नेफ्रॉन संरचना">
          <rect x="4" y="4" width="632" height="332" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">नेफ्रॉन (वृक्क की क्रियात्मक इकाई) में मूत्र निर्माण</text>
          {/* Bowman's + Glomerulus */}
          <path d="M 100 90 C 60 90 60 175 105 175" fill="none" stroke="#B82D5B" strokeWidth="6" strokeLinecap="round" />
          <circle cx="105" cy="132" r="24" fill="#FDA4AF" stroke="#881337" strokeWidth="1.8" />
          <text x="105" y="135" textAnchor="middle" fill="#331722" fontSize="9.5" fontWeight="800">केशिकागुच्छ</text>
          <text x="105" y="74" textAnchor="middle" fill="#B82D5B" fontSize="11" fontWeight="800">बोमैन संपुट</text>

          {/* PCT -> Loop of Henle -> DCT -> Collecting Duct */}
          <path
            d="M 122 150 Q 175 120 220 148 L 220 250 Q 250 285 280 250 L 280 145 Q 335 120 380 148 L 380 262"
            fill="none"
            stroke="#0284C7"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="180" y="114" textAnchor="middle" fill="#0369A1" fontSize="10.5" fontWeight="800">PCT (पुनरावशोषण)</text>
          <text x="250" y="294" textAnchor="middle" fill="#0369A1" fontSize="11" fontWeight="800">हेनले का लूप (मूत्र सांद्रण)</text>
          <text x="345" y="114" textAnchor="middle" fill="#0369A1" fontSize="10.5" fontWeight="800">DCT (लवण संतुलन)</text>
          <text x="380" y="286" textAnchor="middle" fill="#331722" fontSize="10.5" fontWeight="800">संग्राहक नलिका</text>

          {/* Right explanation */}
          <rect x="424" y="64" width="192" height="226" rx="16" fill="#FAECEE" stroke="#DFB9BE" />
          <text x="520" y="90" textAnchor="middle" fill="#B82D5B" fontSize="12.5" fontWeight="800">उत्सर्जन मुख्य बिंदु</text>
          <text x="436" y="118" fill="#331722" fontSize="10">1. परा-निस्पंदन: केशिकागुच्छ दाब</text>
          <text x="436" y="142" fill="#331722" fontSize="10">2. PCT: ग्लूकोज व अमीनो अम्ल</text>
          <text x="436" y="166" fill="#331722" fontSize="10">3. हेनले लूप: परासरण प्रवणता</text>
          <text x="436" y="190" fill="#331722" fontSize="10">4. मूत्र पथ: वृक्क → मूत्रवाहिनी</text>
          <text x="448" y="206" fill="#5B3343" fontSize="10">→ मूत्राशय → मूत्रमार्ग</text>
          <text x="436" y="234" fill="#B82D5B" fontSize="10" fontWeight="700">• ग्लाइकोसूरिया: मूत्र में ग्लूकोज</text>
          <text x="436" y="258" fill="#196B4B" fontSize="10" fontWeight="700">• वृक्क के ऊपर: एड्रिनल ग्रन्थि</text>
        </svg>
      );

    case 'plant-vascular':
      return (
        <svg viewBox="0 0 640 340" className="w-full h-auto max-h-[360px] mx-auto" role="img" aria-label="जाइलम व फ्लोएम संवहन ऊतक">
          <rect x="4" y="4" width="632" height="332" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          {/* Xylem tube */}
          <rect x="64" y="54" width="220" height="236" rx="18" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <text x="174" y="84" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="800">जाइलम (जल व खनिज)</text>
          <path d="M 120 250 L 120 110 M 228 250 L 228 110" stroke="#0284C7" strokeWidth="4" strokeDasharray="6 4" />
          <polygon points="120,98 113,114 127,114" fill="#0284C7" />
          <polygon points="228,98 221,114 235,114" fill="#0284C7" />
          <text x="174" y="152" textAnchor="middle" fill="#331722" fontSize="11.5" fontWeight="800">एकदिशात्मक प्रवाह ↑</text>
          <text x="174" y="182" textAnchor="middle" fill="#5B3343" fontSize="10.5">वाहिनिका, वाहिका, तंतु (मृत)</text>
          <text x="174" y="206" textAnchor="middle" fill="#196B4B" fontSize="11" fontWeight="800">एकमात्र जीवित: जाइलम मृदूतक</text>
          <text x="174" y="268" textAnchor="middle" fill="#0369A1" fontSize="10" fontWeight="700">जड़ (अरीय) → पत्तियाँ</text>

          {/* Phloem tube */}
          <rect x="356" y="54" width="220" height="236" rx="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="466" y="84" textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="800">फ्लोएम (भोजन संवहन)</text>
          <path d="M 410 110 L 410 245 M 522 245 L 522 110" stroke="#D97706" strokeWidth="4" strokeDasharray="6 4" />
          <polygon points="410,255 403,239 417,239" fill="#D97706" />
          <polygon points="522,98 515,114 529,114" fill="#D97706" />
          <text x="466" y="152" textAnchor="middle" fill="#331722" fontSize="11.5" fontWeight="800">द्विदिशात्मक प्रवाह ↑↓</text>
          <text x="466" y="182" textAnchor="middle" fill="#5B3343" fontSize="10.5">चालनी नलिका, सहकोशिका, मृदूतक</text>
          <text x="466" y="206" textAnchor="middle" fill="#B82D5B" fontSize="11" fontWeight="800">एकमात्र मृत: फ्लोएम रेशा</text>
          <text x="466" y="268" textAnchor="middle" fill="#92400E" fontSize="10" fontWeight="700">पत्ती → सम्पूर्ण पादप अंग</text>
        </svg>
      );

    case 'genetics-mendel':
      return (
        <svg viewBox="0 0 640 340" className="w-full h-auto max-h-[360px] mx-auto" role="img" aria-label="मेंडल का एकसंकर संकरण व पुनेट वर्ग">
          <rect x="4" y="4" width="632" height="332" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">मेंडल का एकसंकर संकरण (मटर: पाइसम सैटाइवम) — F2 पुनेट वर्ग</text>

          {/* Top cross summary */}
          <rect x="46" y="56" width="230" height="72" rx="14" fill="#FAECEE" stroke="#DFB9BE" />
          <text x="161" y="82" textAnchor="middle" fill="#B82D5B" fontSize="12" fontWeight="800">जनक: शुद्ध लंबा (TT) × शुद्ध बौना (tt)</text>
          <text x="161" y="106" textAnchor="middle" fill="#331722" fontSize="12" fontWeight="700">F1 पीढ़ी: सभी संकर लंबे (Tt)</text>

          <rect x="46" y="146" width="230" height="150" rx="14" fill="#FAECEE" stroke="#DFB9BE" />
          <text x="161" y="172" textAnchor="middle" fill="#B82D5B" fontSize="12.5" fontWeight="800">मेंडल के तीन नियम</text>
          <text x="60" y="198" fill="#331722" fontSize="10.5" fontWeight="700">1. प्रभाविता: F1 में केवल प्रभावी लक्षण</text>
          <text x="60" y="224" fill="#331722" fontSize="10.5" fontWeight="700">2. पृथक्करण: युग्मक निर्माण में एलील पृथक</text>
          <text x="60" y="250" fill="#331722" fontSize="10.5" fontWeight="700">3. स्वतंत्र अपव्यूहन: विभिन्न लक्षण स्वतंत्र</text>
          <text x="60" y="278" fill="#196B4B" fontSize="10" fontWeight="700">F2 लक्षण अनुपात: 3 लंबा : 1 बौना</text>

          {/* 2x2 Punnett Square */}
          <text x="415" y="72" textAnchor="middle" fill="#331722" fontSize="13" fontWeight="800">T</text>
          <text x="515" y="72" textAnchor="middle" fill="#331722" fontSize="13" fontWeight="800">t</text>
          <text x="342" y="138" textAnchor="middle" fill="#331722" fontSize="13" fontWeight="800">T</text>
          <text x="342" y="238" textAnchor="middle" fill="#331722" fontSize="13" fontWeight="800">t</text>

          {[
            { x: 365, y: 86, g: 'TT', l: 'शुद्ध लंबा', c: '#DCFCE7' },
            { x: 465, y: 86, g: 'Tt', l: 'संकर लंबा', c: '#E0F2FE' },
            { x: 365, y: 186, g: 'Tt', l: 'संकर लंबा', c: '#E0F2FE' },
            { x: 465, y: 186, g: 'tt', l: 'शुद्ध बौना', c: '#FECDD3' },
          ].map((cell, i) => (
            <g key={i}>
              <rect x={cell.x} y={cell.y} width="96" height="96" rx="12" fill={cell.c} stroke="#B82D5B" strokeWidth="1.6" />
              <text x={cell.x + 48} y={cell.y + 44} textAnchor="middle" fill="#331722" fontSize="20" fontWeight="800">{cell.g}</text>
              <text x={cell.x + 48} y={cell.y + 68} textAnchor="middle" fill="#5B3343" fontSize="10.5" fontWeight="700">{cell.l}</text>
            </g>
          ))}
          <text x="465" y="308" textAnchor="middle" fill="#5B3343" fontSize="10.5" fontWeight="700">जीनी अनुपात = 1 TT : 2 Tt : 1 tt</text>
        </svg>
      );
  }
}
