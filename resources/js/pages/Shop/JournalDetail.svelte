<script lang="ts">
    import { Link } from '@inertiajs/svelte';
    import ShopFooter from '@/components/shop/ShopFooter.svelte';
    import ShopHeader from '@/components/shop/ShopHeader.svelte';
    import { journalArticles } from '@/lib/journal';
    import { journal as journalIndex } from '@/routes';
    import { show as journalShow } from '@/routes/journal';
    import { toUrl } from '@/lib/utils';

    const { slug } = $props<{ slug: string }>();
    const article = $derived(
        journalArticles.find((item) => item.slug === slug),
    );
</script>

<div
    class="min-h-screen bg-[#FFFEF5] font-[Instrument_Sans] antialiased text-black"
>
    <ShopHeader />

    {#if !article}
        <section class="px-4 py-20 text-center lg:px-8">
            <p
                class="text-xs font-bold uppercase tracking-[0.16em] text-black/50"
            >
                JOURNAL
            </p>
            <h1 class="mt-3 text-4xl font-black tracking-[-0.03em]">
                Cerita tidak ditemukan.
            </h1>
            <Link
                href={toUrl(journalIndex())}
                class="mt-6 inline-flex rounded-full bg-black px-6 py-3 text-sm font-bold text-white"
                >Kembali ke jurnal</Link
            >
        </section>
    {:else}
        <section
            class="border-b border-black bg-[#D9FF5A] px-4 py-10 lg:px-8 lg:py-16"
        >
            <Link
                href={toUrl(journalIndex())}
                class="text-xs font-bold underline underline-offset-4"
                >← Kembali ke jurnal</Link
            >
            <div class="mt-10 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
                <div>
                    <p
                        class="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/60"
                    >
                        {article.category} · {article.date}
                    </p>
                    <h1
                        class="mt-3 max-w-4xl text-[48px] font-black leading-[0.88] tracking-[-0.04em] lg:text-[84px]"
                    >
                        {article.title}
                    </h1>
                </div>
                <p class="max-w-sm text-sm leading-relaxed text-black/65">
                    {article.excerpt}<br /><span
                        class="mt-3 inline-block text-xs font-bold uppercase tracking-[0.12em]"
                        >{article.readTime}</span
                    >
                </p>
            </div>
        </section>

        <section
            class="grid border-b border-black lg:grid-cols-[1.15fr_0.85fr]"
        >
            <div
                class="aspect-[4/3] overflow-hidden border-b border-black bg-white lg:border-b-0 lg:border-r"
            >
                <img
                    src={article.image}
                    alt={article.title}
                    class="h-full w-full object-cover"
                />
            </div>
            <article
                class="space-y-6 px-5 py-10 text-base leading-relaxed text-black/70 lg:px-10 lg:py-14 lg:text-lg"
            >
                {#each article.body as paragraph}
                    <p>{paragraph}</p>
                {/each}
            </article>
        </section>

        <section class="bg-[#E8FF9A] px-4 py-10 lg:px-8 lg:py-14">
            <p
                class="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/50"
            >
                LEBIH BANYAK DARI JURNAL
            </p>
            <div class="mt-5 flex flex-wrap gap-3">
                {#each journalArticles
                    .filter((item) => item.slug !== article.slug)
                    .slice(0, 3) as related}
                    <Link
                        href={toUrl(journalShow(related.slug))}
                        class="rounded-full border border-black bg-white px-4 py-2 text-xs font-bold transition hover:bg-[#D9FF5A]"
                        >{related.title} ↗</Link
                    >
                {/each}
            </div>
        </section>
    {/if}

    <ShopFooter />
</div>
