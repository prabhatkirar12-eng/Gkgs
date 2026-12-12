import type { VisualDiagramKind } from '../../types/lecture';
import { IndiaMapSvg } from './IndiaMapSvg';

export type CultureHistoryDiagramKind = Extract<
  VisualDiagramKind,
  | 'music-gharana-map'
  | 'classical-dances-india'
  | 'paintings-india-map'
  | 'temple-architecture'
  | 'revolt-1857-map'
  | 'gandhi-satyagraha-timeline'
  | 'congress-sessions-map'
  | 'social-reformers-tree'
  | 'european-factories-map'
  | 'bhakti-sufi-map'
  | 'mughal-timeline'
  | 'delhi-sultanate-dynasties'
  | 'gupta-golden-age'
  | 'sangam-post-mauryan'
  | 'mauryan-buddhism-jainism'
  | 'ivc-vedic-map'
>;

export function CultureHistoryDiagramSvg({ kind }: { kind: CultureHistoryDiagramKind }) {
  switch (kind) {
    case 'music-gharana-map':
      return (
        <IndiaMapSvg
          title="भारतीय शास्त्रीय संगीत एवं प्रमुख घराने मानचित्र"
          pins={[
            { x: 162, y: 120, label: 'पटियाला घराना', sublabel: 'बड़े गुलाम अली' },
            { x: 185, y: 145, label: 'किराना घराना', sublabel: 'भीमसेन जोशी' },
            { x: 192, y: 182, label: 'ग्वालियर-आगरा', sublabel: 'तानसेन परंपरा' },
            { x: 244, y: 170, label: 'बनारस घराना', sublabel: 'बिस्मिल्लाह खान' },
            { x: 158, y: 318, label: 'कर्नाटक संगीत', sublabel: 'त्यागराज त्रिमूर्ति' },
          ]}
        />
      );

    case 'classical-dances-india':
      return (
        <IndiaMapSvg
          title="भारत के 8 शास्त्रीय नृत्य एवं संबंधित राज्य"
          pins={[
            { x: 215, y: 158, label: 'कथक (उत्तर)', sublabel: 'बिरजू महाराज' },
            { x: 356, y: 154, label: 'सत्त्रिया (असम)', sublabel: 'शंकरदेव' },
            { x: 368, y: 182, label: 'मणिपुरी', sublabel: 'झावेरी बहनें' },
            { x: 256, y: 234, label: 'ओडिसी (ओडिशा)', sublabel: 'केलुचरण महापात्र' },
            { x: 198, y: 288, label: 'कुचिपुड़ी (आंध्र)', sublabel: 'वेम्पति चिन्ना' },
            { x: 184, y: 344, label: 'भरतनाट्यम', sublabel: 'तमिलनाडु' },
            { x: 142, y: 366, label: 'कथकली व मोहिनीअट्टम', sublabel: 'केरल' },
          ]}
        />
      );

    case 'paintings-india-map':
      return (
        <IndiaMapSvg
          title="भारत की प्रमुख लोक चित्रकला शैलियाँ"
          pins={[
            { x: 132, y: 164, label: 'फड़ व पिछवाई', sublabel: 'राजस्थान' },
            { x: 266, y: 164, label: 'मधुबनी चित्रकला', sublabel: 'मिथिला (बिहार)' },
            { x: 188, y: 218, label: 'गोंड व बाघ', sublabel: 'मध्य प्रदेश' },
            { x: 294, y: 204, label: 'कालीघाट', sublabel: 'बंगाल' },
            { x: 258, y: 240, label: 'पटचित्र', sublabel: 'ओडिशा' },
            { x: 122, y: 252, label: 'वर्ली चित्रकला', sublabel: 'महाराष्ट्र' },
            { x: 192, y: 292, label: 'कलमकारी', sublabel: 'आंध्र प्रदेश' },
          ]}
        />
      );

    case 'temple-architecture':
      return (
        <svg viewBox="0 0 640 340" className="w-full h-auto max-h-[360px] mx-auto" role="img" aria-label="नागर, द्रविड़ एवं वेसर मंदिर वास्तुकला">
          <rect x="4" y="4" width="632" height="332" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">भारतीय मंदिर वास्तुकला की तीन प्रमुख शैलियाँ</text>
          {/* Nagara */}
          <rect x="26" y="54" width="182" height="258" rx="16" fill="#FAECEE" stroke="#B82D5B" strokeWidth="1.5" />
          <text x="117" y="78" textAnchor="middle" fill="#B82D5B" fontSize="13.5" fontWeight="800">1. नागर शैली (उत्तर)</text>
          <path d="M 85 190 Q 95 110 117 95 Q 139 110 149 190 Z" fill="#F8D4DD" stroke="#B82D5B" strokeWidth="1.6" />
          <ellipse cx="117" cy="96" rx="14" ry="5" fill="#F59E0B" />
          <rect x="75" y="190" width="84" height="34" fill="#F3C1CE" stroke="#B82D5B" />
          <rect x="65" y="224" width="104" height="14" fill="#E8A4B6" />
          <text x="117" y="258" textAnchor="middle" fill="#331722" fontSize="10" fontWeight="700">वक्र शिखर · आमलक · कलश</text>
          <text x="117" y="276" textAnchor="middle" fill="#5B3343" fontSize="9.5">जगती चबूतरा · गर्भगृह</text>
          <text x="117" y="294" textAnchor="middle" fill="#5B3343" fontSize="9.5">खजुराहो, कोणार्क, पुरी</text>

          {/* Dravida */}
          <rect x="229" y="54" width="182" height="258" rx="16" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
          <text x="320" y="78" textAnchor="middle" fill="#0369A1" fontSize="13.5" fontWeight="800">2. द्रविड़ शैली (दक्षिण)</text>
          <rect x="292" y="108" width="56" height="18" fill="#BAE6FD" stroke="#0284C7" />
          <rect x="282" y="126" width="76" height="22" fill="#93C5FD" stroke="#0284C7" />
          <rect x="272" y="148" width="96" height="26" fill="#7DD3FC" stroke="#0284C7" />
          <rect x="262" y="174" width="116" height="44" fill="#DBEAFE" stroke="#0284C7" />
          <text x="320" y="242" textAnchor="middle" fill="#331722" fontSize="10" fontWeight="700">पिरामिड विमान · गोपुरम द्वार</text>
          <text x="320" y="260" textAnchor="middle" fill="#5B3343" fontSize="9.5">चहारदीवारी · जलकुंड (कल्याणी)</text>
          <text x="320" y="278" textAnchor="middle" fill="#5B3343" fontSize="9.5">बृहदेश्वर (तंजौर), मीनाक्षी</text>

          {/* Vesara */}
          <rect x="432" y="54" width="182" height="258" rx="16" fill="#DCFCE7" stroke="#196B4B" strokeWidth="1.5" />
          <text x="523" y="78" textAnchor="middle" fill="#196B4B" fontSize="13.5" fontWeight="800">3. वेसर शैली (दक्कन)</text>
          <path d="M 480 190 L 495 112 L 551 112 L 566 190 Z" fill="#BBF7D0" stroke="#196B4B" strokeWidth="1.6" />
          <polygon points="523,92 505,112 541,112" fill="#86EFAC" stroke="#196B4B" />
          <rect x="468" y="190" width="110" height="28" fill="#A7F3D0" stroke="#196B4B" />
          <text x="523" y="242" textAnchor="middle" fill="#331722" fontSize="10" fontWeight="700">नागर + द्रविड़ का संकर रूप</text>
          <text x="523" y="260" textAnchor="middle" fill="#5B3343" fontSize="9.5">ताराकार चबूतरा (चालुक्य/होयसल)</text>
          <text x="523" y="278" textAnchor="middle" fill="#5B3343" fontSize="9.5">पट्टदकल, ऐहोल, हलेबिड</text>
        </svg>
      );

    case 'revolt-1857-map':
      return (
        <IndiaMapSvg
          title="1857 की क्रांति के प्रमुख केंद्र एवं नेतृत्व"
          pins={[
            { x: 185, y: 145, label: 'दिल्ली व मेरठ', sublabel: 'बहादुर शाह जफर' },
            { x: 215, y: 158, label: 'लखनऊ (अवध)', sublabel: 'बेगम हजरत महल' },
            { x: 204, y: 170, label: 'कानपुर', sublabel: 'नाना साहेब व तात्या' },
            { x: 184, y: 188, label: 'झाँसी', sublabel: 'रानी लक्ष्मीबाई' },
            { x: 266, y: 168, label: 'जगदीशपुर (बिहार)', sublabel: 'कुँवर सिंह' },
          ]}
        />
      );

    case 'gandhi-satyagraha-timeline':
      return (
        <svg viewBox="0 0 640 320" className="w-full h-auto max-h-[340px] mx-auto" role="img" aria-label="महात्मा गांधी के प्रमुख आंदोलन एवं सत्याग्रह समयरेखा">
          <rect x="4" y="4" width="632" height="312" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">गांधीवादी सत्याग्रह व राष्ट्रीय आंदोलन समयरेखा (1915–1942)</text>
          <line x1="40" y1="164" x2="600" y2="164" stroke="#B82D5B" strokeWidth="3.5" />
          {[
            { x: 64, y: 66, yr: '1915–17', t: 'प्रवासी वापसी व चंपारण', s: 'नील तिनकठिया समाप्त' },
            { x: 168, y: 200, yr: '1918', t: 'अहमदाबाद व खेड़ा', s: 'प्रथम भूख हड़ताल' },
            { x: 274, y: 66, yr: '1920–22', t: 'असहयोग आंदोलन', s: 'चौरी-चौरा पर स्थगित' },
            { x: 382, y: 200, yr: '1930–31', t: 'दांडी मार्च व सविनय', s: 'नमक कानून व गांधी-इरविन' },
            { x: 496, y: 66, yr: '1942', t: 'भारत छोड़ो आंदोलन', s: 'करो या मरो (8 अगस्त)' },
          ].map((ev, i) => (
            <g key={i}>
              <circle cx={ev.x + 42} cy="164" r="7" fill="#FFB3C6" stroke="#331722" strokeWidth="2" />
              <rect x={ev.x - 10} y={ev.y} width="116" height="68" rx="12" fill="#FAECEE" stroke="#B82D5B" strokeWidth="1.2" />
              <text x={ev.x + 48} y={ev.y + 20} textAnchor="middle" fill="#B82D5B" fontSize="11" fontWeight="800">{ev.yr}</text>
              <text x={ev.x + 48} y={ev.y + 38} textAnchor="middle" fill="#331722" fontSize="10" fontWeight="800">{ev.t}</text>
              <text x={ev.x + 48} y={ev.y + 54} textAnchor="middle" fill="#5B3343" fontSize="9">{ev.s}</text>
            </g>
          ))}
        </svg>
      );

    case 'congress-sessions-map':
      return (
        <IndiaMapSvg
          title="भारतीय राष्ट्रीय कांग्रेस के ऐतिहासिक अधिवेशन"
          pins={[
            { x: 162, y: 120, label: 'लाहौर (1929)', sublabel: 'पूर्ण स्वराज (नेहरू)' },
            { x: 215, y: 158, label: 'लखनऊ (1916)', sublabel: 'कांग्रेस-लीग समझौता' },
            { x: 80, y: 170, label: 'कराची (1931)', sublabel: 'मौलिक अधिकार (पटेल)' },
            { x: 108, y: 214, label: 'सूरत (1907)', sublabel: 'नरम-गरम विभाजन' },
            { x: 118, y: 254, label: 'बॉम्बे (1885)', sublabel: 'प्रथम (डब्ल्यू.सी. बनर्जी)' },
            { x: 150, y: 298, label: 'बेलगाँव (1924)', sublabel: 'गांधीजी अध्यक्ष' },
          ]}
        />
      );

    case 'social-reformers-tree':
      return (
        <svg viewBox="0 0 640 340" className="w-full h-auto max-h-[360px] mx-auto" role="img" aria-label="19वीं सदी के सामाजिक-धार्मिक सुधार आंदोलन">
          <rect x="4" y="4" width="632" height="332" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">भारतीय पुनर्जागरण एवं प्रमुख समाज सुधार संस्थाएँ</text>
          {[
            { x: 34, y: 58, t: 'ब्रह्म समाज (1828)', p: 'राजा राममोहन राय', d: 'सती प्रथा उन्मूलन (1829)' },
            { x: 228, y: 58, t: 'आर्य समाज (1875)', p: 'स्वामी दयानंद सरस्वती', d: 'वेदों की ओर लौटो · सत्यार्थ प्रकाश' },
            { x: 422, y: 58, t: 'रामकृष्ण मिशन (1897)', p: 'स्वामी विवेकानंद', d: '1893 शिकागो धर्म संसद' },
            { x: 34, y: 186, t: 'सत्यशोधक समाज (1873)', p: 'ज्योतिबा फुले', d: 'गुलामगिरी · महिला शिक्षा' },
            { x: 228, y: 186, t: 'प्रार्थना समाज (1867)', p: 'आत्माराम पांडुरंग', d: 'रानाडे व भंडारकर द्वारा प्रसार' },
            { x: 422, y: 186, t: 'बहिष्कृत हितकारिणी (1924)', p: 'डॉ. बी.आर. आंबेडकर', d: 'महार सत्याग्रह व समानता' },
          ].map((c, i) => (
            <g key={i}>
              <rect x={c.x} y={c.y} width="184" height="106" rx="16" fill="#FAECEE" stroke="#B82D5B" strokeWidth="1.4" />
              <text x={c.x + 92} y={c.y + 30} textAnchor="middle" fill="#B82D5B" fontSize="12" fontWeight="800">{c.t}</text>
              <text x={c.x + 92} y={c.y + 56} textAnchor="middle" fill="#331722" fontSize="11.5" fontWeight="700">{c.p}</text>
              <text x={c.x + 92} y={c.y + 82} textAnchor="middle" fill="#5B3343" fontSize="9.8">{c.d}</text>
            </g>
          ))}
        </svg>
      );

    case 'european-factories-map':
      return (
        <IndiaMapSvg
          title="भारत में यूरोपीय व्यापारिक कोठियाँ मानचित्र"
          pins={[
            { x: 108, y: 214, label: 'सूरत (1608/1613)', sublabel: 'अंग्रेज व डच कारखाना' },
            { x: 132, y: 294, label: 'गोवा (1510)', sublabel: 'पुर्तगाली राजधानी' },
            { x: 146, y: 368, label: 'कालीकट व कोचीन', sublabel: 'वास्को द गामा (1498)' },
            { x: 212, y: 292, label: 'मसूलीपट्टनम (1605)', sublabel: 'प्रथम डच फैक्ट्री' },
            { x: 192, y: 342, label: 'पांडिचेरी व मद्रास', sublabel: 'फ्रांसीसी / फोर्ट सेंट जॉर्ज' },
            { x: 294, y: 204, label: 'कलकत्ता (1690)', sublabel: 'फोर्ट विलियम' },
          ]}
        />
      );

    case 'bhakti-sufi-map':
      return (
        <IndiaMapSvg
          title="भक्ति आंदोलन व पाँच वेदांत दर्शन मानचित्र"
          pins={[
            { x: 244, y: 170, label: 'उत्तर भारत: कबीर व रामानंद', sublabel: 'निर्गुण व सगुण भक्ति' },
            { x: 126, y: 256, label: 'महाराष्ट्र वारकरी', sublabel: 'ज्ञानेश्वर व नामदेव' },
            { x: 158, y: 312, label: 'कर्नाटक: बसवन्ना', sublabel: 'वीरशैव / लिंगायत' },
            { x: 186, y: 344, label: 'तमिल संगम भूमि', sublabel: 'अलवार (विष्णु) व नयनार (शिव)' },
            { x: 144, y: 366, label: 'केरल: शंकराचार्य', sublabel: 'अद्वैत वेदांत दर्शन' },
          ]}
        />
      );

    case 'mughal-timeline':
      return (
        <svg viewBox="0 0 640 330" className="w-full h-auto max-h-[350px] mx-auto" role="img" aria-label="मुगल साम्राज्य क्रम 1526–1707">
          <rect x="4" y="4" width="632" height="322" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">महान मुगल शासकों का कालक्रम एवं प्रमुख देन (BHAJSA)</text>
          {[
            { n: 'बाबर', y: '1526–1530', d: 'पानीपत I, खानवा, चंदेरी, घाघरा' },
            { n: 'हुमायूँ', y: '1530–40, 55–56', d: 'चौसा-कन्नौज व शेरशाह सूरी अंतराल' },
            { n: 'अकबर', y: '1556–1605', d: 'मनसबदारी, दहसाला, सुलह-ए-कुल' },
            { n: 'जहाँगीर', y: '1605–1627', d: 'चित्रकला स्वर्ण काल, जंजीर-ए-अदली' },
            { n: 'शाहजहाँ', y: '1628–1658', d: 'स्थापत्य स्वर्ण काल, ताजमहल, लाल किला' },
            { n: 'औरंगजेब', y: '1658–1707', d: 'आलमगीर, जिन्दा पीर, 1679 जजिया पुनः' },
          ].map((m, i) => {
            const col = i % 3;
            const row = Math.floor(i / 3);
            const x = 32 + col * 198;
            const y = 58 + row * 124;
            return (
              <g key={i}>
                <rect x={x} y={y} width="182" height="104" rx="16" fill="#FAECEE" stroke="#B82D5B" strokeWidth="1.4" />
                <text x={x + 91} y={y + 28} textAnchor="middle" fill="#B82D5B" fontSize="14" fontWeight="800">{i + 1}. {m.n}</text>
                <text x={x + 91} y={y + 48} textAnchor="middle" fill="#331722" fontSize="11" fontWeight="700">{m.y}</text>
                <text x={x + 91} y={y + 74} textAnchor="middle" fill="#5B3343" fontSize="9.5">{m.d}</text>
              </g>
            );
          })}
        </svg>
      );

    case 'delhi-sultanate-dynasties':
      return (
        <svg viewBox="0 0 640 320" className="w-full h-auto max-h-[340px] mx-auto" role="img" aria-label="दिल्ली सल्तनत के 5 राजवंश">
          <rect x="4" y="4" width="632" height="312" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">दिल्ली सल्तनत के पाँच राजवंश (1206–1526 ई.)</text>
          {[
            { name: '1. गुलाम वंश', yr: '1206–1290 (84 वर्ष)', founder: 'संस्थापक: कुतुबुद्दीन ऐबक', note: 'इल्तुतमिश, रजिया, बलबन' },
            { name: '2. खिलजी वंश', yr: '1290–1320 (सबसे छोटा: 30 वर्ष)', founder: 'संस्थापक: जलालुद्दीन खिलजी', note: 'अलाउद्दीन बाजार व दाग-हुलिया' },
            { name: '3. तुगलक वंश', yr: '1320–1414 (सबसे लंबा: 94 वर्ष)', founder: 'संस्थापक: गयासुद्दीन तुगलक', note: 'MBT व फिरोज शाह तुगलक' },
            { name: '4. सैयद वंश', yr: '1414–1451 (37 वर्ष)', founder: 'संस्थापक: खिज्र खान', note: 'तैमूर प्रतिनिधि, याह्या सरहिंदी' },
            { name: '5. लोदी वंश', yr: '1451–1526 (प्रथम अफगान वंश)', founder: 'संस्थापक: बहलोल लोदी', note: 'सिकंदर व इब्राहिम (1526 पानीपत)' },
          ].map((d, i) => (
            <g key={i}>
              <rect x="34" y={54 + i * 48} width="572" height="40" rx="12" fill={i % 2 === 0 ? '#FAECEE' : '#F6DFE2'} stroke="#DFB9BE" />
              <text x="50" y={78 + i * 48} fill="#B82D5B" fontSize="12" fontWeight="800">{d.name}</text>
              <text x="172" y={78 + i * 48} fill="#331722" fontSize="10.5" fontWeight="700">{d.yr}</text>
              <text x="355" y={78 + i * 48} fill="#331722" fontSize="10">{d.founder}</text>
              <text x="500" y={78 + i * 48} fill="#5B3343" fontSize="9.5">{d.note}</text>
            </g>
          ))}
        </svg>
      );

    case 'gupta-golden-age':
      return (
        <svg viewBox="0 0 640 320" className="w-full h-auto max-h-[340px] mx-auto" role="img" aria-label="गुप्त साम्राज्य स्वर्ण काल संरचना">
          <rect x="4" y="4" width="632" height="312" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">गुप्त साम्राज्य: भारत का शास्त्रीय स्वर्ण काल (319–550 ई.)</text>
          {[
            { x: 34, y: 60, t: 'प्रमुख शासक', l1: 'श्रीगुप्त → चंद्रगुप्त I (गुप्त संवत 319)', l2: 'समुद्रगुप्त (प्रयाग प्रशस्ति, नेपोलियन)', l3: 'चंद्रगुप्त II (विक्रमादित्य, नवरत्न)' },
            { x: 330, y: 60, t: 'विज्ञान व गणित', l1: 'आर्यभट्ट: आर्यभटीय, शून्य, पाई (π)', l2: 'वराहमिहिर: बृहत्संहिता, पंचसिद्धांतिका', l3: 'सुश्रुत-चरक चिकित्सा एवं महरौली स्तंभ' },
            { x: 34, y: 184, t: 'साहित्य व फाह्यान', l1: 'कालिदास: अभिज्ञानशाकुंतलम, मेघदूत', l2: 'विष्णु शर्मा: पंचतंत्र · शूद्रक: मृच्छकटिकम', l3: 'फाह्यान यात्रा विवरण व नालंदा (कुमारगुप्त)' },
            { x: 330, y: 184, t: 'कला व प्रशासन', l1: 'दशावतार मंदिर (देवगढ़) व अजंता गुफाएँ', l2: 'भक्ति/विषय/ग्राम इकाइयाँ, स्वर्ण मुद्रा (दीनार)', l3: 'प्रभाकरवर्धन-हर्षवर्धन (कन्नौज, बाणभट्ट)' },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={b.y} width="276" height="106" rx="16" fill="#FAECEE" stroke="#B82D5B" strokeWidth="1.4" />
              <text x={b.x + 14} y={b.y + 26} fill="#B82D5B" fontSize="13" fontWeight="800">{b.t}</text>
              <text x={b.x + 14} y={b.y + 50} fill="#331722" fontSize="10.2">{b.l1}</text>
              <text x={b.x + 14} y={b.y + 70} fill="#331722" fontSize="10.2">{b.l2}</text>
              <text x={b.x + 14} y={b.y + 90} fill="#5B3343" fontSize="10">{b.l3}</text>
            </g>
          ))}
        </svg>
      );

    case 'sangam-post-mauryan':
      return (
        <IndiaMapSvg
          title="संगम काल व मौर्योत्तर राजवंश मानचित्र"
          pins={[
            { x: 162, y: 120, label: 'कुषाण (कनिष्क)', sublabel: 'पुरुषपुर/मथुरा · 78 ई. शक संवत' },
            { x: 168, y: 244, label: 'सातवाहन वंश', sublabel: 'प्रतिष्ठान (गौतमीपुत्र शातकर्णी)' },
            { x: 140, y: 356, label: 'चेर (मुजिरिस)', sublabel: 'प्रतीक: धनुष-बाण' },
            { x: 192, y: 340, label: 'चोल (उरैयूर/कावेरीपट्टनम)', sublabel: 'प्रतीक: बाघ (करिकाल)' },
            { x: 174, y: 382, label: 'पांड्य (मदुरै)', sublabel: 'प्रतीक: मछली · संगम त्रय' },
          ]}
        />
      );

    case 'mauryan-buddhism-jainism':
      return (
        <svg viewBox="0 0 640 340" className="w-full h-auto max-h-[360px] mx-auto" role="img" aria-label="मौर्य साम्राज्य, बौद्ध व जैन संगतियाँ">
          <rect x="4" y="4" width="632" height="332" rx="22" fill="#FDF4F5" stroke="#DFB9BE" strokeWidth="1.5" />
          <text x="320" y="34" textAnchor="middle" fill="#331722" fontSize="15" fontWeight="800">मौर्य साम्राज्य, बौद्ध धर्म (4 संगीतियाँ) एवं जैन तीर्थंकर</text>
          <rect x="26" y="54" width="290" height="256" rx="16" fill="#FAECEE" stroke="#B82D5B" strokeWidth="1.4" />
          <text x="171" y="80" textAnchor="middle" fill="#B82D5B" fontSize="13.5" fontWeight="800">बौद्ध धर्म: चार संगीतियाँ व ग्रंथ</text>
          {[
            '1. राजगृह (483 ई.पू.) — अजातशत्रु (महाकश्यप)',
            '2. वैशाली (383 ई.पू.) — कालाशोक (साबाकामी)',
            '3. पाटलिपुत्र (250 ई.पू.) — अशोक (मोग्गलिपुत्त)',
            '4. कुंडलवन कश्मीर — कनिष्क (हीनयान/महायान)',
            'त्रिपिटक: विनय, सुत्त, अभिधम्म (पालि भाषा)',
            'चार आर्य सत्य व अष्टांगिक मार्ग (मध्यम मार्ग)',
          ].map((t, i) => (
            <text key={i} x="40" y={114 + i * 30} fill="#331722" fontSize="10.5" fontWeight="600">{t}</text>
          ))}

          <rect x="330" y="54" width="284" height="256" rx="16" fill="#FCE7CC" stroke="#8E4B12" strokeWidth="1.4" />
          <text x="472" y="80" textAnchor="middle" fill="#8E4B12" fontSize="13.5" fontWeight="800">जैन धर्म एवं मौर्य प्रशासन</text>
          {[
            '24 तीर्थंकर: ऋषभदेव (1), पार्श्वनाथ (23), महावीर (24)',
            'त्रिरत्न: सम्यक् दर्शन, ज्ञान व चरित्र; 5 महाव्रत',
            '2 संगीतियाँ: पाटलिपुत्र (स्थूलभद्र) व वल्लभी (क्षमाश्रमण)',
            'चंद्रगुप्त मौर्य (322 ई.पू.) · चाणक्य: अर्थशास्त्र',
            'मेगास्थनीज: इंडिका · अशोक शिलालेख: जेम्स प्रिंसेप',
            'कलिंग युद्ध (261 ई.पू., शिलालेख XIII) → धम्म नीति',
          ].map((t, i) => (
            <text key={i} x="344" y={114 + i * 30} fill="#331722" fontSize="10.2" fontWeight="600">{t}</text>
          ))}
        </svg>
      );

    case 'ivc-vedic-map':
      return (
        <IndiaMapSvg
          title="सिंधु घाटी सभ्यता (हड़प्पा) प्रमुख स्थल मानचित्र"
          rivers={[
            { d: 'M 178,44 Q 145,86 112,138', label: 'सिंधु नदी', lx: 112, ly: 96 },
          ]}
          pins={[
            { x: 136, y: 102, label: 'हड़प्पा (रावी)', sublabel: 'दयाराम साहनी (1921)' },
            { x: 102, y: 144, label: 'मोहनजोदड़ो (सिंधु)', sublabel: 'वृहत् स्नानागार (1922)' },
            { x: 146, y: 128, label: 'कालीबंगा (घग्घर)', sublabel: 'जुते खेत, अग्निवेदिकाएँ' },
            { x: 170, y: 128, label: 'राखीगढ़ी (हरियाणा)', sublabel: 'भारत में सबसे बड़ा स्थल' },
            { x: 76, y: 186, label: 'धौलावीरा (कच्छ)', sublabel: '3-स्तरीय नगर, जल प्रबंधन' },
            { x: 100, y: 204, label: 'लोथल (भोगवा)', sublabel: 'प्राचीन गोदीवाड़ा (बंदरगाह)' },
          ]}
        />
      );
  }
}
