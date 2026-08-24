<?php

use Inertia\Testing\AssertableInertia as Assert;

test('wishlist page renders its intended component', function () {
    $this->get(route('wishlist'))
        ->assertSuccessful()
        ->assertInertia(fn (Assert $page) => $page->component('Shop/Wishlist'));
});

test('example', function () {
    $response = $this->get('/');

    $response->assertStatus(200);
});
