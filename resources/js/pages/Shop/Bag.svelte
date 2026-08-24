<script lang="ts">
    import { Link } from '@inertiajs/svelte';
    import ShopFooter from '@/components/shop/ShopFooter.svelte';
    import ShopHeader from '@/components/shop/ShopHeader.svelte';
    import { checkout } from '@/routes';
    import { index as shopIndex, show as shopShow } from '@/routes/shop';
    import { cart } from '@/lib/cart.svelte';
    import { toUrl } from '@/lib/utils';

    let coupon = $state('');
    let discount = $state(0);
    let couponMsg = $state('');
    let freeShip = $state(false);

    const subtotal = $derived(cart.subtotal);
    const shippingBase = $derived(cart.shipping);
    const shipping = $derived(freeShip ? 0 : shippingBase);
    const total = $derived(Math.max(0, subtotal - discount + shipping));

    function applyCoupon() {
        const code = coupon.trim().toUpperCase();
        if (code === 'TEXART10') {
            discount = Math.round(subtotal * 0.1);
            couponMsg = 'Diskon 10% diterapkan ✓';
            freeShip = false;
        } else if (code === 'FREESHIP') {
            discount = 0;
            freeShip = true;
            couponMsg = 'Gratis ongkir diterapkan ✓';
        } else if (!code) {
            discount = 0;
            freeShip = false;
            couponMsg = '';
        } else {
            discount = 0;
            freeShip = false;
            couponMsg = 'Kode tidak valid';
        }
    }

    function removeCoupon() {
        coupon = '';
        discount = 0;
        freeShip = false;
        couponMsg = '';
    }
</script>

<div
    class="min-h-screen bg-[#FFFEF5] font-[Instrument_Sans] antialiased text-black"
>
    <ShopHeader />

    <!-- Header bar -->
    <section
        class="bg-[#D9FF5A] border-b border-black px-4 lg:px-8 py-6 lg:py-8 flex flex-wrap items-end justify-between gap-4"
    >
        <div>
            <p
                class="text-[11px] tracking-[0.16em] uppercase font-semibold text-black/60"
            >
                KERANJANG / 01
            </p>
            <h1
                class="font-black text-[28px] lg:text-[40px] leading-none tracking-[-0.03em] mt-1"
            >
                Keranjang <span class="font-normal text-black/40"
                    >({cart.count})</span
                >
            </h1>
        </div>
        <Link
            href={toUrl(shopIndex())}
            class="text-xs font-bold underline decoration-black/30 hover:decoration-black"
            >← Lanjut belanja</Link
        >
    </section>

    {#if cart.items.length === 0}
        <section class="px-4 lg:px-8 py-16 text-center bg-[#FFFEF5]">
            <div
                class="max-w-md mx-auto border border-black bg-white p-8 lg:p-10"
            >
                <div
                    class="size-14 mx-auto rounded-full bg-[#D9FF5A] border border-black grid place-items-center"
                >
                    <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="black"
                        stroke-width="1.6"
                        ><path d="M6 7h12l-1 10H7L6 7Z" /><path
                            d="M9 7a3 3 0 0 1 6 0"
                        /></svg
                    >
                </div>
                <h2 class="font-black text-xl mt-4">Keranjang Anda kosong</h2>
                <p class="text-sm text-black/60 mt-2">
                    Tambahkan kemeja pilihan Anda—kami akan menjaganya tetap
                    tersimpan.
                </p>
                <Link
                    href={toUrl(shopIndex())}
                    class="mt-6 inline-flex rounded-full bg-[#1AAE2B] text-white px-6 py-2.5 text-sm font-bold border border-black shadow-[4px_4px_0_black]"
                    >Lihat kemeja</Link
                >
            </div>
        </section>
    {:else}
        <section class="px-4 lg:px-8 py-6 lg:py-8 bg-[#FFFEF5]">
            <div class="grid lg:grid-cols-[1.7fr_0.9fr] gap-6 items-start">
                <!-- List -->
                <div class="space-y-3">
                    {#each cart.items as item, i}
                        <div
                            class="border border-black bg-white p-3 flex gap-4"
                        >
                            <Link
                                href={toUrl(shopShow(item.slug))}
                                class="size-24 lg:size-28 border border-black/10 overflow-hidden shrink-0 bg-white"
                            >
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    class="w-full h-full object-cover"
                                />
                            </Link>
                            <div class="flex-1 min-w-0 py-1">
                                <div
                                    class="flex items-start justify-between gap-2"
                                >
                                    <div>
                                        <Link
                                            href={toUrl(shopShow(item.slug))}
                                            class="font-bold text-sm leading-none hover:underline"
                                            >{item.name}</Link
                                        >
                                        <p
                                            class="text-xs text-black/50 mt-1 flex items-center gap-2"
                                        >
                                            <span
                                                class="inline-flex items-center gap-1.5"
                                            >
                                                <span
                                                    class="size-3 rounded-full border border-black/20"
                                                    style:background={item.color}
                                                ></span>
                                                Ukuran {item.size}
                                            </span>
                                            <span>·</span>
                                            <span
                                                >{cart.format(
                                                    item.priceValue,
                                                )}</span
                                            >
                                        </p>
                                    </div>
                                    <button
                                        onclick={() => cart.remove(i)}
                                        class="text-xs text-black/40 hover:text-black underline"
                                        aria-label="hapus">Hapus</button
                                    >
                                </div>
                                <div
                                    class="flex items-center justify-between mt-3"
                                >
                                    <div
                                        class="inline-flex items-center rounded-full border border-black overflow-hidden"
                                    >
                                        <button
                                            onclick={() =>
                                                cart.updateQty(i, item.qty - 1)}
                                            class="size-8 grid place-items-center hover:bg-black/5 text-sm"
                                            aria-label="kurangi">−</button
                                        >
                                        <span
                                            class="w-8 text-center text-sm font-bold"
                                            >{item.qty}</span
                                        >
                                        <button
                                            onclick={() =>
                                                cart.updateQty(i, item.qty + 1)}
                                            class="size-8 grid place-items-center hover:bg-black/5 text-sm"
                                            aria-label="tambah">+</button
                                        >
                                    </div>
                                    <span class="text-sm font-black"
                                        >{cart.format(
                                            item.priceValue * item.qty,
                                        )}</span
                                    >
                                </div>
                            </div>
                        </div>
                    {/each}
                    <button
                        onclick={() => cart.clear()}
                        class="text-xs underline decoration-black/20 hover:decoration-black mt-2"
                        >Kosongkan keranjang</button
                    >
                </div>

                <!-- Summary -->
                <div
                    class="lg:sticky lg:top-[68px] border border-black bg-white p-5 lg:p-6"
                >
                    <h2 class="font-black text-lg leading-none">Ringkasan</h2>
                    <div class="mt-5 space-y-3 text-sm">
                        <div class="flex justify-between">
                            <span class="text-black/60">Subtotal</span><span
                                class="font-bold">{cart.format(subtotal)}</span
                            >
                        </div>
                        <div class="flex justify-between">
                            <span class="text-black/60">Pengiriman</span>
                            <span class="font-bold">
                                {#if freeShip || shipping === 0}
                                    <span class="text-[#1AAE2B]">Gratis</span>
                                {:else}
                                    {cart.format(shipping)}
                                {/if}
                            </span>
                        </div>
                        {#if discount > 0}
                            <div class="flex justify-between text-[#1AAE2B]">
                                <span>Diskon</span><span class="font-bold"
                                    >−{cart.format(discount)}</span
                                >
                            </div>
                        {/if}
                        {#if !freeShip && cart.count > 0 && subtotal < 5000}
                            <p
                                class="text-xs text-black/50 bg-[#FFFEF5] border border-black/10 p-2"
                            >
                                Tambahkan {cart.format(5000 - subtotal)} lagi untuk
                                mendapatkan gratis ongkir.
                            </p>
                        {/if}
                        <div class="h-px bg-black/15"></div>
                        <div class="flex justify-between text-base">
                            <span class="font-black">Total</span><span
                                class="font-black">{cart.format(total)}</span
                            >
                        </div>
                    </div>

                    <!-- Coupon -->
                    <div class="mt-5">
                        <p class="text-xs font-bold">Kode promo</p>
                        <div class="flex gap-2 mt-2">
                            <input
                                bind:value={coupon}
                                placeholder="TEXART10 or FREESHIP"
                                class="flex-1 rounded-full border border-black px-4 py-2 text-xs outline-none placeholder:text-black/40 bg-white"
                            />
                            <button
                                onclick={applyCoupon}
                                class="rounded-full border border-black bg-white px-4 py-2 text-xs font-bold hover:bg-[#D9FF5A]"
                                >Terapkan</button
                            >
                        </div>
                        {#if couponMsg}
                            <div class="flex items-center justify-between mt-2">
                                <p
                                    class="text-xs {couponMsg.includes(
                                        'tidak valid',
                                    )
                                        ? 'text-red-600'
                                        : 'text-[#1AAE2B]'}"
                                >
                                    {couponMsg}
                                </p>
                                {#if !couponMsg.includes('tidak valid')}<button
                                        onclick={removeCoupon}
                                        class="text-xs underline">Hapus</button
                                    >{/if}
                            </div>
                        {/if}
                        <p class="text-[11px] text-black/40 mt-2">
                            Coba TEXART10 (diskon 10%) atau FREESHIP.
                        </p>
                    </div>

                    <Link
                        href={toUrl(checkout())}
                        class="mt-6 flex items-center justify-center gap-2 rounded-full bg-[#1AAE2B] text-white py-3 text-sm font-bold border border-black shadow-[4px_4px_0_black] hover:translate-y-px hover:shadow-[2px_2px_0_black] transition w-full"
                    >
                        Lanjut ke pembayaran
                        <span
                            class="size-6 rounded-full bg-[#D9FF5A] text-black grid place-items-center border border-black text-xs"
                            >→</span
                        >
                    </Link>
                    <p class="text-[11px] text-center text-black/40 mt-3">
                        Pembayaran aman · pengembalian 30 hari
                    </p>
                    <div
                        class="flex justify-center gap-2 mt-3 text-[10px] tracking-widest text-black/30"
                    >
                        VISA • MASTERCARD • bKASH • NAGAD
                    </div>
                </div>
            </div>
        </section>
    {/if}

    <ShopFooter />
</div>
