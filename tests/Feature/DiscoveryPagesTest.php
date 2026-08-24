<?php

use Inertia\Testing\AssertableInertia as Assert;

test('discovery pages render their intended components', function () {
    $this->get(route('new-in'))
        ->assertSuccessful()
        ->assertInertia(fn (Assert $page) => $page->component('Shop/NewIn'));

    $this->get(route('our-story'))
        ->assertSuccessful()
        ->assertInertia(fn (Assert $page) => $page->component('Shop/OurStory'));

    $this->get(route('journal'))
        ->assertSuccessful()
        ->assertInertia(fn (Assert $page) => $page->component('Shop/Journal'));
});

test('journal article pages render a matching article', function () {
    $this->get(route('journal.show', ['slug' => 'why-checks-keep-coming-back']))
        ->assertSuccessful()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Shop/JournalDetail')
            ->where('slug', 'why-checks-keep-coming-back'),
        );
});
