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

    <section
        class="border-b border-black bg-[#D9FF5A] px-4 py-12 lg:px-8 lg:py-16"
    >
        <div class="mx-auto max-w-2xl text-center">
            <div
                class="mx-auto grid size-16 place-items-center rounded-full border border-black bg-[#1AAE2B] text-3xl text-white"
            >
                ✓
            </div>
            <p
                class="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-black/60"
            >
                PESANAN / 03
            </p>
            <h1
                class="mt-2 text-[36px] font-black leading-none tracking-[-0.03em] lg:text-[52px]"
            >
                Terima kasih—pesanan Anda sudah diterima.
            </h1>
            <p
                class="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-black/65"
            >
                Permintaan pesanan Anda sudah kami terima. Kami akan segera
                mengonfirmasi detail dan waktu pengirimannya.
            </p>
        </div>
    </section>

    <section class="bg-[#FFFEF5] px-4 py-12 lg:px-8 lg:py-16">
        <div
            class="mx-auto max-w-xl border border-black bg-white p-6 text-center lg:p-10"
        >
            <p
                class="text-xs font-bold uppercase tracking-[0.16em] text-black/50"
            >
                Apa yang terjadi selanjutnya
            </p>
            <div class="mt-6 grid gap-4 text-left sm:grid-cols-3">
                <div>
                    <p class="text-lg font-black">01</p>
                    <p class="mt-1 text-sm font-bold">Kami konfirmasi</p>
                    <p class="mt-1 text-xs leading-relaxed text-black/55">
                        Tim kami memeriksa detail pesanan Anda.
                    </p>
                </div>
                <div>
                    <p class="text-lg font-black">02</p>
                    <p class="mt-1 text-sm font-bold">Kami siapkan</p>
                    <p class="mt-1 text-xs leading-relaxed text-black/55">
                        Kemeja Anda dikemas dengan penuh perhatian.
                    </p>
                </div>
                <div>
                    <p class="text-lg font-black">03</p>
                    <p class="mt-1 text-sm font-bold">Kami kirim</p>
                    <p class="mt-1 text-xs leading-relaxed text-black/55">
                        Anda akan mendapat kabar tentang pengiriman.
                    </p>
                </div>
            </div>
            <Link
                href={toUrl(shopIndex())}
                class="mt-8 inline-flex rounded-full border border-black bg-[#1AAE2B] px-6 py-3 text-sm font-bold text-white shadow-[4px_4px_0_black] transition hover:translate-y-px hover:shadow-[2px_2px_0_black]"
            >
                Lanjut belanja
            </Link>
        </div>
    </section>

    <ShopFooter />
</div>
