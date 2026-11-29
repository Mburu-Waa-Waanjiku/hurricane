'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from './Header';
import ContactHurricane from './ContactHurricane';
import { companyData } from '../data/companyData';
import {
    Target,
    Compass,
    Building2,
    Factory,
    Users,
    Award,
    Sparkles,
    ShoppingBag,
    ArrowRight,
    ShieldCheck,
    CheckCircle2
} from 'lucide-react';

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 text-gray-900 font-sans">
            {/* Global Header */}
            <Header />

            {/* Hero Banner */}
            <section className="pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/80 border border-orange-200 text-[#db532a] text-xs font-bold uppercase tracking-wider">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>About Hurricane Food Packaging • Founded 2025</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
                        Empowering Bold Brands Through <span className="text-[#db532a]">Accessible</span> Packaging
                    </h1>

                    <p className="text-base sm:text-lg text-gray-600 font-normal leading-relaxed">
                        Removing the barrier between established and upcoming food brands by providing high-quality custom packaging with low MOQs and zero upfront hassle.
                    </p>
                </div>
            </section>

            {/* Main Profile Story Section */}
            <section className="py-12 bg-white border-y border-gray-100">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-gradient-to-br from-orange-50/50 via-white to-orange-50/30 rounded-3xl p-8 sm:p-12 border border-orange-100 shadow-sm space-y-6">
                        <div className="flex items-center gap-3 text-[#db532a]">
                            <Award className="w-8 h-8" />
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                                Company Profile
                            </h2>
                        </div>

                        <div className="prose prose-orange max-w-none text-gray-700 leading-relaxed text-base sm:text-lg space-y-4 font-normal">
                            <p className="bg-white p-6 rounded-2xl border border-orange-200/60 shadow-sm italic font-medium text-gray-900">
                                &ldquo;{companyData.profile}&rdquo;
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Mission Card */}
                    <div className="p-8 rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all space-y-4">
                        <div className="w-14 h-14 rounded-2xl bg-orange-100 text-[#db532a] flex items-center justify-center">
                            <Target className="w-7 h-7" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
                        <p className="text-base text-gray-700 leading-relaxed font-medium bg-orange-50/50 p-4 rounded-xl border border-orange-100">
                            &ldquo;{companyData.mission}&rdquo;
                        </p>
                    </div>

                    {/* Vision Card */}
                    <div className="p-8 rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all space-y-4">
                        <div className="w-14 h-14 rounded-2xl bg-orange-100 text-[#db532a] flex items-center justify-center">
                            <Compass className="w-7 h-7" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
                        <p className="text-base text-gray-700 leading-relaxed font-medium bg-orange-50/50 p-4 rounded-xl border border-orange-100">
                            &ldquo;{companyData.vision}&rdquo;
                        </p>
                    </div>
                </div>
            </section>

            {/* Target Customers & Rationale */}
            <section className="py-16 bg-gray-50 border-y border-gray-200/80">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <div className="text-xs font-bold text-[#db532a] uppercase tracking-wider mb-1">
                            Who We Serve &amp; Why
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                            Our Target Customers &amp; Strategy
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                        <div className="space-y-6">
                            <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-200 shadow-sm">
                                <div className="p-3 rounded-xl bg-orange-100 text-[#db532a] shrink-0">
                                    <Users className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-lg">Who Our Customers Are</h4>
                                    <p className="text-sm text-gray-600 mt-1">
                                        We serve <strong className="text-gray-900">{companyData.targetCustomers}</strong> across Kenya who want to present a premium brand image to their customers.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-200 shadow-sm">
                                <div className="p-3 rounded-xl bg-orange-100 text-[#db532a] shrink-0">
                                    <ShieldCheck className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-lg">Why We Built This Model</h4>
                                    <p className="text-sm text-gray-600 mt-1">
                                        {companyData.targetReason} By eliminating huge initial MOQs, food brands can utilize every takeaway bag and pouch as a powerful free marketing tool.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Feature Checklist Card */}
                        <div className="p-8 rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 text-white space-y-4 shadow-xl">
                            <h3 className="text-xl font-bold text-white">Why Partner with Hurricane Food Packaging?</h3>
                            <ul className="space-y-3 text-sm text-gray-300">
                                <li className="flex items-center gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-orange-400 shrink-0" />
                                    <span>Founded in 2025 with modern food packaging standards</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-orange-400 shrink-0" />
                                    <span>Ultra-competitive prices starting from 2.5 KSh per piece</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-orange-400 shrink-0" />
                                    <span>Custom Branded, Plain, &amp; Stock Branded options available</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-orange-400 shrink-0" />
                                    <span>High quality greaseproof paper, non-toxic food safe inks</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Locations Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-10">
                    <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                        Our Physical Locations
                    </h2>
                    <p className="mt-2 text-base text-gray-600">
                        Visit us or arrange order dispatch from our Ruiru facilities.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Manufacturing Facility */}
                    <div className="p-8 rounded-3xl bg-white border border-gray-200 shadow-sm flex flex-col justify-between">
                        <div className="space-y-4">
                            <div className="w-12 h-12 rounded-2xl bg-orange-100 text-[#db532a] flex items-center justify-center">
                                <Factory className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900">Manufacturing Facility</h3>
                            <p className="text-base text-gray-700 font-semibold">Ruiru, Kenya</p>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                State-of-the-art production site for greaseproof pouch making, wrapper sheeting, and high-speed precision brand printing.
                            </p>
                        </div>
                    </div>

                    {/* Head Office */}
                    <div className="p-8 rounded-3xl bg-white border border-gray-200 shadow-sm flex flex-col justify-between">
                        <div className="space-y-4">
                            <div className="w-12 h-12 rounded-2xl bg-orange-100 text-[#db532a] flex items-center justify-center">
                                <Building2 className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900">Head Office</h3>
                            <p className="text-base text-gray-700 font-semibold">Ruiru Town, Nyongo Plaza</p>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Our central administrative hub for customer service, artwork design approvals, sample viewing, and client consultations.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Guided Funnel CTA to Shop */}
            <section className="py-16 bg-gradient-to-r from-[#db532a] to-[#c2441f] text-white">
                <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
                    <h2 className="text-3xl sm:text-4xl font-extrabold">
                        Ready to Build Your Brand Visibility Today?
                    </h2>
                    <p className="text-base sm:text-lg text-orange-100 max-w-2xl mx-auto">
                        Browse our full products catalogue, choose from 1/2kg pouches, burger pouches, greaseproof wrappers, or takeaway bags, and get an instant quote!
                    </p>
                    <div className="pt-2 flex justify-center">
                        <Link
                            href="/shop"
                            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-white text-[#db532a] hover:bg-orange-50 font-bold text-base shadow-xl transition-all hover:scale-105"
                        >
                            <ShoppingBag className="w-5 h-5" />
                            <span>Explore Products &amp; MOQs Catalogue</span>
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="space-y-1 text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start gap-2">
                            <span className="font-humane text-4xl text-[#db532a]">H</span>
                            <span className="font-bold text-xl tracking-tight">Hurricane Food Packaging</span>
                        </div>
                        <p className="text-xs text-gray-400">
                            Nyongo Plaza, Ruiru Town | Factory: Ruiru
                        </p>
                    </div>
                    <ContactHurricane view="footer" />
                </div>
            </footer>
        </div>
    );
}
