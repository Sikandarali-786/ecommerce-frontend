import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  FiShoppingCart, FiArrowLeft, FiPackage, FiTag,
  FiAward, FiTruck, FiLock, FiHeadphones,
} from 'react-icons/fi';
import { useProduct, useProducts } from '../../hooks/useProducts';
import { useAddToCart } from '../../hooks/useCart';
import LoadingSpinner from '../../components/LoadingSpinner';
import ProductCard from '../../components/ProductCard';
import Button from '../../components/Button';
import type { Category } from '../../types';
import { useState, type MouseEvent } from 'react';
import { getImageUrl } from '../../utils/image';
import ReviewSection from '../../components/ReviewSection';
import { isAdmin } from '../../utils/auth';

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data, isLoading, isError, error } = useProduct(id!);
  const { data: allProductsData } = useProducts();

  const addToCartMutation     = useAddToCart();
  const buyNowMutation        = useAddToCart('/checkout');
  const admin = isAdmin();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isImageZoomed, setIsImageZoomed] = useState(false);
  const [imageZoomOrigin, setImageZoomOrigin] = useState('50% 50%');

  const handleImageMouseMove = (e: MouseEvent<HTMLImageElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setImageZoomOrigin(`${x}% ${y}%`);
    setIsImageZoomed(true);
  };

  const handleImageMouseLeave = () => {
    setIsImageZoomed(false);
    setImageZoomOrigin('50% 50%');
  };

  /* ── Loading / Error states ─────────────────────────────────────────────── */
  if (isLoading) return <LoadingSpinner />;

  if (isError || !data?.product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
          <p className="text-gray-500 mb-6">
            {error instanceof Error ? error.message : 'This product does not exist or has been removed.'}
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-linear-to-r from-[#10354a] to-[#cf531f] text-white px-6 py-2.5 rounded-lg hover:opacity-90 transition-all font-medium"
          >
            <FiArrowLeft size={16} />
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const product  = data.product;
  const category = product.category as Category;
  const images   = product.images?.length
    ? product.images.map(img => getImageUrl(img))
    : [getImageUrl(null)];

  const maxQty = product.stock;

  const handleDecrease = () => setQuantity(q => Math.max(1, q - 1));
  const handleIncrease = () => setQuantity(q => Math.min(maxQty, q + 1));

  const handleAddToCart = () => {
    if (!data?.product) return;
    addToCartMutation.mutate({ productId: product._id, quantity });
  };

  const handleBuyNow = () => {
    if (!data?.product || product.stock === 0) return;
    buyNowMutation.mutate({ productId: product._id, quantity });
  };

  /* ── Related products — same category, exclude current ─────────────────── */
  const related = (allProductsData?.products ?? [])
    .filter(p => {
      const cat = p.category as Category;
      return p._id !== product._id && cat?._id === category?._id;
    })
    .slice(0, 4);

  /* ── Stock indicator text + colour ─────────────────────────────────────── */
  const stockLabel = product.stock === 0
    ? { text: 'Out of Stock',       color: 'text-red-600 bg-red-50 border-red-200'    }
    : product.stock <= 5
    ? { text: `Only ${product.stock} left`, color: 'text-orange-600 bg-orange-50 border-orange-200' }
    : { text: 'In Stock',           color: 'text-green-700 bg-green-50 border-green-200' };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Back button ─────────────────────────────────────────────── */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(-1)}
          leftIcon={<FiArrowLeft size={18} />}
          className="mb-6"
        >
          Back
        </Button>

        {/* ── Main product card ────────────────────────────────────────── */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

            {/* ── Left: images ──────────────────────────────────────────── */}
            <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:p-7">
              {/* Main image */}
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-white">
                <img
                  src={images[selectedImage]}
                  alt={product.title}
                  className="h-full w-full object-contain transition-transform duration-700 ease-out"
                  style={{
                    transformOrigin: imageZoomOrigin,
                    transform: isImageZoomed ? 'scale(1.7)' : 'scale(1)',
                  }}
                  onMouseMove={handleImageMouseMove}
                  onMouseLeave={handleImageMouseLeave}
                  onError={e => { e.currentTarget.src = 'https://placehold.co/600x600?text=No+Image'; }}
                />
                {product.stock === 0 && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-xl">
                    <span className="text-white text-xl font-bold bg-red-600 px-5 py-2 rounded-lg">
                      Out of Stock
                    </span>
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="grid grid-cols-5 gap-2">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === idx
                          ? 'border-blue-600 ring-2 ring-blue-100'
                          : 'border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.title} ${idx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-300 ease-out hover:scale-110"
                        onError={e => { e.currentTarget.src = 'https://placehold.co/100x100?text=No'; }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* ── Right: info ───────────────────────────────────────────── */}
            <div className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

              {/* Category badge */}
              {category && (
                <div className="mb-3 flex items-center gap-2">
                  <FiTag size={14} className="text-[#8B0000]" />
                  <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-sm font-semibold text-[#8B0000]">
                    {category.name}
                  </span>
                </div>
              )}

              {/* Title */}
              <h1 className="mb-4 text-3xl font-extrabold leading-tight text-slate-950 sm:text-4xl">
                {product.title}
              </h1>

              {/* Price */}
              <div className="mb-4 flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-extrabold text-[#8B0000] sm:text-4xl">
                  PKR {product.price.toLocaleString()}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-base font-medium text-gray-400 line-through">
                      PKR {product.originalPrice.toLocaleString()}
                    </span>
                    <span className="rounded-md bg-orange-600 px-2.5 py-1 text-xs font-bold text-white">
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </span>
                  </>
                )}
              </div>

              {/* Stock badge */}
              <span className={`mb-6 inline-flex items-center gap-1.5 self-start rounded-full border px-3 py-1 text-sm font-semibold ${stockLabel.color}`}>
                <FiPackage size={14} />
                {stockLabel.text}
              </span>

              {/* Description */}
              <div className="mb-6">
                <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-gray-500">
                  Description
                </h2>
                <p className="whitespace-pre-line text-sm leading-relaxed text-gray-700">
                  {product.description}
                </p>
              </div>

              {/* Actions */}
              {!admin ? (
                <div className="mt-auto border-t border-slate-200 pt-6">
                  {product.stock > 0 && (
                    <div className="mb-3">
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Quantity
                      </label>
                    </div>
                  )}
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-12 shrink-0 overflow-hidden rounded-xl border border-slate-200">
                        <button
                          type="button"
                          onClick={handleDecrease}
                          disabled={quantity <= 1 || product.stock === 0}
                          aria-label="Decrease quantity"
                          className="w-9 text-base font-bold text-slate-700 disabled:opacity-40 sm:w-10"
                        >
                          −
                        </button>
                        <span className="flex w-10 items-center justify-center border-x border-slate-200 text-sm font-bold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={handleIncrease}
                          disabled={quantity >= maxQty}
                          aria-label="Increase quantity"
                          className="w-9 text-base font-bold text-slate-700 disabled:opacity-40 sm:w-10"
                        >
                          +
                        </button>
                      </div>
                      <Button
                        variant="danger"
                        size="lg"
                        onClick={handleAddToCart}
                        disabled={product.stock === 0}
                        loading={addToCartMutation.isPending}
                        leftIcon={<FiShoppingCart size={18} />}
                        className="min-h-12 min-w-0 flex-1 rounded-xl bg-[#b9000b] px-3 text-sm font-extrabold uppercase tracking-wide hover:bg-[#a00009] sm:text-base"
                      >
                        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                      </Button>
                    </div>
                  {product.stock > 0 && (
                    <span className="ml-1 -mt-1 text-xs text-gray-400">
                      {product.stock} available
                    </span>
                  )}

                  {product.stock > 0 && (
                    <button
                      type="button"
                      onClick={handleBuyNow}
                      disabled={buyNowMutation.isPending}
                      className="min-h-12 w-full rounded-xl bg-[#111111] px-6 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-sm transition-colors hover:bg-black disabled:cursor-not-allowed disabled:opacity-70 sm:text-base"
                    >
                      {buyNowMutation.isPending ? 'Processing...' : 'Buy It Now'}
                    </button>
                  )}

                  <div className="mt-4 rounded-xl border border-amber-300 bg-amber-100 px-4 py-3 text-center text-sm text-amber-950">
                    <FiTruck className="mr-2 inline-block text-[#8B0000]" size={18} />
                    <strong className="text-[#8B0000]">Advance shipping charges</strong>
                    {' '}will be applied to confirm the order.
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
                    {[
                      { icon: FiAward, title: 'Premium Quality', text: 'Carefully selected and quality-checked products' },
                      { icon: FiTruck, title: 'Nationwide Delivery', text: 'Fast and reliable shipping across Pakistan' },
                      { icon: FiLock, title: 'Secure Checkout', text: 'Protected and trusted order process' },
                      { icon: FiHeadphones, title: 'Customer Support', text: 'Our team is available to assist with your order' },
                    ].map(({ icon: Icon, title, text }) => (
                      <div key={title} className="rounded-xl border border-slate-200 px-3 py-4 text-center">
                        <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-[#8B0000]">
                          <Icon size={18} />
                        </div>
                        <h3 className="text-xs font-extrabold text-slate-900">{title}</h3>
                        <p className="mt-2 text-[10px] leading-relaxed text-slate-500">{text}</p>
                      </div>
                    ))}
                  </div>
                  </div>
                </div>
              ) : (
                <div className="mt-auto rounded-xl border border-dashed border-gray-200 px-4 py-3 text-center text-sm text-gray-500">
                  Admin view only
                </div>
              )}

            </div>
        </div>

        {/* ── Product specs table (clean, no raw IDs) ──────────────────── */}
        <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Product Details</h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <dt className="text-sm text-gray-500">Category</dt>
              <dd className="text-sm font-semibold text-gray-900">{category?.name || '—'}</dd>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <dt className="text-sm text-gray-500">Availability</dt>
              <dd className={`text-sm font-semibold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
              </dd>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <dt className="text-sm text-gray-500">Price</dt>
              <dd className="text-sm font-semibold text-gray-900">PKR {product.price.toLocaleString()}</dd>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <dt className="text-sm text-gray-500">Condition</dt>
              <dd className="text-sm font-semibold text-gray-900">Brand New</dd>
            </div>
          </dl>
        </div>

        {/* ── Reviews ──────────────────────────────────────────────────── */}
        <ReviewSection productId={product._id} />

        {/* ── Related products ─────────────────────────────────────────── */}
        {related.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Related Products</h2>
              <Link
                to="/products"
                className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map(p => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ProductDetailPage;
