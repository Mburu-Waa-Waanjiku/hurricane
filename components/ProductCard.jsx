'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  MessageCircle,
  CheckCircle2,
  Sparkles,
  PhoneCall,
  Tag
} from 'lucide-react';
import { companyData } from '../data/companyData';

const ProductCard = ({ product }) => {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const selectedVariant = product.variants[selectedVariantIdx] || product.variants[0];
  const [bundleQuantity, setBundleQuantity] = useState(1);

  const isQuoteOnly = product.quoteOnly || selectedVariant.pricePerUnit === null;

  // Compute active pricing, handling tier pricing and null bundle prices
  const getPricingInfo = () => {
    if (isQuoteOnly) return { unitPrice: null, bundlePrice: null };

    if (!selectedVariant.tierPricing) {
      const hasBundle = selectedVariant.bundlePrice != null;
      return {
        unitPrice: selectedVariant.pricePerUnit,
        bundlePrice: hasBundle ? selectedVariant.bundlePrice * bundleQuantity : null
      };
    }

    const tier =
      selectedVariant.tierPricing.find(
        (t) => bundleQuantity >= t.minBundles && bundleQuantity <= t.maxBundles
      ) || selectedVariant.tierPricing[selectedVariant.tierPricing.length - 1];

    return {
      unitPrice: tier.pricePerUnit,
      bundlePrice: tier.bundlePrice * bundleQuantity,
      tierLabel: tier.label
    };
  };

  const pricingInfo = getPricingInfo();

  // Build the WhatsApp inquiry message with full product context
  const handleWhatsAppInquiry = () => {
    const variantInfo = isQuoteOnly
      ? `${selectedVariant.type} - Custom Size / Quote Required`
      : `${selectedVariant.type} @ KSh ${pricingInfo.unitPrice?.toFixed(1)} per piece`;

    const moqInfo = selectedVariant.moqText;

    const bundleInfo = isQuoteOnly
      ? 'Custom quantity — awaiting your specs'
      : `${bundleQuantity} bundle(s) / pack(s) — Est. Total: KSh ${pricingInfo.bundlePrice?.toLocaleString()}`;

    const tierInfo = selectedVariant.tierPricing
      ? `\n- *Volume Tier Selected*: ${pricingInfo.tierLabel || selectedVariant.tierPricing[0].label}`
      : '';

    const message =
      `Hello Hurricane Food Packaging! 👋

I'm interested in the following product and would like to inquire / receive a quote:

🛍️ *Product*: ${product.name}
📐 *Size / Specs*: ${product.size}
🎨 *Branding Option*: ${variantInfo}${tierInfo}
📦 *MOQ / Packaging*: ${moqInfo}
🔢 *Quantity Needed*: ${bundleInfo}

Could you please confirm availability, turnaround time, and any artwork requirements?

Thank you!`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${companyData.whatsappNumber}?text=${encoded}`, '_blank');
  };

  const variantCount = product.variants.length;
  const gridCols =
    variantCount === 1 ? 'grid-cols-1' :
      variantCount === 2 ? 'grid-cols-2' :
        'grid-cols-3';

  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative">

      {/* Product Image */}
      <div>
        <div className="relative h-52 w-full bg-gray-100 overflow-hidden">
          <Image
            src={product.fallbackImage}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
            <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-[11px] font-semibold">
              {product.category}
            </span>
            {selectedVariant.isBestSeller && (
              <span className="px-2.5 py-1 rounded-full bg-[#db532a] text-white text-[11px] font-bold flex items-center gap-1 shadow">
                <Sparkles className="w-3 h-3" /> Best Seller
              </span>
            )}
            {isQuoteOnly && (
              <span className="px-2.5 py-1 rounded-full bg-gray-800 text-orange-300 text-[11px] font-bold flex items-center gap-1 shadow">
                <PhoneCall className="w-3 h-3" /> Quote Required
              </span>
            )}
          </div>
        </div>

        <div className="p-5">
          {/* Title & size */}
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#db532a] transition-colors leading-snug mb-0.5">
            {product.name}
          </h3>
          <p className="text-[11px] font-semibold text-gray-400 mb-2">
            {product.size}
          </p>
          <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed mb-4">
            {product.description}
          </p>

          {/* Variant Selector — only shown if > 1 variant */}
          {variantCount > 1 && (
            <div className="mb-4">
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                Branding Option:
              </label>
              <div className={`grid ${gridCols} gap-1.5 p-1 bg-gray-100 rounded-xl border border-gray-200`}>
                {product.variants.map((variant, idx) => (
                  <button
                    key={idx}
                    onClick={() => { setSelectedVariantIdx(idx); setBundleQuantity(1); }}
                    className={`py-2 px-1 text-center rounded-lg text-xs font-bold transition-all ${selectedVariantIdx === idx
                      ? 'bg-[#db532a] text-white shadow-sm'
                      : 'text-gray-700 hover:bg-gray-200/80'
                      }`}
                  >
                    {variant.type}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Pricing / MOQ display card */}
          <div className={`p-4 rounded-2xl space-y-2 ${isQuoteOnly
            ? 'bg-gray-50 border border-gray-200'
            : 'bg-orange-50/70 border border-orange-200/80'
            }`}>
            {isQuoteOnly ? (
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-gray-700">
                  <Tag className="w-4 h-4 text-[#db532a]" />
                  <span className="text-sm font-bold">Price: Contact Us for Custom Quote</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {selectedVariant.moqText}
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-xs text-gray-500">Unit Price: </span>
                    <span className="text-2xl font-extrabold text-[#db532a]">
                      KSh {pricingInfo.unitPrice?.toFixed(1)}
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
                    {pricingInfo.bundlePrice != null
                      ? `KSh ${pricingInfo.bundlePrice.toLocaleString()}`
                      : 'Contact us for MOQ total'}
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Volume Tier pricing selector */}
          {!isQuoteOnly && selectedVariant.tierPricing && (
            <div className="mt-3 p-3 rounded-xl bg-gray-50 border border-gray-200 space-y-2">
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
                    className={`p-1.5 rounded-lg border text-center transition-all ${bundleQuantity === tier.minBundles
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

          {/* Feature list */}
          <div className="mt-4 pt-3 border-t border-gray-100">
            <ul className="space-y-1.5 text-xs text-gray-600">
              {product.features.map((feat, fIdx) => (
                <li key={fIdx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* WhatsApp Inquiry CTA */}
      <div className="px-5 pb-5 pt-0">
        <button
          onClick={handleWhatsAppInquiry}
          className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-[0.98] ${isQuoteOnly
            ? 'bg-gray-900 hover:bg-gray-700 text-white'
            : 'bg-[#db532a] hover:bg-[#c2441f] text-white'
            }`}
        >
          <MessageCircle className="w-4 h-4" />
          <span>
            {isQuoteOnly ? 'Inquire on WhatsApp for a Quote' : 'Order / Inquire on WhatsApp'}
          </span>
        </button>
      </div>

    </div>
  );
};

export default ProductCard;