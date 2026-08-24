<?php

use Inertia\Testing\AssertableInertia as Assert;

test('shopping flow pages render their intended components', function () {
    $this->get(route('bag'))
        ->assertSuccessful()
        ->assertInertia(fn (Assert $page) => $page->component('Shop/Bag'));

    $this->get(route('checkout'))
        ->assertSuccessful()
        ->assertInertia(fn (Assert $page) => $page->component('Shop/Checkout'));

    $this->get(route('order.success'))
        ->assertSuccessful()
        ->assertInertia(fn (Assert $page) => $page->component('Shop/OrderSuccess'));
});
