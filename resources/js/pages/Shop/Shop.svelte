<script lang="ts">
    import { Link } from '@inertiajs/svelte';
    import ShopFooter from '@/components/shop/ShopFooter.svelte';
    import ShopHeader from '@/components/shop/ShopHeader.svelte';
    import { catalog } from '@/lib/catalog';
    import { wishlist } from '@/lib/wishlist.svelte';

    const categories = [
        { value: 'All', label: 'Semua' },
        { value: 'Stripe', label: 'Garis' },
        { value: 'Plaid', label: 'Kotak-kotak' },
        { value: 'Grid', label: 'Grid' },
    ];
    const sorts = [
        { value: 'Featured', label: 'Pilihan' },
        { value: 'Price: Low to High', label: 'Harga: terendah ke tertinggi' },
        { value: 'Price: High to Low', label: 'Harga: tertinggi ke terendah' },
        { value: 'Newest', label: 'Terbaru' },
    ];

    let activeCategory = $state('All');
    let activeSort = $state('Featured');
    let search = $state('');
    let currentPage = $state(1);
    const productsPerPage = 4;

    const filtered = $derived.by(() => {
        let list = catalog.filter((p) => {
            if (activeCategory !== 'All' && p.category !== activeCategory)
                return false;
            if (search && !p.name.toLowerCase().includes(search.toLowerCase()))
                return false;
            return true;
        });
        if (activeSort === 'Price: Low to High')
            list = [...list].sort((a, b) => a.price.localeCompare(b.price));
        if (activeSort === 'Price: High to Low')
            list = [...list].sort((a, b) => b.price.localeCompare(a.price));
        if (activeSort === 'Newest')
            list = [...list].sort(
                (a, b) => Number(!!b.hasNew) - Number(!!a.hasNew),
            );
        return list;
    });

    const totalPages = $derived(
        Math.max(1, Math.ceil(filtered.length / productsPerPage)),
    );
    const activePage = $derived(Math.min(currentPage, totalPages));
    const paginatedProducts = $derived(
        filtered.slice(
            (activePage - 1) * productsPerPage,
            activePage * productsPerPage,
        ),
    );
    const visibleStart = $derived(
        filtered.length === 0 ? 0 : (activePage - 1) * productsPerPage + 1,
    );
    const visibleEnd = $derived(
        Math.min(activePage * productsPerPage, filtered.length),
    );

    function selectCategory(category: string): void {
        activeCategory = category;
        currentPage = 1;
    }

    function selectSort(sort: string): void {
        activeSort = sort;
        currentPage = 1;
    }

    function resetPage(): void {
        currentPage = 1;
    }

    function goToPage(page: number): void {
        currentPage = Math.min(Math.max(page, 1), totalPages);
    }
</script>

<div class="min-h-screen bg-white font-[Instrument_Sans] antialiased">
    <ShopHeader />

    <!-- Page header -->
    <section
        class="bg-[#D9FF5A] border-b border-black px-4 lg:px-8 py-8 lg:py-10"
    >
        <div
            class="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
            <div>
                <p
                    class="text-[11px] tracking-[0.16em] uppercase font-semibold text-black/60"
                >
                    BELANJA / 01
                </p>
                <h1 class="leading-[0.9] tracking-[-0.03em] mt-2 text-black">
                    <span class="block font-black text-[36px] lg:text-[52px]"
                        >Semua kemeja.</span
                    >
                    <span
                        class="block font-['Playfair_Display'] italic font-normal text-[36px] lg:text-[52px]"
                        >Satu motif kotak setiap kali.</span
                    >
                </h1>
            </div>
            <p class="text-[13px] leading-relaxed text-black/60 max-w-[360px]">
                Motif kotak sehari-hari, katun premium, dan potongan modern.
                Pilih suasana serta ukuran Anda—kami urus sisanya.
            </p>
        </div>
    </section>

    <!-- Controls -->
    <section
        class="bg-[#FFFEF5] border-b border-black/15 px-4 lg:px-8 py-4 flex flex-col lg:flex-row gap-4 lg:items-center justify-between"
    >
        <div class="flex flex-wrap items-center gap-2">
            {#each categories as c}
                <button
                    onclick={() => selectCategory(c.value)}
                    class="inline-flex items-center rounded-full border border-black px-5 py-2 text-xs font-semibold !text-black transition hover:translate-y-px
                    {activeCategory === c.value
                        ? 'bg-[#1AAE2B] shadow-[4px_4px_0_black] hover:shadow-[2px_2px_0_black]'
                        : 'bg-[#D9FF5A] shadow-[3px_3px_0_black] hover:bg-[#E4FF4F] hover:shadow-[2px_2px_0_black]'}"
                >
                    {c.label}
                </button>
            {/each}
            <span class="text-xs text-black/40 ml-2"
                >{filtered.length} produk</span
            >
        </div>
        <div class="flex items-center gap-3">
            <div class="relative">
                <input
                    bind:value={search}
                    oninput={resetPage}
                    placeholder="Cari"
                    class="w-[180px] lg:w-[220px] rounded-full border border-black bg-white px-4 py-2 text-xs !text-black outline-none placeholder:!text-black/40"
                />
                <span
                    class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black/40"
                >
                    <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.7"
                        ><circle cx="11" cy="11" r="7" /><path
                            d="M16.5 16.5 21 21"
                        /></svg
                    >
                </span>
            </div>
            <select
                bind:value={activeSort}
                onchange={(event) =>
                    selectSort(
                        (event.currentTarget as HTMLSelectElement).value,
                    )}
                class="rounded-full border border-black bg-white px-3 py-2 text-xs font-medium !text-black outline-none"
            >
                {#each sorts as s}<option value={s.value}>{s.label}</option
                    >{/each}
            </select>
        </div>
    </section>

    <!-- Grid — selaras dengan Your new favourites -->
    <section class="bg-[#FFFEF5] px-4 lg:px-8 py-8 lg:py-10">
        {#if filtered.length === 0}
            <p class="text-center text-sm text-black/50 py-16">
                Tidak ada hasil. Coba filter lain.
            </p>
        {:else}
            <div class="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                {#each paginatedProducts as p}
                    <Link
                        href={`/shop/${p.slug}`}
                        class="border border-black bg-white relative flex flex-col group cursor-pointer hover:shadow-[5px_5px_0px_0px_black] transition-all duration-200"
                    >
                        <div
                            class="flex items-center justify-between px-3 pt-3"
                        >
                            {#if p.hasNew}
                                <span
                                    class="text-[9px] font-bold tracking-widest uppercase bg-[#D9FF5A] border border-black px-2 py-0.5 rounded-full text-black"
                                    >BARU</span
                                >
                            {:else}
                                <span></span>
                            {/if}
                            <button
                                type="button"
                                onclick={(event) => {
                                    event.preventDefault();
                                    wishlist.toggle(p.slug);
                                }}
                                class="size-7 rounded-full border border-black/0 grid place-items-center transition-colors {wishlist.has(
                                    p.slug,
                                )
                                    ? 'bg-[#FF2E7A]'
                                    : 'bg-[#E9FFB8] group-hover:bg-[#D9FF5A]'}"
                                aria-label={wishlist.has(p.slug)
                                    ? `Hapus ${p.name} dari daftar keinginan`
                                    : `Tambahkan ${p.name} ke daftar keinginan`}
                            >
                                <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill={wishlist.has(p.slug)
                                        ? 'black'
                                        : 'none'}
                                    stroke="black"
                                    stroke-width="1.6"
                                    ><path
                                        d="M12 20s-6.2-4.4-8.6-8.6A4.2 4.2 0 0 1 12 6a4.2 4.2 0 0 1 8.6 5.4C18.2 15.6 12 20 12 20Z"
                                    /></svg
                                >
                            </button>
                        </div>
                        <div class="aspect-[3/4] overflow-hidden bg-white flex">
                            <img
                                src={p.image}
                                alt={p.name}
                                class="w-full h-full object-cover {p.isModel
                                    ? 'object-top'
                                    : 'object-center'}"
                            />
                        </div>
                        <div
                            class="bg-white group-hover:bg-[#D9FF5A] border-t border-transparent group-hover:border-black p-3 pt-3 mt-auto transition-colors"
                        >
                            <div class="h-px bg-black/80 w-full mb-2"></div>
                            <div class="flex items-start justify-between gap-2">
                                <div>
                                    <div
                                        class="text-[11px] tracking-[0.15em] leading-none text-black"
                                    >
                                        {p.rating}
                                    </div>
                                    <h3
                                        class="text-[14px] font-bold leading-none mt-1 text-black"
                                    >
                                        {p.name}
                                    </h3>
                                    <p class="text-[11px] text-black/60 mt-0.5">
                                        {p.price}
                                    </p>
                                </div>
                                <div
                                    class="flex items-center gap-1.5 pt-1 shrink-0"
                                >
                                    {#each p.colors as c}
                                        <span
                                            class="size-[11px] rounded-full border border-black/20"
                                            style:background={c}
                                        ></span>
                                    {/each}
                                </div>
                            </div>
                        </div>
                    </Link>
                {/each}
            </div>

            {#if totalPages > 1}
                <div
                    class="mt-10 flex flex-col items-center justify-between gap-4 border-t border-black/15 pt-5 sm:flex-row"
                >
                    <p class="text-xs text-black/50">
                        Menampilkan {visibleStart}–{visibleEnd} dari {filtered.length}
                    </p>
                    <nav
                        class="flex items-center gap-1.5"
                        aria-label="Paginasi belanja"
                    >
                        <button
                            type="button"
                            onclick={() => goToPage(activePage - 1)}
                            disabled={activePage === 1}
                            class="grid size-9 place-items-center rounded-full border border-black bg-[#D9FF5A] text-sm text-black shadow-[3px_3px_0_black] transition hover:translate-y-px hover:bg-[#E4FF4F] hover:shadow-[2px_2px_0_black] disabled:cursor-not-allowed disabled:opacity-30"
                            aria-label="Halaman sebelumnya"
                        >
                            ←
                        </button>
                        {#each Array(totalPages) as _, index}
                            <button
                                type="button"
                                onclick={() => goToPage(index + 1)}
                                class="grid size-9 place-items-center rounded-full border border-black text-xs font-bold text-black shadow-[3px_3px_0_black] transition hover:translate-y-px hover:shadow-[2px_2px_0_black] {activePage ===
                                index + 1
                                    ? 'bg-[#1AAE2B] ring-2 ring-[#D9FF5A]'
                                    : 'bg-[#D9FF5A] hover:bg-[#E4FF4F]'}"
                                aria-label="Buka halaman {index + 1}"
                                aria-current={activePage === index + 1
                                    ? 'page'
                                    : undefined}
                            >
                                {index + 1}
                            </button>
                        {/each}
                        <button
                            type="button"
                            onclick={() => goToPage(activePage + 1)}
                            disabled={activePage === totalPages}
                            class="grid size-9 place-items-center rounded-full border border-black bg-[#D9FF5A] text-sm text-black shadow-[3px_3px_0_black] transition hover:translate-y-px hover:bg-[#E4FF4F] hover:shadow-[2px_2px_0_black] disabled:cursor-not-allowed disabled:opacity-30"
                            aria-label="Halaman berikutnya"
                        >
                            →
                        </button>
                    </nav>
                </div>
            {/if}
        {/if}
    </section>

    <ShopFooter />
</div>
