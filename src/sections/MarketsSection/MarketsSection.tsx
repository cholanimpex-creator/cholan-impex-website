import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';

export function MarketsSection() {
  const routes: [string, number, number, string, number, number, boolean?][] = [
    ['EUROPE', 294, 92, 'M391 177 Q352 46 294 92', 294, 75, true],
    ['NORTH AMERICA', 136, 94, 'M391 177 Q272 18 136 94', 136, 77],
    ['MIDDLE EAST', 346, 138, 'M391 177 Q369 135 346 138', 344, 124],
    ['AFRICA', 312, 192, 'M391 177 Q355 206 312 192', 306, 214],
    ['EAST ASIA', 486, 114, 'M391 177 Q446 122 486 114', 488, 98],
    ['AUSTRALIA', 504, 246, 'M391 177 Q466 198 504 246', 504, 268],
  ];

  return (
    <section className="mx-auto grid max-w-[1360px] items-center gap-10 px-6 py-20 md:grid-cols-[0.72fr_1.28fr] lg:gap-14 lg:px-14">
      <Reveal variant="up">
        <Eyebrow>Our global outlook</Eyebrow>
        <h2 className="text-[#173D32]">
          From South India
          <br />
          <em>to the World</em>
        </h2>
        <p className="mt-6 max-w-md text-[15px] leading-7 text-[#38271F]">
          Connecting India’s finest coffee, cardamom, and spices from Chennai to international importers across Europe, North America, the Middle East, Asia-Pacific, and beyond.
        </p>
        <div className="mt-7 space-y-3 text-sm">
          <p className="text-[#173D32]">
            <span className="mr-3 text-[#C6A15B]">●</span> Chennai, India, our sourcing &amp; export hub
          </p>
          <p className="text-[#173D32]">
            <span className="mr-3 text-[#173D32]">●</span> Europe, primary importer &amp; roaster market focus
          </p>
          <p className="text-[#5C4940]">
            <span className="mr-3 text-[#173D32]/70">●</span> North America, Middle East, Africa &amp; Asia-Pacific, global B2B enquiries welcomed
          </p>
        </div>
      </Reveal>
      <Reveal variant="scale" delay={140} className="relative">
        <svg
          viewBox="0 0 600 330"
          role="img"
          aria-label="Illustrative global trade map connecting Chennai, India to Europe, North America, the Middle East, Africa, East Asia, and Australia"
          className="w-full"
        >
          <defs>
            <pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="3" r="1.8" fill="#B5BFA9" />
            </pattern>
          </defs>
          <path
            fill="url(#dots)"
            d="M35 75L91 38 180 47 208 83 171 123 141 125 128 166 99 148 76 113 44 115ZM148 170L194 161 219 198 201 251 169 292 154 244 133 201ZM261 73L288 49 332 55 352 37 446 45 541 78 550 118 516 148 465 137 439 173 405 163 389 203 363 158 335 151 308 127 272 130 245 105ZM278 143L328 146 354 189 328 257 299 272 282 225 266 181ZM464 236L503 214 544 237 536 270 490 278 465 259Z"
          />
          {routes.map(([label, x, y, d, lx, ly, primary]) => (
            <g key={label}>
              <path
                d={d}
                fill="none"
                stroke="#C6A15B"
                strokeWidth={primary ? 2 : 1.3}
                strokeOpacity={primary ? 0.95 : 0.7}
                strokeDasharray="4 4"
              />
              <circle cx={x} cy={y} r={primary ? 10 : 7} fill="none" stroke="#173D32" strokeOpacity="0.28" />
              <circle cx={x} cy={y} r={primary ? 5.5 : 4} fill="#173D32" />
              <text
                x={lx}
                y={ly}
                textAnchor="middle"
                fontSize={primary ? 10.5 : 9.5}
                fontWeight={primary ? 700 : 600}
                letterSpacing="0.06em"
                fill="#173D32"
                stroke="#F5F0E6"
                strokeWidth="3.5"
                paintOrder="stroke"
              >
                {label}
              </text>
            </g>
          ))}
          <circle cx="391" cy="177" r="18" fill="none" stroke="#C6A15B" strokeOpacity="0.4" />
          <circle cx="391" cy="177" r="11" fill="none" stroke="#C6A15B" strokeOpacity="0.65" />
          <circle cx="391" cy="177" r="6.5" fill="#C6A15B" />
          <text
            x="404"
            y="198"
            fontSize="10.5"
            fontWeight="700"
            letterSpacing="0.06em"
            fill="#38271F"
            stroke="#F5F0E6"
            strokeWidth="3.5"
            paintOrder="stroke"
          >
            CHENNAI, INDIA
          </text>
        </svg>
      </Reveal>
    </section>
  );
}
