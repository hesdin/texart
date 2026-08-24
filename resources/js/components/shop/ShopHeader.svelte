<script lang="ts">
    import { Link } from '@inertiajs/svelte';
    import { page } from '@inertiajs/svelte';
    import { bag, wishlist as wishlistRoute } from '@/routes';
    import { index as shopIndex } from '@/routes/shop';
    import { cart } from '@/lib/cart.svelte';
    import { wishlist } from '@/lib/wishlist.svelte';
    import { toUrl } from '@/lib/utils';

    const current = $derived(
        // fallback to window path during CSR
        (page.url as string) ||
            (typeof window !== 'undefined' ? window.location.pathname : '/'),
    );
    const isShop = $derived(current.startsWith('/shop'));
    const isNewIn = $derived(current.startsWith('/new-in'));
    const isOurStory = $derived(current.startsWith('/our-story'));
    const isJournal = $derived(current.startsWith('/journal'));

    let mobileOpen = $state(false);

    function closeMobileMenu(): void {
        mobileOpen = false;
    }
</script>

<header class="sticky top-0 z-50 bg-[#D9FF5A] border-b border-black text-black">
    <div class="flex items-center justify-between px-4 lg:px-8 py-3.5">
        <nav
            class="hidden lg:flex items-center gap-6 text-[13px] font-medium text-black"
        >
            <a
                href="/shop"
                class="text-black hover:underline {isShop
                    ? 'font-bold underline underline-offset-4'
                    : ''}">Belanja</a
            >
            <a
                href="/new-in"
                class="text-black hover:underline {isNewIn
                    ? 'font-bold underline underline-offset-4'
                    : ''}">Terbaru</a
            >
            <a
                href="/our-story"
                class="text-black hover:underline {isOurStory
                    ? 'font-bold underline underline-offset-4'
                    : ''}">Cerita kami</a
            >
            <a
                href="/journal"
                class="text-black hover:underline {isJournal
                    ? 'font-bold underline underline-offset-4'
                    : ''}">Jurnal</a
            >
        </nav>
        <button
            type="button"
            class="lg:hidden text-black"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            onclick={() => (mobileOpen = !mobileOpen)}
        >
            <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16" /></svg
            >
        </button>
        <a
            href="/"
            class="text-[26px] lg:text-[28px] font-black tracking-[-0.06em] text-black leading-none italic"
            >Texart</a
        >
        <div class="flex items-center gap-2.5">
            <Link
                href={toUrl(shopIndex())}
                class="hidden lg:inline-flex size-9 items-center justify-center rounded-full bg-[#1AAE2B] border border-black shadow-[3px_3px_0_black] hover:translate-y-px hover:shadow-[2px_2px_0_black] transition"
                aria-label="cari"
                title="Cari produk"
            >
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    stroke-width="1.7"
                    ><circle cx="9" cy="10" r="4" /><circle
                        cx="15"
                        cy="10"
                        r="4"
                    /><path d="M9 14h6" /><path
                        d="M7 10H5a3 3 0 0 0 3 3"
                    /><path d="M17 10h2a3 3 0 0 1-3 3" /></svg
                >
            </Link>
            <Link
                href={toUrl(wishlistRoute())}
                class="hidden lg:inline-flex size-9 items-center justify-center rounded-full bg-[#1AAE2B] border border-black shadow-[3px_3px_0_black] hover:translate-y-px hover:shadow-[2px_2px_0_black] transition"
                aria-label="Buka daftar keinginan"
                title="Daftar keinginan ({wishlist.count})"
            >
                <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    stroke-width="1.7"
                    ><path
                        d="M12 20s-6.5-4.2-8.8-8.2A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.8 5.8C18.5 15.8 12 20 12 20Z"
                    /></svg
                >
            </Link>
            <Link
                href={toUrl(bag())}
                class="text-[13px] font-medium text-black ml-1"
                >Keranjang <span class="text-[#FF2E7A]">({cart.count})</span
                ></Link
            >
        </div>
    </div>
    {#if mobileOpen}
        <nav class="border-t border-black px-4 py-4 lg:hidden">
            <div class="grid gap-3 text-sm font-medium">
                <Link
                    href="/shop"
                    onclick={closeMobileMenu}
                    class="hover:underline">Belanja</Link
                >
                <Link
                    href="/new-in"
                    onclick={closeMobileMenu}
                    class="hover:underline">Terbaru</Link
                >
                <Link
                    href="/our-story"
                    onclick={closeMobileMenu}
                    class="hover:underline">Cerita kami</Link
                >
                <Link
                    href="/journal"
                    onclick={closeMobileMenu}
                    class="hover:underline">Jurnal</Link
                >
                <div
                    class="flex items-center gap-4 border-t border-black/15 pt-3"
                >
                    <Link
                        href={toUrl(wishlistRoute())}
                        onclick={closeMobileMenu}
                        class="hover:underline"
                        >Daftar keinginan ({wishlist.count})</Link
                    >
                    <Link
                        href={toUrl(shopIndex())}
                        onclick={closeMobileMenu}
                        class="hover:underline">Cari</Link
                    >
                </div>
            </div>
        </nav>
    {/if}
</header>
