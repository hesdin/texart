export type CatalogProduct = {
    slug: string;
    name: string;
    price: string;
    image: string;
    images: string[];
    rating: string;
    colors: string[];
    hasNew?: boolean;
    isModel?: boolean;
    category: 'Stripe' | 'Plaid' | 'Grid';
    desc: string;
};

export const categoryLabels: Record<CatalogProduct['category'], string> = {
    Stripe: 'Garis',
    Plaid: 'Kotak-kotak',
    Grid: 'Grid',
};

export const catalog: CatalogProduct[] = [
    {
        slug: 'sage-check',
        name: 'Sage Check',
        price: '$2,490',
        image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80&auto=format&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=800&q=80&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80&auto=format&fit=crop',
        ],
        rating: '★★★★☆',
        colors: ['#9CA3AF', '#FDE6B5', '#F4A9A9'],
        hasNew: true,
        category: 'Stripe',
        desc: 'Katun lembut dan sejuk dengan jatuh kain yang santai. Garis vertikal klasik untuk aktivitas kerja hingga akhir pekan.',
    },
    {
        slug: 'copper-check',
        name: 'Copper Check',
        price: '$2,490',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80&auto=format&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&q=80&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80&auto=format&fit=crop',
        ],
        rating: '★★★★☆',
        colors: ['#1E3A5F', '#FDF6E3', '#8B8DB3'],
        hasNew: true,
        isModel: true,
        category: 'Plaid',
        desc: 'Kotak-kotak tegas dalam warna tembaga hangat dan navy. Potongan yang dirancang dengan cermat—santai di bagian yang tepat.',
    },
    {
        slug: 'cloud-check',
        name: 'Cloud Check',
        price: '$2,490',
        image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80&auto=format&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80&auto=format&fit=crop',
        ],
        rating: '★★★★☆',
        colors: ['#D1D5DB', '#FDE6B5', '#F4A9A9'],
        category: 'Stripe',
        desc: 'Garis biru langit yang lembut dengan rasa ringan seperti awan. Kemeja yang pertama Anda pilih dan terus Anda kenakan.',
    },
    {
        slug: 'moss-check',
        name: 'Moss Check',
        price: '$2,490',
        image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80&auto=format&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?w=800&q=80&auto=format&fit=crop',
        ],
        rating: '★★★★☆',
        colors: ['#8FA0A3', '#FDE6B5', '#F4A9A9'],
        hasNew: true,
        category: 'Stripe',
        desc: 'Garis warna lumut lembut dari katun combed. Sejuk, tidak mudah menyusut, dan dibuat untuk dipakai berulang kali.',
    },
    {
        slug: 'rose-check',
        name: 'Rose Check',
        price: '$2,490',
        image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80&auto=format&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=800&q=80&auto=format&fit=crop',
        ],
        rating: '★★★★☆',
        colors: ['#1E3A5F', '#FDE6B5', '#F4A9A9'],
        category: 'Plaid',
        desc: 'Motif kotak navy dan krem dengan sentuhan akhir lembut. Pola klasik untuk gaya masa kini.',
    },
    {
        slug: 'navy-check',
        name: 'Navy Check',
        price: '$2,490',
        image: 'https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?w=600&q=80&auto=format&fit=crop',
        images: [
            'https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?w=800&q=80&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80&auto=format&fit=crop',
        ],
        rating: '★★★★☆',
        colors: ['#E8E8E8', '#FDE6B5', '#D67A7A'],
        category: 'Plaid',
        desc: 'Windowpane warna mawar dusty dan krem. Leluasa bergerak dengan potongan rapi di bagian yang penting.',
    },
];
