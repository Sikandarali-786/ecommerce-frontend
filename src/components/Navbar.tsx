import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  FiShoppingCart, FiLogOut, FiMenu, FiX, FiHeart,
  FiPackage, FiChevronDown, FiSettings, FiSearch, FiUser, FiMapPin,
  FiGrid, FiTag, FiShoppingBag, FiUsers,
  FiStar, FiShield, FiTruck, FiPhone, FiMail,
} from 'react-icons/fi';
import { FaFire, FaRocket, FaHeart } from 'react-icons/fa';
import { MdAdminPanelSettings } from 'react-icons/md';
import { useState, useRef, useEffect, type ReactNode } from 'react';
import { isAuthenticated, isAdmin, logout, getUser } from '../utils/auth';
import { useCart } from '../hooks/useCart';
import { useCategories } from '../hooks/useCategories';
import logoImg from '../assets/images/logo-afzal-bikerz.png';
import mobileLogoImg from '../assets/images/mobile-logo.png';

const ANNOUNCEMENT_ITEMS: { icon: ReactNode; label: string }[] = [
  { icon: <FaHeart className="text-red-300" size={13} />, label: 'Trusted Reviews' },
  { icon: <FiShield size={14} />, label: 'Satisfaction Guaranteed' },
  { icon: <FiStar className="text-amber-300" size={14} />, label: '4.9/5 Rating' },
  { icon: <FaRocket className="text-sky-300" size={13} />, label: '1000+ Riders' },
  { icon: <FaFire className="text-orange-300" size={13} />, label: 'Best Seller 2025' },
  { icon: <FiTruck size={14} />, label: 'Fast Delivery' },
];

const ADMIN_MOBILE_NAV_ITEMS = [
  { to: '/admin', label: 'Dashboard', icon: FiGrid },
  { to: '/admin/products', label: 'Products', icon: FiPackage },
  { to: '/admin/categories', label: 'Categories', icon: FiTag },
  { to: '/admin/orders', label: 'Orders', icon: FiShoppingBag },
  { to: '/admin/users', label: 'Users', icon: FiUsers },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [mobileMenuTab, setMobileMenuTab] = useState<'menu' | 'categories'>('menu');
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [locationLabel] = useState(' Pakistan');
  const googleMapsEmbedUrl = `https://www.google.com/maps?q=30.1959895,71.4750566&z=17&output=embed`;
  const googleMapsLink = 'https://maps.app.goo.gl/ECdA7b4iphZjXf2e9';
  const userMenuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const authenticated = isAuthenticated();
  const admin = isAdmin();
  const user = getUser();
  const showCustomerActions = !admin;

  const { data: cartData } = useCart();
  const cartCount = cartData?.cart?.items?.reduce((sum, item) => sum + item.quantity, 0) ?? 0;

  // ── Dynamic categories from backend ──────────────────────────────────────
  const { data: categoriesData, isLoading: categoriesLoading, isError: categoriesError } = useCategories();
  const categories = categoriesData?.categories ?? [];

  // Which category slug is currently active (from URL)
  const searchParams = new URLSearchParams(location.search);
  const activeCategorySlug = searchParams.get('category') ?? '';

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setIsUserMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (searchOpen && searchRef.current) {
      searchRef.current.focus();
    }
  }, [searchOpen]);

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    navigate('/login');
  };

  // Keep searchQuery synced with URL parameter 'search'
  useEffect(() => {
    const searchFromUrl = searchParams.get('search') ?? '';
    setSearchQuery(searchFromUrl);
  }, [location.search]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (query) {
      navigate(`/products?search=${encodeURIComponent(query)}`);
      setSearchOpen(false);
    } else {
      // If user cleared the text and submitted, reset search filter
      const params = new URLSearchParams(location.search);
      params.delete('search');
      const queryString = params.toString();
      navigate(queryString ? `/products?${queryString}` : '/products');
      setSearchOpen(false);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    const params = new URLSearchParams(location.search);
    params.delete('search');
    const queryString = params.toString();
    navigate(queryString ? `/products?${queryString}` : '/products');
  };

  const openLocationModal = () => {
    setLocationModalOpen(true);
  };

  const closeLocationModal = () => {
    setLocationModalOpen(false);
  };

  const isActive = (path: string) =>
    path === '/' || path === '/admin'
      ? location.pathname === path
      : location.pathname.startsWith(path);

  const goToLogin = (targetPath: string) => {
    navigate('/login', { state: { from: targetPath } });
  };

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';


  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* ── Scrolling announcement ticker ─────────────────────────────── */}
      <div
        className="block bg-[#8B0000] text-white overflow-hidden select-none"
        aria-label="Store highlights"
      >
        <div className="announce-marquee py-2 sm:py-2.5">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center shrink-0" aria-hidden={copy === 1}>
              {ANNOUNCEMENT_ITEMS.map((item) => (
                <span
                  key={`${copy}-${item.label}`}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-7 text-[11px] sm:text-xs md:text-sm font-semibold tracking-wide whitespace-nowrap"
                >
                  <span className="inline-flex items-center justify-center shrink-0 opacity-95">
                    {item.icon}
                  </span>
                  {item.label}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── Top info bar ──────────────────────────────────────────────── */}
      <div className="bg-linear-to-r from-[#10354a] to-[#cf531f] text-white text-sm">
        <div className="relative mx-auto flex h-[64px] items-center justify-between px-3 md:h-auto md:px-6 md:py-3 lg:px-6 xl:px-8">
          <button
            type="button"
            onClick={() => setIsMobileOpen(v => !v)}
            className="flex h-10 w-10 items-center justify-center text-white md:hidden"
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <FiX size={28} /> : <FiMenu size={28} />}
          </button>

          <Link to="/" className="absolute left-1/2 flex -translate-x-1/2 items-center md:static md:translate-x-0">
            <img
              src={logoImg}
              alt="Afzal Bikerz Store"
              className="hidden h-16 w-auto object-contain rounded-sm md:block"
            />
            <img
              src={mobileLogoImg}
              alt="Afzal Bikerz Store"
              className="h-14 w-auto object-contain md:hidden"
            />
          </Link>

          <div className="hidden md:flex md:flex-1 md:items-center md:gap-3">
            <button
              type="button"
              onClick={openLocationModal}
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-white/30 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm hover:border-white hover:text-slate-900 transition-colors shrink-0"
            >
              <FiMapPin size={18} className="text-[#8B0000]" />
              {locationLabel}
            </button>

            <form onSubmit={handleSearch} className="relative w-full flex-1 min-w-0">
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search for products..."
                className="w-full rounded-full border border-white/30 bg-white px-4 py-2 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#8B0000] focus:outline-none focus:ring-1 focus:ring-[#8B0000] sm:py-3 sm:pr-20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="absolute right-9 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                  title="Clear search"
                >
                  <FiX size={14} />
                </button>
              )}
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-[#8B0000] p-1.5 text-white transition-colors hover:bg-[#7a0f07] sm:p-2"
              >
                <FiSearch size={16} />
              </button>
            </form>
          </div>

          <div className="hidden md:flex shrink-0 items-center">
            <div className="rounded-full bg-[#f97316] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white shadow-sm text-center sm:px-4 sm:py-2 sm:text-xs md:text-sm">
              Pakistan's #1 Motorcycle Parts Store
            </div>
          </div>

          <div className="ml-auto flex items-center gap-1 md:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen(v => !v)}
              className="flex h-10 w-10 items-center justify-center text-white"
              aria-label="Search"
            >
              <FiSearch size={24} />
            </button>
            {authenticated && (
              <Link
                to={admin ? '/admin' : '/profile'}
                className="flex h-10 items-center gap-1 px-1 text-[11px] font-semibold text-white"
                aria-label={admin ? 'Admin panel' : 'My account'}
              >
                {admin ? <MdAdminPanelSettings size={20} /> : <FiUser size={20} />}
                <span>{admin ? 'Admin' : 'Account'}</span>
              </Link>
            )}
            {showCustomerActions && (
              authenticated ? (
                <Link to="/cart" className="relative flex h-10 w-10 items-center justify-center text-white" aria-label="Cart">
                  <FiShoppingCart size={24} />
                  {cartCount > 0 && (
                    <span className="absolute right-0 top-0 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#cf531f] px-1 text-[9px] font-bold leading-none text-white">
                      {cartCount > 99 ? '99+' : cartCount}
                    </span>
                  )}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => goToLogin('/cart')}
                  className="flex h-10 w-10 items-center justify-center text-white"
                  aria-label="Cart"
                >
                  <FiShoppingCart size={24} />
                </button>
              )
            )}
          </div>
        </div>

        {searchOpen && (
          <div className="bg-linear-to-r from-[#10354a] to-[#cf531f] px-4 py-3 md:hidden">
            <form onSubmit={handleSearch} className="relative">
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search for products..."
                className="w-full rounded-full border border-white/30 bg-white py-3 pl-4 pr-20 text-sm text-slate-900 focus:outline-none"
              />
              {searchQuery && (
                <button type="button" onClick={handleClearSearch} className="absolute right-11 top-1/2 -translate-y-1/2 p-1 text-slate-400" aria-label="Clear search">
                  <FiX size={16} />
                </button>
              )}
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-[#cf531f] p-2 text-white" aria-label="Submit search">
                <FiSearch size={18} />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* ── Main navbar ───────────────────────────────────────────────── */}
      <div className="hidden bg-white border-b border-slate-200 md:block">
        <nav className="w-full px-4 sm:px-6 lg:px-14">
          <div className="flex items-center justify-between h-17.5">
            {/* ── Desktop nav: dynamic categories ───────────────────── */}

            <div className="hidden lg:block flex-1 overflow-hidden">
              <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide py-1">
                {categoriesLoading ? (
                  // Skeleton placeholders while loading
                  Array.from({ length: 5 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-4 w-24 bg-slate-100 rounded animate-pulse mx-1.5 shrink-0"
                    />
                  ))
                ) : categories.length > 0 ? (
                  categories.map((cat) => {
                    const isActivecat = (activeCategorySlug === cat.slug || activeCategorySlug === cat._id)
                      && location.pathname.startsWith('/products');
                    return (
                      <Link
                        key={cat._id}
                        to={`/products?category=${encodeURIComponent(cat._id)}`}
                        className={`relative flex items-center gap-1.5 px-3 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors rounded-md shrink-0 ${isActivecat
                          ? 'text-[#8B0000] bg-red-50'
                          : 'text-slate-700 hover:text-[#8B0000] hover:bg-red-50'
                          }`}
                      >
                        {cat.name}
                      </Link>
                    );
                  })
                ) : (
                  <Link
                    to="/categories"
                    className={`flex items-center px-3 py-2 text-[13px] font-semibold whitespace-nowrap rounded-md ${categoriesError ? 'text-red-700 hover:bg-red-50' : 'text-slate-700 hover:text-[#8B0000] hover:bg-red-50'}`}
                  >
                    {categoriesError ? 'Categories unavailable' : 'Browse Categories'}
                  </Link>
                )}
              </div>
            </div>

            {/* ── Desktop right actions ──────────────────────────────── */}
            <div className="hidden md:flex items-center gap-1 ml-2 shrink-0">

              {/* Search */}
              {/* <div className="relative">
                {searchOpen ? (
                  <form onSubmit={handleSearch} className="flex items-center">
                    <input
                      ref={searchRef}
                      type="text"
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder="Search products..."
                      className="border border-slate-300 rounded-lg text-sm px-3 py-1.5 w-44 focus:outline-none focus:border-[#8B0000] focus:ring-1 focus:ring-[#8B0000]"
                    />
                    <button
                      type="button"
                      onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                      className="ml-1 p-1.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <FiX size={16} />
                    </button>
                  </form>
                ) : (
                  <button
                    onClick={() => setSearchOpen(true)}
                    className="p-2 text-slate-600 hover:text-[#8B0000] transition-colors rounded-lg hover:bg-red-50 cursor-pointer"
                    title="Search"
                  >
                    <FiSearch size={20} />
                  </button>
                )}
              </div> */}

              {/* User / Auth */}
              {authenticated ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setIsUserMenuOpen(v => !v)}
                    className="flex items-center gap-1.5 p-2 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                    title="Account"
                  >
                    <div className="w-7 h-7 rounded-full bg-linear-to-r from-[#10354a] to-[#cf531f] flex items-center justify-center text-white text-xs font-bold shrink-0">
                      {initials}
                    </div>
                    <FiChevronDown
                      size={13}
                      className={`text-slate-400 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-slate-100 py-1 z-50">
                      <div className="px-3 py-2.5 border-b border-slate-100">
                        <p className="text-sm font-semibold text-slate-900 truncate">{user?.name}</p>
                        <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                      </div>
                      <Link
                        to="/orders"
                        className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        <FiPackage size={15} /> My Orders
                      </Link>
                      <Link
                        to="/profile"
                        className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        <FiSettings size={15} /> Account Settings
                      </Link>
                      {admin && (
                        <Link
                          to="/admin"
                          className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                        >
                          <MdAdminPanelSettings size={15} /> Admin Panel
                        </Link>
                      )}
                      <div className="border-t border-slate-100 mt-1">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <FiLogOut size={15} /> Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="p-2 text-slate-600 hover:text-[#8B0000] transition-colors rounded-lg hover:bg-red-50 cursor-pointer"
                  title="Login"
                >
                  <FiUser size={20} />
                </Link>
              )}

              {/* Wishlist */}
              {showCustomerActions && (
                authenticated ? (
                  <Link
                    to="/wishlist"
                    title="Wishlist"
                    className={`p-2 rounded-lg transition-colors cursor-pointer ${isActive('/wishlist')
                      ? 'text-[#8B0000] bg-red-50'
                      : 'text-slate-600 hover:text-[#8B0000] hover:bg-red-50'
                      }`}
                  >
                    <FiHeart size={20} />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => goToLogin('/wishlist')}
                    title="Wishlist"
                    className="p-2 rounded-lg text-slate-600 hover:text-[#8B0000] hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <FiHeart size={20} />
                  </button>
                )
              )}

              {/* Orders */}
              {showCustomerActions && (
                authenticated ? (
                  <Link
                    to="/orders"
                    title="Orders"
                    className={`p-2 rounded-lg transition-colors cursor-pointer ${isActive('/orders')
                      ? 'text-[#8B0000] bg-red-50'
                      : 'text-slate-600 hover:text-[#8B0000] hover:bg-red-50'
                      }`}
                  >
                    <FiPackage size={20} />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => goToLogin('/orders')}
                    title="Orders"
                    className="p-2 rounded-lg text-slate-600 hover:text-[#8B0000] hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <FiPackage size={20} />
                  </button>
                )
              )}

              {/* Cart */}
              {showCustomerActions && (
                authenticated ? (
                  <Link
                    to="/cart"
                    title="Cart"
                    className={`relative p-2 rounded-lg transition-colors cursor-pointer ${isActive('/cart')
                      ? 'text-[#8B0000] bg-red-50'
                      : 'text-slate-600 hover:text-[#8B0000] hover:bg-red-50'
                      }`}
                  >
                    <FiShoppingCart size={20} />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 min-w-4.5 h-4.5 bg-linear-to-r from-[#10354a] to-[#cf531f] text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 leading-none">
                        {cartCount > 99 ? '99+' : cartCount}
                      </span>
                    )}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => goToLogin('/cart')}
                    title="Cart"
                    className="relative p-2 rounded-lg text-slate-600 hover:text-[#8B0000] hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <FiShoppingCart size={20} />
                  </button>
                )
              )}

              {/* Admin shortcut */}
              {admin && (
                <Link
                  to="/admin"
                  title="Admin Panel"
                  className="p-2 rounded-lg text-slate-600 hover:text-[#8B0000] hover:bg-red-50 transition-colors cursor-pointer"
                >
                  <MdAdminPanelSettings size={22} />
                </Link>
              )}
            </div>

            {/* ── Mobile: actions + hamburger ─────────────────────────── */}
            <div className="md:hidden flex items-center gap-1.5">
              {showCustomerActions && (
                authenticated ? (
                  <>
                    <Link to="/wishlist" className="p-2 text-slate-700" aria-label="Wishlist">
                      <FiHeart size={20} />
                    </Link>
                    <Link to="/orders" className="p-2 text-slate-700" aria-label="Orders">
                      <FiPackage size={20} />
                    </Link>
                    <Link to="/cart" className="relative p-2 text-slate-700 cursor-pointer" aria-label="Cart">
                      <FiShoppingCart size={22} />
                      {cartCount > 0 && (
                        <span className="absolute -top-0.5 -right-0.5 min-w-4.25 h-4.25 bg-linear-to-r from-[#10354a] to-[#cf531f] text-white text-[9px] font-bold rounded-full flex items-center justify-center px-1">
                          {cartCount > 99 ? '99+' : cartCount}
                        </span>
                      )}
                    </Link>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => goToLogin('/wishlist')}
                      className="p-2 text-slate-700 cursor-pointer"
                      aria-label="Wishlist"
                    >
                      <FiHeart size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={() => goToLogin('/orders')}
                      className="p-2 text-slate-700 cursor-pointer"
                      aria-label="Orders"
                    >
                      <FiPackage size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={() => goToLogin('/cart')}
                      className="relative p-2 text-slate-700 cursor-pointer"
                      aria-label="Cart"
                    >
                      <FiShoppingCart size={22} />
                    </button>
                  </>
                )
              )}
              <button
                onClick={() => setIsMobileOpen(v => !v)}
                className="p-2 text-slate-700 hover:text-[#8B0000] transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* ── Mobile menu ───────────────────────────────────────────────── */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-[70] md:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-black/35"
            onClick={() => setIsMobileOpen(false)}
          />
          <aside className="absolute bottom-0 left-0 top-0 flex w-[88%] max-w-[420px] flex-col bg-white shadow-2xl">
            <div className="grid grid-cols-2 border-b border-slate-200">
              <button
                type="button"
                onClick={() => setMobileMenuTab('menu')}
                className={`py-5 text-sm font-bold uppercase tracking-wide ${mobileMenuTab === 'menu' ? 'border-b-2 border-[#c84b22] text-slate-900' : 'text-slate-500'}`}
              >
                Menu
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuTab('categories')}
                className={`py-5 text-sm font-bold uppercase tracking-wide ${mobileMenuTab === 'categories' ? 'border-b-2 border-[#c84b22] text-slate-900' : 'text-slate-500'}`}
              >
                Categories
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileOpen(false)}
              className="absolute -right-10 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 text-white"
              aria-label="Close menu"
            >
              <FiX size={24} />
            </button>

            <div className="min-h-0 flex-1 overflow-y-auto">
              {mobileMenuTab === 'menu' ? (
                <>
                  {authenticated ? (
                    <>
                      <Link
                        to="/profile"
                        className="flex items-center gap-3 border-b border-slate-100 px-6 py-4 text-base text-slate-800"
                      >
                        <FiUser size={20} /> My Account{user?.name ? ` (${user.name})` : ''}
                      </Link>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 border-b border-slate-100 px-6 py-4 text-left text-base text-red-700"
                      >
                        <FiLogOut size={20} /> Logout
                      </button>
                    </>
                  ) : (
                    <Link
                      to="/login"
                      className="flex items-center gap-3 border-b border-slate-100 px-6 py-4 text-base font-semibold text-[#8B0000]"
                    >
                      <FiUser size={20} /> Login / Sign in
                    </Link>
                  )}
                  {admin && ADMIN_MOBILE_NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                    <Link
                      key={to}
                      to={to}
                      className={`flex items-center gap-3 border-b border-slate-100 px-6 py-4 text-base ${isActive(to) ? 'font-semibold text-[#8B0000]' : 'text-slate-800'}`}
                    >
                      <Icon size={20} /> {label}
                    </Link>
                  ))}
                  {showCustomerActions && (
                    <>
                      <Link to="/wishlist" className="flex items-center gap-3 border-b border-slate-100 px-6 py-4 text-base text-slate-800">
                        <FiHeart size={20} /> Wishlist
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(true);
                          setIsMobileOpen(false);
                        }}
                        className="flex w-full items-center gap-3 border-b border-slate-100 px-6 py-4 text-base text-slate-800"
                      >
                        <FiSearch size={20} /> Search
                      </button>
                    </>
                  )}
                  {showCustomerActions && (
                    <div className="border-b border-slate-100 px-6 py-5">
                      <p className="mb-3 text-base font-medium text-slate-800">Need help?</p>
                      <a href="tel:+923048405899" className="flex items-center gap-2 text-sm text-slate-600">
                        <FiPhone size={17} /> +923048405899
                      </a>
                      <a href="tel:+923700780090" className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                        <FiPhone size={17} /> +923700780090
                      </a>
                      <a href="mailto:rehanqureshi@gmail.com" className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                        <FiMail size={17} /> rehanqureshi@gmail.com
                      </a>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <Link
                    to="/categories"
                    className="block border-b border-slate-100 px-6 py-3.5 text-base font-semibold text-[#8B0000]"
                  >
                    All Categories
                  </Link>
                  {categories.map(cat => (
                    <Link
                      key={cat._id}
                      to={`/products?category=${encodeURIComponent(cat._id)}`}
                      className="block border-b border-slate-100 px-6 py-3.5 text-base text-slate-700"
                    >
                      {cat.name}
                    </Link>
                  ))}
                  {!categoriesLoading && categories.length === 0 && (
                    <p className={`px-6 py-4 text-sm ${categoriesError ? 'text-red-700' : 'text-slate-500'}`}>
                      {categoriesError ? 'Unable to load categories. Please try again later.' : 'No categories available yet.'}
                    </p>
                  )}
                </>
              )}
            </div>
          </aside>
        </div>
      )}

      {locationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-3xl rounded-3xl bg-white shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <p className="text-sm text-slate-500">Select delivery location</p>
                <h2 className="text-xl font-semibold text-slate-900">Choose address</h2>
              </div>
              <button
                type="button"
                onClick={closeLocationModal}
                className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
              >
                <FiX size={22} />
              </button>
            </div>

            <div className="grid grid-cols-1  gap-4 p-5">

              <div className="relative h-96 overflow-hidden rounded-3xl bg-slate-100">
                <iframe
                  title="Pakistan Location Map"
                  src={googleMapsEmbedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  allowFullScreen
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-3xl bg-black/60 p-4 text-white">
                    <div>
                      <p className="text-xs uppercase tracking-[.18em] text-slate-200">Selected delivery area</p>
                      <p className="mt-1 text-lg font-semibold">Hussain Agahi Market</p>
                      <p className="text-sm text-slate-300">Multan, Pakistan</p>
                    </div>
                    <a
                      href={googleMapsLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white/20"
                    >
                      <FiMapPin size={16} />
                      Open in Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;