export interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    image: string;
    isBestSeller?: boolean;
    isNew?: boolean;
    description: string;
}

export interface Category {
    id: string;
    name: string;
    image: string;
    description: string;
    slug: string;
}
