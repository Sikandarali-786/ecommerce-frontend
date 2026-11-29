import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import {
  FiTruck, FiPhone, FiRefreshCw, FiCheckSquare,
} from 'react-icons/fi';
import { useSEO } from '../../hooks/useSEO';
import { useCategories } from '../../hooks/useCategories';
import { useProducts } from '../../hooks/useProducts';
import { getImageUrl } from '../../utils/image';
import HeroBanner from '../../components/HeroBanner';

const DealZone = lazy(() => import('../../components/DealZone'));
const TestimonialSection = lazy(() => import('../../components/TestimonialSection'));
const VideoShowcase = lazy(() => import('../../components/VideoShowcase'));
const SilencerProductsSection = lazy(() => import('../../components/SilencerProductsSection'));
const FuelTankProductsSection = lazy(() => import('../../components/FuelTankProductsSection'));

const featureCards = [
  {
    icon: <FiTruck size={24} />,
    label: 'Shipping Terms',
    sub: 'Advance shipping charges apply to all orders.',
    iconBg: 'bg-[#f9e2d6]',
    iconColor: 'text-[#d77b4b]',
  },
  {
    icon: <FiPhone size={24} />,
    label: 'Support 12/6',
    sub: 'Contact us 9 AM – 9 PM, 6 days a week.',
    iconBg: 'bg-[#f9eecf]',
    iconColor: 'text-[#d8a326]',
  },
  {
    icon: <FiRefreshCw size={24} />,
    label: '3-Day Returns',
    sub: 'Simply return within 3 days for an exchange.',
    iconBg: 'bg-[#fde7d2]',
    iconColor: 'text-[#d97e2a]',
  },
  {
    icon: <FiCheckSquare size={24} />,
    label: 'Same Products',
    sub: 'Products delivered as shown, 100% guaranteed.',
    iconBg: 'bg-[#dff3e6]',
    iconColor: 'text-[#2c9a62]',
  },
];

const TopCollectionCard = ({ category }: { category: any }) => {
  const { data } = useProducts({ category: category._id, limit: 1, page: 1 });
  const productCount = data?.pagination?.total ?? 0;

  return (
    <Link
      to={`/products?category=${encodeURIComponent(category.slug)}`}
      className="group block"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#10354a] to-[#cf531f] shadow-md sm:rounded-2xl">
        <div className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-sm font-bold text-white backdrop-blur-sm sm:right-3 sm:top-3 sm:h-10 sm:w-10">
          {productCount}
        </div>

        <img
          src={getImageUrl(category.image || '')}
          alt={category.name}
          className="absolute inset-0 m-auto h-[78%] w-[78%] object-contain drop-shadow-[0_10px_16px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-105"
          onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x600?text=No+Image'; }}
        />
      </div>

      <div className="px-1 pt-3 text-center sm:px-2 sm:pt-4">
        <h3 className="text-sm font-black leading-tight text-[#cf531f] sm:text-xl">
          {category.name}
        </h3>
      </div>
    </Link>
  );
};

const HomePage = () => {
  useSEO({
    title: 'Home',
    description: "Pakistan's #1 Motorcycle Parts Store. Shop CD70 & CG125 tanks, alloy rims, silencers, LED lights, helmets & accessories. Fast delivery. 100% genuine products.",
  });
  const { data: categoriesData, isLoading: categoriesLoading } = useCategories();
  const categories = categoriesData?.categories ?? [];
  const silencerCategory = categories.find(category =>
    `${category.name} ${category.slug}`.toLowerCase().includes('silencer'),
  );
  const fuelTankCategory = categories.find(category =>
    `${category.name} ${category.slug}`.toLowerCase().replace(/[\s_-]+/g, '').includes('fueltank'),
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Hero Banner with Slider ───────────────────────────────────────── */}
      <HeroBanner />

      {/* ── Auto-scrolling trust cards ───────────────────────────────────── */}
      <section className="bg-white px-3 py-4 sm:px-5 lg:px-8">
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>

        <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl bg-white">
          <div
            className="flex w-max gap-4 py-1"
            style={{ animation: 'marquee 24s linear infinite' }}
          >
            {[...featureCards, ...featureCards].map((feature, index) => (
              <div
                key={`${feature.label}-${index}`}
                className="flex w-[300px] shrink-0 items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-800 shadow-sm sm:w-[340px]"
              >
                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${feature.iconBg} ${feature.iconColor}`}>
                  {feature.icon}
                </div>

                <div className="min-w-0">
                  <p className="text-lg font-extrabold leading-snug text-slate-800">{feature.label}</p>
                  <p className="mt-1 text-sm leading-snug text-slate-600">{feature.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Top Collections ──────────────────────────────────────────────── */}
      <section className="w-full px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 sm:text-3xl">
              Our Top Collection
            </h2>
            <p className="mt-2 text-sm italic text-slate-600 sm:text-base">
              Most Viewed Categories with Affordable Prices
            </p>
          </div>

          {categoriesLoading ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {[...Array(4)].map((_, idx) => (
                <div key={idx} className="h-52 rounded-2xl bg-slate-200 animate-pulse" />
              ))}
            </div>
          ) : categories.length === 0 ? (
            <div className="text-center text-slate-500">No top collections available yet.</div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {categories.map(category => (
                <TopCollectionCard key={category._id} category={category} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Suspense fallback={<div className="h-64 bg-slate-100 animate-pulse" />}>
        <VideoShowcase />
      </Suspense>
      <Suspense fallback={<div className="h-96 animate-pulse bg-slate-100" />}>
        <SilencerProductsSection category={silencerCategory} />
      </Suspense>
      <Suspense fallback={<div className="h-64 bg-slate-100 animate-pulse" />}>
        <DealZone />
      </Suspense>
      <Suspense fallback={<div className="h-96 animate-pulse bg-slate-100" />}>
        <FuelTankProductsSection category={fuelTankCategory} />
      </Suspense>
      <Suspense fallback={<div className="h-48 bg-slate-100 animate-pulse" />}>
        <TestimonialSection />
      </Suspense>

    </div>
  );
};

export default HomePage;