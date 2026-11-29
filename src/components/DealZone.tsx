import { Link } from 'react-router-dom';
import { FiTag, FiPercent, FiZap, FiTrendingUp, FiArrowRight } from 'react-icons/fi';
import { FaFire } from 'react-icons/fa';

const deals = [
  {
    icon: FiTag,
    badge: "UNDER RS. 999",
    badgeColor: "bg-red-100 text-red-700 border-red-200",
    title: "Budget Deals",
    discount: "Under Rs. 999",
    description: "Top-rated motorcycle parts & essential accessories at budget-friendly prices.",
    accentGradient: "from-red-500 to-rose-600",
    shadowColor: "hover:shadow-red-500/20",
    link: "/products?maxPrice=999",
  },
  {
    icon: FiPercent,
    badge: "LIMITED TIME",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
    title: "Seasonal Sale",
    discount: "30% OFF",
    description: "Limited-time discounts on best-selling silencers, tanks, and gear.",
    accentGradient: "from-[#10354a] to-slate-800",
    shadowColor: "hover:shadow-slate-900/20",
    link: "/products",
  },
  {
    icon: FiZap,
    badge: "MEGA SAVINGS",
    badgeColor: "bg-orange-100 text-orange-700 border-orange-200",
    title: "Half Price Sale",
    discount: "Flat 50% OFF",
    description: "Grab selected premium bike accessories at unbelievable half price.",
    accentGradient: "from-orange-500 to-red-600",
    shadowColor: "hover:shadow-orange-500/20",
    link: "/products",
  },
  {
    icon: FiTrendingUp,
    badge: "HOT & TRENDING",
    badgeColor: "bg-blue-100 text-blue-700 border-blue-200",
    title: "Trending Items",
    discount: "Latest Arrivals",
    description: "Discover the newest LED lights, fancy tanks, alloy rims & custom accessories.",
    accentGradient: "from-slate-800 to-slate-950",
    shadowColor: "hover:shadow-blue-500/20",
    link: "/products?sortBy=newest",
  },
];

const DealZone = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 py-20 px-4 sm:px-6 lg:px-8">
      <style>{`
        @keyframes deal-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .deal-marquee {
          animation: deal-marquee 32s linear infinite;
        }
        .deal-marquee:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .deal-marquee {
            animation: none;
          }
        }
      `}</style>

      {/* Background Decorative Elements */}
      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-red-500/5 blur-3xl" />
      <div className="absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-[#10354a]/5 blur-3xl" />

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 rounded-full bg-red-50 border border-red-200 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#8B0000] mb-3">
            <FaFire className="text-red-600 animate-pulse" size={16} />
            Exclusive Offers
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Best Deals on Premium Bike Accessories
          </h2>
          <p className="mt-3 text-base text-slate-600 max-w-2xl mx-auto">
            Upgrade your ride with high-quality motorcycle parts at unbeatable prices.
          </p>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-[#10354a] to-[#cf531f]" />
        </div>

        {/* Auto-scrolling deal cards */}
        <div className="overflow-hidden">
          <div className="deal-marquee flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 gap-6 pr-6">
                {deals.map((deal) => {
                  const Icon = deal.icon;
                  return (
                    <Link
                      key={deal.title}
                      to={deal.link}
                      className={`group relative flex w-[calc(100vw-2rem)] shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl sm:w-[320px] lg:w-[280px] ${deal.shadowColor}`}
                    >
                      {/* Top Accent Line */}
                      <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${deal.accentGradient}`} />

                      <div>
                        {/* Header Row: Icon + Badge */}
                        <div className="mb-6 flex items-center justify-between">
                          <div className={`flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br ${deal.accentGradient} text-white shadow-md transition-transform duration-300 group-hover:scale-110`}>
                            <Icon size={24} />
                          </div>
                          <span className={`rounded-full border px-3 py-1 text-[11px] font-bold tracking-wider ${deal.badgeColor}`}>
                            {deal.badge}
                          </span>
                        </div>

                        {/* Discount / Value */}
                        <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-[#8B0000]">
                          {deal.discount}
                        </h3>

                        {/* Subtitle */}
                        <p className="mb-3 mt-1 text-xs font-bold uppercase tracking-wider text-slate-400">
                          {deal.title}
                        </p>

                        {/* Description */}
                        <p className="text-sm leading-relaxed text-slate-600">
                          {deal.description}
                        </p>
                      </div>

                      {/* Footer Action Link */}
                      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold text-[#10354a] transition-colors group-hover:text-[#8B0000]">
                        <span>Shop Now</span>
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 transition-colors group-hover:bg-red-50">
                          <FiArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-14 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#10354a] to-[#cf531f] px-8 py-4 text-sm font-bold text-white shadow-lg hover:shadow-xl hover:opacity-95 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <span>Explore All Exclusive Deals</span>
            <FiArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DealZone;
