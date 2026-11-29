import { useQuery } from '@tanstack/react-query';
import { FaStar, FaCheckCircle } from 'react-icons/fa';
import { getHomepageTestimonials, type TestimonialItem } from '../api/review.api';
import { getImageUrl } from '../utils/image';
import silencerImg from '../assets/images/silencers.jpeg';
import rimsImg from '../assets/images/rims.jpeg';
import decorationImg from '../assets/images/decoration.jpeg';

const defaultTestimonials: TestimonialItem[] = [
  {
    _id: 'fb-1',
    rating: 5,
    quote: 'Afzal Bikerz Store se jo silencer lia woh to shor kam aur style zyada nikla',
    name: 'Fahad Ali',
    productTitle: 'Heavy Sound SC Project Silencer',
    productImage: silencerImg,
    isReal: false,
  },
  {
    _id: 'fb-2',
    rating: 5,
    quote: 'Wheel rims ordered and received exactly as shown in picture. Bhot impressed.',
    name: 'Zohaib Khan',
    productTitle: 'Alloy Wheel Rims Set',
    productImage: rimsImg,
    isReal: false,
  },
  {
    _id: 'fb-3',
    rating: 5,
    quote: 'Lights itni bright hain ke raat mein drive karna asaan ho gaya. Thank you!',
    name: 'Noman',
    productTitle: 'Ultra LED Headlight Kit',
    productImage: decorationImg,
    isReal: false,
  },
];

const fallbackImageMap: Record<string, string> = {
  'fb-1': silencerImg,
  'fb-2': rimsImg,
  'fb-3': decorationImg,
};

const resolveProductImage = (item: TestimonialItem): string | null => {
  if (fallbackImageMap[item._id]) {
    return fallbackImageMap[item._id];
  }
  if (item.productImage) {
    if (item.productImage.includes('silencers.jpeg')) return silencerImg;
    if (item.productImage.includes('rims.jpeg')) return rimsImg;
    if (item.productImage.includes('decoration.jpeg')) return decorationImg;
    return getImageUrl(item.productImage);
  }
  return null;
};

const TestimonialSection = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['homepage-testimonials'],
    queryFn: getHomepageTestimonials,
    staleTime: 5 * 60 * 1000,
  });

  const list = data?.testimonials?.length ? data.testimonials : defaultTestimonials;

  return (
    <section className="py-20 w-full px-4 sm:px-6 lg:px-12 bg-white">
      <style>{`
        @keyframes testimonial-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .testimonial-marquee {
          animation: testimonial-marquee 32s linear infinite;
        }
        .testimonial-marquee:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .testimonial-marquee {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#10354a] tracking-tight">
            Customer Feedback
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            See what our valued riders say about their purchased parts
          </p>
        </div>

        {isLoading ? (
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-50 h-72 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-7xl overflow-hidden">
            <div className="testimonial-marquee flex w-max">
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 gap-4 pr-4 sm:gap-6 sm:pr-6 md:gap-8 md:pr-8">
                  {list.map((item) => {
                    const imgUrl = resolveProductImage(item);
                    return (
                      <div
                        key={`${copy}-${item._id || item.name}`}
                        className="group relative flex w-[calc(100vw-2rem)] shrink-0 flex-col items-center justify-between rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-[0_15px_35px_-10px_rgba(0,0,0,0.15)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_45px_-8px_rgba(0,0,0,0.22)] sm:w-[320px] sm:p-8 md:w-[340px]"
                      >
                        {imgUrl ? (
                          <div className="mb-4 flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-2 shadow-sm transition-colors duration-300 group-hover:border-orange-200">
                            <img
                              src={imgUrl}
                              alt={item.productTitle || 'Reviewed Product'}
                              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                              onError={(e) => {
                                (e.target as HTMLImageElement).style.display = 'none';
                              }}
                            />
                          </div>
                        ) : (
                          <div className="mb-4 flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 text-xs text-slate-300">
                            No Image
                          </div>
                        )}

                        {item.productTitle && (
                          <div
                            className="mb-3 max-w-[240px] truncate rounded-full border border-slate-200/60 bg-slate-100/90 px-3 py-1 text-[12px] font-semibold text-[#10354a]"
                            title={item.productTitle}
                          >
                            {item.productTitle}
                          </div>
                        )}

                        <div className="mb-4 flex items-center justify-center gap-1 text-[#ffc107]">
                          {[...Array(item.rating)].map((_, i) => (
                            <FaStar key={i} size={15} />
                          ))}
                        </div>

                        <p className="mb-6 max-w-xs flex-1 text-sm font-normal italic leading-relaxed text-slate-700">
                          "{item.quote}"
                        </p>

                        <div className="mt-auto flex w-full flex-col items-center gap-1 border-t border-slate-100 pt-4">
                          <p className="flex items-center justify-center gap-1.5 text-sm font-bold tracking-wide text-slate-900">
                            {item.name}
                            {item.isReal && (
                              <span
                                className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-600"
                                title="Verified Customer Review"
                              >
                                <FaCheckCircle size={10} /> Verified
                              </span>
                            )}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialSection;
