const STORAGE_KEY = 'texart_wishlist';

function load(): string[] {
    if (typeof window === 'undefined') return [];

    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];

        const parsed = JSON.parse(raw);
        return Array.isArray(parsed)
            ? parsed.filter((slug): slug is string => typeof slug === 'string')
            : [];
    } catch {
        return [];
    }
}

function save(slugs: string[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
}

let slugs: string[] = $state(load());

export const wishlist = {
    get slugs(): string[] {
        return slugs;
    },
    get count(): number {
        return slugs.length;
    },
    has(slug: string): boolean {
        return slugs.includes(slug);
    },
    toggle(slug: string): boolean {
        const isSaved = slugs.includes(slug);

        slugs = isSaved
            ? slugs.filter((itemSlug) => itemSlug !== slug)
            : [...slugs, slug];
        save(slugs);

        return !isSaved;
    },
    remove(slug: string): void {
        slugs = slugs.filter((itemSlug) => itemSlug !== slug);
        save(slugs);
    },
    clear(): void {
        slugs = [];
        save(slugs);
    },
};
