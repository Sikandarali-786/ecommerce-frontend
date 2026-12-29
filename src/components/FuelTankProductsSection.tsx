import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import type { Category } from '../types';
import ProductCard from './ProductCard';

interface FuelTankProductsSectionProps {
  category?: Category;
}

const FuelTankProductsSection = ({ category }: FuelTankProductsSectionProps) => {
  const categorySlug = category?.slug || 'fuel-tanks';
  const { data, isLoading, isError } = useProducts({
    category: category?._id || categorySlug,
    limit: 4,
    page: 1,
  });
  const products = data?.products ?? [];

  return (
    <section className="w-full bg-white px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto w-full">
        <div className="mb-8 flex items-center justify-center gap-3 text-center">
          <span className="h-[2px] w-8 bg-slate-800 sm:w-10 lg:w-14" />
          <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl lg:text-[28px]">
            Best Selling Fuel Tanks
          </h2>
          <span className="h-[2px] w-8 bg-slate-800 sm:w-10 lg:w-14" />
        </div>

        {isError ? (
          <p className="py-8 text-center text-sm text-red-600">
            Fuel tank products could not be loaded. Please try again later.
          </p>
        ) : !isLoading && products.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No fuel tank products are available right now.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-9 lg:gap-y-10">
              {isLoading
                ? [0, 1, 2, 3].map(index => (
                    <div key={index} className="aspect-square animate-pulse bg-slate-200" />
                  ))
                : products.slice(0, 4).map(product => (
                    <ProductCard key={product._id} product={product} variant="catalog" />
                  ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                to={`/products?category=${encodeURIComponent(category?._id || categorySlug)}`}
                className="inline-flex min-w-48 items-center justify-center rounded-md bg-[#b00000] px-8 py-4 text-sm font-bold text-white shadow-sm transition hover:bg-[#920000]"
              >
                View More
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default FuelTankProductsSection;
