<script lang="ts">
    import { Link } from '@inertiajs/svelte';
    import ShopFooter from '@/components/shop/ShopFooter.svelte';
    import ShopHeader from '@/components/shop/ShopHeader.svelte';
    import { index as shopIndex } from '@/routes/shop';
    import { toUrl } from '@/lib/utils';
</script>

<div
    class="min-h-screen bg-[#FFFEF5] font-[Instrument_Sans] antialiased text-black"
>
    <ShopHeader />

    <section class="grid border-b border-black lg:grid-cols-[1.2fr_0.8fr]">
        <div class="bg-[#D9FF5A] px-4 py-12 lg:px-8 lg:py-20">
            <p
                class="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/60"
            >
                CERITA KAMI / 03
            </p>
            <h1
                class="mt-4 max-w-4xl text-[50px] font-black leading-[0.88] tracking-[-0.04em] lg:text-[92px]"
            >
                Kami membuat pakaian<br />
                <span class="font-['Playfair_Display'] font-normal italic"
                    >untuk kehidupan nyata.</span
                >
            </h1>
            <p class="mt-7 max-w-lg text-sm leading-relaxed text-black/65">
                Texart dimulai dari satu pertanyaan sederhana: mengapa kemeja
                sehari-hari harus terasa seperti pilihan terakhir?
            </p>
        </div>
        <div
            class="relative min-h-[360px] overflow-hidden border-t border-black bg-[#E8FF9A] lg:border-l lg:border-t-0"
        >
            <img
                src="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=1200&q=80&auto=format&fit=crop"
                alt="Seseorang mengenakan kemeja bermotif"
                class="h-full w-full object-cover mix-blend-multiply"
            />
            <span
                class="absolute bottom-4 left-4 rounded-full border border-black bg-[#D9FF5A] px-3 py-1 text-[10px] font-bold uppercase tracking-widest"
                >Dibuat untuk dijalani</span
            >
        </div>
    </section>

    <section
        class="grid gap-10 border-b border-black px-4 py-12 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-20"
    >
        <div>
            <p
                class="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/50"
            >
                VERSI SINGKAT
            </p>
            <h2
                class="mt-3 max-w-sm text-3xl font-black leading-none tracking-[-0.03em] lg:text-5xl"
            >
                Motif kotak adalah titik awal kami.
            </h2>
        </div>
        <div
            class="grid max-w-2xl gap-5 text-base leading-relaxed text-black/70 lg:text-lg"
        >
            <p>
                Kami adalah label pakaian kecil yang dibangun dari satu pola
                akrab dan segala cara untuk mengubahnya. Texart hadir untuk
                hari-hari yang membutuhkan sedikit warna, struktur, dan pakaian
                yang dapat mengikuti aktivitas Anda.
            </p>
            <p>
                Kemeja kami dirancang dalam koleksi terbatas, dibuat dari katun
                sejuk, dan dipotong dengan ruang gerak yang cukup. Kami peduli
                pada detail yang Anda rasakan, bukan detail yang harus
                dijelaskan.
            </p>
            <p>
                Karena pakaian terbaik tidak meminta Anda menjadi orang lain.
                Pakaian itu hanya membuat Anda lebih mudah menjadi diri sendiri.
            </p>
        </div>
    </section>

    <section
        class="border-b border-black bg-[#080A08] px-4 py-12 text-white lg:px-8 lg:py-16"
    >
        <p
            class="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D9FF5A]"
        >
            YANG KAMI PERCAYAI
        </p>
        <div class="mt-8 grid gap-8 lg:grid-cols-3 lg:gap-12">
            <div>
                <p class="text-4xl font-black text-[#D9FF5A]">01</p>
                <h2 class="mt-3 text-xl font-bold">
                    Kenyamanan adalah keputusan desain.
                </h2>
                <p class="mt-3 text-sm leading-relaxed text-white/60">
                    Potongan santai, bahan yang apa adanya, dan detail yang
                    tetap terasa nyaman jauh setelah kesan pertama.
                </p>
            </div>
            <div>
                <p class="text-4xl font-black text-[#D9FF5A]">02</p>
                <h2 class="mt-3 text-xl font-bold">
                    Hal yang akrab tetap bisa terasa baru.
                </h2>
                <p class="mt-3 text-sm leading-relaxed text-white/60">
                    Kami terus kembali ke motif kotak karena selalu ada warna,
                    skala, atau suasana baru untuk ditemukan.
                </p>
            </div>
            <div>
                <p class="text-4xl font-black text-[#D9FF5A]">03</p>
                <h2 class="mt-3 text-xl font-bold">
                    Kenakan dengan cara Anda.
                </h2>
                <p class="mt-3 text-sm leading-relaxed text-white/60">
                    Tidak ada satu seragam Texart. Aturan gaya terbaik adalah
                    aturan yang membuat Anda siap melangkah keluar.
                </p>
            </div>
        </div>
    </section>

    <section
        class="flex flex-col items-start justify-between gap-6 bg-[#E8FF9A] px-4 py-10 lg:flex-row lg:items-center lg:px-8 lg:py-14"
    >
        <div>
            <p
                class="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/50"
            >
                SIAP BERTEMU MOTIF KOTAK?
            </p>
            <h2
                class="mt-2 text-3xl font-black leading-none tracking-[-0.03em] lg:text-5xl"
            >
                Temukan favorit berikutnya.
            </h2>
        </div>
        <Link
            href={toUrl(shopIndex())}
            class="inline-flex items-center gap-3 rounded-full border border-black bg-[#1AAE2B] py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white shadow-[4px_4px_0_black] transition hover:translate-y-px hover:shadow-[2px_2px_0_black]"
        >
            Jelajahi koleksi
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
        </Link>
        >
    </section>

    <ShopFooter />
</div>
