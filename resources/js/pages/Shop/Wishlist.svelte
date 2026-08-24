<script lang="ts">
    import { Link } from '@inertiajs/svelte';
    import ShopFooter from '@/components/shop/ShopFooter.svelte';
    import ShopHeader from '@/components/shop/ShopHeader.svelte';
    import { catalog } from '@/lib/catalog';
    import { wishlist } from '@/lib/wishlist.svelte';
    import { index as shopIndex, show as shopShow } from '@/routes/shop';
    import { toUrl } from '@/lib/utils';

    const savedProducts = $derived(
        catalog.filter((product) => wishlist.has(product.slug)),
    );
</script>

<div
    class="min-h-screen bg-[#FFFEF5] font-[Instrument_Sans] antialiased text-black"
>
    <ShopHeader />

    <section
        class="border-b border-black bg-[#D9FF5A] px-4 py-10 lg:px-8 lg:py-16"
    >
        <p
            class="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/60"
        >
            PILIHAN ANDA / 03
        </p>
        <div
            class="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
            <h1
                class="text-[48px] font-black leading-[0.88] tracking-[-0.04em] lg:text-[88px]"
            >
                Tersimpan<br />
                <span class="font-['Playfair_Display'] font-normal italic"
                    >untuk nanti.</span
                >
            </h1>
            <p class="max-w-sm text-sm leading-relaxed text-black/65">
                Simpan pakaian yang menarik perhatian Anda. Daftar keinginan
                tersimpan di perangkat ini.
            </p>
        </div>
    </section>

    <section class="bg-[#FFFEF5] px-4 py-8 lg:px-8 lg:py-12">
        {#if savedProducts.length === 0}
            <div class="border border-black bg-white px-6 py-16 text-center">
                <p
                    class="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/50"
                >
                    Belum ada yang tersimpan
                </p>
                <h2 class="mt-3 text-3xl font-black tracking-[-0.03em]">
                    Temukan favorit dan tekan ikon hati.
                </h2>
                <Link
                    href={toUrl(shopIndex())}
                    class="mt-6 inline-flex items-center gap-3 rounded-full border border-black bg-[#1AAE2B] py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white shadow-[4px_4px_0_black] transition hover:translate-y-px hover:shadow-[2px_2px_0_black]"
                >
                    Lihat koleksi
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
        {:else}
            <div class="mb-6 flex items-center justify-between gap-4">
                <p class="text-xs text-black/55">
                    {savedProducts.length}
                    gaya tersimpan
                </p>
                <button
                    type="button"
                    onclick={() => wishlist.clear()}
                    class="text-xs underline decoration-black/30 underline-offset-4 hover:decoration-black"
                    >Kosongkan daftar keinginan</button
                >
            </div>

            <div class="grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
                {#each savedProducts as product}
                    <article
                        class="group relative flex flex-col border border-black bg-white transition hover:shadow-[5px_5px_0_black]"
                    >
                        <div
                            class="flex items-center justify-between px-3 pt-3"
                        >
                            {#if product.hasNew}
                                <span
                                    class="rounded-full border border-black bg-[#D9FF5A] px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest"
                                    >BARU</span
                                >
                            {:else}
                                <span></span>
                            {/if}
                            <button
                                type="button"
                                onclick={() => wishlist.remove(product.slug)}
                                class="grid size-8 place-items-center rounded-full border border-black bg-[#D9FF5A] transition hover:bg-[#FF2E7A]"
                                aria-label="Hapus {product.name} dari daftar keinginan"
                            >
                                <svg
                                    width="15"
                                    height="15"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    stroke="black"
                                    stroke-width="1.5"
                                    ><path
                                        d="M12 20s-6.2-4.4-8.6-8.6A4.2 4.2 0 0 1 12 6a4.2 4.2 0 0 1 8.6 5.4C18.2 15.6 12 20 12 20Z"
                                    /></svg
                                >
                            </button>
                        </div>
                        <Link
                            href={toUrl(shopShow(product.slug))}
                            class="flex flex-col"
                        >
                            <div class="aspect-[3/4] overflow-hidden bg-white">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                                />
                            </div>
                            <div
                                class="border-t border-transparent bg-white p-3 transition group-hover:border-black group-hover:bg-[#D9FF5A]"
                            >
                                <div class="mb-2 h-px w-full bg-black/80"></div>
                                <p class="text-[11px] tracking-[0.15em]">
                                    {product.rating}
                                </p>
                                <div
                                    class="mt-1 flex items-start justify-between gap-2"
                                >
                                    <div>
                                        <h3
                                            class="text-sm font-bold leading-none"
                                        >
                                            {product.name}
                                        </h3>
                                        <p
                                            class="mt-1 text-[11px] text-black/60"
                                        >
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
                    </article>
                {/each}
            </div>
        {/if}
    </section>

    <ShopFooter />
</div>
