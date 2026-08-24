<script lang="ts">
    import { Link, router } from '@inertiajs/svelte';
    import ShopFooter from '@/components/shop/ShopFooter.svelte';
    import ShopHeader from '@/components/shop/ShopHeader.svelte';
    import { bag } from '@/routes';
    import { success as orderSuccess } from '@/routes/order';
    import { index as shopIndex } from '@/routes/shop';
    import { cart } from '@/lib/cart.svelte';
    import { toUrl } from '@/lib/utils';

    let email = $state('');
    let name = $state('');
    let phone = $state('');
    let address = $state('');
    let city = $state('');
    let postal = $state('');
    let shipping = $state<'standard' | 'express'>('standard');
    let payment = $state<'cod' | 'bank' | 'bkash'>('cod');
    let formError = $state('');

    const shippingCost = $derived(shipping === 'express' ? 250 : cart.shipping);
    const total = $derived(cart.subtotal + shippingCost);

    function placeOrder() {
        if (cart.items.length === 0) return;

        if (
            !email.trim() ||
            !email.includes('@') ||
            !name.trim() ||
            !phone.trim() ||
            !address.trim() ||
            !city.trim()
        ) {
            formError = 'Lengkapi informasi kontak dan pengiriman Anda.';
            return;
        }

        formError = '';

        cart.clear();
        router.visit(toUrl(orderSuccess()));
    }
</script>

<div
    class="min-h-screen bg-[#FFFEF5] font-[Instrument_Sans] antialiased text-black"
>
    <ShopHeader />

    <section
        class="bg-[#D9FF5A] border-b border-black px-4 lg:px-8 py-6 lg:py-8"
    >
        <p
            class="text-[11px] tracking-[0.16em] uppercase font-semibold text-black/60"
        >
            PEMBAYARAN / 02
        </p>
        <h1
            class="font-black text-[28px] lg:text-[40px] leading-none tracking-[-0.03em] mt-1"
        >
            Pembayaran
        </h1>
    </section>

    {#if cart.items.length === 0}
        <section class="px-4 lg:px-8 py-16 text-center">
            <p class="text-sm text-black/60">Keranjang Anda kosong.</p>
            <Link
                href={toUrl(shopIndex())}
                class="mt-4 inline-flex rounded-full bg-black text-white px-6 py-2 text-sm font-bold"
                >Kembali ke belanja</Link
            >
        </section>
    {:else}
        <section class="px-4 lg:px-8 py-6 lg:py-8">
            <div class="grid lg:grid-cols-[1.5fr_0.9fr] gap-6 items-start">
                <!-- Form -->
                <div class="space-y-6">
                    <!-- Contact -->
                    <div class="border border-black bg-white p-5">
                        <h2 class="font-bold text-sm">Kontak</h2>
                        <label
                            for="checkout-email"
                            class="mt-3 block text-xs font-medium"
                            >Email *</label
                        >
                        <input
                            id="checkout-email"
                            bind:value={email}
                            type="email"
                            placeholder="you@example.com"
                            class="mt-1 w-full rounded-full border border-black px-4 py-2.5 text-sm outline-none placeholder:text-black/30 bg-white"
                        />
                    </div>

                    <!-- Shipping address -->
                    <div class="border border-black bg-white p-5">
                        <h2 class="font-bold text-sm">Alamat pengiriman</h2>
                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 mt-3">
                            <div>
                                <label
                                    for="checkout-name"
                                    class="text-xs font-medium"
                                    >Nama lengkap *</label
                                ><input
                                    id="checkout-name"
                                    bind:value={name}
                                    placeholder="Rifat Ahmed"
                                    class="mt-1 w-full rounded-full border border-black px-4 py-2.5 text-sm outline-none bg-white"
                                />
                            </div>
                            <div>
                                <label
                                    for="checkout-phone"
                                    class="text-xs font-medium"
                                    >Nomor telepon *</label
                                ><input
                                    id="checkout-phone"
                                    bind:value={phone}
                                    placeholder="+880..."
                                    class="mt-1 w-full rounded-full border border-black px-4 py-2.5 text-sm outline-none bg-white"
                                />
                            </div>
                            <div class="lg:col-span-2">
                                <label
                                    for="checkout-address"
                                    class="text-xs font-medium">Alamat *</label
                                ><input
                                    id="checkout-address"
                                    bind:value={address}
                                    placeholder="House, road, area"
                                    class="mt-1 w-full rounded-full border border-black px-4 py-2.5 text-sm outline-none bg-white"
                                />
                            </div>
                            <div>
                                <label
                                    for="checkout-city"
                                    class="text-xs font-medium">Kota *</label
                                ><input
                                    id="checkout-city"
                                    bind:value={city}
                                    placeholder="Dhaka"
                                    class="mt-1 w-full rounded-full border border-black px-4 py-2.5 text-sm outline-none bg-white"
                                />
                            </div>
                            <div>
                                <label
                                    for="checkout-postal"
                                    class="text-xs font-medium">Kode pos</label
                                ><input
                                    id="checkout-postal"
                                    bind:value={postal}
                                    placeholder="1209"
                                    class="mt-1 w-full rounded-full border border-black px-4 py-2.5 text-sm outline-none bg-white"
                                />
                            </div>
                        </div>
                    </div>

                    <!-- Shipping method -->
                    <div class="border border-black bg-white p-5">
                        <h2 class="font-bold text-sm">Metode pengiriman</h2>
                        <div class="mt-3 space-y-2">
                            <label
                                class="flex items-center justify-between rounded-full border px-4 py-3 cursor-pointer {shipping ===
                                'standard'
                                    ? 'bg-[#D9FF5A] border-black'
                                    : 'bg-white border-black/20'}"
                            >
                                <span class="flex items-center gap-2 text-sm"
                                    ><input
                                        type="radio"
                                        name="ship"
                                        value="standard"
                                        bind:group={shipping}
                                        class="accent-black"
                                    /> Standar (2–4 hari)</span
                                >
                                <span class="text-sm font-bold"
                                    >{cart.shipping === 0
                                        ? 'Gratis'
                                        : cart.format(cart.shipping)}</span
                                >
                            </label>
                            <label
                                class="flex items-center justify-between rounded-full border px-4 py-3 cursor-pointer {shipping ===
                                'express'
                                    ? 'bg-[#D9FF5A] border-black'
                                    : 'bg-white border-black/20'}"
                            >
                                <span class="flex items-center gap-2 text-sm"
                                    ><input
                                        type="radio"
                                        name="ship"
                                        value="express"
                                        bind:group={shipping}
                                        class="accent-black"
                                    /> Ekspres (24 jam)</span
                                >
                                <span class="text-sm font-bold"
                                    >{cart.format(250)}</span
                                >
                            </label>
                        </div>
                    </div>

                    <!-- Payment -->
                    <div class="border border-black bg-white p-5">
                        <h2 class="font-bold text-sm">Pembayaran</h2>
                        <div class="mt-3 space-y-2">
                            {#each [{ id: 'cod', label: 'Bayar di Tempat' }, { id: 'bank', label: 'Transfer Bank' }, { id: 'bkash', label: 'bKash / Nagad' }] as m}
                                <label
                                    class="flex items-center gap-2 rounded-full border px-4 py-3 cursor-pointer {payment ===
                                    m.id
                                        ? 'bg-[#D9FF5A] border-black'
                                        : 'bg-white border-black/20'}"
                                >
                                    <input
                                        type="radio"
                                        name="pay"
                                        value={m.id}
                                        bind:group={payment}
                                        class="accent-black"
                                    />
                                    <span class="text-sm">{m.label}</span>
                                </label>
                            {/each}
                        </div>
                        <p class="text-xs text-black/50 mt-3">
                            Pembayaran ini merupakan simulasi untuk pratinjau
                            desain.
                        </p>
                    </div>
                </div>

                <!-- Summary -->
                <div
                    class="lg:sticky lg:top-[68px] border border-black bg-white p-5 lg:p-6"
                >
                    <h2 class="font-black text-lg">Ringkasan pesanan</h2>
                    <div class="mt-4 space-y-3">
                        {#each cart.items as item}
                            <div class="flex gap-3 text-sm">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    class="size-14 border border-black/10 object-cover"
                                />
                                <div class="flex-1 min-w-0">
                                    <p class="font-bold leading-none text-sm">
                                        {item.name}
                                    </p>
                                    <p class="text-xs text-black/50 mt-1">
                                        Ukuran {item.size} · Jumlah {item.qty}
                                    </p>
                                </div>
                                <span class="text-sm font-bold"
                                    >{cart.format(
                                        item.priceValue * item.qty,
                                    )}</span
                                >
                            </div>
                        {/each}
                    </div>
                    <div class="h-px bg-black/15 my-4"></div>
                    <div class="space-y-2 text-sm">
                        <div class="flex justify-between">
                            <span class="text-black/60">Subtotal</span><span
                                class="font-bold"
                                >{cart.format(cart.subtotal)}</span
                            >
                        </div>
                        <div class="flex justify-between">
                            <span class="text-black/60">Pengiriman</span><span
                                class="font-bold"
                                >{cart.format(shippingCost)}</span
                            >
                        </div>
                        <div
                            class="flex justify-between text-base font-black border-t border-black/15 pt-3 mt-3"
                        >
                            <span>Total</span><span>{cart.format(total)}</span>
                        </div>
                    </div>
                    {#if formError}
                        <p
                            class="mt-4 border border-red-200 bg-red-50 p-3 text-xs text-red-700"
                            aria-live="polite"
                        >
                            {formError}
                        </p>
                    {/if}
                    <button
                        onclick={placeOrder}
                        class="mt-6 w-full rounded-full bg-[#1AAE2B] text-white py-3 text-sm font-bold border border-black shadow-[4px_4px_0_black] hover:translate-y-px hover:shadow-[2px_2px_0_black] transition"
                    >
                        Buat pesanan · {cart.format(total)}
                    </button>
                    <Link
                        href={toUrl(bag())}
                        class="mt-3 block text-center text-xs underline decoration-black/20 hover:decoration-black"
                        >Kembali ke keranjang</Link
                    >
                </div>
            </div>
        </section>
    {/if}

    <ShopFooter />
</div>
