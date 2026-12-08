# Divine Love American Mission — Static HTML / CSS / Bootstrap 5 Website

Standalone, framework-free static website built with **HTML5**, **CSS3**, **Bootstrap 5.3.3**, and **vanilla JavaScript**. Every link uses relative paths so you can open `index.html` locally, upload this folder to any static host, or split the markup into Laravel Blade templates.

## Files

- `index.html` — Homepage (faithfully reproduces all 8 sections of the design)
- `about.html` — About Us (DLAM & DLCT partnership, guiding values, FAQ accordion)
- `our-work.html` — Our Work (impact strip, interactive category filter tabs, program showcases)
- `building-futures.html` — Building Futures! Campaign (campus blueprint explorer, 4-year phased roadmap, gift tiers)
- `stories.html` — Stories & Updates (filterable dispatches, article reader modal, newsletter sign-up)
- `accountability.html` — Accountability & Transparency (IRS 501(c)(3) record, copyable EIN `33-1648157`, local pledge history)
- `contact.html` — Contact Us (validated inquiry form, copyable email address)
- `css/style.css` — Custom design tokens (`Playfair`, `Poppins`, `Spline Sans Mono`, exact brand palette, Bootstrap 5 overrides)
- `js/main.js` — Vanilla JS for Bootstrap modals, donation pledge form (`localStorage`), filters, tabs, copy buttons, validation, and image fallbacks

## Preview in This App

When the dev server or production build is running, visit `/static-site/index.html`.

## Converting to Laravel Blade Later

1. Copy `css/style.css` and `js/main.js` into Laravel's `public/css/` and `public/js/` folders (load with `asset('css/style.css')`).
2. Extract `<header class="site-header">...</header>` into `resources/views/partials/header.blade.php`.
3. Extract `<footer class="site-footer">...</footer>` into `resources/views/partials/footer.blade.php`.
4. Extract `#donateModal`, `#programModal`, and `#legalModal` into `resources/views/partials/modals.blade.php`.
5. Wrap each page's `<main>` content in `@extends('layouts.app')` and `@section('content')`.
