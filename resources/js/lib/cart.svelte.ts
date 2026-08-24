import { catalog, type CatalogProduct } from '@/lib/catalog';

export type CartItem = {
    slug: string;
    name: string;
    image: string;
    price: string;
    priceValue: number;
    size: string;
    colorIndex: number;
    color: string;
    qty: number;
};

function priceToValue(price: string): number {
    return Number(price.replace(/[^0-9]/g, ''));
}

function load(): CartItem[] {
    if (typeof window === 'undefined') return [];
    try {
        const raw = localStorage.getItem('texart_cart');
        if (!raw) return [];
        return JSON.parse(raw) as CartItem[];
    } catch {
        return [];
    }
}

function save(items: CartItem[]) {
    if (typeof window === 'undefined') return;
    localStorage.setItem('texart_cart', JSON.stringify(items));
}

// Svelte 5 runes store
let items: CartItem[] = $state(load());

function findIndex(slug: string, size: string, colorIndex: number): number {
    return items.findIndex(
        (i) =>
            i.slug === slug && i.size === size && i.colorIndex === colorIndex,
    );
}

export const cart = {
    get items() {
        return items;
    },
    get count() {
        return items.reduce((a, b) => a + b.qty, 0);
    },
    get subtotal() {
        return items.reduce((a, b) => a + b.priceValue * b.qty, 0);
    },
    get shipping() {
        if (items.length === 0) return 0;
        return cart.subtotal >= 5000 ? 0 : 120;
    },
    get total() {
        return cart.subtotal + cart.shipping;
    },
    format(n: number): string {
        return '$' + n.toLocaleString('en-US');
    },
    add(
        product: CatalogProduct,
        opts: { size: string; colorIndex: number; qty: number },
    ) {
        const priceValue = priceToValue(product.price);
        const color = product.colors[opts.colorIndex] ?? product.colors[0];
        const idx = findIndex(product.slug, opts.size, opts.colorIndex);
        if (idx >= 0) {
            items[idx] = { ...items[idx], qty: items[idx].qty + opts.qty };
        } else {
            items.push({
                slug: product.slug,
                name: product.name,
                image: product.image,
                price: product.price,
                priceValue,
                size: opts.size,
                colorIndex: opts.colorIndex,
                color,
                qty: opts.qty,
            });
        }
        items = [...items];
        save(items);
    },
    updateQty(index: number, qty: number) {
        if (qty <= 0) {
            items.splice(index, 1);
        } else {
            items[index] = { ...items[index], qty };
        }
        items = [...items];
        save(items);
    },
    remove(index: number) {
        items.splice(index, 1);
        items = [...items];
        save(items);
    },
    clear() {
        items = [];
        save(items);
    },
};
