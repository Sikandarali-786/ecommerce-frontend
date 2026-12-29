import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin, FiMail, FiPhone } from 'react-icons/fi';
import { FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa';
import navbarLogoImg from '../assets/images/logo-afzal-bikerz.png';
import { useCategories } from '../hooks/useCategories';

const Footer = () => {
  const [email, setEmail] = useState('');
  const { data: categoriesData } = useCategories();
  const categories = categoriesData?.categories ?? [];

  const categoryPath = (
    matches: (normalizedName: string) => boolean,
    searchFallback: string,
  ) => {
    const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '');
    const category = categories.find(({ name, slug }) =>
      matches(normalize(`${name} ${slug}`)),
    );

    return category
      ? `/products?category=${encodeURIComponent(category._id)}`
      : `/products?search=${encodeURIComponent(searchFallback)}`;
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <footer className="bg-linear-to-r from-[#cf531f] to-[#10354a] text-white">
      {/* ── Main footer grid ─────────────────────────────────────────────── */}
      <div className="w-full px-6 sm:px-10 lg:px-16 pt-10 pb-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">

          {/* ── Col 1: Brand ──────────────────────────────────────────────── */}
          <div>
            <h4 className="mb-5 text-base font-black tracking-wide text-white sm:text-lg">
              GET IN TOUCH
            </h4>
            {/* Logo */}
            <div className="mb-5">
              <img
                src={navbarLogoImg}
                alt="Afzal Bikerz Store"
                className="h-24 w-auto rounded-sm object-contain lg:h-20"
              />
            </div>

            {/* Address */}
            <div className="flex items-start gap-2 text-red-100 text-sm mb-3">
              <FiMapPin size={15} className="mt-0.5 shrink-0 text-[#ffcfb0]" />
              <span>Zam Zam Autos Decoration, Zam Zam Auto Center, Shop No. 6, AB Corner, Opposite Zikriya Shopping Center, Auto Street Market, Hussain Agahi Road, Multan.</span>
            </div>

            {/* Email */}
            <div className="flex items-center gap-2 text-red-100 text-sm mb-3">
              <FiMail size={14} className="shrink-0 text-[#ffcfb0]" />
              <a
                href="mailto:rehanqureshi@gmail.com"
                className="hover:text-white transition-colors"
              >
                rehanqureshi@gmail.com
              </a>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-2 text-red-100 text-sm mb-5">
              <FiPhone size={14} className="shrink-0 text-[#ffcfb0]" />
              <a
                href="tel:+923048405899"
                className="hover:text-white transition-colors"
              >
                +923048405899
              </a>
            </div>

            {/* Social icons */}
            <div className="hidden items-center gap-3 lg:flex">
              <a
                href="https://www.facebook.com/share/1EPHNehFik/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/15 text-white hover:bg-white/25 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <FaFacebookF size={14} />
              </a>
              <a
                href="https://www.instagram.com/afzalbikerzstore?igsh=cWd5YXVsemRzZ3M0&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/15 text-white hover:bg-white/25 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram size={14} />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/15 text-white hover:bg-white/25 flex items-center justify-center transition-colors"
                aria-label="TikTok"
              >
                <FaTiktok size={14} />
              </a>
            </div>
          </div>

          {/* ── Col 2 & 3: Quick Links and Customer Support ──────────────── */}
          <div className="grid grid-cols-2 gap-6 sm:col-span-2 lg:col-span-1 lg:contents">
            <div className="min-w-0">
              <h4 className="text-white font-bold text-sm sm:text-base mb-4 tracking-wide">
                Quick Links
              </h4>
              <ul className="space-y-2.5">
                {[
                  { label: 'Shop All', to: '/products' },
                  { label: 'All collections', to: '/categories' },
                  {
                    label: 'CG 125 Fancy Fuel Tanks',
                    to: categoryPath(name => name.includes('cg125') && name.includes('fueltank'), 'CG125 Fuel Tank'),
                  },
                  {
                    label: 'CD 70 Fancy Fuel Tanks',
                    to: categoryPath(name => name.includes('cd70') && name.includes('fueltank'), 'CD70 Fuel Tank'),
                  },
                  {
                    label: 'Silencers',
                    to: categoryPath(name => name.includes('silencer'), 'Silencer'),
                  },
                  { label: 'Profile', to: '/profile' },
                ].map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="block text-red-100 text-sm leading-snug hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0">
              <h4 className="text-white font-bold text-sm sm:text-base mb-4 tracking-wide">
                Customer Support
              </h4>
              <ul className="space-y-2.5">
                {[
                  { label: 'Refund Policy', to: '/refund-policy' },
                  { label: 'Shipping Policy', to: '/shipping-policy' },
                  { label: 'Contact Information', to: '/contact' },
                  { label: 'About Us', to: '/about' },
                ].map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="block text-red-100 text-sm leading-snug hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── Mobile social icons ──────────────────────────────────────── */}
          <div className="flex items-center justify-center gap-5 border-t border-white/15 pt-6 sm:col-span-2 lg:hidden">
            <a
              href="https://www.facebook.com/share/1EPHNehFik/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center text-white transition-transform hover:scale-110"
              aria-label="Facebook"
            >
              <FaFacebookF size={21} />
            </a>
            <a
              href="https://www.instagram.com/afzalbikerzstore?igsh=cWd5YXVsemRzZ3M0&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center text-white transition-transform hover:scale-110"
              aria-label="Instagram"
            >
              <FaInstagram size={21} />
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center text-white transition-transform hover:scale-110"
              aria-label="TikTok"
            >
              <FaTiktok size={21} />
            </a>
          </div>

          {/* ── Col 4: Newsletter ─────────────────────────────────────────── */}
          <div className="hidden lg:block">
            <h4 className="text-white font-bold text-base mb-2 tracking-wide">
              Newsletter Signup
            </h4>
            <p className="text-red-100 text-sm mb-4 leading-relaxed">
              Subscribe to our newsletter and get 10% off your first purchase
            </p>
            <form onSubmit={handleSubscribe} className="flex items-center">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Your email addr..."
                required
                className="flex-1 min-w-0 text-sm px-3 py-2.5 rounded-l-md bg-white/10 border border-white/20 text-white placeholder-red-200 focus:outline-none focus:bg-white/20 focus:border-white/40 transition-colors"
              />
              <button
                type="submit"
                className="shrink-0 px-4 py-2.5 bg-linear-to-r from-[#10354a] to-[#cf531f] hover:opacity-90 text-white text-sm font-semibold rounded-r-md transition-all"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* ── Bottom bar ───────────────────────────────────────────────────── */}
      <div className="border-t border-white/15 px-6 sm:px-10 lg:px-16 py-4">
        <p className="text-center text-red-100 text-xs">
          Copyright © 2026{' '}
          <span className="text-white font-semibold">Afzal Bikers Store</span>{' '}
          all rights reserved.
        </p>
      </div>

    </footer>
  );
};

export default Footer;
