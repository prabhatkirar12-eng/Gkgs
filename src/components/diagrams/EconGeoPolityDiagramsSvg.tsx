import type { VisualDiagramKind } from '../../types/lecture';
import { IndiaMapSvg } from './IndiaMapSvg';

export type EconGeoPolityDiagramKind = Extract<
  VisualDiagramKind,
  | 'five-year-plans'
  | 'poverty-lorenz'
  | 'rbi-monetary-tools'
  | 'gdp-circular-flow'
  | 'census-transport-india'
  | 'landforms-earth-layers'
  | 'soils-crops-india'
  | 'indian-rivers-basin'
  | 'himalayas-plateaus-map'
  | 'latitudes-winds-cells'
  | 'judiciary-bodies-tree'
  | 'president-emergency-matrix'
  | 'parliament-structure'
  | 'panchayat-citizenship'
  | 'dpsp-duties-languages'
  | 'preamble-fundamental-rights'
>;

export function EconGeoPolityDiagramSvg({ kind }: { kind: EconGeoPolityDiagramKind }) {
  switch (kind) {
    case 'five-year-plans':
      return (
        <svg viewBox="0 0 640 320" className="w-full h-auto max-h-[340px] mx-auto" role="img" aria-label="भारत की पंचवर्षीय योजनाएँ एवं नीति आयोग">
          <rect x="4" y="4" width="632" height="312" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">पंचवर्षीय योजनाएँ (1951–2017) एवं नीति आयोग</text>
          {[
            { t: '1वीं (1951–56)', s: 'हैरड-डोमर · कृषि प्राथमिकता' },
            { t: '2वीं (1956–61)', s: 'महालनोबिस · भारी उद्योग' },
            { t: 'योजना अवकाश', s: '1966–69 · हरित क्रांति' },
            { t: '5वीं (1974–78)', s: 'गरीबी हटाओ (एक वर्ष पहले अंत)' },
            { t: 'रोलिंग प्लान', s: '1978–80 · जनता सरकार' },
            { t: '8वीं (1992–97)', s: 'LPG सुधार व मानव संसाधन' },
            { t: '11वीं व 12वीं', s: 'समावेशी व सतत विकास (2012–17)' },
            { t: 'नीति आयोग', s: '1 जनवरी 2015 · सहकारी संघवाद' },
          ].map((p, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            const x = 22 + col * 152;
            const y = 58 + row * 120;
            return (
              <g key={i}>
                <rect x={x} y={y} width="140" height="100" rx="14" fill={row === 1 && col === 3 ? '#DCFCE7' : '#FAECEE'} stroke="#B82D5B" strokeWidth="1.3" />
                <text x={x + 70} y={y + 34} textAnchor="middle" fill="#B82D5B" fontSize="11.5" fontWeight="800">{p.t}</text>
                <text x={x + 70} y={y + 62} textAnchor="middle" fill="#331722" fontSize="9.8" fontWeight="600">{p.s}</text>
              </g>
            );
          })}
        </svg>
      );

    case 'poverty-lorenz':
      return (
        <svg viewBox="0 0 640 340" className="w-full h-auto max-h-[360px] mx-auto" role="img" aria-label="लॉरेंज वक्र एवं गिनी गुणांक">
          <rect x="4" y="4" width="632" height="332" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">आय असमानता: लॉरेंज वक्र (1905) और गिनी गुणांक (G = A / (A + B))</text>
          {/* Graph axes */}
          <line x1="90" y1="276" x2="340" y2="276" stroke="#331722" strokeWidth="2.2" />
          <line x1="90" y1="276" x2="90" y2="66" stroke="#331722" strokeWidth="2.2" />
          {/* Line of equality */}
          <line x1="90" y1="276" x2="340" y2="66" stroke="#196B4B" strokeWidth="2.2" strokeDasharray="5 4" />
          {/* Lorenz curve */}
          <path d="M 90 276 Q 245 258 340 66" fill="#FFB3C6" fillOpacity="0.45" stroke="#B82D5B" strokeWidth="3" />
          <text x="200" y="148" fill="#196B4B" fontSize="10.5" fontWeight="800" transform="rotate(-40 200 148)">पूर्ण समता रेखा (45°)</text>
          <text x="228" y="218" fill="#B82D5B" fontSize="12" fontWeight="800">A</text>
          <text x="292" y="252" fill="#5B3343" fontSize="12" fontWeight="800">B</text>
          <text x="215" y="298" textAnchor="middle" fill="#331722" fontSize="10.5" fontWeight="700">जनसंख्या का संचयी % →</text>
          <text x="48" y="175" textAnchor="middle" fill="#331722" fontSize="10.5" fontWeight="700" transform="rotate(-90 48 175)">आय का संचयी % →</text>

          {/* Info box */}
          <rect x="380" y="66" width="234" height="214" rx="16" fill="#FAECEE" stroke="#DFB9BE" />
          <text x="497" y="94" textAnchor="middle" fill="#B82D5B" fontSize="13" fontWeight="800">प्रमुख गरीबी एवं मापन बिंदु</text>
          <text x="394" y="122" fill="#331722" fontSize="10.5">• गिनी = 0 → पूर्ण समानता</text>
          <text x="394" y="146" fill="#331722" fontSize="10.5">• गिनी = 1 → पूर्ण असमानता</text>
          <text x="394" y="174" fill="#331722" fontSize="10.5">• तेंदुलकर व रंगराजन समितियाँ</text>
          <text x="394" y="198" fill="#331722" fontSize="10.5">• लकड़ावाला व वाई.के. अलघ (कैलोरी)</text>
          <text x="394" y="226" fill="#196B4B" fontSize="10.5" fontWeight="700">• MPI: स्वास्थ्य, शिक्षा, जीवन स्तर</text>
          <text x="394" y="250" fill="#5B3343" fontSize="10.5">• फिलिप्स वक्र: मुद्रास्फीति बनाम बेरोजगारी</text>
        </svg>
      );

    case 'rbi-monetary-tools':
      return (
        <svg viewBox="0 0 640 330" className="w-full h-auto max-h-[350px] mx-auto" role="img" aria-label="RBI मौद्रिक नीति उपकरण">
          <rect x="4" y="4" width="632" height="322" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">RBI (1935) एवं मौद्रिक नीति समिति (MPC — 6 सदस्य) के उपकरण</text>
          {/* Quantitative vs Qualitative */}
          <rect x="28" y="54" width="286" height="248" rx="16" fill="#FAECEE" stroke="#B82D5B" strokeWidth="1.5" />
          <text x="171" y="80" textAnchor="middle" fill="#B82D5B" fontSize="13.5" fontWeight="800">मात्रात्मक (सामान्य) उपकरण</text>
          {[
            'रेपो दर (Repo): RBI द्वारा बैंकों को अल्पकालिक ऋण',
            'रिवर्स रेपो / SDF: बैंकों की अतिरिक्त तरलता सोखना',
            'MSF व बैंक दर: आपातकालीन व दीर्घकालिक दरें',
            'CRR: बैंकों द्वारा RBI के पास अनिवार्य नकद हिस्सा',
            'SLR: स्वयं बैंक के पास नकद, सोना या सरकारी प्रतिभूति',
            'OMO: खुले बाजार में सरकारी प्रतिभूति खरीद-बिक्री',
          ].map((line, i) => (
            <text key={i} x="40" y={114 + i * 30} fill="#331722" fontSize="10.2" fontWeight="600">{line}</text>
          ))}

          <rect x="330" y="54" width="282" height="248" rx="16" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
          <text x="471" y="80" textAnchor="middle" fill="#0369A1" fontSize="13.5" fontWeight="800">गुणात्मक (चयनात्मक) एवं मुद्रास्फीति</text>
          {[
            'मार्जिन आवश्यकता: ऋण के बदले गिरवी सुरक्षा अंतर',
            'नैतिक दबाव (Moral Suasion) एवं साख राशनिंग',
            'मुद्रास्फीति नियंत्रण हेतु रेपो/CRR बढ़ाए जाते हैं',
            'मुद्रा आपूर्ति (M1/M3): M1 अधिक तरल, M3 व्यापक',
            'RBI स्थापना: हिल्टन यंग आयोग (1 अप्रैल 1935)',
            'राष्ट्रीयकरण: 1 जनवरी 1949; लक्ष्य 4% ± 2% CPI',
          ].map((line, i) => (
            <text key={i} x="342" y={114 + i * 30} fill="#331722" fontSize="10.2" fontWeight="600">{line}</text>
          ))}
        </svg>
      );

    case 'gdp-circular-flow':
      return (
        <svg viewBox="0 0 640 320" className="w-full h-auto max-h-[340px] mx-auto" role="img" aria-label="GDP आय का चक्रीय प्रवाह">
          <rect x="4" y="4" width="632" height="312" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">राष्ट्रीय आय (GDP) का चक्रीय प्रवाह — दो-क्षेत्र मॉडल</text>

          <rect x="52" y="114" width="170" height="92" rx="18" fill="#F8D4DD" stroke="#B82D5B" strokeWidth="2" />
          <text x="137" y="152" textAnchor="middle" fill="#331722" fontSize="14.5" fontWeight="800">परिवार (गृहस्थ)</text>
          <text x="137" y="174" textAnchor="middle" fill="#5B3343" fontSize="10.5">श्रम, भूमि, पूँजी, उद्यम</text>

          <rect x="418" y="114" width="170" height="92" rx="18" fill="#DCFCE7" stroke="#196B4B" strokeWidth="2" />
          <text x="503" y="152" textAnchor="middle" fill="#331722" fontSize="14.5" fontWeight="800">फर्म (उत्पादक)</text>
          <text x="503" y="174" textAnchor="middle" fill="#5B3343" fontSize="10.5">वस्तुएँ एवं सेवाएँ</text>

          <path d="M 180 112 Q 320 56 460 112" fill="none" stroke="#196B4B" strokeWidth="2.5" />
          <text x="320" y="72" textAnchor="middle" fill="#196B4B" fontSize="11.5" fontWeight="800">उत्पादन के कारक → (वास्तविक प्रवाह)</text>

          <path d="M 460 208 Q 320 264 180 208" fill="none" stroke="#B82D5B" strokeWidth="2.5" />
          <text x="320" y="256" textAnchor="middle" fill="#B82D5B" fontSize="11.5" fontWeight="800">← कारक आय: मजदूरी, किराया, ब्याज, लाभ (मौद्रिक)</text>

          <text x="320" y="294" textAnchor="middle" fill="#331722" fontSize="11" fontWeight="700">
            GDP = C + I + G + (X - M) · NNP(FC) = राष्ट्रीय आय · GNP = GDP + NFIA
          </text>
        </svg>
      );

    case 'census-transport-india':
      return (
        <IndiaMapSvg
          title="भारत जनगणना 2011 व परिवहन स्वर्णिम चतुर्भुज मानचित्र"
          rivers={[
            { d: 'M 185,145 L 118,254 L 186,344 L 294,204 Z', label: 'स्वर्णिम चतुर्भुज (5,846 किमी)', lx: 222, ly: 234 },
          ]}
          pins={[
            { x: 185, y: 145, label: 'दिल्ली (उच्च घनत्व)', sublabel: '11,320 व्यक्ति/वर्ग किमी' },
            { x: 266, y: 168, label: 'बिहार (1,106 घनत्व)', sublabel: 'न्यूनतम साक्षरता' },
            { x: 294, y: 204, label: 'कलकत्ता / हल्दिया', sublabel: 'NW-1 प्रयागराज-हल्दिया' },
            { x: 118, y: 254, label: 'मुंबई बंदरगाह', sublabel: 'जवाहरलाल नेहरू पत्तन' },
            { x: 142, y: 366, label: 'केरल (94% साक्षरता)', sublabel: 'सर्वोच्च लिंगानुपात (1084)' },
          ]}
        />
      );

    case 'landforms-earth-layers':
      return (
        <svg viewBox="0 0 640 340" className="w-full h-auto max-h-[360px] mx-auto" role="img" aria-label="पृथ्वी की आंतरिक परतें व स्थलाकृतियाँ">
          <rect x="4" y="4" width="632" height="332" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">पृथ्वी की तीन परतें, असंबद्धताएँ (Discontinuities) एवं स्थलाकृतियाँ</text>

          {/* Concentric earth wedge */}
          <circle cx="176" cy="186" r="120" fill="#E8C7CA" stroke="#331722" strokeWidth="1.5" />
          <circle cx="176" cy="186" r="98" fill="#F9B496" stroke="#8E4B12" strokeWidth="1.5" />
          <circle cx="176" cy="186" r="52" fill="#F87171" stroke="#B91C1C" strokeWidth="1.5" />
          <circle cx="176" cy="186" r="24" fill="#FDE68A" stroke="#8E4B12" strokeWidth="1.5" />
          <text x="176" y="190" textAnchor="middle" fill="#331722" fontSize="9.5" fontWeight="800">NiFe</text>
          <text x="176" y="148" textAnchor="middle" fill="#331722" fontSize="10" fontWeight="800">बाह्य क्रोड</text>
          <text x="176" y="108" textAnchor="middle" fill="#331722" fontSize="10.5" fontWeight="800">मेंटल (SiMa)</text>
          <text x="176" y="80" textAnchor="middle" fill="#331722" fontSize="10" fontWeight="800">भूपर्पटी (SiAl)</text>

          {/* Right box */}
          <rect x="330" y="58" width="286" height="252" rx="16" fill="#FAECEE" stroke="#DFB9BE" />
          <text x="473" y="84" textAnchor="middle" fill="#B82D5B" fontSize="12.5" fontWeight="800">असंबद्धताएँ व अपरदन स्थलाकृतियाँ</text>
          {[
            'कॉनराड: ऊपरी–निचली क्रस्ट · मोहो: क्रस्ट–मेंटल',
            'रेपेटी: ऊपरी–निचला मेंटल · गुटेनबर्ग: मेंटल–क्रोड',
            'लेहमैन: बाह्य (द्रव) व आंतरिक (ठोस) क्रोड',
            'नदी: V-घाटी, विसर्प (मीएंडर), गोखुर झील, डेल्टा',
            'हिमनद: U-घाटी, सर्क, मोरेन, ड्रमलिन, एस्कर',
            'पवन: यारडांग, ज्यूजेन, बरखान, लोएस',
            'कार्स्ट (चूना): स्टैलेक्टाइट व स्टैलेग्माइट',
          ].map((l, i) => (
            <text key={i} x="342" y={114 + i * 27} fill="#331722" fontSize="10" fontWeight="600">{l}</text>
          ))}
        </svg>
      );

    case 'soils-crops-india':
      return (
        <IndiaMapSvg
          title="भारत की प्रमुख मृदाएँ एवं फसल ऋतुएँ"
          regions={[
            { d: 'M 146,126 L 288,158 L 296,204 L 184,186 Z', fill: '#BFDBFE', label: 'जलोढ़ मृदा (40%)', lx: 224, ly: 162 },
            { d: 'M 124,224 L 210,214 L 194,284 L 128,274 Z', fill: '#CBD5E1', label: 'काली / रेगुर (कपास)', lx: 164, ly: 252 },
          ]}
          pins={[
            { x: 112, y: 158, label: 'शुष्क / मरुस्थलीय', sublabel: 'बाजरा, ज्वार' },
            { x: 244, y: 266, label: 'लाल व पीली मृदा', sublabel: 'दक्षिण-पूर्व पठार' },
            { x: 142, y: 344, label: 'लैटेराइट मृदा', sublabel: 'काजू, चाय, कॉफी' },
            { x: 186, y: 66, label: 'पर्वतीय मृदा', sublabel: 'सेब, केसर' },
          ]}
        />
      );

    case 'indian-rivers-basin':
      return (
        <IndiaMapSvg
          title="भारत का अपवाह तंत्र: हिमालयी एवं प्रायद्वीपीय नदियाँ"
          rivers={[
            { d: 'M 178,56 L 136,104 L 106,144', label: 'सिंधु', lx: 120, ly: 86 },
            { d: 'M 190,118 Q 248,162 308,196', label: 'गंगा', lx: 240, ly: 154 },
            { d: 'M 380,126 Q 344,148 314,192', label: 'ब्रह्मपुत्र', lx: 356, ly: 140 },
            { d: 'M 204,218 L 116,226', label: 'नर्मदा (पश्चिम)', lx: 148, ly: 218 },
            { d: 'M 150,256 Q 210,276 238,284', label: 'गोदावरी', lx: 194, ly: 268 },
            { d: 'M 154,328 L 200,342', label: 'कावेरी', lx: 176, ly: 326 },
          ]}
          pins={[
            { x: 215, y: 158, label: 'गंगा-यमुना संगम', sublabel: 'प्रयागराज' },
            { x: 238, y: 284, label: 'दक्षिण गंगा: गोदावरी', sublabel: 'त्र्यंबकेश्वर' },
          ]}
        />
      );

    case 'himalayas-plateaus-map':
      return (
        <IndiaMapSvg
          title="हिमालय पर्वत श्रेणियाँ, दर्रे एवं प्रायद्वीपीय पठार"
          regions={[
            { d: 'M 140,46 Q 220,90 314,126 L 308,108 Q 220,74 155,28 Z', fill: '#E0F2FE', label: 'हिमालय 3 समानांतर श्रेणियाँ', lx: 236, ly: 96 },
            { d: 'M 148,224 L 228,224 L 184,336 L 136,274 Z', fill: '#FDE68A', label: 'दक्कन का पठार', lx: 176, ly: 268 },
          ]}
          pins={[
            { x: 178, y: 42, label: 'काराकोरम (K2)', sublabel: 'लद्दाख-जास्कर' },
            { x: 264, y: 128, label: 'नागा-मिश्मी-गारो', sublabel: 'पूर्वांचल' },
            { x: 250, y: 204, label: 'छोटा नागपुर', sublabel: 'खनिज हृदय (रूर)' },
            { x: 132, y: 298, label: 'पश्चिमी घाट (सहाद्री)', sublabel: 'अनाईमुडी (2695m)' },
          ]}
        />
      );

    case 'latitudes-winds-cells':
      return (
        <svg viewBox="0 0 640 340" className="w-full h-auto max-h-[360px] mx-auto" role="img" aria-label="अक्षांश, ताप कटिबंध एवं ग्रहीय पवन कोष्ठ">
          <rect x="4" y="4" width="632" height="332" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="32" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">पृथ्वी के अक्षांश, वायुदाब पेटियाँ एवं त्रि-कोष्ठीय परिसंचरण</text>
          {/* Globe */}
          <circle cx="176" cy="184" r="118" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          {/* Torrid zone */}
          <ellipse cx="176" cy="184" rx="116" ry="38" fill="#FDE68A" opacity="0.65" />
          <line x1="58" y1="184" x2="294" y2="184" stroke="#B82D5B" strokeWidth="2.4" />
          <line x1="68" y1="138" x2="284" y2="138" stroke="#D97706" strokeDasharray="4 3" strokeWidth="1.6" />
          <line x1="68" y1="230" x2="284" y2="230" stroke="#D97706" strokeDasharray="4 3" strokeWidth="1.6" />
          <text x="176" y="180" textAnchor="middle" fill="#331722" fontSize="10.5" fontWeight="800">भूमध्य रेखा (0° — डोलड्रम निम्न दाब)</text>
          <text x="176" y="132" textAnchor="middle" fill="#8E4B12" fontSize="9.5" fontWeight="700">कर्क रेखा (23.5° N — अश्व अक्षांश ~30°)</text>
          <text x="176" y="244" textAnchor="middle" fill="#8E4B12" fontSize="9.5" fontWeight="700">मकर रेखा (23.5° S)</text>
          <text x="176" y="92" textAnchor="middle" fill="#0369A1" fontSize="9.5" fontWeight="700">शीतोष्ण व ध्रुवीय कटिबंध</text>

          {/* Right legend */}
          <rect x="324" y="54" width="292" height="256" rx="16" fill="#FAECEE" stroke="#DFB9BE" />
          <text x="470" y="80" textAnchor="middle" fill="#B82D5B" fontSize="13" fontWeight="800">प्रमुख पवनें व अक्षांश-देशांतर नियम</text>
          {[
            '1. हेडली कोष्ठ (0°–30°): व्यापारिक पवनें (Trade Winds)',
            '2. फेरेल कोष्ठ (30°–60°): पछुआ पवनें (गरजता चालीसा)',
            '3. ध्रुवीय कोष्ठ (60°–90°): ध्रुवीय पूर्वी पवनें',
            'कोरिओलिस बल: उत्तरी गोलार्ध में दाएँ, दक्षिणी में बाएँ विक्षेप',
            '1° देशांतर = 4 मिनट; भारत मानक समय (IST) = 82.5° E (+5:30)',
            'अंतर्राष्ट्रीय तिथि रेखा: 180° देशांतर (बेरिंग जलडमरूमध्य)',
          ].map((l, i) => (
            <text key={i} x="338" y={114 + i * 31} fill="#331722" fontSize="10" fontWeight="600">{l}</text>
          ))}
        </svg>
      );

    case 'judiciary-bodies-tree':
      return (
        <svg viewBox="0 0 640 330" className="w-full h-auto max-h-[350px] mx-auto" role="img" aria-label="भारतीय न्यायपालिका व संवैधानिक-गैर संवैधानिक निकाय">
          <rect x="4" y="4" width="632" height="322" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">एकीकृत न्यायपालिका (SC → HC) एवं संवैधानिक बनाम सांविधिक निकाय</text>

          <rect x="170" y="52" width="300" height="52" rx="14" fill="#F8D4DD" stroke="#B82D5B" strokeWidth="1.8" />
          <text x="320" y="74" textAnchor="middle" fill="#331722" fontSize="13" fontWeight="800">सर्वोच्च न्यायालय (अनुच्छेद 124 — CJI + 33)</text>
          <text x="320" y="92" textAnchor="middle" fill="#5B3343" fontSize="9.5">अभिलेख न्यायालय (129) · परामर्श (143) · रिट (32)</text>

          <rect x="170" y="120" width="300" height="46" rx="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
          <text x="320" y="140" textAnchor="middle" fill="#0369A1" fontSize="12.5" fontWeight="800">उच्च न्यायालय (अनुच्छेद 214–231 — 25 HC)</text>
          <text x="320" y="156" textAnchor="middle" fill="#331722" fontSize="9.5">रिट अधिकारिता (अनुच्छेद 226) · जिला न्यायालय (233)</text>

          <rect x="34" y="186" width="278" height="118" rx="14" fill="#DCFCE7" stroke="#196B4B" strokeWidth="1.4" />
          <text x="173" y="210" textAnchor="middle" fill="#196B4B" fontSize="12" fontWeight="800">संवैधानिक निकाय (अनुच्छेद वर्णित)</text>
          <text x="48" y="234" fill="#331722" fontSize="10">• निर्वाचन आयोग (324) · CAG (148)</text>
          <text x="48" y="254" fill="#331722" fontSize="10">• वित्त आयोग (280) · UPSC/SPSC (315)</text>
          <text x="48" y="274" fill="#331722" fontSize="10">• NCSC (338), NCST (338A), NCBC (338B)</text>
          <text x="48" y="292" fill="#331722" fontSize="10">• महान्यायवादी (76) · GST परिषद (279A)</text>

          <rect x="328" y="186" width="278" height="118" rx="14" fill="#FCE7CC" stroke="#8E4B12" strokeWidth="1.4" />
          <text x="467" y="210" textAnchor="middle" fill="#8E4B12" fontSize="12" fontWeight="800">सांविधिक एवं कार्यकारिणी निकाय</text>
          <text x="342" y="234" fill="#331722" fontSize="10">• NHRC (1993 अधिनियम) · CIC (RTI 2005)</text>
          <text x="342" y="254" fill="#331722" fontSize="10">• CVC (2003) · लोकपाल (2013) · SEBI</text>
          <text x="342" y="274" fill="#331722" fontSize="10">• नीति आयोग (कार्यकारी प्रस्ताव, 2015)</text>
          <text x="342" y="292" fill="#331722" fontSize="10">• CBI (DSPE 1946 व संथानम समिति 1963)</text>
        </svg>
      );

    case 'president-emergency-matrix':
      return (
        <svg viewBox="0 0 640 320" className="w-full h-auto max-h-[340px] mx-auto" role="img" aria-label="राष्ट्रपति शक्तियाँ एवं तीन आपातकाल">
          <rect x="4" y="4" width="632" height="312" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">राष्ट्रपति (अनु. 52–72), राज्यपाल (153–161) व आपातकाल त्रयी</text>
          {[
            { x: 26, y: 58, t: 'राष्ट्रीय आपातकाल (अनु. 352)', c: '#FECDD3', l1: 'आधार: युद्ध, बाह्य आक्रमण, सशस्त्र विद्रोह', l2: 'संसद अनुमोदन: 1 माह (विशेष बहुमत)', l3: 'मौलिक अधिकार निलंबन: 358 व 359 (20-21 नहीं)' },
            { x: 229, y: 58, t: 'राष्ट्रपति शासन (अनु. 356)', c: '#FCE7CC', l1: 'आधार: राज्य में संवैधानिक तंत्र की विफलता', l2: 'संसद अनुमोदन: 2 माह (अधिकतम 3 वर्ष)', l3: 'प्रथम: पंजाब 1951 · अनुच्छेद 365 भी आधार' },
            { x: 432, y: 58, t: 'वित्तीय आपातकाल (अनु. 360)', c: '#E0F2FE', l1: 'आधार: वित्तीय स्थिरता या साख को खतरा', l2: 'संसद अनुमोदन: 2 माह (एक बार अनिश्चित)', l3: 'भारत में आज तक कभी लागू नहीं (0 बार)' },
          ].map((e, i) => (
            <g key={i}>
              <rect x={e.x} y={e.y} width="182" height="162" rx="14" fill={e.c} stroke="#B82D5B" strokeWidth="1.4" />
              <text x={e.x + 91} y={e.y + 26} textAnchor="middle" fill="#331722" fontSize="11.5" fontWeight="800">{e.t}</text>
              <text x={e.x + 12} y={e.y + 58} fill="#331722" fontSize="9.5">{e.l1}</text>
              <text x={e.x + 12} y={e.y + 92} fill="#331722" fontSize="9.5">{e.l2}</text>
              <text x={e.x + 12} y={e.y + 126} fill="#5B3343" fontSize="9.5" fontWeight="700">{e.l3}</text>
            </g>
          ))}
          <rect x="26" y="236" width="588" height="62" rx="14" fill="#FAECEE" stroke="#DFB9BE" />
          <text x="320" y="262" textAnchor="middle" fill="#B82D5B" fontSize="11.5" fontWeight="800">
            राष्ट्रपति की विशेष शक्तियाँ: अध्यादेश (123) · क्षमादान (72 — मृत्युदंड सहित) · वीटो (111) · संयुक्त बैठक (108)
          </text>
          <text x="320" y="284" textAnchor="middle" fill="#331722" fontSize="10.5">
            महाभियोग (अनु. 61): संसद के दोनों सदनों के कुल सदस्यों के 2/3 बहुमत से
          </text>
        </svg>
      );

    case 'parliament-structure':
      return (
        <svg viewBox="0 0 640 320" className="w-full h-auto max-h-[340px] mx-auto" role="img" aria-label="भारतीय संसद संरचना एवं समितियाँ">
          <rect x="4" y="4" width="632" height="312" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">संसद के तीन अंग (अनुच्छेद 79) एवं प्रमुख संसदीय प्रक्रियाएँ</text>

          <rect x="210" y="52" width="220" height="54" rx="14" fill="#F8D4DD" stroke="#B82D5B" strokeWidth="1.8" />
          <text x="320" y="76" textAnchor="middle" fill="#331722" fontSize="13.5" fontWeight="800">राष्ट्रपति (अनुच्छेद 52)</text>
          <text x="320" y="94" textAnchor="middle" fill="#5B3343" fontSize="9.5">विधेयक पर हस्ताक्षर, सत्र आह्वान व सत्रावसान</text>

          <rect x="40" y="126" width="264" height="106" rx="14" fill="#FECDD3" stroke="#B82D5B" strokeWidth="1.5" />
          <text x="172" y="150" textAnchor="middle" fill="#881337" fontSize="13" fontWeight="800">राज्यसभा (अनुच्छेद 80 — उच्च सदन)</text>
          <text x="54" y="174" fill="#331722" fontSize="10">• अधिकतम 250 (238 निर्वाचित + 12 मनोनीत)</text>
          <text x="54" y="194" fill="#331722" fontSize="10">• स्थायी सदन: 1/3 सदस्य हर 2 वर्ष पर सेवानिवृत्त</text>
          <text x="54" y="214" fill="#331722" fontSize="10">• विशेष शक्तियाँ: अनुच्छेद 249 व 312</text>

          <rect x="336" y="126" width="264" height="106" rx="14" fill="#DCFCE7" stroke="#196B4B" strokeWidth="1.5" />
          <text x="468" y="150" textAnchor="middle" fill="#196B4B" fontSize="13" fontWeight="800">लोकसभा (अनुच्छेद 81 — निम्न सदन)</text>
          <text x="350" y="174" fill="#331722" fontSize="10">• अधिकतम 550 (104वाँ संशोधन: एंग्लो-इंडियन समाप्त)</text>
          <text x="350" y="194" fill="#331722" fontSize="10">• धन विधेयक (110): केवल लोकसभा, अध्यक्ष प्रमाणन</text>
          <text x="350" y="214" fill="#331722" fontSize="10">• कार्यकाल: 5 वर्ष · अविश्वास प्रस्ताव केवल LS में</text>

          <rect x="40" y="246" width="560" height="54" rx="14" fill="#FAECEE" stroke="#DFB9BE" />
          <text x="320" y="268" textAnchor="middle" fill="#B82D5B" fontSize="11" fontWeight="800">
            वित्तीय समितियाँ: लोक लेखा समिति (22 = 15 LS + 7 RS) · प्राक्कलन समिति (30 केवल LS) · CoPU (22)
          </text>
          <text x="320" y="288" textAnchor="middle" fill="#331722" fontSize="10">
            संयुक्त बैठक (अनु. 108): लोकसभा अध्यक्ष अध्यक्षता करते हैं · कोरम/गणपूर्ति = कुल का 1/10 भाग
          </text>
        </svg>
      );

    case 'panchayat-citizenship':
      return (
        <svg viewBox="0 0 640 320" className="w-full h-auto max-h-[340px] mx-auto" role="img" aria-label="पंचायती राज व नागरिकता">
          <rect x="4" y="4" width="632" height="312" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">स्थानीय स्वशासन (73वाँ–74वाँ संशोधन) एवं भारतीय नागरिकता</text>
          {/* Panchayat 3 tier */}
          <rect x="28" y="58" width="286" height="236" rx="16" fill="#DCFCE7" stroke="#196B4B" strokeWidth="1.5" />
          <text x="171" y="84" textAnchor="middle" fill="#196B4B" fontSize="13" fontWeight="800">त्रिस्तरीय पंचायती राज (बलवंत राय मेहता)</text>
          <rect x="64" y="102" width="214" height="36" rx="10" fill="#FFFFFF" stroke="#196B4B" />
          <text x="171" y="124" textAnchor="middle" fill="#331722" fontSize="11" fontWeight="800">जिला परिषद (जिला स्तर)</text>
          <rect x="64" y="148" width="214" height="36" rx="10" fill="#FFFFFF" stroke="#196B4B" />
          <text x="171" y="170" textAnchor="middle" fill="#331722" fontSize="11" fontWeight="800">पंचायत समिति (खंड/तालुका स्तर)</text>
          <rect x="64" y="194" width="214" height="36" rx="10" fill="#FFFFFF" stroke="#196B4B" />
          <text x="171" y="216" textAnchor="middle" fill="#331722" fontSize="11" fontWeight="800">ग्राम पंचायत व ग्राम सभा (अनु. 243A)</text>
          <text x="171" y="254" textAnchor="middle" fill="#331722" fontSize="10" fontWeight="700">11वीं अनुसूची: 29 विषय · 1/3 महिला आरक्षण</text>
          <text x="171" y="274" textAnchor="middle" fill="#5B3343" fontSize="10">74वाँ संशोधन (नगरपालिका): 12वीं अनुसूची (18 विषय)</text>

          {/* Citizenship */}
          <rect x="330" y="58" width="282" height="236" rx="16" fill="#FAECEE" stroke="#B82D5B" strokeWidth="1.5" />
          <text x="471" y="84" textAnchor="middle" fill="#B82D5B" fontSize="13" fontWeight="800">नागरिकता (भाग 2, अनुच्छेद 5–11)</text>
          {[
            'एकल नागरिकता (ब्रिटेन से ग्रहण)',
            'नागरिकता अधिनियम 1955 — प्राप्ति के 5 तरीके:',
            'जन्म · वंश · पंजीकरण · देशीयकरण · क्षेत्र समाविष्ट',
            'नागरिकता समाप्ति के 3 तरीके: त्याग, बर्खास्तगी, वंचन',
            'अनु. 9: स्वेच्छा से विदेशी नागरिकता पर समाप्ति',
            'अनु. 11: संसद को नागरिकता कानून बनाने का अधिकार',
          ].map((l, i) => (
            <text key={i} x="344" y={118 + i * 28} fill="#331722" fontSize="10" fontWeight="600">{l}</text>
          ))}
        </svg>
      );

    case 'dpsp-duties-languages':
      return (
        <svg viewBox="0 0 640 320" className="w-full h-auto max-h-[340px] mx-auto" role="img" aria-label="DPSP, मौलिक कर्तव्य व 8वीं अनुसूची भाषाएँ">
          <rect x="4" y="4" width="632" height="312" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">नीति निदेशक तत्व (भाग 4), मौलिक कर्तव्य (4A) व राजभाषा (भाग 17)</text>
          {[
            { x: 24, y: 56, w: 190, t: 'DPSP (अनु. 36–51)', c: '#E0F2FE', lines: ['आयरलैंड से प्रेरित; गैर-न्यायिक', 'गांधीवादी: 40 (पंचायत), 43, 47, 48', 'समाजवादी: 39, 39A, 41, 42, 43A', 'उदारवादी: 44 (UCC), 45, 50, 51'] },
            { x: 225, y: 56, w: 190, t: 'मौलिक कर्तव्य (51A)', c: '#FAECEE', lines: ['USSR से प्रेरित; स्वर्ण सिंह समिति', '42वाँ संशोधन 1976: 10 कर्तव्य जोड़े', '86वाँ संशोधन 2002: 11वाँ (51A-k)', 'केवल नागरिकों पर लागू; अ-न्यायिक'] },
            { x: 426, y: 56, w: 190, t: '8वीं अनुसूची (22 भाषाएँ)', c: '#DCFCE7', lines: ['मूल संविधान में 14 भाषाएँ थीं', '21वाँ (1967): सिंधी (15वीं)', '71वाँ (1992): कोंकणी, मणिपुरी, नेपाली', '92वाँ (2003): बोडो, डोगरी, मैथिली, संथाली'] },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={b.y} width={b.w} height="236" rx="16" fill={b.c} stroke="#B82D5B" strokeWidth="1.4" />
              <text x={b.x + b.w / 2} y={b.y + 30} textAnchor="middle" fill="#331722" fontSize="12" fontWeight="800">{b.t}</text>
              {b.lines.map((ln, li) => (
                <text key={li} x={b.x + 12} y={b.y + 68 + li * 42} fill="#331722" fontSize="9.8" fontWeight="600">{ln}</text>
              ))}
            </g>
          ))}
        </svg>
      );

    case 'preamble-fundamental-rights':
      return (
        <svg viewBox="0 0 640 340" className="w-full h-auto max-h-[360px] mx-auto" role="img" aria-label="प्रस्तावना व 6 मौलिक अधिकार">
          <rect x="4" y="4" width="632" height="332" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">संविधान की प्रस्तावना (26 नवम्बर 1949) एवं 6 मौलिक अधिकार (भाग 3)</text>

          <rect x="28" y="52" width="584" height="58" rx="14" fill="#F8D4DD" stroke="#B82D5B" strokeWidth="1.5" />
          <text x="320" y="76" textAnchor="middle" fill="#331722" fontSize="12" fontWeight="800">
            संप्रभु · समाजवादी · पंथनिरपेक्ष · लोकतांत्रिक · गणराज्य (42वाँ संशोधन 1976: समाजवादी, पंथनिरपेक्ष, अखंडता)
          </text>
          <text x="320" y="96" textAnchor="middle" fill="#5B3343" fontSize="10.2" fontWeight="700">
            केशवानंद भारती मामला (1973): प्रस्तावना संविधान का अभिन्न भाग व आधारभूत संरचना सिद्धांत
          </text>

          {[
            { t: '1. समता का अधिकार', a: 'अनुच्छेद 14–18', d: 'विधि समक्ष समता, अस्पृश्यता (17), उपाधि अंत (18)' },
            { t: '2. स्वतंत्रता का अधिकार', a: 'अनुच्छेद 19–22', d: '6 स्वतंत्रताएँ (19), दोषसिद्धि (20), प्राण-दैहिक (21), शिक्षा (21A)' },
            { t: '3. शोषण के विरुद्ध', a: 'अनुच्छेद 23–24', d: 'मानव दुर्व्यापार-बेगार निषेध (23), बाल श्रम <14 वर्ष (24)' },
            { t: '4. धार्मिक स्वतंत्रता', a: 'अनुच्छेद 25–28', d: 'अंतःकरण व धर्म प्रचार (25), धार्मिक प्रबंधन (26)' },
            { t: '5. संस्कृति व शिक्षा', a: 'अनुच्छेद 29–30', d: 'अल्पसंख्यकों की भाषा-लिपि सुरक्षा व शिक्षण संस्थान' },
            { t: '6. संवैधानिक उपचार', a: 'अनुच्छेद 32 (हृदय-आत्मा)', d: '5 रिट: बंदी प्रत्यक्षीकरण, परमादेश, प्रतिषेध, उत्प्रेषण, अधिकार पृच्छा' },
          ].map((r, i) => {
            const col = i % 2;
            const row = Math.floor(i / 2);
            const x = 28 + col * 298;
            const y = 124 + row * 66;
            return (
              <g key={i}>
                <rect x={x} y={y} width="286" height="56" rx="12" fill="#FAECEE" stroke="#DFB9BE" />
                <text x={x + 12} y={y + 20} fill="#B82D5B" fontSize="11" fontWeight="800">{r.t} ({r.a})</text>
                <text x={x + 12} y={y + 40} fill="#331722" fontSize="9.2" fontWeight="600">{r.d}</text>
              </g>
            );
          })}
        </svg>
      );
  }
}
