import { useState } from 'react';
import { motion } from 'motion/react';
import { Sun } from 'lucide-react';

interface ShowcaseItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image?: string;
  alt: string;
  spanClass: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'luxury-residential',
    title: 'Luxury Residential Solar',
    category: 'Architectural Villas',
    description:
      'Sculptural rooftop arrays seamlessly fused into curved concrete, blue-tinted glazing, and warm golden living spaces.',
    image: '/src/assets/images/luxury_residential_solar_villa_1797253767890.jpg',
    alt: 'Futuristic modern luxury villa with rooftop solar panels, blue glass architecture, and warm golden interior lighting',
    spanClass: 'md:col-span-2 lg:col-span-7',
  },
  {
    id: 'smart-solar-homes',
    title: 'Smart Solar Homes',
    category: 'Integrated Living',
    description:
      'Modern glass residences uniting flush solar roofs, wall-mounted storage, and automated ambient energy control.',
    image: '/src/assets/images/smart_solar_glass_home_1797253766419.jpg',
    alt: 'Modern glass house with integrated rooftop solar panels, battery storage, and smart lighting',
    spanClass: 'md:col-span-1 lg:col-span-5',
  },
  {
    id: 'industrial-solar',
    title: 'Industrial Solar Installation',
    category: 'High-Capacity Arrays',
    description:
      'Precision-engineered commercial rooftops engineered for continuous daytime manufacturing and logistics efficiency.',
    image: '/src/assets/images/industrial_solar_rooftop_1797253767083.jpg',
    alt: 'Large commercial industrial rooftop covered with professional rows of solar photovoltaic panels',
    spanClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'solar-sunset',
    title: 'Solar Energy at Sunset',
    category: 'High-Yield Glass Cells',
    description:
      'Anti-reflective monocrystalline surfaces engineered to capture low-angle golden hour radiation with quiet elegance.',
    image: '/src/assets/images/solar_panels_golden_sunset_1797253768214.jpg',
    alt: 'Golden sunlight reflecting across sleek solar panels on a warm limestone roof at sunset',
    spanClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'battery-storage',
    title: 'Solar Battery Storage',
    category: '24/7 Resilience',
    description:
      'Minimalist modular energy storage sculpted in brushed aluminum and slate for silent, uninterrupted evening power.',
    image: '/src/assets/images/solar_battery_storage_wall_1797253767921.jpg',
    alt: 'Minimalist modern wall-mounted solar battery storage system inside a clean architectural room',
    spanClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'commercial-solutions',
    title: 'Commercial Solar Solutions',
    category: 'Corporate Campuses',
    description:
      'Cantilevered solar canopies and architectural travertine facades turning corporate headquarters into clean power hubs.',
    image: '/src/assets/images/commercial_solar_office_building_1797253767458.jpg',
    alt: 'Modern glass and travertine commercial office building with cantilevered rooftop solar canopy',
    spanClass: 'md:col-span-1 lg:col-span-6',
  },
  {
    id: 'futuristic-sustainable',
    title: 'Futuristic Sustainable Architecture',
    category: 'Off-Grid Eco Living',
    description:
      'Net-positive alpine and coastal residences enveloped in nature, blending passive glass design with active solar intelligence.',
    alt: 'Architectural elevation of a futuristic sustainable eco-home surrounded by nature with rooftop solar panels',
    spanClass: 'md:col-span-2 lg:col-span-6',
  },
];

function ShowcaseImageCard({ item, index }: { item: ShowcaseItem; index: number }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden rounded-[26px] bg-[#E9E7DC] border border-[#182C38]/8 shadow-[0_18px_42px_-18px_rgba(24,44,56,0.16)] min-h-[300px] sm:min-h-[340px] ${item.spanClass}`}
    >
      {item.image && !imgFailed ? (
        <img
          src={item.image}
          alt={item.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        /* Bespoke Architectural Eco-Home Visualization (Card 7 & Safe Fallback) */
        <div className="absolute inset-0 bg-gradient-to-br from-[#B9D9F2]/55 via-[#F5F3EB] to-[#E9E7DC] flex items-center justify-center overflow-hidden">
          <svg
            viewBox="0 0 640 360"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            role="img"
            aria-label={item.alt}
          >
            <defs>
              <linearGradient id="ecoSky" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#B9D9F2" stopOpacity="0.8" />
                <stop offset="55%" stopColor="#F5F3EB" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#F6C477" stopOpacity="0.45" />
              </linearGradient>
              <linearGradient id="ecoRoof" x1="0" y1="0" x2="1" y2="0.4">
                <stop offset="0%" stopColor="#182C38" />
                <stop offset="100%" stopColor="#355C78" />
              </linearGradient>
              <linearGradient id="ecoGlass" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#B9D9F2" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#355C78" stopOpacity="0.45" />
              </linearGradient>
              <radialGradient id="ecoSunGlow" cx="78%" cy="22%" r="36%">
                <stop offset="0%" stopColor="#F6C477" stopOpacity="0.95" />
                <stop offset="40%" stopColor="#E9B65C" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#E9B65C" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="640" height="360" fill="url(#ecoSky)" />
            <rect width="640" height="360" fill="url(#ecoSunGlow)" />

            {/* Distant Architectural Hills */}
            <path
              d="M0 245 Q140 190 290 230 T640 210 L640 360 L0 360 Z"
              fill="#355C78"
              fillOpacity="0.16"
            />
            <path
              d="M0 275 Q190 235 390 265 T640 250 L640 360 L0 360 Z"
              fill="#355C78"
              fillOpacity="0.22"
            />

            {/* Golden Sun & Solar Energy Beams */}
            <circle cx="500" cy="78" r="24" fill="#E9B65C" />
            <circle cx="500" cy="78" r="38" fill="#F6C477" fillOpacity="0.25" />
            <path
              d="M472 95 L320 148 M482 106 L365 152 M494 114 L415 158"
              stroke="#E9B65C"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              strokeOpacity="0.75"
            />

            {/* Eco-Villa Limestone Plinth */}
            <rect x="115" y="254" width="410" height="22" rx="4" fill="#E9E7DC" stroke="#182C38" strokeOpacity="0.15" />

            {/* Glass Living Pavilion */}
            <rect x="148" y="178" width="344" height="76" rx="4" fill="url(#ecoGlass)" stroke="#182C38" strokeOpacity="0.3" />
            {/* Warm Golden Interior Light */}
            <rect x="166" y="192" width="126" height="62" rx="2" fill="#F6C477" fillOpacity="0.45" />
            <rect x="312" y="192" width="160" height="62" rx="2" fill="#E9B65C" fillOpacity="0.28" />
            {/* Vertical Glass Mullions */}
            <line x1="230" y1="178" x2="230" y2="254" stroke="#182C38" strokeOpacity="0.3" strokeWidth="1.5" />
            <line x1="302" y1="178" x2="302" y2="254" stroke="#182C38" strokeOpacity="0.3" strokeWidth="1.5" />
            <line x1="395" y1="178" x2="395" y2="254" stroke="#182C38" strokeOpacity="0.3" strokeWidth="1.5" />

            {/* Sculpted Cantilevered Solar Roof */}
            <path
              d="M110 182 C190 132, 390 124, 530 166 L516 184 C390 148, 200 152, 124 192 Z"
              fill="#F5F3EB"
              stroke="#182C38"
              strokeOpacity="0.25"
            />
            {/* Integrated PV Solar Array */}
            <path
              d="M168 158 C242 134, 372 132, 466 154 L452 167 C368 148, 246 150, 182 170 Z"
              fill="url(#ecoRoof)"
            />
            {/* Solar Grid Lines */}
            <g stroke="#B9D9F2" strokeOpacity="0.45" strokeWidth="1">
              <line x1="215" y1="147" x2="223" y2="165" />
              <line x1="262" y1="142" x2="269" y2="161" />
              <line x1="312" y1="140" x2="316" y2="159" />
              <line x1="362" y1="141" x2="364" y2="160" />
              <line x1="412" y1="146" x2="411" y2="164" />
            </g>

            {/* Minimalist Pine / Olive Silhouettes */}
            <g fill="#355C78" fillOpacity="0.55">
              <circle cx="92" cy="240" r="20" />
              <circle cx="78" cy="252" r="14" />
              <circle cx="548" cy="236" r="22" />
              <circle cx="566" cy="250" r="15" />
            </g>
          </svg>
        </div>
      )}

      {/* Measured Gradient Scrim for 4.5:1+ Text Contrast */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${
          item.image && !imgFailed
            ? 'bg-gradient-to-t from-[#182C38]/90 via-[#182C38]/30 to-transparent'
            : 'bg-gradient-to-t from-[#182C38]/88 via-[#182C38]/25 to-transparent'
        }`}
      />

      <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-medium text-[#F6C477]">
          <Sun className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{item.category}</span>
        </div>
        <h3 className="mt-2 font-display font-bold text-xl sm:text-2xl text-[#FFFFFF] tracking-tight">
          {item.title}
        </h3>
        <p className="mt-1.5 text-sm text-[#F5F3EB]/85 leading-relaxed max-w-lg">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}

export default function SolarShowcase() {
  return (
    <section id="solutions" className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#355C78]">
            Architectural Solar Portfolio
          </p>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-tight text-[#182C38] [text-wrap:balance]">
            Energy That Transforms The Way You Live.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#586770] leading-relaxed">
            Explore intelligent solar solutions designed for modern homes, businesses, and a sustainable future.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          {SHOWCASE_ITEMS.map((item, idx) => (
            <ShowcaseImageCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
