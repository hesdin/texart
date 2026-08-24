<script lang="ts">
    import { Link } from '@inertiajs/svelte';
    import ShopFooter from '@/components/shop/ShopFooter.svelte';
    import ShopHeader from '@/components/shop/ShopHeader.svelte';
    import { index as shopIndex } from '@/routes/shop';
    import { toUrl } from '@/lib/utils';

    let openQuestion = $state<string | null>('shipping');

    const questions = [
        {
            id: 'shipping',
            title: 'Berapa lama pengiriman berlangsung?',
            answer: 'Pengiriman standar membutuhkan 3–5 hari kerja. Pengiriman ekspres membutuhkan 1–2 hari kerja di area yang didukung.',
        },
        {
            id: 'returns',
            title: 'Bisakah saya mengembalikan atau menukar barang?',
            answer: 'Bisa. Ajukan pengembalian dalam 30 hari setelah barang diterima, selama barang belum dipakai, dicuci, dan masih dalam kondisi asli.',
        },
        {
            id: 'sizing',
            title: 'Ukuran apa yang sebaiknya saya pilih?',
            answer: 'Kemeja kami memiliki potongan santai dan sesuai ukuran. Jika Anda menyukai potongan yang lebih pas, pilih satu ukuran lebih kecil. Halaman produk mencantumkan ukuran yang tersedia untuk setiap gaya.',
        },
        {
            id: 'care',
            title: 'Bagaimana cara merawat kemeja saya?',
            answer: 'Cuci dengan mesin menggunakan air dingin bersama warna serupa, hindari pemutih, dan jemur dengan hanger jika memungkinkan. Setrika dengan suhu rendah agar motif kotak tetap rapi.',
        },
    ];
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
            PUSAT BANTUAN / 04
        </p>
        <h1
            class="mt-4 max-w-4xl text-[50px] font-black leading-[0.88] tracking-[-0.04em] lg:text-[92px]"
        >
            Jawaban untuk<br />
            <span class="font-['Playfair_Display'] font-normal italic"
                >semua yang Anda butuhkan.</span
            >
        </h1>
        <p class="mt-7 max-w-lg text-sm leading-relaxed text-black/65">
            Pengiriman, pengembalian, ukuran, dan semua hal yang perlu Anda
            ketahui sebelum favorit berikutnya tiba.
        </p>
    </section>

    <section class="grid border-b border-black lg:grid-cols-3">
        <div
            id="track-order"
            class="border-b border-black bg-[#E8FF9A] px-4 py-10 lg:border-r lg:border-b-0 lg:px-8 lg:py-14"
        >
            <p
                class="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/50"
            >
                LACAK PESANAN
            </p>
            <h2
                class="mt-3 text-3xl font-black leading-none tracking-[-0.03em]"
            >
                Di mana pesanan saya?
            </h2>
            <p class="mt-5 text-sm leading-relaxed text-black/65">
                Setelah pesanan meninggalkan tempat kami, detail pelacakan akan
                dikirim ke email Anda. Jika membutuhkan bantuan, hubungi kami
                dengan nomor pesanan Anda.
            </p>
            <a
                href="mailto:hello@texart.test"
                class="mt-6 inline-flex rounded-full border border-black bg-white px-5 py-2.5 text-xs font-bold transition hover:bg-[#D9FF5A]"
                >Hubungi dukungan</a
            >
        </div>
        <div
            id="shipping-returns"
            class="border-b border-black bg-[#D8C6FF] px-4 py-10 lg:border-r lg:border-b-0 lg:px-8 lg:py-14"
        >
            <p
                class="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/50"
            >
                PENGIRIMAN & PENGEMBALIAN
            </p>
            <h2
                class="mt-3 text-3xl font-black leading-none tracking-[-0.03em]"
            >
                Mudah sejak awal hingga akhir.
            </h2>
            <p class="mt-5 text-sm leading-relaxed text-black/65">
                Pengiriman standar dan ekspres tersedia saat pembayaran.
                Pengembalian dan penukaran diterima dalam 30 hari untuk barang
                yang memenuhi syarat.
            </p>
            <a
                href="#faqs"
                class="mt-6 inline-flex rounded-full border border-black bg-white px-5 py-2.5 text-xs font-bold transition hover:bg-[#D9FF5A]"
                >Baca FAQ</a
            >
        </div>
        <div
            id="contact"
            class="bg-[#1AAE2B] px-4 py-10 text-white lg:px-8 lg:py-14"
        >
            <p
                class="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60"
            >
                KONTAK
            </p>
            <h2
                class="mt-3 text-3xl font-black leading-none tracking-[-0.03em]"
            >
                Masih penasaran?
            </h2>
            <p class="mt-5 text-sm leading-relaxed text-white/75">
                Sampaikan kebutuhan Anda dan tim kecil kami akan membalas dalam
                satu hari kerja.
            </p>
            <a
                href="mailto:hello@texart.test"
                class="mt-6 inline-flex rounded-full border border-black bg-[#D9FF5A] px-5 py-2.5 text-xs font-bold text-black transition hover:bg-white"
                >hello@texart.test</a
            >
        </div>
    </section>

    <section
        id="faqs"
        class="grid gap-10 border-b border-black px-4 py-12 lg:grid-cols-[0.7fr_1.3fr] lg:px-8 lg:py-20"
    >
        <div>
            <p
                class="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/50"
            >
                FAQ
            </p>
            <h2
                class="mt-3 max-w-sm text-4xl font-black leading-none tracking-[-0.04em] lg:text-6xl"
            >
                Jawaban singkatnya.
            </h2>
        </div>
        <div class="border-t border-black">
            {#each questions as question}
                <div class="border-b border-black">
                    <button
                        type="button"
                        onclick={() =>
                            (openQuestion =
                                openQuestion === question.id
                                    ? null
                                    : question.id)}
                        class="flex w-full items-center justify-between gap-6 py-5 text-left"
                        aria-expanded={openQuestion === question.id}
                    >
                        <span class="text-base font-bold lg:text-lg"
                            >{question.title}</span
                        >
                        <span class="text-2xl font-light" aria-hidden="true"
                            >{openQuestion === question.id ? '−' : '+'}</span
                        >
                    </button>
                    {#if openQuestion === question.id}
                        <p
                            class="max-w-2xl pb-5 text-sm leading-relaxed text-black/65"
                        >
                            {question.answer}
                        </p>
                    {/if}
                </div>
            {/each}
        </div>
    </section>

    <section
        id="careers"
        class="flex flex-col items-start justify-between gap-6 bg-[#E8FF9A] px-4 py-10 lg:flex-row lg:items-center lg:px-8 lg:py-14"
    >
        <div>
            <p
                class="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/50"
            >
                BINGUNG HARUS MULAI DARI MANA?
            </p>
            <h2
                class="mt-2 text-3xl font-black leading-none tracking-[-0.03em] lg:text-5xl"
            >
                Lihat semua gaya.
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
