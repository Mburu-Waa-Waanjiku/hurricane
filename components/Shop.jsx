'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import Header from './Header';
import ContactHurricane from './ContactHurricane';
import { products, CATEGORIES, getCategoryCounts } from '../data/products';
import { companyData } from '../data/companyData';
import {
  ChevronLeft,
  ChevronRight,
  X,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  PhoneCall,
  Tag,
  ArrowRight,
  Package,
} from 'lucide-react';

// ─── Category Carousel ───────────────────────────────────────────────────────

const CATEGORY_META = {
  [CATEGORIES.ALL]:         { label: 'All Products',         emoji: '🗂️' },
  [CATEGORIES.GREASEPROOF]: { label: 'Greaseproof Products', emoji: '📄' },
  [CATEGORIES.BAGS]:        { label: 'Food Takeaway Bags',   emoji: '🛍️' },
  [CATEGORIES.STICKERS]:    { label: 'Stickers & Labels',    emoji: '🏷️' },
  [CATEGORIES.BOXES]:       { label: 'Food Boxes',           emoji: '📦' },
  [CATEGORIES.CUPS]:        { label: 'Cups & Sleeves',       emoji: '☕' },
};

function CategoryCarousel({ selected, onSelect }) {
  const scrollRef = useRef(null);
  const counts = getCategoryCounts();

  const tabs = [
    { name: CATEGORIES.ALL,         count: products.length },
    { name: CATEGORIES.GREASEPROOF, count: counts[CATEGORIES.GREASEPROOF] || 0 },
    { name: CATEGORIES.BAGS,        count: counts[CATEGORIES.BAGS] || 0 },
    { name: CATEGORIES.STICKERS,    count: counts[CATEGORIES.STICKERS] || 0 },
    { name: CATEGORIES.BOXES,       count: counts[CATEGORIES.BOXES] || 0 },
    { name: CATEGORIES.CUPS,        count: counts[CATEGORIES.CUPS] || 0 },
  ];

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 220, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative flex items-center gap-2">
      {/* Left Arrow */}
      <button
        onClick={() => scroll(-1)}
        className="shrink-0 w-9 h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-50 hover:border-gray-300 transition-all z-10"
        aria-label="Scroll left"
      >
        <ChevronLeft className="w-4 h-4 text-gray-600" />
      </button>

      {/* Scrollable pill strip */}
      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto scrollbar-none scroll-smooth flex-1 py-1"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {tabs.map((tab) => {
          const meta  = CATEGORY_META[tab.name];
          const active = selected === tab.name;
          return (
            <button
              key={tab.name}
              onClick={() => onSelect(tab.name)}
              className={`shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap border ${
                active
                  ? 'bg-gray-900 text-white border-gray-900 shadow-md'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400 hover:bg-gray-50'
              }`}
            >
              <span>{meta.emoji}</span>
              <span>{meta.label}</span>
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-full font-bold ${
                  active ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Arrow */}
      <button
        onClick={() => scroll(1)}
        className="shrink-0 w-9 h-9 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm hover:bg-gray-50 hover:border-gray-300 transition-all z-10"
        aria-label="Scroll right"
      >
        <ChevronRight className="w-4 h-4 text-gray-600" />
      </button>
    </div>
  );
}

// ─── Product Image Grid ───────────────────────────────────────────────────────

function ProductGrid({ products: list, onSelect, selectedId }) {
  if (list.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
        <Package className="w-12 h-12 text-gray-300" />
        <p className="text-gray-500 font-medium">No products in this category.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
      {list.map((product) => {
        const isSelected = selectedId === product.id;
        return (
          <button
            key={product.id}
            onClick={() => onSelect(product)}
            className={`group relative bg-white rounded-2xl overflow-hidden border-2 transition-all duration-200 text-left shadow-sm hover:shadow-lg ${
              isSelected
                ? 'border-gray-900 shadow-lg ring-2 ring-gray-900/10'
                : 'border-gray-100 hover:border-gray-300'
            }`}
          >
            {/* Image */}
            <div className="relative aspect-square bg-gray-50 overflow-hidden">
              <Image
                src={product.fallbackImage || product.image || '/h.png'}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />

              {/* Selected overlay */}
              {isSelected && (
                <div className="absolute inset-0 bg-gray-900/20 flex items-center justify-center">
                  <div className="w-7 h-7 rounded-full bg-gray-900 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                </div>
              )}

              {/* Best-seller badge */}
              {product.variants?.[0]?.isBestSeller && (
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#db532a] text-white text-[10px] font-bold flex items-center gap-1 shadow">
                  <Sparkles className="w-2.5 h-2.5" /> Best Seller
                </span>
              )}
            </div>

            {/* Name below image */}
            <div className="p-2.5">
              <p className={`text-xs font-semibold leading-snug line-clamp-2 transition-colors ${
                isSelected ? 'text-gray-900' : 'text-gray-700 group-hover:text-gray-900'
              }`}>
                {product.name}
              </p>
              {product.variants?.[0]?.pricePerUnit != null && (
                <p className="text-[11px] text-[#db532a] font-bold mt-0.5">
                  From KSh {product.variants[0].pricePerUnit}/pc
                </p>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}

// ─── Product Detail Panel ─────────────────────────────────────────────────────

function ProductDetail({ product, onClose }) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [bundleQuantity, setBundleQuantity] = useState(1);

  const selectedVariant = product.variants[selectedVariantIdx] || product.variants[0];
  const isQuoteOnly = product.quoteOnly || selectedVariant.pricePerUnit === null;

  const getPricingInfo = () => {
    if (isQuoteOnly) return { unitPrice: null, bundlePrice: null };
    if (!selectedVariant.tierPricing) {
      return {
        unitPrice: selectedVariant.pricePerUnit,
        bundlePrice: selectedVariant.bundlePrice != null
          ? selectedVariant.bundlePrice * bundleQuantity
          : null,
      };
    }
    const tier =
      selectedVariant.tierPricing.find(
        (t) => bundleQuantity >= t.minBundles && bundleQuantity <= t.maxBundles
      ) || selectedVariant.tierPricing[selectedVariant.tierPricing.length - 1];
    const computedBundlePrice =
      tier.totalPrice != null
        ? tier.totalPrice
        : tier.bundlePrice * bundleQuantity;
    return { unitPrice: tier.pricePerUnit, bundlePrice: computedBundlePrice, tierLabel: tier.label };
  };

  const pricing = getPricingInfo();

  const handleWhatsApp = () => {
    const variantInfo = isQuoteOnly
      ? `${selectedVariant.type} - Custom Size / Quote Required`
      : `${selectedVariant.type} @ KSh ${pricing.unitPrice?.toFixed(1)} per piece`;
    const bundleInfo = isQuoteOnly
      ? 'Custom quantity — awaiting your specs'
      : `${bundleQuantity} bundle(s) — Est. Total: KSh ${pricing.bundlePrice?.toLocaleString()}`;
    const tierInfo = selectedVariant.tierPricing
      ? `\n- *Volume Tier*: ${pricing.tierLabel || selectedVariant.tierPricing[0].label}`
      : '';
    const message = `Hello Hurricane Food Packaging! 👋\n\nInterested in:\n🛍️ *Product*: ${product.name}\n📐 *Size*: ${product.size}\n🎨 *Option*: ${variantInfo}${tierInfo}\n📦 *MOQ*: ${selectedVariant.moqText}\n🔢 *Qty*: ${bundleInfo}\n\nPlease confirm availability, turnaround, and artwork requirements. Thank you!`;
    window.open(`https://wa.me/${companyData.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const variantCount = product.variants.length;
  const gridCols = variantCount === 1 ? 'grid-cols-1' : variantCount === 2 ? 'grid-cols-2' : 'grid-cols-3';

  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden animate-fadeIn">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <span className="text-xs font-bold uppercase tracking-wider text-[#db532a]">{product.category}</span>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Close product detail"
        >
          <X className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-0">
        {/* Image side */}
        <div className="relative lg:w-2/5 aspect-square lg:aspect-auto bg-gray-50 overflow-hidden min-h-[260px]">
          <Image
            src={product.fallbackImage || product.image || '/h.png'}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
          {product.variants?.[0]?.isBestSeller && (
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#db532a] text-white text-xs font-bold flex items-center gap-1.5 shadow-lg">
              <Sparkles className="w-3 h-3" /> Best Seller
            </span>
          )}
        </div>

        {/* Details side */}
        <div className="lg:w-3/5 p-6 overflow-y-auto max-h-[80vh] flex flex-col gap-5">
          {/* Title */}
          <div>
            <h2 className="text-xl font-extrabold text-gray-900 leading-snug mb-1">{product.name}</h2>
            {product.size && (
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{product.size}</p>
            )}
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">{product.description}</p>
          </div>

          {/* Variant selector */}
          {variantCount > 1 && (
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                Branding Option
              </label>
              <div className={`grid ${gridCols} gap-2 p-1 bg-gray-100 rounded-xl border border-gray-200`}>
                {product.variants.map((v, idx) => (
                  <button
                    key={idx}
                    onClick={() => { setSelectedVariantIdx(idx); setBundleQuantity(1); }}
                    className={`py-2 px-2 rounded-lg text-xs font-bold transition-all ${
                      selectedVariantIdx === idx
                        ? 'bg-[#db532a] text-white shadow-sm'
                        : 'text-gray-700 hover:bg-gray-200/80'
                    }`}
                  >
                    {v.type}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Pricing card */}
          <div className={`p-4 rounded-2xl space-y-2 ${
            isQuoteOnly
              ? 'bg-gray-50 border border-gray-200'
              : 'bg-orange-50/70 border border-orange-200/80'
          }`}>
            {isQuoteOnly ? (
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-gray-700">
                  <Tag className="w-4 h-4 text-[#db532a]" />
                  <span className="text-sm font-bold">Price: Contact Us for a Custom Quote</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{selectedVariant.moqText}</p>
              </div>
            ) : (
              <>
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-xs text-gray-500">Unit Price: </span>
                    <span className="text-2xl font-extrabold text-[#db532a]">
                      KSh {pricing.unitPrice?.toFixed(1)}
                    </span>
                    <span className="text-xs text-gray-500"> / piece</span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-white text-[#db532a] border border-orange-200 shrink-0">
                    {selectedVariant.badge || selectedVariant.type}
                  </span>
                </div>
                <div className="pt-2 border-t border-orange-200/60 flex items-center justify-between text-xs">
                  <span className="text-gray-600 font-medium">MOQ / Pack:</span>
                  <span className="font-bold text-gray-900 text-right max-w-[55%]">{selectedVariant.moqText}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-600 font-medium">Est. Pack Total:</span>
                  <span className="font-extrabold text-gray-900">
                    {pricing.bundlePrice != null
                      ? `KSh ${pricing.bundlePrice.toLocaleString()}`
                      : 'Contact us for MOQ total'}
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Volume tier selector */}
          {!isQuoteOnly && selectedVariant.tierPricing && (
            <div className="p-3 rounded-xl bg-gray-50 border border-gray-200 space-y-2">
              <div className="flex justify-between items-center text-[11px] font-bold text-gray-700">
                <span>Volume Discounts:</span>
                <span className="text-[#db532a]">
                  Save up to {((1 - selectedVariant.tierPricing[selectedVariant.tierPricing.length - 1].pricePerUnit / selectedVariant.tierPricing[0].pricePerUnit) * 100).toFixed(0)}%
                </span>
              </div>
              <div className={`grid gap-1.5 text-[11px] ${selectedVariant.tierPricing.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
                {selectedVariant.tierPricing.map((tier, tIdx) => (
                  <button
                    key={tIdx}
                    onClick={() => setBundleQuantity(tier.minBundles)}
                    className={`p-1.5 rounded-lg border text-center transition-all ${
                      bundleQuantity === tier.minBundles
                        ? 'border-[#db532a] bg-orange-100/80 text-[#db532a] font-bold'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-semibold leading-tight">{tier.label}</div>
                    <div className="font-bold text-gray-900">KSh {tier.pricePerUnit}/pc</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Features */}
          {product.features?.length > 0 && (
            <div className="pt-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Product Features</p>
              <ul className="space-y-1.5">
                {product.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                    <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* CTA */}
          <button
            onClick={handleWhatsApp}
            className={`mt-auto w-full py-3.5 px-4 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-[0.98] ${
              isQuoteOnly
                ? 'bg-gray-900 hover:bg-gray-700 text-white'
                : 'bg-[#db532a] hover:bg-[#c2441f] text-white'
            }`}
          >
            <MessageCircle className="w-4 h-4" />
            {isQuoteOnly ? 'Inquire on WhatsApp for a Quote' : 'Order / Inquire on WhatsApp'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Shop Page ───────────────────────────────────────────────────────────

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES.ALL);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = selectedCategory === CATEGORIES.ALL
    ? products
    : products.filter((p) => p.category === selectedCategory);

  const handleSelectProduct = (product) => {
    setSelectedProduct((prev) => prev?.id === product.id ? null : product);
  };

  const handleSelectCategory = (cat) => {
    setSelectedCategory(cat);
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <Header />

      {/* Page Header */}
      <section className="pt-28 pb-8 bg-white border-b border-gray-100 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-1">
          <p className="text-xs font-bold uppercase tracking-widest text-[#db532a]">
            Hurricane Food Packaging
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
            Product Catalogue
          </h1>
          <p className="text-sm text-gray-500 max-w-xl">
            Browse by category, tap a product to view full pricing, MOQs, and branding options.
          </p>
        </div>
      </section>

      {/* Sticky Category Carousel */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm px-4 sm:px-6 lg:px-8 py-3">
        <div className="max-w-7xl mx-auto">
          <CategoryCarousel selected={selectedCategory} onSelect={handleSelectCategory} />
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Category label */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{CATEGORY_META[selectedCategory]?.emoji}</span>
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                {CATEGORY_META[selectedCategory]?.label}
              </h2>
              <p className="text-xs text-gray-400">{filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}</p>
            </div>
          </div>
          {selectedProduct && (
            <button
              onClick={() => setSelectedProduct(null)}
              className="text-xs text-gray-500 hover:text-gray-700 flex items-center gap-1 transition-colors"
            >
              <X className="w-3.5 h-3.5" /> Clear selection
            </button>
          )}
        </div>

        {/* Product Detail Panel — shown when a product is selected */}
        {selectedProduct && (
          <div className="mb-8">
            <ProductDetail
              key={selectedProduct.id}
              product={selectedProduct}
              onClose={() => setSelectedProduct(null)}
            />
          </div>
        )}

        {/* Product Image Grid */}
        <ProductGrid
          products={filteredProducts}
          onSelect={handleSelectProduct}
          selectedId={selectedProduct?.id}
        />

        {/* CTA Banner */}
        <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-gray-900 via-gray-800 to-[#1a0803] text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Need Custom Sizes or Higher Volume?</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold">
              Don&apos;t See Your Exact Packaging Dimension?
            </h3>
            <p className="text-sm text-gray-300 max-w-2xl">
              We offer fully custom paper bag sizes, greaseproof sheet cutting, and specialized branded food boxes tailored to your menu. Contact our Ruiru head office!
            </p>
          </div>
          <div className="shrink-0 flex flex-col sm:flex-row gap-3">
            <ContactHurricane view="whatsapp" />
          </div>
        </div>
      </main>
    </div>
  );
}
