import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiX } from 'react-icons/fi';
import type { Product, Category } from '../types';
import { getImageUrl } from '../utils/image';
import Button from './Button';

interface ProductQuickViewModalProps {
  isOpen: boolean;
  product: Product;
  onClose: () => void;
  onAddToCart: () => void;
  onToggleWishlist: () => void;
  isInWishlist: boolean;
  wishlistLoading: boolean;
  addToCartLoading?: boolean;
}

const ProductQuickViewModal = ({
  isOpen,
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
  wishlistLoading,
  addToCartLoading = false,
}: ProductQuickViewModalProps) => {
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    setSelectedImage(product.images.length > 1 ? 1 : 0);
  }, [isOpen, product.images.length]);

  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    if (!isOpen) return;
    window.addEventListener('keydown', handleKeydown);
    return () => window.removeEventListener('keydown', handleKeydown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const images = product.images.length > 0
    ? product.images.map(img => getImageUrl(img))
    : [getImageUrl(undefined)];

  const category = product.category as Category;
  const selectedImageUrl = images[selectedImage] ?? images[0];

  const stockLabel = product.stock === 0
    ? 'Out of Stock'
    : product.stock <= 5
      ? `Only ${product.stock} left`
      : 'In Stock';

  return (
    <div
      className="fixed inset-0 z-1100 flex items-start justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 flex max-h-dvh w-full flex-col overflow-y-auto bg-white shadow-2xl sm:max-h-[90vh] sm:max-w-6xl sm:overflow-hidden sm:rounded-3xl">
        <div className="sticky top-0 z-20 flex shrink-0 items-start justify-between border-b border-slate-200 bg-white p-4 sm:p-5">
          <div>
            <h2 id="quick-view-title" className="text-base font-bold text-slate-900 sm:text-xl">
              {product.title}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {category?.name || 'Product details'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            aria-label="Close quick view"
          >
            <FiX size={22} />
          </button>
        </div>

        <div className="grid min-h-0 grid-cols-1 gap-4 p-4 sm:gap-6 sm:p-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-3 sm:space-y-4">
            <div className="relative aspect-[4/3] max-h-[36dvh] overflow-hidden rounded-3xl bg-slate-100 sm:max-h-none sm:rounded-4xl">
              <img
                src={selectedImageUrl}
                alt={`${product.title} image ${selectedImage + 1}`}
                className="w-full h-full object-contain"
                onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x600?text=No+Image'; }}
              />
            </div>
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {images.slice(0, 4).map((img, index) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square max-w-20 overflow-hidden rounded-2xl border transition-all sm:max-w-none sm:rounded-3xl ${
                    selectedImage === index
                      ? 'border-[#10354a] shadow-lg'
                      : 'border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.title} thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.currentTarget.src = 'https://placehold.co/100x100?text=No'; }}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-between gap-4 sm:gap-6">
            <div className="space-y-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                  <div className="flex items-baseline gap-2.5 flex-wrap">
                    <span className="text-2xl font-bold text-slate-900 sm:text-3xl">
                      PKR {product.price.toLocaleString()}
                    </span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <>
                        <span className="text-base font-semibold text-slate-400 line-through">
                          PKR {product.originalPrice.toLocaleString()}
                        </span>
                        <span className="bg-orange-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                          {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                        </span>
                      </>
                    )}
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 sm:text-sm sm:tracking-[0.3em]">
                    {stockLabel}
                  </span>
                </div>
                <p className="text-sm text-slate-500 mt-3">
                  Shipping calculated at checkout.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 sm:rounded-3xl sm:p-4">
                <p className="text-sm font-semibold text-slate-500 mb-2">Product Info</p>
                <div className="space-y-3 text-sm text-slate-700">
                  <div className="flex justify-between">
                    <span className="text-slate-500">SKU</span>
                    <span className="font-semibold">{product._id.slice(-8).toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Availability</span>
                    <span className="font-semibold">{product.stock > 0 ? 'In Stock' : 'Out of Stock'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Category</span>
                    <span className="font-semibold">{category?.name || 'N/A'}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-[0.24em]">Description</h3>
                <p className="text-sm leading-6 text-slate-700 whitespace-pre-line">
                  {product.description}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={onAddToCart}
                  loading={addToCartLoading}
                  disabled={product.stock === 0}
                  leftIcon={<FiShoppingCart size={18} />}
                >
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </Button>

                <button
                  type="button"
                  onClick={onToggleWishlist}
                  disabled={wishlistLoading}
                  className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition-colors sm:h-14 sm:rounded-3xl sm:py-0 ${
                    isInWishlist
                      ? 'border-red-500 bg-red-50 text-red-600 hover:bg-red-100'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                  }`}
                >
                  <FiHeart size={18} fill={isInWishlist ? 'currentColor' : 'none'} />
                  {isInWishlist ? 'Wishlisted' : 'Add to Wishlist'}
                </button>
              </div>

              <Link
                to={`/products/${product._id}`}
                onClick={onClose}
                className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-slate-200 bg-transparent px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 sm:h-14 sm:rounded-3xl sm:py-0"
              >
                View full product page
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductQuickViewModal;
