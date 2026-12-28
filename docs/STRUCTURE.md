# ALOMDA catalog: new identity and page structure

This file is the source of truth for the catalog's look and order. Copy comes from the new brochure (`New/Brochure/Brochure details.txt`); the identity comes from `New/New Identity` (logo pack, brand guidelines PDF).

## Identity tokens

| Token | Hex | Role | Tailwind |
| :--- | :--- | :--- | :--- |
| Deep teal | `#085159` | structure: text, bands, buttons | `brand` |
| Slate teal | `#61888C` | borders, icons, large text only | `sea` |
| Amber gold | `#D99C2B` | accent: rafter lines, numbers, the primary CTA | `gold` |
| Sand gold | `#D9B471` | hairlines, dividers | `sand` |
| Mist | `#F2F2F2` | page and alternate bands | `mist` |

Flagged shades (darker breaths of a brand colour, no new hues): `brand.deep #063E44` (dark bands, button edges), `brand.ink #042E33` (text on gold, 5.3:1), `gold.deep #A8771F` (gold button edge). Tints are opacity mixes only (`brand/80` muted text, `brand/10` chips, `white/80` muted text on teal).

Contrast rules: white on teal 8.6:1, teal on mist 8.0:1. Gold and sand on teal are 3.3:1 and 4.1:1, so on teal they are used for large text, numbers and lines only. Sea on white is 3.9:1, so it is not used for body text.

Type: Cairo for everything (400, 600, 700, 800, 900). Arabic leads; English labels are small capitals with wide tracking.

Signature device: the logo's 45° roof pitch. It appears as the gold "rafter tick" by section numbers, as 45° cut corners on photos and cards (`clip-roof`, `clip-roof-lg`), and as gold rafter bands in the hero corner. Rising "/" bands sit in the top-left or bottom-right corners only.

## Page order

| # | Section | id | Band | Content |
| :--- | :--- | :--- | :--- | :--- |
| — | Info strip | — | brand.deep | two branches, hours, catalog phone |
| — | Header (sticky) | — | white | inline logo, section links, search, call |
| — | Section chips (phones) | — | white | swipeable links, not sticky |
| — | Hero | `top` | brand + tile texture | slogan, CTAs (gold browse, WhatsApp, search), owner video, stats +30 / categories / products |
| 01 | About us | `about` | white | 30+ years, story, timeline, owner signature, photo with 45° cut |
| 02 | Modern decor | `decor` | mist | 8 decor lines as material swatches, each opens a WhatsApp inquiry |
| 03 | Building solutions | `building` | white | 5 material groups, brand plates that filter the catalog |
| — | Categories | `categories` | white | API categories (brands) |
| — | Products | `products` | mist | sticky toolbar: fuzzy search, category chips, sort, grid/list |
| 04 | Why ALOMDA | `why` | brand | six reasons, closing line, help CTA |
| 05 | Branches & contact | `branches` | mist | two branch cards with map links, hours, lines, email, Facebook |
| — | Footer | — | brand.deep | primary logo, closing slogan, branches, contacts, tagline |
| — | Mobile action bar | — | white | call + WhatsApp |

## Phone numbers

- `CONTACT.phone` (01213063951): the catalog's call and WhatsApp line, set by the owner for the website. All buttons use it.
- `BRANCH_PHONES` (01206989343, 01277343747): the brochure's branch lines, listed in the branches section.

## Images

`src/assets/brand/` (Vite fingerprints them into `/assets/`, cached for a year by `public/_headers`):

- logos: tight-cropped outlined SVGs from the identity pack
- `decor-living.webp`, `build-trowel.webp`, `about-hall.webp`: Pexels photos 30002779, 38561969, 36601416 (Pexels License, free commercial use)
- `swatches/*.webp`: material swatches cut from Pexels photos 5623225, 4709432, 38561969, 30211145, 36601416, 7166928, 6487955, plus drawn steel strips

All images below the hero load lazily, and the catalog still makes no extra API requests.
