<?php

use Inertia\Testing\AssertableInertia as Assert;

test('help page renders its intended component', function () {
    $this->get(route('help'))
        ->assertSuccessful()
        ->assertInertia(fn (Assert $page) => $page->component('Shop/Help'));
});

test('example', function () {
    $response = $this->get('/');

    $response->assertStatus(200);
});
