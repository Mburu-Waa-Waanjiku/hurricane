'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from './Header';
import ContactHurricane from './ContactHurricane';
import { products, CATEGORIES, getCategoryCounts } from '../data/products';
import {
    ShoppingBag,
    ArrowRight,
    ArrowUpRight,
    ShieldCheck,
    TrendingUp,
    Award,
    CheckCircle2,
    Factory,
    Building2,
} from 'lucide-react';

// ─── Scroll reveal ────────────────────────────────────────────────────────────

function Reveal({ children, delay = 0, className = '' }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.12 }
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`transition-all duration-700 ease-out motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                } ${className}`}
        >
            {children}
        </div>
    );
}

function SectionHeading({ eyebrow, title, text, light = false }) {
    return (
        <Reveal className="mb-12 max-w-2xl">
            <p className={`text-xs font-bold uppercase tracking-[0.2em] mb-2 ${light ? 'text-orange-300' : 'text-[#db532a]'}`}>
                {eyebrow}
            </p>
            <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-gray-900'}`}>
                {title}
            </h2>
            {text && (
                <p className={`mt-4 text-sm leading-relaxed ${light ? 'text-gray-300' : 'text-gray-500'}`}>{text}</p>
            )}
        </Reveal>
    );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

function HeroSection() {
    return (
        <section className="pt-20 bg-white relative overflow-hidden">

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-6">

                {/* ── HERO TITLE CARD: blurred background image + overlaid text ── */}
                <div className="relative rounded-[2.5rem] overflow-hidden min-h-[78vh] flex flex-col justify-end">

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
                    <Reveal className="relative z-10 p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-end justify-between gap-10">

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
                                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#db532a] text-white font-bold text-base shadow-lg shadow-orange-900/40 hover:bg-[#c2441f] transition-all hover:scale-[1.02] active:scale-[0.98]"
                            >
                                <ShoppingBag className="w-5 h-5" />
                                <span>Shop Catalogue</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                href="/about"
                                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/15 backdrop-blur-sm hover:bg-white/25 text-white font-semibold text-base border border-white/30 transition-all"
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
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

// ─── Services Section ─────────────────────────────────────────────────────────

const services = [
    {
        icon: TrendingUp,
        title: 'Zero High-MOQ Barriers',
        description: 'Start custom branding with low risk and minimal upfront capital. No need to order 50,000 units.',
    },
    {
        icon: Award,
        title: 'Premium Brand Perception',
        description: 'Present your business as an established premium brand from your very first customer interaction.',
    },
    {
        icon: ShieldCheck,
        title: '100% Greaseproof & Safe',
        description: 'Food-grade pouches, wrappers, and bags keep oil contained and customers thoroughly impressed.',
    },
];

function ServicesSection() {
    return (
        <section className="px-4 sm:px-6 lg:px-8 py-6">
            <div className="relative max-w-7xl mx-auto rounded-[2.5rem] overflow-hidden bg-gray-900 px-6 py-16 sm:px-12">
                <Image
                    src="/packaging/custom-french-fries-sleeves.webp"
                    alt=""
                    fill
                    className="object-cover"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-black/75" />
                <div className="relative z-10">
                    <SectionHeading
                        light
                        eyebrow="What We Do"
                        title="End-to-End Custom Food Packaging"
                        text="From design and print to delivery — we handle branded food packaging manufacturing specifically for ambitious food businesses."
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {services.map(({ icon: Icon, title, description }, i) => (
                            <Reveal key={title} delay={i * 120} className="h-full">
                                <div className="h-full rounded-[2rem] bg-white/10 backdrop-blur-md border border-white/15 p-7 hover:bg-white/15 transition-colors">
                                    <div className="w-12 h-12 rounded-2xl bg-[#db532a] text-white flex items-center justify-center mb-5">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                                    <p className="text-sm text-gray-300 leading-relaxed">{description}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

// ─── Categories Section ───────────────────────────────────────────────────────

const categoryCards = [
    { key: 'GREASEPROOF', image: '/packaging/bulk-fry-paper.webp', sub: 'Pouches, wrappers & sheets', span: 'lg:col-span-3' },
    { key: 'BOXES', image: '/packaging/burger-boxes.PNG', sub: 'Burger, meal, waffle & cake boxes', span: 'lg:col-span-3' },
    { key: 'BAGS', image: '/packaging/paper-bags.png', sub: 'Branded kraft takeaway bags', span: 'lg:col-span-2' },
    { key: 'CUPS', image: '/packaging/coffee-cups.png', sub: 'Cups, sleeves & carriers', span: 'lg:col-span-2' },
    { key: 'STICKERS', image: '/packaging/labels-stickers.png', sub: 'Cup, bottle & sealing stickers', span: 'sm:col-span-2 lg:col-span-2' },
];

function CategoriesSection() {
    const counts = getCategoryCounts();

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading eyebrow="Our Range" title="Shop by Category" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
                    {categoryCards.map((card, i) => {
                        const name = CATEGORIES[card.key];
                        return (
                            <Reveal key={card.key} delay={(i % 3) * 120} className={card.span}>
                                <Link
                                    href={`/shop?category=${card.key}`}
                                    className="group relative block h-64 rounded-[2rem] overflow-hidden bg-gray-100"
                                >
                                    <Image
                                        src={card.image}
                                        alt={name}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                                        sizes="(max-width: 640px) 100vw, 50vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                                    <span className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/90 text-gray-900 flex items-center justify-center group-hover:bg-[#db532a] group-hover:text-white transition-colors">
                                        <ArrowUpRight className="w-5 h-5" />
                                    </span>
                                    <div className="absolute bottom-5 left-6 right-6 text-white">
                                        <p className="text-[11px] font-bold uppercase tracking-wider text-orange-300">
                                            {counts[name] || 0} products
                                        </p>
                                        <h3 className="text-xl font-extrabold">{name}</h3>
                                        <p className="text-xs text-gray-300">{card.sub}</p>
                                    </div>
                                </Link>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

// ─── Sample Products Section ──────────────────────────────────────────────────

// Hand-picked, one per category. Swap IDs to change what is shown.
const SAMPLE_IDS = [
    'prod_a3_sheets',
    'prod_branded_burger_box_tiered',
    'prod_kraft_medium_bag',
    'prod_single_coffee_cup_handle',
];

// Lowest unit price across all variants and volume tiers
function getStartingPrice(product) {
    const prices = product.variants
        .flatMap((v) => [v.pricePerUnit, ...(v.tierPricing || []).map((t) => t.pricePerUnit)])
        .filter((price) => price != null);
    return prices.length ? Math.min(...prices) : null;
}

function SampleProductsSection() {
    const samples = SAMPLE_IDS.map((id) => products.find((p) => p.id === id)).filter(Boolean);

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading eyebrow="A Few Favourites" title="Sample Products" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {samples.map((item, i) => {
                        const price = getStartingPrice(item);
                        return (
                            <Reveal key={item.id} delay={i * 100} className="h-full">
                                <Link
                                    href="/shop"
                                    className="group flex h-full flex-col rounded-[2rem] bg-white p-3 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                >
                                    <div className="relative aspect-square rounded-3xl overflow-hidden bg-gray-100">
                                        <Image
                                            src={item.fallbackImage || item.image}
                                            alt={item.name}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                        />
                                    </div>
                                    <div className="px-3 pt-4 pb-2">
                                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#db532a]">{item.category}</p>
                                        <h3 className="mt-1 text-sm font-bold text-gray-900 leading-snug">{item.name}</h3>
                                        {price != null && (
                                            <p className="mt-2 text-xs text-gray-500">
                                                From <span className="font-bold text-gray-900">KSh {price}</span>/pc
                                            </p>
                                        )}
                                    </div>
                                </Link>
                            </Reveal>
                        );
                    })}
                </div>

                <Reveal className="mt-10 flex justify-center">
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gray-900 text-white font-bold hover:bg-[#db532a] transition-colors"
                    >
                        <ShoppingBag className="w-5 h-5" />
                        View Full Catalogue
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </Reveal>
            </div>
        </section>
    );
}

// ─── Rewards / Partners Strip ─────────────────────────────────────────────────

function PartnerStrip() {
    return (
        <section className="px-4 sm:px-6 lg:px-8 py-6">
            <Reveal className="relative max-w-7xl mx-auto rounded-[2.5rem] overflow-hidden bg-[#db532a] px-8 py-10">
                <Image src="/packaging/custom-burger-paper-sheets.webp" alt="" fill className="object-cover" sizes="100vw" />
                <div className="absolute inset-0 bg-[#db532a]/90" />
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-200 mb-1">Hurricane Rewards</p>
                        <h3 className="text-2xl font-extrabold text-white leading-tight">
                            Direct Partnerships &amp;<br />Custom Packaging Sustain
                        </h3>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            href="/about"
                            className="px-6 py-3 rounded-full bg-white text-[#db532a] font-bold text-sm hover:bg-orange-50 transition-all shadow"
                        >
                            About Hurricane
                        </Link>
                        <ContactHurricane view="whatsapp" />
                    </div>
                </div>
            </Reveal>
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
                    <Reveal>
                        <div className="relative rounded-[2rem] overflow-hidden min-h-[300px] group">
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
                    </Reveal>

                    {/* Food Processing card */}
                    <Reveal delay={150}>
                        <div className="relative rounded-[2rem] overflow-hidden min-h-[300px] group">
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
                    </Reveal>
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
                <Reveal className="text-center max-w-2xl mx-auto mb-12">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#db532a] mb-2">Proven Track Record</p>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                        Our Experience &amp; Client Portfolio
                    </h2>
                    <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                        Brands partnering with Hurricane Food Packaging to stand out with custom branded packaging.
                    </p>
                </Reveal>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                    {clients.map((client, idx) => (
                        <Reveal key={client.name} delay={(idx % 4) * 90} className="h-full">
                            <div
                                className="h-full bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg hover:border-orange-200 transition-all flex flex-col group"
                            >
                                <div
                                    className={`relative h-44 flex items-center justify-center p-6 ${client.darkBg ? 'bg-black' : 'bg-white'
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
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
    return (
        <footer className="bg-gray-900 text-white rounded-t-[2.5rem] py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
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
            <CategoriesSection />
            <SampleProductsSection />
            <ServicesSection />
            <FacilitiesSection />
            <TestimonialsSection />
            <PartnerStrip />
            <Footer />
        </div>
    );
};

export default HomePage;