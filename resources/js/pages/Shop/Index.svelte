<script lang="ts">
    import { Link } from '@inertiajs/svelte';
    import ShopLayout from '@/layouts/ShopLayout.svelte';
    import { cart } from '@/lib/cart.svelte';
    import { catalog } from '@/lib/catalog';
    import { wishlist as wishlistRoute } from '@/routes';
    import { index as shopIndex } from '@/routes/shop';
    import { wishlist } from '@/lib/wishlist.svelte';
    import { toUrl } from '@/lib/utils';

    const products = catalog.slice(0, 6);
    let mobileOpen = $state(false);

    const testimonials = [
        {
            name: 'Rifat A.',
            handle: 'Instagram',
            text: 'Saya membeli satu untuk sebuah acara dan sekarang sudah punya empat. Potongannya luar biasa—santai tetapi tetap rapi.',
            avatar: 'https://i.pravatar.cc/100?img=12',
        },
        {
            name: 'Nafisa R.',
            handle: 'Google',
            text: 'Akhirnya ada kemeja yang tidak membuat saya merasa sedang meminjam pakaian dari lemari ayah.',
            avatar: 'https://i.pravatar.cc/100?img=5',
        },
        {
            name: 'Arman H.',
            handle: 'Tiktok',
            text: 'Bahannya terasa mewah dan warnanya bahkan lebih bagus saat dilihat langsung. Benar-benar suka.',
            avatar: 'https://i.pravatar.cc/100?img=8',
        },
    ];
</script>

<ShopLayout>
    <!-- HEADER -->
    <header
        class="sticky top-0 z-50 bg-[#D9FF5A] border-b border-black text-black"
    >
        <div class="flex items-center justify-between px-4 lg:px-8 py-3.5">
            <nav
                class="hidden lg:flex items-center gap-6 text-[13px] font-medium text-black"
            >
                <a href="/shop" class="hover:underline text-black">Belanja</a>
                <a href="/new-in" class="hover:underline text-black">Terbaru</a>
                <a href="/our-story" class="hover:underline text-black"
                    >Cerita kami</a
                >
                <a href="/journal" class="hover:underline text-black">Jurnal</a>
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
                class="font-['Playfair_Display'] text-[26px] lg:text-[28px] font-bold tracking-tight text-black leading-none"
                >Texart</a
            >
            <div class="flex items-center gap-2.5">
                <Link
                    href={toUrl(shopIndex())}
                    aria-label="cari"
                    class="hidden lg:inline-flex size-9 items-center justify-center rounded-full bg-[#1AAE2B] border border-black shadow-[3px_3px_0_black] hover:translate-y-px hover:shadow-[2px_2px_0_black] transition"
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
                    aria-label="Buka daftar keinginan"
                    title="Daftar keinginan ({wishlist.count})"
                    class="hidden lg:inline-flex size-9 items-center justify-center rounded-full bg-[#1AAE2B] border border-black shadow-[3px_3px_0_black] hover:translate-y-px hover:shadow-[2px_2px_0_black] transition"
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
                <a href="/bag" class="text-[13px] font-medium text-black ml-1"
                    >Keranjang <span class="text-[#FF2E7A]">({cart.count})</span
                    ></a
                >
            </div>
        </div>
        {#if mobileOpen}
            <nav class="border-t border-black px-4 py-4 lg:hidden">
                <div class="grid gap-3 text-sm font-medium">
                    <Link
                        href="/shop"
                        onclick={() => (mobileOpen = false)}
                        class="hover:underline">Belanja</Link
                    >
                    <Link
                        href="/new-in"
                        onclick={() => (mobileOpen = false)}
                        class="hover:underline">Terbaru</Link
                    >
                    <Link
                        href="/our-story"
                        onclick={() => (mobileOpen = false)}
                        class="hover:underline">Cerita kami</Link
                    >
                    <Link
                        href="/journal"
                        onclick={() => (mobileOpen = false)}
                        class="hover:underline">Jurnal</Link
                    >
                    <div
                        class="flex items-center gap-4 border-t border-black/15 pt-3"
                    >
                        <Link
                            href={toUrl(wishlistRoute())}
                            onclick={() => (mobileOpen = false)}
                            class="hover:underline"
                            >Daftar keinginan ({wishlist.count})</Link
                        >
                        <Link
                            href={toUrl(shopIndex())}
                            onclick={() => (mobileOpen = false)}
                            class="hover:underline">Cari</Link
                        >
                    </div>
                </div>
            </nav>
        {/if}
    </header>

    <!-- HERO -->
    <section
        class="relative grid lg:grid-cols-2 border-b border-black lg:min-h-[640px]"
    >
        <div
            class="bg-[#D9FF5A] px-6 lg:px-10 py-10 lg:py-12 flex flex-col justify-center relative text-black overflow-visible"
        >
            <p
                class="text-[11px] tracking-[0.16em] uppercase font-semibold text-black/80 mb-4"
            >
                KOLEKSI KEMEJA KOTAK — 2026
            </p>
            <h1 class="font-black leading-[0.9] tracking-[-0.03em] text-black">
                <span class="block text-[52px] lg:text-[76px]"
                    >Motif klasik.</span
                >
                <span class="block text-[52px] lg:text-[76px]"
                    >Potongan modern.</span
                >
                <span
                    class="block font-['Playfair_Display'] italic font-normal text-[52px] lg:text-[76px] -mt-1"
                    >Untuk gaya Anda.</span
                >
            </h1>
            <p
                class="mt-5 text-[13px] leading-relaxed max-w-[340px] text-black/70"
            >
                Kemeja kotak dengan potongan modern, katun premium, dan warna
                yang punya karakter—dibuat untuk menemani setiap langkah Anda.
            </p>
            <div class="mt-7 flex flex-wrap items-center gap-3">
                <a
                    href="/shop"
                    class="inline-flex items-center gap-3 rounded-full bg-[#1AAE2B] text-white pl-6 pr-1.5 py-1.5 text-sm font-semibold border border-black shadow-[4px_4px_0_black] hover:translate-y-px hover:shadow-[2px_2px_0_black] transition"
                >
                    Lihat koleksi
                    <span
                        class="size-8 rounded-full bg-[#E4FF4F] text-black grid place-items-center border border-black"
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
                </a>
                <a
                    href="/shop"
                    class="inline-flex items-center rounded-full border border-black px-7 py-3 text-sm font-medium bg-transparent hover:bg-white/60 transition text-black"
                    >Temukan gaya Anda</a
                >
            </div>

            <!-- badge straddling border -->
            <img
                src="/img/ilustrasi-art.webp"
                alt="Koleksi kemeja fashion 2026"
                class="hidden lg:block absolute -right-[64px] top-[54%] z-20 size-[132px] object-contain drop-shadow-[3px_3px_0_rgba(0,0,0,1)] pointer-events-none select-none"
            />

            <!-- bottom black bar -->
            <div
                class="absolute bottom-0 left-0 right-0 bg-black text-white text-[10px] tracking-[0.18em] uppercase py-2.5 overflow-hidden whitespace-nowrap hidden lg:block"
            >
                <div class="inline-flex gap-6 animate-marquee">
                    <span>KEMEJA KOTAK KLASIK</span><span class="text-[#D9FF5A]"
                        >◆</span
                    >
                    <span>DIBUAT UNTUK HARI INI</span><span
                        class="text-[#D9FF5A]">◆</span
                    >
                    <span>BUKAN KEMEJA KOTAK BIASA</span><span
                        class="text-[#D9FF5A]">◆</span
                    >
                    <span>DIBUAT UNTUK HARI INI</span><span
                        class="text-[#D9FF5A]">◆</span
                    >
                    <span>KEMEJA KOTAK KLASIK</span><span class="text-[#D9FF5A]"
                        >◆</span
                    >
                    <span>DIBUAT UNTUK HARI INI</span><span
                        class="text-[#D9FF5A]">◆</span
                    >
                    <span>BUKAN KEMEJA KOTAK BIASA</span>
                </div>
            </div>
        </div>
        <div
            class="relative bg-[#4CA3FF] overflow-hidden min-h-[420px] lg:min-h-[640px]"
        >
            <img
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=80&auto=format&fit=crop"
                alt="hero"
                class="absolute inset-0 w-full h-full object-cover object-top"
            />
        </div>
    </section>

    <!-- MARQUEE mobile only (desktop handled inside hero left) -->
    <div
        class="lg:hidden bg-black text-white text-[10px] tracking-[0.18em] uppercase py-2.5 overflow-hidden whitespace-nowrap border-b border-black"
    >
        <div class="inline-flex gap-6 animate-marquee">
            <span>KEMEJA KOTAK KLASIK</span><span class="text-[#D9FF5A]">◆</span
            >
            <span>DIBUAT UNTUK HARI INI</span><span class="text-[#D9FF5A]"
                >◆</span
            >
            <span>BUKAN KEMEJA KOTAK BIASA</span>
        </div>
    </div>

    <!-- YOUR NEW FAVOURITES -->
    <section class="px-4 lg:px-8 py-12 lg:py-20 bg-[#FFFEF5] text-black">
        <div class="text-center mb-8 lg:mb-10">
            <p
                class="text-[10px] tracking-[0.2em] uppercase font-medium text-black/60"
            >
                PILIHAN / 01
            </p>
            <h2
                class="font-['Playfair_Display'] text-[36px] lg:text-[48px] font-bold tracking-tight text-black leading-none mt-1"
            >
                Favorit <span class="italic font-normal">baru Anda.</span>
            </h2>
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {#each products as p}
                <a
                    href="/shop/{p.slug}"
                    class="border border-black bg-white relative flex flex-col group cursor-pointer hover:shadow-[5px_5px_0px_0px_black] transition-all duration-200"
                >
                    <!-- top bar -->
                    <div class="flex items-center justify-between px-3 pt-3">
                        {#if p.hasNew}
                            <span
                                class="text-[9px] font-bold tracking-widest uppercase bg-[#E4FF4F] border border-black px-2 py-0.5 rounded-full text-black"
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
                            class="size-7 rounded-full grid place-items-center border border-black/0 transition-colors {wishlist.has(
                                p.slug,
                            )
                                ? 'bg-[#FF2E7A]'
                                : 'bg-[#E9FFB8] group-hover:bg-[#E4FF4F]'}"
                            aria-label={wishlist.has(p.slug)
                                ? `Hapus ${p.name} dari daftar keinginan`
                                : `Tambahkan ${p.name} ke daftar keinginan`}
                        >
                            <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill={wishlist.has(p.slug) ? 'black' : 'none'}
                                stroke="black"
                                stroke-width="1.6"
                                ><path
                                    d="M12 20s-6.2-4.4-8.6-8.6A4.2 4.2 0 0 1 12 6a4.2 4.2 0 0 1 8.6 5.4C18.2 15.6 12 20 12 20Z"
                                /></svg
                            >
                        </button>
                    </div>
                    <!-- image -->
                    <div class="aspect-[3/4] overflow-hidden bg-white flex">
                        <img
                            src={p.image}
                            alt={p.name}
                            class="w-full h-full object-cover {p.isModel
                                ? 'object-top'
                                : 'object-center'}"
                        />
                    </div>
                    <!-- meta -->
                    <div
                        class="bg-white group-hover:bg-[#E4FF4F] border-t border-transparent group-hover:border-black p-3 pt-3 mt-auto transition-colors"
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
                    </div></a
                >
            {/each}
        </div>
        <div class="text-center mt-8 lg:mt-10">
            <a
                href="/shop"
                class="inline-flex items-center gap-3 rounded-full border border-black bg-[#1AAE2B] py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white shadow-[4px_4px_0_black] transition hover:translate-y-px hover:shadow-[2px_2px_0_black]"
            >
                Lihat semua kemeja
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
                        ><path d="M5 12h14" /><path d="M13 6l7 6-7 6" /></svg
                    >
                </span>
            </a>
        </div>
    </section>

    <!-- BUILT FOR THE EVERYDAY FLEX -->
    <section class="grid lg:grid-cols-3 border-y border-black lg:min-h-[560px]">
        <div
            class="bg-[#D9FF5A] p-6 lg:px-10 lg:py-12 flex flex-col justify-center text-black lg:min-h-[560px]"
        >
            <p
                class="text-[11px] tracking-[0.14em] uppercase font-semibold text-black/70"
            >
                MENGAPA TEXART / 02
            </p>
            <h2 class="leading-[0.9] tracking-[-0.03em] mt-3 text-black">
                <span class="block font-black text-[38px] lg:text-[52px]"
                    >Dibuat untuk</span
                >
                <span
                    class="block font-['Playfair_Display'] italic font-normal text-[38px] lg:text-[52px]"
                    >setiap hari.</span
                >
            </h2>
            <p
                class="text-[13px] leading-relaxed text-black/70 mt-5 max-w-[320px]"
            >
                Kemeja yang bagus semakin nyaman setiap kali dipakai. Pilihan
                pertama untuk hari ini, dan hari-hari berikutnya.
            </p>
        </div>
        <div
            class="relative min-h-[420px] lg:min-h-[560px] overflow-hidden bg-[#4CA3FF] lg:border-x border-black border-t lg:border-t-0"
        >
            <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80&auto=format&fit=crop"
                alt="Kemeja untuk aktivitas sehari-hari"
                class="w-full h-full object-cover absolute inset-0"
            />
        </div>
        <div
            class="bg-[#D8C6FF] p-6 lg:px-8 lg:py-10 lg:min-h-[560px] flex flex-col justify-center"
        >
            <div class="grid grid-cols-2 gap-x-6">
                <!-- left column -->
                <div class="space-y-10">
                    <div class="text-black">
                        <div
                            class="size-10 rounded-full bg-[#D9FF5A] border border-black shadow-[3px_3px_0_black] grid place-items-center"
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="black"
                                stroke-width="1.7"
                                stroke-linejoin="round"
                                ><path d="M12 2 20 8 12 22 4 8Z" /><path
                                    d="M4 8h16"
                                /><path d="M12 2v14" /><path
                                    d="M8 8 12 14 16 8"
                                /></svg
                            >
                        </div>
                        <h4
                            class="text-[15px] font-bold mt-4 leading-none text-black"
                        >
                            Bahan premium
                        </h4>
                        <p
                            class="text-[11px] leading-relaxed text-black/60 mt-2"
                        >
                            Katun lembut dan sejuk dengan bobot yang terasa pas.
                        </p>
                    </div>
                    <div class="text-black">
                        <div
                            class="size-10 rounded-full bg-[#D9FF5A] border border-black shadow-[3px_3px_0_black] grid place-items-center"
                        >
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="black"
                                stroke-width="1.6"
                                ><path d="M12 3v18" /><path d="M3 12h18" /><path
                                    d="M7 7 17 17"
                                /><path d="M17 7 7 17" /><path
                                    d="M12 3 9 6h6L12 3Z"
                                /><path d="M12 21 15 18H9l3 3Z" /></svg
                            >
                        </div>
                        <h4
                            class="text-[15px] font-bold mt-4 leading-none text-black"
                        >
                            Potongan yang pas
                        </h4>
                        <p
                            class="text-[11px] leading-relaxed text-black/60 mt-2"
                        >
                            Leluasa bergerak, tetap rapi di bagian yang penting.
                        </p>
                    </div>
                </div>
                <!-- right column offset -->
                <div class="space-y-10 pt-8">
                    <div class="text-black">
                        <div
                            class="size-10 rounded-full bg-[#D9FF5A] border border-black shadow-[3px_3px_0_black] grid place-items-center"
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="black"
                                stroke-width="1.6"
                                ><path
                                    d="M12 3 14.5 8.5 20 10l-5.5 1.5L13 17 10.5 11.5 5 10l5.5-1.5L12 3Z"
                                /><path d="M19 13v2h2" /><path
                                    d="M19 15a2 2 0 0 0 2-2"
                                /><circle
                                    cx="19"
                                    cy="7"
                                    r="1"
                                    fill="black"
                                    stroke="none"
                                /></svg
                            >
                        </div>
                        <h4
                            class="text-[15px] font-bold mt-4 leading-none text-black"
                        >
                            Motif kotak modern
                        </h4>
                        <p
                            class="text-[11px] leading-relaxed text-black/60 mt-2"
                        >
                            Pola klasik dengan warna dan skala yang terasa baru.
                        </p>
                    </div>
                    <div class="text-black">
                        <div
                            class="size-10 rounded-full bg-[#D9FF5A] border border-black shadow-[3px_3px_0_black] grid place-items-center"
                        >
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="black"
                                stroke-width="1.6"
                                ><path d="M21 12a8 8 0 1 1-8-8" /><path
                                    d="M21 12V7h-5"
                                /><path d="M21 8 15 12" /></svg
                            >
                        </div>
                        <h4
                            class="text-[15px] font-bold mt-4 leading-none text-black"
                        >
                            Dibuat tahan lama
                        </h4>
                        <p
                            class="text-[11px] leading-relaxed text-black/60 mt-2"
                        >
                            Jahitan kuat dan hasil akhir rapi. Siap dipakai
                            berkali-kali.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- ONE CHECK THREE MOODS -->
    <section class="px-4 lg:px-8 py-12 lg:py-20 bg-[#FFFEF8] text-black">
        <p
            class="text-[11px] tracking-[0.18em] uppercase font-medium text-black/70"
        >
            TIGA CARA BERGAYA / 03
        </p>
        <h2
            class="font-['Playfair_Display'] text-[32px] lg:text-[48px] font-bold leading-[0.9] tracking-tight text-black mt-2"
        >
            Satu motif.<br /><span class="italic font-normal"
                >Tiga suasana.</span
            >
        </h2>
        <div
            class="grid lg:grid-cols-[1.15fr_0.95fr_0.9fr] gap-5 lg:gap-6 mt-8 lg:mt-10 items-start"
        >
            <!-- 1 — Weekend look (largest + offset shadow + centered pill) -->
            <div
                class="relative border border-black bg-white shadow-[7px_7px_0px_0px_black]"
            >
                <div class="relative overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80&auto=format&fit=crop"
                        class="w-full h-[460px] lg:h-[520px] object-cover"
                        alt="Gaya akhir pekan"
                    />
                    <div
                        class="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full border border-black bg-[#1AAE2B] py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white shadow-[4px_4px_0_black]"
                    >
                        Lihat gaya ini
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
                    </div>
                </div>
                <div class="bg-[#E4FF4F] border-t border-black p-4">
                    <p class="text-[15px] font-bold leading-none text-black">
                        Gaya akhir pekan
                    </p>
                    <p class="text-xs text-black/60 mt-1">
                        Tanpa banyak rencana, tetap tampil paling menonjol.
                    </p>
                </div>
            </div>
            <!-- 2 — Office, but easy (medium, offset down) -->
            <div
                class="relative border border-black bg-white overflow-hidden lg:mt-12"
            >
                <img
                    src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=700&q=80&auto=format&fit=crop"
                    class="w-full h-[400px] lg:h-[380px] object-cover"
                    alt="Gaya ke kantor"
                />
                <div class="bg-white border-t border-black p-4">
                    <p class="text-[15px] font-bold leading-none text-black">
                        Untuk kantor, tetap santai
                    </p>
                    <p class="text-xs text-black/60 mt-1">
                        Rapat pagi, santai setelah jam kerja.
                    </p>
                </div>
            </div>
            <!-- 3 — Casual hangout (smallest, offset further) -->
            <div
                class="relative border border-black bg-white overflow-hidden lg:mt-24"
            >
                <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=80&auto=format&fit=crop"
                    class="w-full h-[380px] lg:h-[340px] object-cover"
                    alt="Gaya hangout santai"
                />
                <div class="bg-white border-t border-black p-4">
                    <p class="text-[15px] font-bold leading-none text-black">
                        Santai bersama teman
                    </p>
                    <p class="text-xs text-black/60 mt-1">
                        Tampil rapi tanpa terlihat berusaha.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- THE FEEL / 04 — Soft enough to live in -->
    <section class="grid lg:grid-cols-2 border-y border-black lg:min-h-[560px]">
        <div
            class="relative min-h-[460px] lg:min-h-[560px] bg-[#C9E8FF] overflow-hidden"
        >
            <img
                src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=900&q=80&auto=format&fit=crop"
                class="absolute inset-0 w-full h-full object-cover object-center"
                alt="Tekstur kain yang lembut"
            />
        </div>
        <div
            class="bg-[#D9FF5A] p-6 lg:px-10 lg:py-12 flex flex-col justify-center text-black"
        >
            <p
                class="text-[11px] tracking-[0.16em] uppercase font-semibold text-black/70"
            >
                KENYAMANAN / 04
            </p>
            <h2 class="leading-[0.9] tracking-[-0.03em] mt-3 text-black">
                <span class="block font-black text-[42px] lg:text-[56px]"
                    >Lembut untuk</span
                >
                <span
                    class="block font-['Playfair_Display'] italic font-normal text-[42px] lg:text-[56px]"
                    >dipakai setiap hari.</span
                >
            </h2>
            <p
                class="mt-4 text-[13px] leading-relaxed text-black/70 max-w-[400px]"
            >
                Dibuat dari katun combed yang sejuk dan semakin lembut setiap
                kali dicuci. Nyaman dipakai, sampai Anda lupa sedang
                mengenakannya.
            </p>
            <div class="mt-8 w-full max-w-[520px]">
                <div
                    class="flex items-center justify-between py-3.5 border-b border-black/30"
                >
                    <span
                        class="text-[13px] font-medium tracking-wide text-black"
                        >150 GSM</span
                    >
                    <span class="text-[13px] text-black/60"
                        >Bobot ideal sehari-hari</span
                    >
                </div>
                <div
                    class="flex items-center justify-between py-3.5 border-b border-black/30"
                >
                    <span
                        class="text-[13px] font-medium tracking-wide text-black"
                        >SEJUK</span
                    >
                    <span class="text-[13px] text-black/60"
                        >Sirkulasi udara sepanjang hari</span
                    >
                </div>
                <div class="flex items-center justify-between py-3.5">
                    <span
                        class="text-[13px] font-medium tracking-wide text-black"
                        >TIDAK MUDAH MENYUSUT</span
                    >
                    <span class="text-[13px] text-black/60"
                        >Ukuran tetap pas setelah dicuci</span
                    >
                </div>
            </div>
            <a
                href="/our-story"
                class="mt-8 inline-flex items-center gap-3 self-start rounded-full bg-[#1AAE2B] text-white pl-6 pr-1.5 py-1.5 text-sm font-semibold border border-black shadow-[4px_4px_0_black] hover:translate-y-px hover:shadow-[2px_2px_0_black] transition"
            >
                Rasakan bedanya
                <span
                    class="size-8 rounded-full bg-[#D9FF5A] text-black grid place-items-center border border-black"
                >
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.7"
                        ><path
                            d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"
                        /><circle cx="12" cy="13" r="3.5" /></svg
                    >
                </span>
            </a>
        </div>
    </section>

    <!-- WORN & LOVED / 05 — Good words -->
    <section
        class="bg-[#C9B4FF] px-4 lg:px-8 py-12 lg:py-16 text-black border-y border-black/15"
    >
        <div
            class="flex flex-col lg:flex-row lg:items-start justify-between gap-6"
        >
            <div>
                <p
                    class="text-[11px] tracking-[0.14em] uppercase font-semibold text-black/70"
                >
                    DIPAKAI & DISUKAI / 05
                </p>
                <h2 class="leading-[0.9] tracking-[-0.03em] mt-3 text-black">
                    <span class="block font-black text-[36px] lg:text-[52px]"
                        >Cerita dari</span
                    >
                    <span
                        class="block font-['Playfair_Display'] italic font-normal text-[36px] lg:text-[52px]"
                        >mereka yang memakainya.</span
                    >
                </h2>
            </div>
            <div class="text-right shrink-0 lg:pt-2">
                <div
                    class="text-[64px] lg:text-[72px] font-black leading-none tracking-[-0.04em] text-black"
                >
                    4.9
                </div>
                <div class="flex items-center justify-end gap-0 mt-2">
                    <img
                        src="https://i.pravatar.cc/100?img=32"
                        class="size-9 rounded-full border-2 border-white object-cover"
                        alt=""
                    />
                    <img
                        src="https://i.pravatar.cc/100?img=33"
                        class="size-9 rounded-full border-2 border-white object-cover -ml-2"
                        alt=""
                    />
                    <img
                        src="https://i.pravatar.cc/100?img=34"
                        class="size-9 rounded-full border-2 border-white object-cover -ml-2"
                        alt=""
                    />
                    <div
                        class="inline-flex items-center gap-1.5 bg-[#D9FF5A] border border-black rounded-full px-2.5 py-1 -ml-2"
                    >
                        <span
                            class="size-6 rounded-full bg-white border border-black grid place-items-center text-[12px] font-bold"
                            >G</span
                        >
                        <span class="text-sm leading-none">★ 5.0</span>
                    </div>
                </div>
                <p class="text-xs text-black/60 mt-2">
                    dari 500+ ulasan terverifikasi
                </p>
            </div>
        </div>
        <div class="grid lg:grid-cols-3 gap-5 lg:gap-6 mt-10 lg:mt-12">
            {#each testimonials as t}
                <div
                    class="bg-[#FFFEF5] border border-black p-6 lg:p-7 flex flex-col"
                >
                    <div class="text-[#1AAE2B] leading-none select-none">
                        <svg
                            width="52"
                            height="38"
                            viewBox="0 0 52 30"
                            fill="currentColor"
                            ><path
                                d="M10 0 L14 6 L14 22 L6 22 L6 12 L0 12 L0 6 L6 0 Z M36 0 L40 6 L40 22 L32 22 L32 12 L26 12 L26 6 L32 0 Z"
                            /><rect x="0" y="22" width="18" height="8" /><rect
                                x="26"
                                y="22"
                                width="18"
                                height="8"
                            /></svg
                        >
                    </div>
                    <p class="text-[14px] leading-relaxed text-black/80 mt-6">
                        "{t.text}"
                    </p>
                    <div class="h-px bg-black/30 w-full mt-6"></div>
                    <div class="flex items-center gap-3 mt-5">
                        <img
                            src={t.avatar}
                            class="size-10 rounded-full object-cover border border-black/10"
                            alt=""
                        />
                        <div>
                            <p
                                class="text-sm font-bold leading-none text-black"
                            >
                                {t.name}
                            </p>
                            <p class="text-xs text-black/50 mt-1 capitalize">
                                {t.handle}
                            </p>
                        </div>
                    </div>
                </div>
            {/each}
        </div>
    </section>

    <!-- AS EASY AS / 06 — Find it. Wear it. -->
    <section
        class="bg-[#FFFEF5] px-4 lg:px-8 py-12 lg:py-16 text-black text-center"
    >
        <p
            class="text-[11px] tracking-[0.16em] uppercase font-semibold text-black/60"
        >
            SEMUDAH INI / 06
        </p>
        <h2 class="leading-[0.9] tracking-[-0.03em] mt-3 text-black">
            <span class="block font-black text-[36px] lg:text-[52px]"
                >Temukan. Kenakan.</span
            >
            <span
                class="block font-['Playfair_Display'] italic font-normal text-[36px] lg:text-[52px]"
                >Jadikan gaya Anda.</span
            >
        </h2>
        <div
            class="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 mt-10 lg:mt-14 relative max-w-6xl mx-auto"
        >
            <!-- progress line -->
            <div
                class="hidden lg:block absolute top-[28px] left-[10%] right-[10%] h-px bg-black/20"
            ></div>
            <div
                class="hidden lg:block absolute top-[28px] left-[10%] w-[40%] h-px bg-[#1AAE2B]"
            ></div>
            {#each [{ n: '01', t: 'Pilih motif', d: 'Temukan warna yang paling cocok dengan Anda.', icon: 'binoculars' }, { n: '02', t: 'Pilih potongan', d: 'Santai, regular, atau oversized.', icon: 'shirt' }, { n: '03', t: 'Pesan dengan mudah', d: 'Pembayaran cepat tanpa ribet.', icon: 'phone' }, { n: '04', t: 'Buka paketnya', d: 'Pengiriman cepat ke seluruh Bangladesh.', icon: 'box' }, { n: '05', t: 'Pakai berulang kali', d: 'Selebihnya, terserah Anda.', icon: 'repeat' }] as s}
                <div class="relative flex flex-col items-center text-center">
                    <div class="relative">
                        <div
                            class="size-14 lg:size-[56px] rounded-full bg-[#D9FF5A] border border-black shadow-[3px_3px_0_black] grid place-items-center"
                        >
                            {#if s.icon === 'binoculars'}
                                <svg
                                    width="34"
                                    height="34"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="black"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    ><circle cx="7" cy="14" r="4" /><circle
                                        cx="17"
                                        cy="14"
                                        r="4"
                                    /><path d="M7 10h10" /><path
                                        d="M9 10 V8 a1 1 0 0 1 1-1 h4 a1 1 0 0 1 1 1 v2"
                                    /><circle cx="7" cy="14" r="2" /><circle
                                        cx="17"
                                        cy="14"
                                        r="2"
                                    /></svg
                                >
                            {:else if s.icon === 'shirt'}
                                <svg
                                    width="34"
                                    height="34"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="black"
                                    stroke-width="1.15"
                                    stroke-linejoin="round"
                                    ><path
                                        d="M8 3 3 7l2 2 3-2v13h8V7l3 2 2-2-5-4-4 3-4-3Z"
                                    /><path d="M12 6v14" /><path
                                        d="M9 10h6"
                                    /><path d="M9 13h6" /></svg
                                >
                            {:else if s.icon === 'phone'}
                                <svg
                                    width="32"
                                    height="32"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="black"
                                    stroke-width="1.15"
                                    ><rect
                                        x="6"
                                        y="2"
                                        width="10"
                                        height="18"
                                        rx="1.5"
                                    /><circle
                                        cx="11"
                                        cy="17"
                                        r="1"
                                        fill="black"
                                        stroke="none"
                                    /><path d="M8 6h6" /><path
                                        d="M15 4l5 3-1 9-5-3V4Z"
                                    /><path d="M16 6l3 2" /><path
                                        d="M16 9l3 2"
                                    /><path d="M16 12l3 2" /><rect
                                        x="17"
                                        y="5"
                                        width="3"
                                        height="2"
                                        rx="0.5"
                                        fill="none"
                                    /><path d="M18 8h2" /><path
                                        d="M12 10l-3 3 3 3"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    /></svg
                                >
                            {:else if s.icon === 'box'}
                                <svg
                                    width="34"
                                    height="32"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="black"
                                    stroke-width="1.15"
                                    stroke-linejoin="round"
                                    ><path d="M3 9l9 4 9-4" /><path
                                        d="M3 9v8l9 4 9-4V9"
                                    /><path d="M12 13v8" /><path
                                        d="M8 5l-2-3"
                                    /><path d="M16 5l2-3" /><path
                                        d="M12 2v4"
                                    /><path d="M9 3l-1-2" /><path
                                        d="M15 3l1-2"
                                    /></svg
                                >
                            {:else}
                                <svg
                                    width="34"
                                    height="34"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="black"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    ><path d="M7 14h10l-1-3h-4" /><path
                                        d="M17 10l3 2-3 2"
                                    /><path d="M17 14H7l1 3h4" /><path
                                        d="M7 18l-3-2 3-2"
                                    /></svg
                                >
                            {/if}
                        </div>
                        <span
                            class="absolute -top-1.5 -right-1.5 text-[11px] font-medium text-black leading-none bg-[#FFFEF5] px-0.5"
                            >{s.n}</span
                        >
                    </div>
                    <p
                        class="text-[13px] font-bold mt-4 leading-none text-black"
                    >
                        {s.t}
                    </p>
                    <p
                        class="text-[11px] text-black/60 mt-1.5 leading-snug max-w-[160px]"
                    >
                        {s.d}
                    </p>
                </div>
            {/each}
        </div>
    </section>

    <!-- LIMITED CHECK — green inset card -->
    <section class="bg-[#FFFEF5] px-4 lg:px-12 py-6 lg:py-8">
        <div class="relative bg-[#239B3B] overflow-visible border border-black">
            <!-- lightning graphic left -->
            <div
                class="absolute left-0 top-0 bottom-0 w-[55%] lg:w-[38%] overflow-hidden pointer-events-none"
            >
                <svg
                    viewBox="0 0 320 420"
                    class="w-full h-full"
                    preserveAspectRatio="none"
                >
                    <g fill="#0F5A1A" opacity="0.95">
                        <path
                            d="M -10 140 L 130 140 L 70 200 L 210 200 L 90 300 L 160 300 L -10 450 Z"
                        />
                        <path
                            d="M -10 220 L 70 220 L 40 260 L 150 260 L 60 330 L 110 330 L -10 460 Z"
                            opacity="0.8"
                        />
                        <path
                            d="M -10 280 L 40 280 L 20 310 L 100 310 L 30 370 L 70 370 L -10 470 Z"
                            opacity="0.7"
                        />
                    </g>
                </svg>
            </div>
            <!-- star badge top-right straddling -->
            <img
                src="/img/ilustrasi-art.webp"
                alt="Kemeja fashion 2026"
                class="absolute -top-8 sm:-top-10 lg:-top-14 -right-1 sm:-right-2 lg:-right-4 z-20 size-[96px] sm:size-[128px] lg:size-[200px] object-contain drop-shadow-[4px_4px_0_rgba(0,0,0,0.85)] pointer-events-none select-none"
            />
            <div class="relative text-center px-6 lg:px-10 py-24 lg:py-32">
                <p
                    class="text-[11px] tracking-[0.16em] uppercase font-medium text-white/80"
                >
                    KOLEKSI TERBATAS / WARNA BERANI
                </p>
                <h2 class="leading-[0.9] tracking-[-0.02em] mt-2">
                    <span
                        class="block font-black text-[38px] lg:text-[52px] text-white"
                        >Motif kotak</span
                    >
                    <span
                        class="block font-['Playfair_Display'] italic font-normal text-[38px] lg:text-[52px] text-white"
                        >edisi terbatas.</span
                    >
                </h2>
                <p
                    class="text-[13px] leading-relaxed text-white/80 mt-4 max-w-[360px] mx-auto"
                >
                    Warna yang akan jadi bahan pembicaraan.<br />Tersedia dalam
                    waktu terbatas.
                </p>
                <div
                    class="flex items-center justify-center gap-2 mt-6 font-mono"
                >
                    <div class="text-center">
                        <div
                            class="text-[22px] font-bold text-[#D9FF5A] leading-none"
                        >
                            02
                        </div>
                        <div
                            class="text-[9px] tracking-widest uppercase text-white/60 mt-1"
                        >
                            HARI
                        </div>
                    </div>
                    <span class="text-[#D9FF5A] text-lg -mt-3">:</span>
                    <div class="text-center">
                        <div
                            class="text-[22px] font-bold text-[#D9FF5A] leading-none"
                        >
                            14
                        </div>
                        <div
                            class="text-[9px] tracking-widest uppercase text-white/60 mt-1"
                        >
                            JAM
                        </div>
                    </div>
                    <span class="text-[#D9FF5A] text-lg -mt-3">:</span>
                    <div class="text-center">
                        <div
                            class="text-[22px] font-bold text-[#D9FF5A] leading-none"
                        >
                            36
                        </div>
                        <div
                            class="text-[9px] tracking-widest uppercase text-white/60 mt-1"
                        >
                            MENIT
                        </div>
                    </div>
                </div>
                <a
                    href="/shop"
                    class="mt-7 inline-flex items-center gap-3 rounded-full bg-[#E8FF9A] text-black pl-6 pr-1.5 py-1.5 text-sm font-bold border border-black shadow-[4px_4px_0_black] hover:translate-y-px hover:shadow-[2px_2px_0_black] transition"
                >
                    Belanja sebelum habis
                    <span
                        class="size-8 rounded-full bg-[#239B3B] text-white grid place-items-center border border-black"
                    >
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="white"
                            stroke-width="1.7"
                            ><path
                                d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"
                            /><circle cx="12" cy="13" r="3.5" /></svg
                        >
                    </span>
                </a>
            </div>
        </div>
    </section>

    <!-- FOOTER -->
    <footer class="bg-[#080A08] text-white px-4 lg:px-12 pt-12 lg:pt-14 pb-6">
        <!-- top row -->
        <div
            class="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pb-12 border-b border-white/20"
        >
            <div class="shrink-0">
                <div
                    class="text-[#D9FF5A] leading-none tracking-[-0.04em] font-black italic text-[56px] lg:text-[72px]"
                    style="font-family: 'Instrument Sans', sans-serif; font-style: italic; font-weight: 900; letter-spacing: -0.06em;"
                >
                    Texart
                </div>
            </div>
            <p
                class="text-[13px] leading-relaxed text-white max-w-[260px] lg:text-left lg:pt-3"
            >
                Kemeja kotak untuk hari-hari yang<br />penuh kejutan.
            </p>
            <div class="w-full lg:w-[280px] lg:pt-1">
                <p class="text-[13px] text-white">
                    Dapatkan kabar terbaik langsung di inbox Anda.
                </p>
                <label
                    class="flex items-center border-b border-white/60 mt-4 pb-2 group focus-within:border-white transition-colors"
                >
                    <input
                        placeholder="Alamat email Anda"
                        class="flex-1 bg-transparent text-[13px] placeholder:text-white/40 text-white outline-none"
                    />
                    <button
                        class="text-[#D9FF5A] text-lg leading-none ml-3 shrink-0"
                        aria-label="Berlangganan">→</button
                    >
                </label>
            </div>
        </div>
        <!-- link columns -->
        <div
            class="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 py-10 border-b border-white/20"
        >
            <div>
                <p
                    class="text-[11px] tracking-[0.18em] uppercase text-[#D9FF5A] mb-4"
                >
                    BELANJA
                </p>
                <ul class="space-y-2.5 text-[13px] text-white">
                    <li>
                        <a href="/shop" class="hover:underline">Semua kemeja</a>
                    </li>
                    <li>
                        <a href="/new-in" class="hover:underline"
                            >Produk terbaru</a
                        >
                    </li>
                    <li>
                        <a href="/shop" class="hover:underline">Terlaris</a>
                    </li>
                    <li>
                        <a href="/shop" class="hover:underline"
                            >Koleksi terbatas</a
                        >
                    </li>
                </ul>
            </div>
            <div>
                <p
                    class="text-[11px] tracking-[0.18em] uppercase text-[#D9FF5A] mb-4"
                >
                    BANTUAN
                </p>
                <ul class="space-y-2.5 text-[13px] text-white">
                    <li>
                        <a href="/help#track-order" class="hover:underline"
                            >Lacak pesanan</a
                        >
                    </li>
                    <li>
                        <a href="/help#shipping-returns" class="hover:underline"
                            >Pengiriman & pengembalian</a
                        >
                    </li>
                    <li>
                        <a href="/help#shipping-returns" class="hover:underline"
                            >Kebijakan penukaran</a
                        >
                    </li>
                    <li>
                        <a href="/help#faqs" class="hover:underline">FAQ</a>
                    </li>
                </ul>
            </div>
            <div>
                <p
                    class="text-[11px] tracking-[0.18em] uppercase text-[#D9FF5A] mb-4"
                >
                    TENTANG
                </p>
                <ul class="space-y-2.5 text-[13px] text-white">
                    <li>
                        <a href="/our-story" class="hover:underline"
                            >Cerita kami</a
                        >
                    </li>
                    <li>
                        <a href="/journal" class="hover:underline">Jurnal</a>
                    </li>
                    <li>
                        <a href="/help#careers" class="hover:underline"
                            >Karier</a
                        >
                    </li>
                    <li>
                        <a href="/help#contact" class="hover:underline"
                            >Kontak</a
                        >
                    </li>
                </ul>
            </div>
            <div>
                <p
                    class="text-[11px] tracking-[0.18em] uppercase text-[#D9FF5A] mb-4"
                >
                    IKUTI
                </p>
                <ul class="space-y-2.5 text-[13px] text-white">
                    <li>
                        <a
                            href="https://www.instagram.com/"
                            target="_blank"
                            rel="noreferrer"
                            class="hover:underline">Instagram</a
                        >
                    </li>
                    <li>
                        <a
                            href="https://www.tiktok.com/"
                            target="_blank"
                            rel="noreferrer"
                            class="hover:underline">TikTok</a
                        >
                    </li>
                    <li>
                        <a
                            href="https://www.pinterest.com/"
                            target="_blank"
                            rel="noreferrer"
                            class="hover:underline">Pinterest</a
                        >
                    </li>
                    <li>
                        <a
                            href="https://www.facebook.com/"
                            target="_blank"
                            rel="noreferrer"
                            class="hover:underline">Facebook</a
                        >
                    </li>
                </ul>
            </div>
        </div>
        <div
            class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 pt-6 text-[11px] tracking-[0.08em] uppercase text-white/40"
        >
            <span>©2026 TEXART. DIBUAT DENGAN CINTA DI BANGLADESH.</span>
            <span class="tracking-[0.14em]">VISA MASTERCARD bKASH NAGAD</span>
        </div>
    </footer>
</ShopLayout>

<style>
    @keyframes marquee {
        0% {
            transform: translateX(0);
        }
        100% {
            transform: translateX(-25%);
        }
    }
    .animate-marquee {
        animation: marquee 20s linear infinite;
    }
</style>
