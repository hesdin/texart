<script lang="ts">
    import ShopFooter from '@/components/shop/ShopFooter.svelte';
    import ShopHeader from '@/components/shop/ShopHeader.svelte';
    import { cart } from '@/lib/cart.svelte';
    import { catalog, categoryLabels } from '@/lib/catalog';
    import { wishlist } from '@/lib/wishlist.svelte';

    const { slug } = $props<{ slug: string }>();

    const product = $derived(catalog.find((p) => p.slug === slug));
    const related = $derived(
        catalog.filter((p) => p.slug !== slug).slice(0, 3),
    );

    let activeImg = $state(0);
    let activeColor = $state(0);
    let activeSize = $state('M');
    let qty = $state(1);

    const sizes = ['S', 'M', 'L', 'XL'];

    const mainImage = $derived(
        product ? (product.images[activeImg] ?? product.image) : '',
    );

    // simple local bag feedback (no backend yet)
    let added = $state(false);
    function addToBag() {
        if (!product) return;
        cart.add(product, { size: activeSize, colorIndex: activeColor, qty });
        added = true;
        setTimeout(() => (added = false), 1800);
    }
</script>

<div
    class="min-h-screen bg-[#FFFEF5] font-[Instrument_Sans] antialiased text-black"
>
    <ShopHeader />

    {#if !product}
        <section class="px-4 lg:px-8 py-16 text-center">
            <p class="text-sm text-black/60">Produk tidak ditemukan.</p>
            <a
                href="/shop"
                class="mt-4 inline-flex rounded-full bg-black text-white px-6 py-2 text-sm font-bold"
                >Kembali ke belanja</a
            >
        </section>
    {:else}
        <!-- Breadcrumb -->
        <nav
            class="px-4 lg:px-8 py-3 text-xs text-black/50 flex items-center gap-2 border-b border-black/10"
        >
            <a href="/" class="hover:underline">Beranda</a><span>/</span><a
                href="/shop"
                class="hover:underline">Belanja</a
            ><span>/</span><span class="text-black font-medium"
                >{product.name}</span
            >
        </nav>

        <section class="px-4 lg:px-8 py-6 lg:py-8 bg-[#FFFEF5]">
            <div class="grid lg:grid-cols-2 gap-0 max-w-none">
                <!-- Gallery -->
                <div class="bg-white lg:border-r-0 border border-black">
                    <div
                        class="aspect-[4/5] bg-white overflow-hidden border-b border-black relative"
                    >
                        <img
                            src={mainImage}
                            alt={product.name}
                            class="w-full h-full object-cover {product.isModel
                                ? 'object-top'
                                : 'object-center'}"
                        />
                        {#if product.hasNew}
                            <span
                                class="absolute left-3 top-3 text-[10px] font-bold tracking-widest uppercase bg-[#D9FF5A] border border-black px-2.5 py-1 rounded-full"
                                >BARU</span
                            >
                        {/if}
                    </div>
                    <div class="flex gap-2 p-3 bg-[#FFFEF5]">
                        {#each product.images as img, i}
                            <button
                                onclick={() => (activeImg = i)}
                                class="size-20 lg:size-24 border-2 overflow-hidden bg-white {activeImg ===
                                i
                                    ? 'border-black'
                                    : 'border-black/15'}"
                                aria-label="gambar kecil {i + 1}"
                            >
                                <img
                                    src={img}
                                    alt=""
                                    class="w-full h-full object-cover"
                                />
                            </button>
                        {/each}
                    </div>
                </div>

                <!-- Info -->
                <div
                    class="px-4 lg:px-8 py-6 lg:py-8 flex flex-col bg-[#FFFEF5] border border-black lg:border-l-0 border-t-0 lg:border-t"
                >
                    <p
                        class="text-[11px] tracking-[0.16em] uppercase font-semibold text-black/60"
                    >
                        {categoryLabels[product.category]} · PILIHAN / 01
                    </p>
                    <h1
                        class="font-black text-[32px] lg:text-[44px] leading-none tracking-[-0.03em] mt-2"
                    >
                        {product.name}
                    </h1>
                    <div class="flex items-center gap-3 mt-3">
                        <span class="text-[11px] tracking-[0.15em]"
                            >{product.rating}</span
                        >
                        <span class="text-xs text-black/40">· 128 ulasan</span>
                    </div>
                    <p class="text-[22px] font-bold mt-4">{product.price}</p>
                    <p
                        class="text-[13px] leading-relaxed text-black/60 mt-4 max-w-[520px]"
                    >
                        {product.desc}
                    </p>

                    <!-- Color -->
                    <div class="mt-6">
                        <p class="text-xs font-bold tracking-wide">Warna</p>
                        <div class="flex items-center gap-2.5 mt-2.5">
                            {#each product.colors as c, i}
                                <button
                                    onclick={() => (activeColor = i)}
                                    class="size-8 rounded-full border-2 {activeColor ===
                                    i
                                        ? 'border-black shadow-[0_0_0_2px_white,0_0_0_4px_black]'
                                        : 'border-black/20'}"
                                    style:background={c}
                                    aria-label="warna {i + 1}"
                                ></button>
                            {/each}
                        </div>
                    </div>

                    <!-- Size -->
                    <div class="mt-6">
                        <div class="flex items-center justify-between">
                            <p class="text-xs font-bold tracking-wide">
                                Ukuran
                            </p>
                            <button
                                class="text-xs underline decoration-black/30 hover:decoration-black"
                                >Panduan ukuran</button
                            >
                        </div>
                        <div class="flex flex-wrap gap-2 mt-2.5">
                            {#each sizes as s}
                                <button
                                    onclick={() => (activeSize = s)}
                                    class="min-w-[48px] rounded-full border px-4 py-2 text-xs font-bold transition
                                {activeSize === s
                                        ? 'bg-black text-white border-black'
                                        : 'bg-white text-black border-black hover:bg-[#D9FF5A]'}"
                                >
                                    {s}
                                </button>
                            {/each}
                        </div>
                    </div>

                    <!-- Qty + CTA -->
                    <div class="mt-6 flex items-center gap-3">
                        <div
                            class="inline-flex items-center rounded-full border border-black overflow-hidden"
                        >
                            <button
                                onclick={() => (qty = Math.max(1, qty - 1))}
                                class="size-10 grid place-items-center hover:bg-black/5"
                                aria-label="kurangi">−</button
                            >
                            <span class="w-8 text-center text-sm font-bold"
                                >{qty}</span
                            >
                            <button
                                onclick={() => (qty += 1)}
                                class="size-10 grid place-items-center hover:bg-black/5"
                                aria-label="tambah">+</button
                            >
                        </div>
                        <button
                            onclick={addToBag}
                            class="flex-1 inline-flex items-center justify-center gap-3 rounded-full border border-black bg-[#1AAE2B] py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white shadow-[4px_4px_0_black] transition hover:translate-y-px hover:shadow-[2px_2px_0_black]"
                        >
                            {#if added}Ditambahkan ✓{:else}Tambah ke keranjang{/if}
                            <span
                                class="grid size-8 place-items-center rounded-full border border-black bg-[#D9FF5A] text-black"
                            >
                                <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    ><path d="M6 7h12l-1 10H7L6 7Z" /><path
                                        d="M9 7a3 3 0 0 1 6 0"
                                    /></svg
                                >
                            </span>
                        </button>
                        <button
                            type="button"
                            onclick={() => wishlist.toggle(product.slug)}
                            class="size-10 rounded-full border border-black grid place-items-center transition {wishlist.has(
                                product.slug,
                            )
                                ? 'bg-[#FF2E7A]'
                                : 'bg-white hover:bg-[#D9FF5A]'}"
                            aria-label={wishlist.has(product.slug)
                                ? `Hapus ${product.name} dari daftar keinginan`
                                : `Tambahkan ${product.name} ke daftar keinginan`}
                        >
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill={wishlist.has(product.slug)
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

                    <!-- Meta -->
                    <div class="mt-8 space-y-3 text-xs">
                        <div
                            class="flex justify-between py-3 border-b border-black/15"
                        >
                            <span class="font-bold">Bahan</span><span
                                class="text-black/60">100% katun combed</span
                            >
                        </div>
                        <div
                            class="flex justify-between py-3 border-b border-black/15"
                        >
                            <span class="font-bold">Potongan</span><span
                                class="text-black/60">Santai—sesuai ukuran</span
                            >
                        </div>
                        <div
                            class="flex justify-between py-3 border-b border-black/15"
                        >
                            <span class="font-bold">Perawatan</span><span
                                class="text-black/60"
                                >Cuci mesin dengan air dingin</span
                            >
                        </div>
                        <div class="flex justify-between py-3">
                            <span class="font-bold">Pengiriman</span><span
                                class="text-black/60"
                                >Pengiriman cepat ke seluruh Bangladesh</span
                            >
                        </div>
                    </div>

                    <a
                        href="/shop"
                        class="mt-8 text-xs underline decoration-black/30 hover:decoration-black"
                        >← Lanjut belanja</a
                    >
                </div>
            </div>
        </section>

        <!-- Related -->
        <section class="bg-[#FFFEF5] px-4 lg:px-8 py-10 lg:py-12">
            <h2
                class="font-black text-[22px] lg:text-[28px] tracking-[-0.02em]"
            >
                You may also like
            </h2>
            <div class="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mt-6">
                {#each related as p}
                    <a
                        href="/shop/{p.slug}"
                        class="border border-black bg-white flex flex-col group hover:shadow-[5px_5px_0_black] transition"
                    >
                        <div class="aspect-[3/4] overflow-hidden bg-white">
                            <img
                                src={p.image}
                                alt={p.name}
                                class="w-full h-full object-cover group-hover:scale-[1.02] transition"
                            />
                        </div>
                        <div
                            class="bg-white group-hover:bg-[#D9FF5A] p-3 border-t border-transparent group-hover:border-black transition"
                        >
                            <div class="h-px bg-black/80 w-full mb-2"></div>
                            <div class="flex items-start justify-between gap-2">
                                <div>
                                    <p class="text-[11px] tracking-[0.15em]">
                                        {p.rating}
                                    </p>
                                    <p
                                        class="text-[14px] font-bold leading-none mt-1"
                                    >
                                        {p.name}
                                    </p>
                                    <p class="text-[11px] text-black/60 mt-0.5">
                                        {p.price}
                                    </p>
                                </div>
                                <div class="flex gap-1 pt-1">
                                    {#each p.colors as c}<span
                                            class="size-[11px] rounded-full border border-black/20"
                                            style:background={c}
                                        ></span>{/each}
                                </div>
                            </div>
                        </div>
                    </a>
                {/each}
            </div>
        </section>
    {/if}

    <ShopFooter />
</div>
