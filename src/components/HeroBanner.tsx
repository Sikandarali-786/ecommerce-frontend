import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import tankImg from '../assets/images/fueltank_banner.png';
import rimsImg from '../assets/images/rimlight_banner.png';
import silencersImg from '../assets/images/banner 4.jpeg';
import decorationImg from '../assets/images/Untitled (1).png';
import tankMobileImg from '../assets/images/Honda Motorcycle Parts in Red Neon.png';
import accessoriesMobileImg from '../assets/images/Cinematic Automotive Accessories Showcase.png';
import silencersMobileImg from '../assets/images/Chrome Exhaust in Red Smoke.png';
import decorationMobileImg from '../assets/images/Honda Motorcycle Parts in Red Smoke.png';

interface Slide {
  id: number;
  image: string;
  mobileImage: string;
  badge: string;
  heading: string;
  subheading: string;
  boxTitle?: string;
  boxSubtitle?: string;
  cta: string;
  secondaryCta?: string;
  ctaPath: string;
  productsPath: string;
  tagsTitle?: string;
  tags?: { label: string; path: string }[];
  alignRight?: boolean;
  overlayFrom: string;
  overlayTo: string;
}
const slides: Slide[] = [
  {
    id: 1,
    image: tankImg,
    mobileImage: tankMobileImg,
    badge: 'New Arrivals',
    heading: 'Premium Fuel Tanks',
    subheading: 'Top-quality CD70 & CG125 fuel tanks built for performance and durability.',
    cta: 'Shop Tanks',
    ctaPath: '/products',
    productsPath: '/products?search=Fuel%20Tanks',
    tagsTitle: 'Select Tank Model:',
    tags: [
      { label: 'Fancy Customize Fuel Tanks', path: '/products?category=6b315bdcff9474b1ec2f2313' },
      { label: 'CD 70 Fuel Tank', path: '/products?category=6b315c23ff9474b1ec2f2315' },
      { label: 'CG 125 Fuel Tank', path: '/products?category=6b315bfbff9474b1ec2f2314' },
    ],
    overlayFrom: 'from-black/70',
    overlayTo: 'to-transparent',
  },
  {
    id: 2,
    image: rimsImg,
    mobileImage: accessoriesMobileImg,
    badge: "Upgrade Your Ride",
    heading: `Premium Quality
Bike Accessories`,
    subheading: "Style | Performance | Durability",
    boxTitle: "All Top Accessories",
    boxSubtitle: "All in One Place!",
    cta: "Shop Now",
    secondaryCta: "Explore Products",
    ctaPath: "/products",
    productsPath: '/products?search=Rims',
    overlayFrom: "from-black/90",
    overlayTo: "to-red-950/40",
  },
  {
    id: 3,
    image: silencersImg,
    mobileImage: silencersMobileImg,
    badge: 'Hot Deals',
    heading: 'Performance Silencers',
    subheading: 'Enhance exhaust sound and performance with our premium silencer range.',
    cta: 'Shop All Silencers',
    ctaPath: '/products?category=silencers',
    productsPath: '/products?category=silencers',
    tagsTitle: 'Select Silencer Model:',
    tags: [
      { label: 'Sultan', path: '/products?search=Sultan' },
      { label: 'Whistler', path: '/products?search=Whistler' },
      { label: 'Badshah', path: '/products?search=Badshah' },
      { label: 'Beat', path: '/products?search=Beat' },
    ],
    overlayFrom: 'from-black/80',
    overlayTo: 'to-black/50',
  },
  {
    id: 4,
    image: decorationImg,
    mobileImage: decorationMobileImg,
    badge: 'Trending Now',
    heading: 'Bike Decoration',
    subheading: 'Give your motorcycle a fresh look with our wide range of accessories.',
    cta: 'Explore Now',
    ctaPath: '/products',
    productsPath: '/products?search=Decoration',
    overlayFrom: 'from-black/60',
    overlayTo: 'to-transparent',
  },
];

const AUTOPLAY_INTERVAL = 5000;

const HeroBanner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((index) => (index + 1) % slides.length);
    }, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section
      className="hero-banner relative w-full overflow-hidden bg-black min-h-125 h-[clamp(500px,100vw,600px)] md:min-h-105 md:h-[clamp(420px,55vw,600px)]"
      aria-label="Hero banner"
    >
      {/* ── Slides ────────────────────────────────────────────────────── */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === current ? 1 : 0, zIndex: i === current ? 1 : 0 }}
          aria-hidden={i !== current}
        >
          {/* Background image */}
          <Link
            to={s.productsPath}
            aria-label={`View products related to ${s.heading.replace('\n', ' ')}`}
            className="absolute inset-0 block"
          >
            <picture className="block h-full w-full">
              <source media="(max-width: 767px)" srcSet={s.mobileImage} />
              <img
                src={s.image}
                alt=""
                className="w-full h-full object-cover"
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding={i === 0 ? 'sync' : 'async'}
                fetchPriority={i === 0 ? 'high' : 'low'}
              />
            </picture>
            {/* Gradient overlay */}
            <div className={`absolute inset-0 bg-linear-to-r ${s.overlayFrom} ${s.overlayTo}`} />
          </Link>
        </div>
      ))}

      {/* ── Content ───────────────────────────────────────────────────── */}
      <div className="absolute inset-0 z-10 flex flex-col md:flex-row items-start md:items-center justify-between px-4 sm:px-5 md:px-12 lg:px-20 pt-24 sm:pt-28 md:pt-0 pb-7 md:pb-0 gap-5 md:gap-6">
        {/* Left Side Content */}
        <div
          key={`left-${current}`}
          className="flex flex-col items-start text-left text-white max-w-[13rem] sm:max-w-xs md:max-w-sm"
          style={{ animation: 'slideUp 0.6s ease forwards' }}
        >
          {/* Badge */}
          <p className="mb-1.5 text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-white/80">
            <span className="mr-1.5 text-red-500">//</span>
            {slide.badge}
            <span className="ml-1.5 text-red-500">//</span>
          </p>

          {/* Heading */}
          <h1 className="mb-2 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black uppercase italic leading-tight">
            {slide.heading.split('\n').map((line, i) => (
              <span key={i} className={`block ${i % 2 === 0 ? 'text-white' : 'text-red-500'}`}>
                {line}
              </span>
            ))}
          </h1>

          {/* Subheading */}
          {slide.subheading && (
            <p className="text-[10px] sm:text-xs md:text-sm text-white/75 leading-snug max-w-[11rem] sm:max-w-[16rem]">
              {slide.subheading}
            </p>
          )}
        </div>

        {slide.tags && slide.tags.length > 0 && (
          <div className="w-[calc(100%-1.5rem)] max-w-xs overflow-hidden rounded-2xl border border-white/20 bg-black/55 p-3 shadow-2xl backdrop-blur-md sm:max-w-sm md:max-w-md">
            <p className="mb-2.5 flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-red-500 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-red-600" />
              {slide.tagsTitle || 'Select Model:'}
            </p>

            <div className="w-full overflow-hidden">
              <div className="animate-tags-marquee flex w-max flex-nowrap gap-2.5">
                {[...slide.tags, ...slide.tags].map((tag, index) => (
                  <Link
                    key={`${tag.label}-${index}`}
                    to={tag.path}
                    className="flex shrink-0 items-center justify-center rounded-xl border border-white/20 bg-linear-to-r from-[#10354a] to-[#cf531f] px-3.5 py-2 text-center text-[10px] font-extrabold uppercase tracking-wider text-white transition-all duration-200 hover:scale-105 hover:from-red-600 hover:to-red-700 hover:border-white active:scale-95 sm:text-xs"
                  >
                    {tag.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      <style>{`
        @keyframes tagsMarquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-tags-marquee {
          animation: tagsMarquee 24s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default HeroBanner;
