import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
    {
        id: '1',
        name: 'Formal Shirts',
        slug: 'formal-shirts',
        image: 'https://images.unsplash.com/photo-1598033129183-c4f50c717658?q=80&w=1000&auto=format&fit=crop',
        description: 'Sharp, crisp, and business-ready.'
    },
    {
        id: '2',
        name: 'Casual Wear',
        slug: 'casual-wear',
        image: 'https://images.unsplash.com/photo-1516257984812-39e45413bc9c?q=80&w=1000&auto=format&fit=crop',
        description: 'Effortless style for refined relaxation.'
    },
    {
        id: '3',
        name: 'Corporate Bulk',
        slug: 'corporate',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop',
        description: 'Elite solutions for modern enterprises.'
    }
];

export const BEST_SELLERS: Product[] = [
    {
        id: 'p1',
        name: 'The Executive White',
        price: 2499,
        category: 'Formal',
        image: 'https://images.unsplash.com/photo-1620012253295-c05718565249?q=80&w=600&auto=format&fit=crop',
        description: 'Premium Egyptian cotton with stiff collar.',
        isBestSeller: true
    },
    {
        id: 'p2',
        name: 'Midnight Navy Linen',
        price: 3299,
        category: 'Casual',
        image: 'https://images.unsplash.com/photo-1594932224828-b4b059b6f6f9?q=80&w=600&auto=format&fit=crop',
        description: 'Breathable linen for summer comfort.',
        isBestSeller: true
    },
    {
        id: 'p3',
        name: 'Oxford Blue Stripe',
        price: 2799,
        category: 'Formal',
        image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=600&auto=format&fit=crop',
        description: 'Classic vertical stripes for a taller silhouette.',
        isBestSeller: true
    },
    {
        id: 'p4',
        name: 'Charcoal Chinos',
        price: 3499,
        category: 'Trousers',
        image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=600&auto=format&fit=crop',
        description: 'Slim fit stretchy cotton twill.',
        isBestSeller: true
    }
];
