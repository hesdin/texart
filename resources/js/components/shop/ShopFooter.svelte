<script lang="ts">
    import { Link } from '@inertiajs/svelte';
    import { help, journal, newIn, ourStory } from '@/routes';
    import { index as shopIndex } from '@/routes/shop';
    import { toUrl } from '@/lib/utils';

    let email = $state('');
    let subscribed = $state(false);

    function subscribe(event: SubmitEvent): void {
        event.preventDefault();

        if (!email.trim()) return;

        subscribed = true;
        email = '';
    }
</script>

<footer class="bg-[#080A08] text-white px-4 lg:px-12 pt-12 lg:pt-14 pb-6">
    <div
        class="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pb-12 border-b border-white/20"
    >
        <div class="shrink-0">
            <div
                class="text-[#D9FF5A] leading-none tracking-[-0.06em] font-black italic text-[56px] lg:text-[72px]"
            >
                Texart
            </div>
        </div>
        <p class="text-[13px] leading-relaxed text-white max-w-[260px] lg:pt-3">
            Kemeja kotak untuk hari-hari yang<br />penuh kejutan.
        </p>
        <div class="w-full lg:w-[280px] lg:pt-1">
            <p class="text-[13px] text-white">
                Dapatkan kabar terbaik langsung di inbox Anda.
            </p>
            <form onsubmit={subscribe} class="mt-4">
                <label
                    class="flex items-center border-b border-white/60 pb-2 group focus-within:border-white transition-colors"
                >
                    <span class="sr-only">Alamat email</span>
                    <input
                        bind:value={email}
                        type="email"
                        required
                        placeholder="Alamat email Anda"
                        class="flex-1 bg-transparent text-[13px] placeholder:text-white/40 text-white outline-none"
                    />
                    <button
                        type="submit"
                        class="text-[#D9FF5A] text-lg leading-none ml-3 shrink-0"
                        aria-label="Berlangganan">→</button
                    >
                </label>
                {#if subscribed}
                    <p
                        class="mt-2 text-[11px] text-[#D9FF5A]"
                        aria-live="polite"
                    >
                        Anda sudah terdaftar. ✓
                    </p>
                {/if}
            </form>
        </div>
    </div>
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
                    <Link href={toUrl(shopIndex())} class="hover:underline"
                        >Semua kemeja</Link
                    >
                </li>
                <li>
                    <Link href={toUrl(newIn())} class="hover:underline"
                        >Produk terbaru</Link
                    >
                </li>
                <li>
                    <Link href={toUrl(shopIndex())} class="hover:underline"
                        >Terlaris</Link
                    >
                </li>
                <li>
                    <Link href={toUrl(shopIndex())} class="hover:underline"
                        >Koleksi terbatas</Link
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
                    <Link
                        href={`${toUrl(help())}#track-order`}
                        class="hover:underline">Lacak pesanan</Link
                    >
                </li>
                <li>
                    <Link
                        href={`${toUrl(help())}#shipping-returns`}
                        class="hover:underline">Pengiriman & pengembalian</Link
                    >
                </li>
                <li>
                    <Link
                        href={`${toUrl(help())}#shipping-returns`}
                        class="hover:underline">Kebijakan penukaran</Link
                    >
                </li>
                <li>
                    <Link href={`${toUrl(help())}#faqs`} class="hover:underline"
                        >FAQ</Link
                    >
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
                    <Link href={toUrl(ourStory())} class="hover:underline"
                        >Cerita kami</Link
                    >
                </li>
                <li>
                    <Link href={toUrl(journal())} class="hover:underline"
                        >Jurnal</Link
                    >
                </li>
                <li>
                    <Link
                        href={`${toUrl(help())}#careers`}
                        class="hover:underline">Karier</Link
                    >
                </li>
                <li>
                    <Link
                        href={`${toUrl(help())}#contact`}
                        class="hover:underline">Kontak</Link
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
