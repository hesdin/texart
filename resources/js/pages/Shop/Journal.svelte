<script lang="ts">
    import { Link } from '@inertiajs/svelte';
    import ShopFooter from '@/components/shop/ShopFooter.svelte';
    import ShopHeader from '@/components/shop/ShopHeader.svelte';
    import { journalArticles } from '@/lib/journal';
    import { show as journalShow } from '@/routes/journal';
    import { toUrl } from '@/lib/utils';

    const [featured, ...articles] = journalArticles;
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
            JURNAL / 04
        </p>
        <div
            class="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
            <h1
                class="max-w-3xl text-[52px] font-black leading-[0.88] tracking-[-0.04em] lg:text-[88px]"
            >
                Catatan tentang pakaian,<br /><span
                    class="font-['Playfair_Display'] font-normal italic"
                    >warna, dan kehidupan.</span
                >
            </h1>
            <p class="max-w-sm text-sm leading-relaxed text-black/65">
                Kumpulan ide, catatan proses, dan saran praktis dari orang-orang
                di balik motif kotak.
            </p>
        </div>
    </section>

    <section class="grid border-b border-black lg:grid-cols-[1.1fr_0.9fr]">
        <Link
            href={toUrl(journalShow(featured.slug))}
            class="group relative min-h-[420px] overflow-hidden border-b border-black bg-black lg:border-b-0 lg:border-r"
        >
            <img
                src={featured.image}
                alt={featured.title}
                class="absolute inset-0 h-full w-full object-cover opacity-75 transition duration-500 group-hover:scale-[1.03]"
            />
            <div
                class="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"
            ></div>
            <div
                class="relative flex min-h-[420px] flex-col justify-end p-5 text-white lg:p-8"
            >
                <p
                    class="text-[10px] font-bold uppercase tracking-[0.16em] text-[#D9FF5A]"
                >
                    Pilihan utama · {featured.category}
                </p>
                <h2
                    class="mt-3 max-w-xl text-3xl font-black leading-none tracking-[-0.03em] lg:text-5xl"
                >
                    {featured.title}
                </h2>
                <p class="mt-4 max-w-lg text-sm leading-relaxed text-white/70">
                    {featured.excerpt}
                </p>
                <span
                    class="mt-6 text-xs font-bold underline underline-offset-4"
                    >Baca ceritanya ↗</span
                >
            </div>
        </Link>
        <div
            class="flex flex-col justify-center bg-[#E8FF9A] px-5 py-10 lg:px-8"
        >
            <p
                class="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/50"
            >
                CATATAN EDITOR
            </p>
            <p
                class="mt-4 max-w-md text-2xl font-black leading-tight tracking-[-0.03em] lg:text-4xl"
            >
                “Pakaian seharusnya memberi Anda lebih banyak ruang untuk
                menjadi diri sendiri.”
            </p>
            <p class="mt-6 text-xs uppercase tracking-[0.12em] text-black/50">
                — Tim Texart
            </p>
        </div>
    </section>

    <section class="bg-[#FFFEF5] px-4 py-10 lg:px-8 lg:py-14">
        <div class="flex items-end justify-between gap-4">
            <div>
                <p
                    class="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/50"
                >
                    DARI JURNAL
                </p>
                <h2
                    class="mt-2 text-3xl font-black leading-none tracking-[-0.03em] lg:text-5xl"
                >
                    Terus membaca.
                </h2>
            </div>
            <span class="text-xs text-black/50"
                >{articles.length} cerita lainnya</span
            >
        </div>
        <div class="mt-8 grid gap-6 md:grid-cols-3">
            {#each articles as article}
                <Link
                    href={toUrl(journalShow(article.slug))}
                    class="group border border-black bg-white transition hover:shadow-[5px_5px_0_black]"
                >
                    <div class="aspect-[4/3] overflow-hidden bg-white">
                        <img
                            src={article.image}
                            alt={article.title}
                            class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                        />
                    </div>
                    <div class="border-t border-black p-4">
                        <div
                            class="flex items-center justify-between gap-3 text-[10px] font-bold uppercase tracking-[0.14em] text-black/50"
                        >
                            <span>{article.category}</span><span
                                >{article.date}</span
                            >
                        </div>
                        <h3
                            class="mt-4 text-xl font-black leading-none tracking-[-0.02em]"
                        >
                            {article.title}
                        </h3>
                        <p class="mt-3 text-sm leading-relaxed text-black/60">
                            {article.excerpt}
                        </p>
                        <p
                            class="mt-5 text-xs font-bold underline underline-offset-4"
                        >
                            Baca selengkapnya ↗
                        </p>
                    </div>
                </Link>
            {/each}
        </div>
    </section>

    <ShopFooter />
</div>
