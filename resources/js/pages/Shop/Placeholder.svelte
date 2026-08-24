<script lang="ts">
    import ShopFooter from '@/components/shop/ShopFooter.svelte';
    import ShopHeader from '@/components/shop/ShopHeader.svelte';

    const { title, label } = $props<{ title: string; label: string }>();
</script>

<div class="min-h-screen bg-white font-[Instrument_Sans] antialiased">
    <ShopHeader />
    <section
        class="bg-[#D9FF5A] border-b border-black px-4 lg:px-8 py-12 lg:py-16"
    >
        <p
            class="text-[11px] tracking-[0.16em] uppercase font-semibold text-black/60"
        >
            {label}
        </p>
        <h1
            class="font-black text-[36px] lg:text-[52px] tracking-[-0.03em] mt-2 text-black leading-none"
        >
            {title}
        </h1>
        <p class="text-[13px] text-black/60 mt-4 max-w-[480px]">
            Halaman ini segera hadir. Kami sedang merangkai ceritanya—nantikan
            rilis, lookbook, dan ide di balik setiap motif kotak.
        </p>
        <a
            href="/shop"
            class="mt-6 inline-flex rounded-full bg-black text-white px-6 py-2.5 text-sm font-bold"
            >Kembali ke belanja</a
        >
    </section>
    <section
        class="bg-[#FFFEF5] px-4 lg:px-8 py-16 text-center text-sm text-black/50"
    >
        Konten lainnya segera hadir…
    </section>
    <ShopFooter />
</div>
