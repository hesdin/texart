<script lang="ts">
    import { Link } from '@inertiajs/svelte';
    import ShopFooter from '@/components/shop/ShopFooter.svelte';
    import ShopHeader from '@/components/shop/ShopHeader.svelte';
    import { index as shopIndex, show as shopShow } from '@/routes/shop';
    import { catalog, categoryLabels } from '@/lib/catalog';
    import { toUrl } from '@/lib/utils';

    const products = catalog.filter((product) => product.hasNew);
</script>

<div
    class="min-h-screen bg-[#FFFEF5] font-[Instrument_Sans] antialiased text-black"
>
    <ShopHeader />

    <main class="mb-12 space-y-12 lg:mb-20 lg:space-y-20">
        <section
            class="border-b border-black bg-[#D9FF5A] px-4 py-10 lg:px-8 lg:py-16"
        >
            <div class="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
                <div>
                    <p
                        class="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/60"
                    >
                        TERBARU / 02
                    </p>
                    <h1
                        class="mt-3 max-w-3xl text-[48px] font-black leading-[0.88] tracking-[-0.04em] lg:text-[88px]"
                    >
                        Motif kotak terbaru.<br />
                        <span
                            class="font-['Playfair_Display'] font-normal italic"
                            >Baru tiba.</span
                        >
                    </h1>
                </div>
                <p class="max-w-sm text-sm leading-relaxed text-black/65">
                    Warna terbaru, tekstur yang lebih lembut, dan potongan
                    santai dari pilihan terbaru Texart. Diproduksi terbatas
                    untuk dipakai berulang kali.
                </p>
            </div>
        </section>

        <section
            class="border-b border-black bg-[#FFFEF5] px-4 py-8 lg:px-8 lg:py-12"
        >
            <div class="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p
                        class="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/50"
                    >
                        RILIS TERBARU
                    </p>
                    <h2
                        class="mt-2 text-2xl font-black tracking-[-0.03em] lg:text-4xl"
                    >
                        Kenali pilihan terbaru.
                    </h2>
                </div>
                <span class="text-xs text-black/50"
                    >{products.length} gaya baru</span
                >
            </div>

            <div class="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
                {#each products as product}
                    <Link
                        href={toUrl(shopShow(product.slug))}
                        class="group relative flex flex-col border border-black bg-white transition hover:shadow-[5px_5px_0_black]"
                    >
                        <div
                            class="flex items-center justify-between px-3 pt-3"
                        >
                            <span
                                class="rounded-full border border-black bg-[#D9FF5A] px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest"
                                >BARU</span
                            >
                            <span class="text-[11px] text-black/50"
                                >{categoryLabels[product.category]}</span
                            >
                        </div>
                        <div class="aspect-[3/4] overflow-hidden bg-white">
                            <img
                                src={product.image}
                                alt={product.name}
                                class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                            />
                        </div>
                        <div
                            class="mt-auto border-t border-transparent bg-white p-3 transition group-hover:border-black group-hover:bg-[#D9FF5A]"
                        >
                            <div class="mb-2 h-px w-full bg-black/80"></div>
                            <p class="text-[11px] tracking-[0.15em]">
                                {product.rating}
                            </p>
                            <div
                                class="mt-1 flex items-start justify-between gap-2"
                            >
                                <div>
                                    <h3 class="text-sm font-bold leading-none">
                                        {product.name}
                                    </h3>
                                    <p class="mt-1 text-[11px] text-black/60">
                                        {product.price}
                                    </p>
                                </div>
                                <div class="flex gap-1 pt-1">
                                    {#each product.colors as color}
                                        <span
                                            class="size-[11px] rounded-full border border-black/20"
                                            style:background={color}
                                        ></span>
                                    {/each}
                                </div>
                            </div>
                        </div>
                    </Link>
                {/each}
            </div>
        </section>

        <section class="grid gap-0 border-b border-black lg:grid-cols-2">
            <div class="bg-[#E8FF9A] px-4 py-10 lg:px-8 lg:py-14">
                <p
                    class="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/55"
                >
                    SEDIKIT LEBIH DETAIL
                </p>
                <h2
                    class="mt-3 max-w-lg text-3xl font-black leading-none tracking-[-0.03em] lg:text-5xl"
                >
                    Dibuat untuk pemakaian pertama—dan kelima puluh.
                </h2>
                <p class="mt-5 max-w-md text-sm leading-relaxed text-black/65">
                    Setiap gaya baru memiliki prinsip yang sama: katun sejuk,
                    ruang untuk bergerak, serta motif yang semakin terasa tepat
                    setiap kali dikenakan.
                </p>
            </div>
            <div
                class="flex items-end justify-between gap-6 bg-[#1AAE2B] px-4 py-10 text-white lg:px-8 lg:py-14"
            >
                <div>
                    <p
                        class="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60"
                    >
                        BINGUNG HARUS MULAI DARI MANA?
                    </p>
                    <h2
                        class="mt-3 max-w-sm text-3xl font-black leading-none tracking-[-0.03em] lg:text-5xl"
                    >
                        Lihat koleksi lengkapnya.
                    </h2>
                </div>
                <Link
                    href={toUrl(shopIndex())}
                    class="inline-flex shrink-0 items-center gap-3 rounded-full border border-black bg-[#1AAE2B] py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white shadow-[4px_4px_0_black] transition hover:translate-y-px hover:shadow-[2px_2px_0_black]"
                >
                    Lihat semua
                    <span
                        class="grid size-8 place-items-center rounded-full border border-black bg-[#E4FF4F] text-black"
                    >
                        <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            ><path d="M5 12h14" /><path
                                d="M13 6l7 6-7 6"
                            /></svg
                        >
                    </span>
                </Link>
                >
            </div>
        </section>
    </main>

    <ShopFooter />
</div>
