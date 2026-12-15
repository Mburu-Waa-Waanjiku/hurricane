// Comprehensive Product Catalogue for Hurricane Food Packaging

export const CATEGORIES = {
    ALL: 'All Products',
    GREASEPROOF: 'Greaseproof Products',
    BAGS: 'Food Takeaway Bags',
    STICKERS: 'Stickers & Labels',
    BOXES: 'Food Boxes',
    CUPS: 'Cups & Sleeves',
};

export const products = [
    // =========================================================
    // GREASEPROOF PRODUCTS
    // =========================================================
    // {
    //     id: 'prod_half_kg_pouches',
    //     name: '1/2 kg Greaseproof Pouches (6x8 inches)',
    //     category: CATEGORIES.GREASEPROOF,
    //     size: '6 x 8 inches',
    //     capacity: '1/2 kg',
    //     image: '/shop/half_kg_pouch.jpg',
    //     fallbackImage: '/packaging/bulk-fry-paper.webp',
    //     description: 'High quality food-grade 1/2 kg greaseproof pouches measuring 6x8 inches. Perfect for chips, fried snacks, pastries, and takeaway treats. Keeps oil contained while presenting your food cleanly.',
    //     variants: [
    //         {
    //             type: 'Custom Branded',
    //             pricePerUnit: 5.0,
    //             moqText: '1 bundle of 1,200 pouches',
    //             moqUnits: 1200,
    //             unitType: 'pouches',
    //             bundlePrice: 6000,
    //             badge: 'Best Value for Brands',
    //             isBestSeller: true
    //         },
    //         {
    //             type: 'Plain',
    //             pricePerUnit: 2.5,
    //             moqText: 'Pack of 200 pieces',
    //             moqUnits: 200,
    //             unitType: 'pieces',
    //             bundlePrice: 500,
    //             badge: 'Lowest Upfront Cost'
    //         },
    //         {
    //             type: 'Normal Branded',
    //             pricePerUnit: 4.3,
    //             moqText: 'Pack of 200 pieces',
    //             moqUnits: 200,
    //             unitType: 'pieces',
    //             bundlePrice: 860,
    //             badge: 'Standard Printed'
    //         }
    //     ],
    //     features: [
    //         'Oil & grease resistant lining',
    //         'Food-safe certified paper',
    //         'Heat-retaining breathable structure',
    //         'Custom full-surface logo printing available'
    //     ]
    // },
    // {
    //     id: 'prod_burger_pouches',
    //     name: 'Burger Pouches',
    //     category: CATEGORIES.GREASEPROOF,
    //     size: 'Standard Burger Size',
    //     image: '/packaging/custom-burger-paper-sheets.webp',
    //     fallbackImage: '/packaging/custom-burger-paper-sheets.webp',
    //     description: 'Ergonomic burger pouches designed to hold juicy burgers, sandwiches, and wraps without leaking sauce or grease onto customer hands. Ideal for street food stalls and gourmet burger joints.',
    //     variants: [
    //         {
    //             type: 'Custom Branded',
    //             pricePerUnit: 8.0,
    //             moqText: '1 bundle of 900 pieces',
    //             moqUnits: 900,
    //             unitType: 'pieces',
    //             bundlePrice: 7200,
    //             badge: 'Custom Logo Print',
    //             isBestSeller: true
    //         },
    //         {
    //             type: 'Plain',
    //             pricePerUnit: 6.5,
    //             moqText: 'Pack of 200 pieces',
    //             moqUnits: 200,
    //             unitType: 'pieces',
    //             bundlePrice: 1300,
    //             badge: 'Plain Unprinted'
    //         },
    //         {
    //             type: 'Normal Branded',
    //             pricePerUnit: 7.2,
    //             moqText: 'Pack of 200 pieces',
    //             moqUnits: 200,
    //             unitType: 'pieces',
    //             bundlePrice: 1440,
    //             badge: 'Stock Pattern Print'
    //         }
    //     ],
    //     features: [
    //         'Leak-proof bottom seal',
    //         'Easy-hold cutout for dining on the go',
    //         'Heavy-duty greaseproof layer',
    //         'Eco-friendly compostable paper'
    //     ]
    // },
    {
        id: 'prod_a4_wrappers',
        name: 'A4 Sized Greaseproof Wrappers',
        category: CATEGORIES.GREASEPROOF,
        size: 'A4 Size (8.3 x 11.7 inches)',
        image: '/packaging/A4-Size-Greaseproof-Paper-sandwich-paper.webp',
        fallbackImage: '/packaging/A4-Size-Greaseproof-Paper-sandwich-paper.webp',
        description: 'Versatile A4 greaseproof wrapper sheets for wrapping sandwiches, burgers, fried chicken pieces, or lining serving baskets and trays. Offers tier volume discounts for custom branding!',
        variants: [
            {
                type: 'Custom Branded',
                pricePerUnit: 5.0,
                tierPricing: [
                    { minBundles: 1, maxBundles: 1, pricePerUnit: 5.0, bundleSize: 1100, bundlePrice: 5500, label: '1 Bundle (1100 pcs)' },
                    { minBundles: 2, maxBundles: 2, pricePerUnit: 4.5, bundleSize: 1100, bundlePrice: 4950, label: '2 Bundles' },
                    { minBundles: 3, maxBundles: 99, pricePerUnit: 4.0, bundleSize: 1100, bundlePrice: 4400, label: '3+ Bundles' }
                ],
                moqText: '1 bundle of 1,100 pieces (Volume Discounts Available)',
                moqUnits: 1100,
                unitType: 'pieces',
                bundlePrice: 5500,
                badge: 'Tiered Volume Discount',
                isBestSeller: true
            },
            {
                type: 'Plain',
                pricePerUnit: 2.8,
                moqText: 'Bundle of 200 pieces',
                moqUnits: 200,
                unitType: 'pieces',
                bundlePrice: 560,
                badge: 'Plain White/Kraft'
            },
            {
                type: 'Normal Branded',
                pricePerUnit: 4.0,
                moqText: 'Bundle of 200 pieces',
                moqUnits: 200,
                unitType: 'pieces',
                bundlePrice: 800,
                badge: 'Standard Branded'
            }
        ],
        features: [
            'Multi-purpose tray liner & wrapper',
            'Volume tier pricing for custom printing',
            '100% food-grade non-stick surface',
            'High opacity crisp finish'
        ]
    },
    {
        id: 'prod_a3_sheets',
        name: 'A3 Sized Greaseproof Sheets',
        category: CATEGORIES.GREASEPROOF,
        size: 'A3 Size (11.7 x 16.5 inches)',
        image: '/packaging/CUSTOM-BRANDED-A3-GREASEPROOF-SHEET.jpg',
        fallbackImage: '/packaging/CUSTOM-BRANDED-A3-GREASEPROOF-SHEET.jpg',
        description: 'Large format A3 greaseproof wrapping sheets. Ideal for wrapping large platters, pizzas, multi-item combos, or serving as full table placemats for food presentation.',
        variants: [
            {
                type: 'Custom Branded',
                pricePerUnit: 10.0,
                tierPricing: [
                    { minBundles: 1, maxBundles: 1, pricePerUnit: 10.0, bundleSize: 550, bundlePrice: 5500, label: '1 Bundle (550 pcs)' },
                    { minBundles: 2, maxBundles: 2, pricePerUnit: 9.0, bundleSize: 550, bundlePrice: 4950, label: '2 Bundles' },
                    { minBundles: 3, maxBundles: 99, pricePerUnit: 8.0, bundleSize: 550, bundlePrice: 4400, label: '3+ Bundles' }
                ],
                moqText: '1 bundle of 550 pieces (Volume Discounts Available)',
                moqUnits: 550,
                unitType: 'pieces',
                bundlePrice: 5500,
                badge: 'Tiered Volume Discount',
                isBestSeller: true
            },
            {
                type: 'Plain',
                pricePerUnit: 5.6,
                moqText: 'Bundle of 200 pieces',
                moqUnits: 200,
                unitType: 'pieces',
                bundlePrice: 1120,
                badge: 'Plain Sheet'
            },
            {
                type: 'Normal Branded',
                pricePerUnit: 8.0,
                moqText: 'Bundle of 200 pieces',
                moqUnits: 200,
                unitType: 'pieces',
                bundlePrice: 1600,
                badge: 'Standard Branded'
            }
        ],
        features: [
            'Large surface area for maximal brand exposure',
            'Heavyweight grease barrier paper',
            'Ideal for platter wrapping & basket lining',
            'Custom step-and-repeat logo layout'
        ]
    },

    // =========================================================
    // FOOD TAKEAWAY BAGS
    // =========================================================
    {
        id: 'prod_kraft_medium_bag',
        name: 'Branded Kraft Takeaway Bag – Medium',
        category: CATEGORIES.BAGS,
        size: 'Medium Size',
        image: '/shop/1778166073432.png',
        fallbackImage: '/shop/1778166073432.png',
        description: 'Eco-friendly branded kraft paper takeaway bag ideal for medium food orders, snacks, pastries, and single-serving meals. Printed with your brand for powerful street visibility.',
        variants: [
            {
                type: 'Branded',
                pricePerUnit: 35.0,
                moqText: 'MOQ 500 bags',
                moqUnits: 500,
                unitType: 'bags',
                bundlePrice: 17500,
                badge: 'Custom Branded',
                isBestSeller: true
            }
        ],
        features: [
            'Custom full-colour logo print',
            'Strong 100gsm kraft paper',
            'MOQ 500 bags minimum order',
            'Perfect for snacks, pastries & small orders'
        ]
    },
    {
        id: 'prod_kraft_medium2_bag',
        name: 'Branded Kraft Takeaway Bag – Medium (Portrait)',
        category: CATEGORIES.BAGS,
        size: 'Medium Size',
        image: '/shop/1778165708008.png',
        fallbackImage: '/shop/1778165708008.png',
        description: 'Eco-friendly branded kraft paper takeaway bag ideal for small food orders, snacks, pastries, and single-serving meals. Printed with your brand for powerful street visibility.',
        variants: [
            {
                type: 'Branded',
                pricePerUnit: 35.0,
                moqText: 'MOQ 500 bags',
                moqUnits: 500,
                unitType: 'bags',
                bundlePrice: 17500,
                badge: 'Custom Branded',
                isBestSeller: true
            }
        ],
        features: [
            'Custom full-colour logo print',
            'Strong 100gsm kraft paper',
            'MOQ 500 bags minimum order',
            'Perfect for snacks, pastries & small orders'
        ]
    },
    {
        id: 'prod_kraft_custom_bag',
        name: 'Branded Kraft Takeaway Bag – Custom (Custom Quote)',
        category: CATEGORIES.BAGS,
        size: 'Custom Size – Custom Dimensions',
        image: '/packaging/paper-bags.png',
        fallbackImage: '/shop/1778166073432.png',
        description: 'Heavy-duty large branded kraft takeaway bags for full meal combos, multi-item orders, or catering boxes. Pricing depends on your specific size requirements — reach out for a custom quote.',
        quoteOnly: true,
        variants: [
            {
                type: 'Branded',
                pricePerUnit: null,
                moqText: 'Contact us for your specific size & quantity',
                moqUnits: null,
                unitType: 'bags',
                bundlePrice: null,
                badge: 'Quote Required'
            }
        ],
        features: [
            'Custom dimensions tailored to your menu',
            'Branded full-colour print on both sides',
            'Heavy-duty reinforced handles',
            'Contact us for pricing based on size'
        ]
    },

    // =========================================================
    // STICKERS & LABELS
    // =========================================================
    {
        id: 'prod_cup_stickers',
        name: 'Custom Branded Juice / Soft Drink Cup Stickers',
        category: CATEGORIES.STICKERS,
        size: 'Circle or Square 5×5cm | Custom Size/Shape',
        fallbackImage: '/packaging/clear-cup-branding.PNG',
        description: 'High-quality custom branded stickers for clear juice cups and soft drink cups. Available in circle (5×5cm), square (5×5cm), or fully custom shapes and sizes. Perfect low-cost branding for cold beverages.',
        variants: [
            {
                type: 'Circle 5×5cm',
                pricePerUnit: 3.0,
                moqText: 'MOQ 500 stickers',
                moqUnits: 500,
                unitType: 'stickers',
                bundlePrice: 1500,
                badge: 'Circle Cut',
                isBestSeller: true
            },
            {
                type: 'Square 5×5cm',
                pricePerUnit: 3.0,
                moqText: 'MOQ 500 stickers',
                moqUnits: 500,
                unitType: 'stickers',
                bundlePrice: 1500,
                badge: 'Square Cut'
            },
            {
                type: 'Custom Shape',
                pricePerUnit: null,
                moqText: 'Send us your shape & size for a quote',
                moqUnits: null,
                unitType: 'stickers',
                bundlePrice: null,
                badge: 'Quote Required'
            }
        ],
        features: [
            'Vibrant full-colour printing',
            'Waterproof adhesive — sweat & condensation resistant',
            'MOQ 500 for standard 5×5cm sizes',
            'Custom shapes available on inquiry'
        ]
    },
    {
        id: 'prod_bottle_stickers',
        name: 'Branded Plastic Bottle Drink Stickers',
        category: CATEGORIES.STICKERS,
        size: 'Varies by bottle size — 3 to 8 KSh per sticker',
        fallbackImage: '/shop/branded-bottle.jpg',
        description: 'Custom branded wrap-around labels for branded plastic drink bottles. Pricing ranges from KSh 3 to KSh 8 per sticker depending on bottle size and label dimensions. MOQ 500 stickers per design.',
        variants: [
            {
                type: 'Branded Label',
                pricePerUnit: null,
                moqText: 'MOQ 500 stickers — price depends on bottle size (KSh 3–8/sticker)',
                moqUnits: 500,
                unitType: 'stickers',
                bundlePrice: null,
                badge: 'KSh 3–8 / sticker',
                isBestSeller: true
            }
        ],
        quoteOnly: true,
        features: [
            'Price range: KSh 3–8 per sticker depending on bottle size',
            'MOQ 500 stickers per design',
            'Waterproof, scratch-resistant print',
            'Full wrap or partial label options — send your bottle size for a quote'
        ]
    },
    {
        id: 'prod_seal_stickers',
        name: 'Food Bag Sealing Stickers',
        category: CATEGORIES.STICKERS,
        size: '5 \u00d7 8 cm',
        fallbackImage: '/packaging/labels-stickers.png',
        description: 'Custom branded rectangular sealing stickers sized 5×8cm — perfect for sealing takeaway bags, wrapping greaseproof pouches, or closing food boxes. Keeps food secure while reinforcing your brand at every handoff.',
        variants: [
            {
                type: 'Branded',
                pricePerUnit: 3.5,
                moqText: 'MOQ 1,000 stickers',
                moqUnits: 1000,
                unitType: 'stickers',
                bundlePrice: 3500,
                badge: 'Custom Branded',
                isBestSeller: true
            }
        ],
        features: [
            'KSh 3.5 per sticker — MOQ 1,000 pieces',
            '5×8cm rectangular \u2014 ideal bag & box seal size',
            'Strong tamper-evident adhesive',
            'Full-colour logo & brand name print'
        ]
    },

    // =========================================================
    // FOOD BOXES
    // =========================================================
    {
        id: 'prod_branded_burger_box_tiered',
        name: 'Custom Printed Clamshell Burger Box',
        category: CATEGORIES.BOXES,
        size: 'Standard Clamshell Burger Box',
        image: '/shop/branded-burger-box-new.jpg',
        fallbackImage: '/shop/branded-burger-box-new.jpg',
        description: 'Full-colour custom printed clamshell burger box designed for gourmet burgers and sliders. Grease-resistant interior with high-impact exterior branding.',
        variants: [
            {
                type: 'Custom Branded',
                pricePerUnit: 48.0,
                moqText: 'MOQ 280 pieces',
                moqUnits: 280,
                unitType: 'boxes',
                bundlePrice: 13440,
                badge: 'Volume Pricing',
                isBestSeller: true,
                tierPricing: [
                    { label: '280 pcs (MOQ)', minBundles: 1, maxBundles: 1, pricePerUnit: 48, totalPrice: 13440 },
                    { label: '560 pcs', minBundles: 2, maxBundles: 2, pricePerUnit: 43, totalPrice: 24080 },
                    { label: '840 pcs', minBundles: 3, maxBundles: 99, pricePerUnit: 41, totalPrice: 34440 }
                ]
            }
        ],
        features: [
            '280 pcs (MOQ): KSh 48 per box',
            '560 pcs: KSh 43 per box',
            '840 pcs: KSh 41 per box',
            'Full-colour custom print with food-grade board'
        ]
    },
    {
        id: 'prod_custom_takeaway_food_box',
        name: 'Custom Branded Takeaway Food Box',
        category: CATEGORIES.BOXES,
        size: 'Standard Takeaway Meal Box',
        image: '/shop/custom-food-box.webp',
        fallbackImage: '/shop/custom-food-box.webp',
        description: 'Sturdy food-grade takeaway meal box with full-colour custom lid printing. Ideal for salads, rice bowls, chicken meals, and platters. Volume pricing from KSh 49/pc.',
        variants: [
            {
                type: 'Custom Branded',
                pricePerUnit: 58.0,
                moqText: 'MOQ 350 pieces',
                moqUnits: 350,
                unitType: 'boxes',
                bundlePrice: 20300,
                badge: 'Volume Pricing',
                isBestSeller: true,
                tierPricing: [
                    { label: '350 pcs (MOQ)', minBundles: 1, maxBundles: 1, pricePerUnit: 58, totalPrice: 20300 },
                    { label: '525 pcs', minBundles: 2, maxBundles: 2, pricePerUnit: 53, totalPrice: 27825 },
                    { label: '1,050 pcs', minBundles: 3, maxBundles: 99, pricePerUnit: 49, totalPrice: 51450 }
                ]
            }
        ],
        features: [
            '350 pcs (MOQ): KSh 58 per box',
            '525 pcs: KSh 53 per box',
            '1,050 pcs: KSh 49 per box',
            'Food-grade paperboard with full-colour lid branding'
        ]
    },
    {
        id: 'prod_waffle_stick_boxes',
        name: 'Custom Branded Waffle Stick Boxes',
        category: CATEGORIES.BOXES,
        size: 'Waffle-on-a-Stick Sliding Drawer Box',
        image: '/shop/waffle-stick-box.jpg',
        fallbackImage: '/shop/waffle-stick-box.jpg',
        description: 'Custom printed sliding drawer boxes designed for waffle sticks and loaded waffles on a stick. Features a convenient stick-slot cutout and full-colour branding.',
        variants: [
            {
                type: 'Custom Branded',
                pricePerUnit: 25.0,
                moqText: 'MOQ 500 pieces',
                moqUnits: 500,
                unitType: 'boxes',
                bundlePrice: 12500,
                badge: 'Custom Branded',
                isBestSeller: true
            }
        ],
        features: [
            'KSh 25 per box — MOQ 500 pieces',
            'Sliding tray & sleeve with built-in stick slot',
            'Full-colour custom logo & artwork print',
            'Food-grade paperboard — ideal for desserts & takeaways'
        ]
    },
    {
        id: 'prod_cake_boxes',
        name: 'Small Branded Cake Boxes',
        category: CATEGORIES.BOXES,
        size: 'Small Cake Box',
        fallbackImage: '/shop/He75ef675fdb846e59cc096fbbe449eefY.jpg',
        description: 'Custom branded small cake boxes ideal for individual slice portions, cupcakes, brownies, and pastries. Clean, premium presentation that turns every takeaway order into brand marketing.',
        variants: [
            {
                type: 'Branded',
                pricePerUnit: 45.0,
                moqText: 'Contact us for MOQ details',
                moqUnits: null,
                unitType: 'boxes',
                bundlePrice: null,
                badge: 'Custom Branded',
                isBestSeller: true
            }
        ],
        features: [
            'KSh 45 per box — custom branded',
            'Perfect for cupcakes, slices & individual pastries',
            'Food-grade rigid kraft board',
            'Clean window-cut presentation option available'
        ]
    },
    {
        id: 'prod_custom_boxes',
        name: 'Custom Designed Food Boxes',
        category: CATEGORIES.BOXES,
        size: 'Fully Custom — Any Shape & Dimension',
        fallbackImage: '/shop/Screenshot_2026-05-07-15-26-44-19_50ef9f5a0f3fc24b6f0ffc8843167fe4.jpg',
        description: 'Bespoke food boxes designed entirely to your specifications — any shape, dimension, structure, and full custom branding. Price depends on dimensions, design complexity, and quantity. Send us your specs for a tailored quote.',
        quoteOnly: true,
        variants: [
            {
                type: 'Custom Design',
                pricePerUnit: null,
                moqText: 'Send your specs & dimensions for a custom quote',
                moqUnits: null,
                unitType: 'boxes',
                bundlePrice: null,
                badge: 'Quote Required'
            }
        ],
        features: [
            'Any size, shape, or structure — fully bespoke',
            'Full custom branding & colour print',
            'Food-grade materials \u2014 grease-resistant options available',
            'Contact us with your box dimensions & design brief'
        ]
    },

    // =========================================================
    // CUPS & SLEEVES (cups, sleeves, carriers)
    // =========================================================
    {
        id: 'prod_double_wall_cups',
        name: 'Double Wall Coffee Cups',
        category: CATEGORIES.CUPS,
        size: 'Standard double wall hot cup',
        fallbackImage: '/shop/Double-Wall-Paper-Coffee-Cup-2.png',
        description: 'Premium double wall insulated paper cups — no sleeve required. Exceptional heat retention and no external condensation. Volume pricing available: KSh 22 per piece at 1,000 cups, dropping to KSh 18 at 3,000 cups and above.',
        variants: [
            {
                type: 'Double Wall',
                pricePerUnit: 22.0,
                moqText: 'MOQ 1,000 cups',
                moqUnits: 1000,
                unitType: 'cups',
                bundlePrice: null,
                badge: 'Volume Pricing',
                isBestSeller: true,
                tierPricing: [
                    { label: '1,000 cups', minBundles: 1, maxBundles: 2, pricePerUnit: 22, bundlePrice: 22000 },
                    { label: '3,000+ cups', minBundles: 3, maxBundles: 999, pricePerUnit: 18, bundlePrice: 54000 }
                ]
            }
        ],
        features: [
            'KSh 22/cup at 1,000 pieces',
            'KSh 18/cup at 3,000 pieces and above',
            'No sleeve needed — built-in double wall insulation',
            'Food-grade paperboard — safe for hot and cold beverages'
        ]
    },
    {
        id: 'prod_cup_sleeves',
        name: 'Branded Cup Sleeves',
        category: CATEGORIES.CUPS,
        size: 'Fits standard plastic cups & coffee cups',
        fallbackImage: '/shop/coffee_cup_sleeve.png',
        description: 'Custom branded kraft cup sleeves for hot coffee cups and cold plastic cups. Turns every drink order into a walking brand advertisement. Full-colour logo printing on premium kraft sleeves.',
        variants: [
            {
                type: 'Branded',
                pricePerUnit: 6.0,
                moqText: 'Contact us for MOQ details',
                moqUnits: null,
                unitType: 'sleeves',
                bundlePrice: null,
                badge: 'Custom Branded',
                isBestSeller: true
            }
        ],
        features: [
            'KSh 6 per sleeve — custom branded',
            'Fits both plastic cold cups & hot coffee cups',
            'Full-colour logo & brand name print',
            'Insulated grip — keeps hands comfortable'
        ]
    },
    {
        id: 'prod_single_coffee_cup_handle',
        name: 'Single Coffee Cup Carrier Handle',
        category: CATEGORIES.CUPS,
        size: 'Fits 1 Standard Coffee / Beverage Cup',
        image: '/shop/single-coffee-cup-handle.jpg',
        fallbackImage: '/shop/single-coffee-cup-handle.jpg',
        description: 'Sleek custom branded single-cup carry handle for takeaway coffee and cold drinks. Easy-grip die-cut handle turns every single drink order into mobile brand advertising.',
        variants: [
            {
                type: 'Custom Branded',
                pricePerUnit: 23.0,
                moqText: 'MOQ 700 pieces',
                moqUnits: 700,
                unitType: 'handles',
                bundlePrice: 16100,
                badge: 'Custom Branded',
                isBestSeller: true
            }
        ],
        features: [
            'KSh 23 per piece — MOQ 700 pieces',
            'Ergonomic die-cut carry handle',
            'Full-colour custom brand printing',
            'Also available in 1 & 2 cup handle combos'
        ]
    },
    {
        id: 'prod_double_coffee_cup_handle',
        name: '2 Coffee Cups Carrier Handle',
        category: CATEGORIES.CUPS,
        size: 'Fits 2 Cups | Available in 1 & 2 Cup Combo',
        image: '/shop/double-coffee-cup-handle.jpg',
        fallbackImage: '/shop/double-coffee-cup-handle.jpg',
        description: 'Custom branded 2-cup coffee carrier handle with spill-safe cup cutouts. Order standalone 2-cup handles (from KSh 29/pc) or choose the 1 & 2 Cup Handles Combo.',
        variants: [
            {
                type: '2-Cup Handle',
                pricePerUnit: 36.0,
                moqText: 'MOQ 350 pieces',
                moqUnits: 350,
                unitType: 'handles',
                bundlePrice: 12600,
                badge: 'Volume Pricing',
                isBestSeller: true,
                tierPricing: [
                    { label: '350 pcs (MOQ)', minBundles: 1, maxBundles: 1, pricePerUnit: 36, totalPrice: 12600 },
                    { label: '700 pcs', minBundles: 2, maxBundles: 2, pricePerUnit: 31, totalPrice: 21700 },
                    { label: '1,050 pcs', minBundles: 3, maxBundles: 99, pricePerUnit: 29, totalPrice: 30450 }
                ]
            },
            {
                type: '1 & 2 Cup Combo',
                pricePerUnit: 34.0,
                moqText: '230 pcs of each size (460 pcs total)',
                moqUnits: 460,
                unitType: 'handles',
                bundlePrice: 15640,
                badge: 'Combo Pack',
                tierPricing: [
                    { label: '460 pcs (230 each)', minBundles: 1, maxBundles: 1, pricePerUnit: 34, totalPrice: 15640 },
                    { label: '920 pcs (460 each)', minBundles: 2, maxBundles: 99, pricePerUnit: 27, totalPrice: 24840 }
                ]
            }
        ],
        features: [
            '2-Cup Handle: 350 pcs @ KSh 36 | 700 pcs @ KSh 31 | 1,050 pcs @ KSh 29',
            'Combo (230 single + 230 double = 460 pcs): KSh 15,640',
            'Combo (460 single + 460 double = 920 pcs): KSh 24,840',
            'Full-colour custom brand printing on rigid board'
        ]
    },
    {
        id: 'prod_black_rect_2cup_holder',
        name: 'Black Rectangular 2-Cup Holder',
        category: CATEGORIES.CUPS,
        size: '2-Cup Rectangular Carrier Box',
        image: '/shop/black-rect-2cup-holder.webp',
        fallbackImage: '/shop/black-rect-2cup-holder.webp',
        description: 'Heavy-duty black rectangular 2-cup takeaway carrier with tall central carry handle. Flat-packed for compact storage and quick assembly at the counter.',
        variants: [
            {
                type: 'Standard / Branded',
                pricePerUnit: 35.0,
                moqText: 'MOQ 560 pieces',
                moqUnits: 560,
                unitType: 'holders',
                bundlePrice: 19600,
                badge: 'Volume Pricing',
                isBestSeller: true,
                tierPricing: [
                    { label: '560 pcs (MOQ)', minBundles: 1, maxBundles: 1, pricePerUnit: 35, totalPrice: 19600 },
                    { label: '840 pcs', minBundles: 2, maxBundles: 99, pricePerUnit: 32, totalPrice: 26880 }
                ]
            }
        ],
        features: [
            '560 pcs (MOQ): KSh 35 per holder',
            '840 pcs: KSh 32 per holder',
            'Rigid rectangular base prevents cup tipping',
            'Folds flat for space-saving counter storage'
        ]
    }
];

export const getCategoryCounts = () => {
    return products.reduce((acc, product) => {
        const cat = product.category || 'Uncategorized';
        acc[cat] = (acc[cat] || 0) + 1;
        return acc;
    }, {});
};