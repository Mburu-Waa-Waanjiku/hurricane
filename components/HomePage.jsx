'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from './Header';
import ContactHurricane from './ContactHurricane';
import { products } from '../data/products';
import { companyData } from '../data/companyData';
import {
    ShoppingBag,
    ArrowRight,
    ShieldCheck,
    PackageCheck,
    TrendingUp,
    Award,
    CheckCircle2,
    Factory,
    Building2,
    Sparkles,
} from 'lucide-react';

// ─── Hero Section ─────────────────────────────────────────────────────────────

function HeroSection() {
    return (
        <section className="pt-20 min-h-screen bg-white relative overflow-hidden">

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-10">

                {/* ── HERO TITLE CARD: blurred background image + overlaid text ── */}
                <div className="relative rounded-3xl overflow-hidden mb-12 min-h-[420px] sm:min-h-[500px] flex flex-col justify-end">

                    {/* Blurred background image */}
                    <Image
                        src="/packaging/Custom_Logo_Restaurant_Food_Delivery_Take_Out_Paper_Bag_Design_Your_Own_Logo_Takeaway_Carry_Flat_Handle_Paper_Bag_By_Hurricane.webp"
                        alt="Hurricane Food Packaging Hero"
                        fill
                        priority
                        className="object-cover"
                        style={{ filter: 'blur(3px)', transform: 'scale(1.05)' }}
                        sizes="100vw"
                    />

                    {/* Dark overlay so text is legible */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

                    {/* Title content overlaid */}
                    <div className="relative z-10 p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-end justify-between gap-10">

                        {/* Left: headline + subtitle */}
                        <div className="max-w-2xl">
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-300 mb-4">
                                — Custom Food Branding Solutions
                            </p>
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.0] mb-6">
                                Elevate Your<br />
                                <span className="text-[#f47a51]">Food Brand</span><br />
                                with Bold<br />Packaging
                            </h1>
                            <p className="text-base text-gray-200 max-w-md leading-relaxed">
                                Hurricane Food Packaging empowers restaurants, cafés, and ready-food businesses to launch premium branded packaging with low MOQs and zero hidden setup fees.
                            </p>
                        </div>

                        {/* Right: CTA + stats */}
                        <div className="flex flex-col gap-3 lg:items-end shrink-0">
                            <Link
                                href="/shop"
                                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#db532a] text-white font-bold text-base shadow-lg shadow-orange-900/40 hover:bg-[#c2441f] transition-all hover:scale-[1.02] active:scale-[0.98]"
                            >
                                <ShoppingBag className="w-5 h-5" />
                                <span>Shop Catalogue</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                href="/about"
                                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/15 backdrop-blur-sm hover:bg-white/25 text-white font-semibold text-base border border-white/30 transition-all"
                            >
                                Our Story &amp; Mission
                            </Link>

                            {/* Quick trust stats */}
                            <div className="flex items-center gap-6 mt-2">
                                <div className="text-center">
                                    <p className="text-xl font-extrabold text-[#f47a51]">Low MOQ</p>
                                    <p className="text-[11px] text-gray-300 font-medium uppercase tracking-wider">Entry Barrier</p>
                                </div>
                                <div className="w-px h-10 bg-white/30" />
                                <div className="text-center">
                                    <p className="text-xl font-extrabold text-white">100%</p>
                                    <p className="text-[11px] text-gray-300 font-medium uppercase tracking-wider">Food Safe</p>
                                </div>
                                <div className="w-px h-10 bg-white/30" />
                                <div className="text-center">
                                    <p className="text-xl font-extrabold text-[#f47a51]">Ruiru</p>
                                    <p className="text-[11px] text-gray-300 font-medium uppercase tracking-wider">Factory</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Product category strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                        { src: '/packaging/bulk-fry-paper.webp',       label: 'Greaseproof', sub: 'Pouches & Wrappers' },
                        { src: '/packaging/burger-boxes.PNG',           label: 'Food Boxes',  sub: 'Burger & Cake Boxes' },
                        { src: '/packaging/coffee-cups.png',            label: 'Cups',        sub: 'Sleeves & Double-Wall' },
                    ].map((item, i) => (
                        <div key={i} className="relative rounded-2xl overflow-hidden h-40 bg-gray-100 group">
                            <Image
                                src={item.src}
                                alt={item.label}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                sizes="(max-width: 640px) 100vw, 33vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute bottom-4 left-4 text-white">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-orange-300">{item.label}</p>
                                <p className="text-sm font-bold">{item.sub}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ─── Services Section (magazine grid) ────────────────────────────────────────

function ServicesSection() {
    const services = [
        {
            icon: TrendingUp,
            title: 'Zero High-MOQ Barriers',
            description: 'Start custom branding with low risk and minimal upfront capital. No need to order 50,000 units.',
            image: '/packaging/CUSTOM-BRANDED-A3-GREASEPROOF-SHEET.jpg',
        },
        {
            icon: Award,
            title: 'Premium Brand Perception',
            description: 'Present your business as an established premium brand from your very first customer interaction.',
            image: '/packaging/coffee-cups.png',
        },
        {
            icon: ShieldCheck,
            title: '100% Greaseproof & Safe',
            description: 'Food-grade pouches, wrappers, and bags keep oil contained and customers thoroughly impressed.',
            image: '/packaging/custom-french-fries-sleeves.webp',
        },
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#db532a] mb-2">What We Do</p>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                            End-to-End Custom<br />Food Packaging
                        </h2>
                    </div>
                    <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
                        From design and print to delivery — we handle branded food packaging manufacturing specifically for ambitious food businesses.
                    </p>
                </div>

                {/* Magazine-style 3-column grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {services.map((svc, i) => {
                        const Icon = svc.icon;
                        return (
                            <div
                                key={i}
                                className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-orange-200 hover:shadow-xl transition-all duration-300 flex flex-col"
                            >
                                {/* Image top */}
                                <div className="relative h-52 overflow-hidden bg-gray-100">
                                    <Image
                                        src={svc.image}
                                        alt={svc.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                </div>
                                {/* Content bottom */}
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#db532a] flex items-center justify-center mb-4">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">{svc.title}</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed">{svc.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

// ─── New Products / Catalog Section ──────────────────────────────────────────

function NewProductsSection() {
    const featured = products.slice(0, 6);

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#db532a] mb-1">New Products</p>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                            High Quality Packaging
                        </h2>
                    </div>
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#db532a] hover:text-[#b53e19] transition-colors"
                    >
                        <span>View All Products</span>
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                {/* Product image grid — same style as reference image */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
                    {featured.map((item, i) => (
                        <Link
                            key={item.id}
                            href="/shop"
                            className={`group relative bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 hover:border-orange-200 hover:shadow-lg transition-all ${
                                i === 0 ? 'row-span-2' : ''
                            }`}
                        >
                            <div className={`relative overflow-hidden ${i === 0 ? 'h-80 sm:h-full min-h-[300px]' : 'h-48'} bg-gray-100`}>
                                <Image
                                    src={item.fallbackImage || item.image || '/h.png'}
                                    alt={item.name}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                                {item.variants?.[0]?.isBestSeller && (
                                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#db532a] text-white text-[10px] font-bold flex items-center gap-1 shadow">
                                        <Sparkles className="w-2.5 h-2.5" /> Best Seller
                                    </span>
                                )}
                                <div className="absolute bottom-3 left-3 right-3 text-white">
                                    <p className="text-[10px] font-semibold text-orange-300 uppercase tracking-wider">{item.category}</p>
                                    <h3 className="text-sm font-bold leading-snug line-clamp-2">{item.name}</h3>
                                    {item.variants?.[0]?.pricePerUnit != null && (
                                        <p className="text-xs font-bold text-orange-200 mt-0.5">
                                            From KSh {item.variants[0].pricePerUnit}/pc
                                        </p>
                                    )}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Guided CTA banner */}
                <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-gray-900 via-gray-800 to-[#2b1008] text-white relative overflow-hidden shadow-xl">
                    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
                        <div className="space-y-2 text-center lg:text-left">
                            <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider">
                                Brands that thrive invest in custom packaging
                            </span>
                            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                                Let Us Help Bring Your Vision to Life
                            </h3>
                            <p className="text-gray-300 text-sm max-w-xl">
                                Browse our interactive catalogue, filter by category, select branding options, and get instant pricing with transparent MOQs.
                            </p>
                        </div>
                        <Link
                            href="/shop"
                            className="px-8 py-4 rounded-xl bg-[#db532a] hover:bg-[#c2441f] text-white font-bold text-base shadow-lg transition-all hover:scale-105 flex items-center gap-3 shrink-0"
                        >
                            <ShoppingBag className="w-5 h-5" />
                            <span>Go to Product Catalogue</span>
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ─── Rewards / Partners Strip ─────────────────────────────────────────────────

function PartnerStrip() {
    return (
        <section className="py-10 bg-[#db532a] overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-200 mb-1">Hurricane Rewards</p>
                    <h3 className="text-2xl font-extrabold text-white leading-tight">
                        Direct Partnerships &amp;<br />Custom Packaging Sustain
                    </h3>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                        href="/about"
                        className="px-6 py-3 rounded-xl bg-white text-[#db532a] font-bold text-sm hover:bg-orange-50 transition-all shadow"
                    >
                        About Hurricane
                    </Link>
                    <ContactHurricane view="whatsapp" />
                </div>
            </div>
        </section>
    );
}

// ─── Facilities Section ───────────────────────────────────────────────────────

function FacilitiesSection() {
    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Manufacturing card with image bg */}
                    <div className="relative rounded-3xl overflow-hidden min-h-[220px] group">
                        <Image
                            src="/packaging/EverythingBurger.jpg"
                            alt="Manufacturing facility"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                            sizes="50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
                        <div className="absolute bottom-6 left-6 right-6 text-white">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#db532a] text-white text-xs font-bold mb-3">
                                <Factory className="w-3.5 h-3.5" /> Manufacturing Facility
                            </div>
                            <h4 className="font-bold text-lg">Food Service Excellence</h4>
                            <p className="text-xs text-gray-300 mt-1">
                                Located in <strong className="text-white">Ruiru</strong>. Equipped with modern food-grade printing &amp; pouch cutting machinery.
                            </p>
                        </div>
                    </div>

                    {/* Food Processing card */}
                    <div className="relative rounded-3xl overflow-hidden min-h-[220px] group">
                        <Image
                            src="/packaging/food-boxes.png"
                            alt="Food packaging and agriculture"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                            sizes="50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
                        <div className="absolute bottom-6 left-6 right-6 text-white">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-800 text-white text-xs font-bold mb-3">
                                <Building2 className="w-3.5 h-3.5" /> Head Office
                            </div>
                            <h4 className="font-bold text-lg">Food Processing &amp; Packaging</h4>
                            <p className="text-xs text-gray-300 mt-1">
                                Located in <strong className="text-white">Ruiru Town, Nyongo Plaza</strong>. Open for order consultations and artwork pickups.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

function TestimonialsSection() {
    const clients = [
        {
            name: 'Bella Pizza',
            category: 'Pizza & Wings',
            logo: '/clients/bella-pizza.png',
            darkBg: false,
        },
        {
            name: 'Bowl Restaurant',
            category: 'Bowls & Tumblers',
            logo: '/clients/bowl-restaurant.png',
            darkBg: false,
        },
        {
            name: 'Hashkies',
            category: 'Kitchen & Takeaway',
            logo: '/clients/hashkies.png',
            darkBg: true,
        },
        {
            name: 'Kaya Burgers',
            category: 'Burgers & Fries',
            logo: '/clients/kaya-burgers.png',
            darkBg: false,
        },
        {
            name: 'Knead Artisan',
            category: 'Artisan Bakery & Juice',
            logo: null,
            darkBg: false,
        },
        {
            name: 'Kraft Beverages',
            category: 'Juices & Beverages',
            logo: '/clients/kraft-beverages.png',
            darkBg: true,
        },
        {
            name: 'The Urban Loft',
            category: 'Café & Beyond Food',
            logo: '/clients/the-urban-loft.png',
            darkBg: false,
        },
    ];

    return (
        <section className="py-20 bg-gray-50 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#db532a] mb-2">Proven Track Record</p>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                        Our Experience &amp; Client Portfolio
                    </h2>
                    <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                        Brands partnering with Hurricane Food Packaging to stand out with custom branded packaging.
                    </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                    {clients.map((client, idx) => (
                        <div
                            key={idx}
                            className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg hover:border-orange-200 transition-all flex flex-col group"
                        >
                            <div
                                className={`relative h-44 flex items-center justify-center p-6 ${
                                    client.darkBg ? 'bg-black' : 'bg-white'
                                }`}
                            >
                                {client.logo ? (
                                    <div className="relative w-full h-full">
                                        <Image
                                            src={client.logo}
                                            alt={`${client.name} logo`}
                                            fill
                                            className="object-contain group-hover:scale-105 transition-transform duration-500"
                                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                        />
                                    </div>
                                ) : (
                                    <div className="w-full h-full flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-orange-200 bg-orange-50/60 px-4 text-center group-hover:scale-105 transition-transform duration-500">
                                        <span className="font-humane text-4xl text-[#db532a] leading-none tracking-wide">
                                            KA
                                        </span>
                                        <span className="mt-1 text-xs font-extrabold uppercase tracking-[0.18em] text-gray-900">
                                            Knead Artisan
                                        </span>
                                    </div>
                                )}
                            </div>
                            <div className="p-5 border-t border-gray-100 flex-1 flex flex-col justify-between bg-white">
                                <div>
                                    <h3 className="font-bold text-gray-900 text-base">{client.name}</h3>
                                    <p className="text-xs text-[#db532a] font-semibold mt-0.5">{client.category}</p>
                                </div>
                                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2 text-xs font-medium text-gray-400">
                                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                                    <span>Verified Hurricane Partner</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="space-y-1 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-2">
                        <span className="font-humane text-4xl text-[#db532a]">H</span>
                        <span className="font-bold text-xl tracking-tight">Hurricane Food Packaging</span>
                    </div>
                    <p className="text-xs text-gray-400">
                        Empowering bold brands with progressive, sustainable food branding solutions. Founded 2025.
                    </p>
                </div>
                <div className="flex items-center gap-4">
                    <ContactHurricane view="footer" />
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-gray-800 text-center text-xs text-gray-500">
                © {new Date().getFullYear()} Hurricane Food Packaging. All rights reserved. Ruiru, Kenya.
            </div>
        </footer>
    );
}

// ─── Main Export ──────────────────────────────────────────────────────────────

const HomePage = () => {
    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans">
            <Header />
            <HeroSection />
            <PartnerStrip />
            <ServicesSection />
            <NewProductsSection />
            <FacilitiesSection />
            <TestimonialsSection />
            <Footer />
        </div>
    );
};

export default HomePage;
