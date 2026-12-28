# Town check data

These files are written by a tool that is kept outside this repository
(`export_for_paragon.py`). Do not edit `summary.json`, `lookup.json` or
`states/*.json` by hand: the next export replaces them.

- `summary.json`: the counts, the method notes and the plain words for each kind of issue
- `lookup.json`: name, domain and state of each checked site, for the search box
- `states/<st>.json`: the checked sites of one state
- `settings.json`: **the one switch.** It is yours and the export keeps it.

## Which sites are in the data

Only finished accessibility checks of the home page of a registered City or
County `.gov` domain. Left out: sub-sites (an address in front of the
registered one, such as a video or payments site), error pages and empty pages,
and sites where only the platform was read.

## The switch

`settings.json` holds `"indexTownPages": false`. While it is `false`:

- every town page and every state page tells search engines not to list it (`noindex`)
- `public/sitemap-town-check.xml` lists only `/town-check/`

Set it to `true` and build again, and the town and state pages lose `noindex`
and are listed in `public/sitemap-town-check.xml`. `/town-check/` itself is
always open to search engines. `scripts/town-check-sitemap.js` writes that
sitemap before every `npm run build`.

## What a site record may hold

Domain, name of the public body, type, state, population class, rule date, the
date and method of the check with the address of the page that was checked, the
platform, and counts by kind of issue (with the tool's rule names). No page
markup, no contact details and nothing about people. A page address is given
in full only when every word of its path is a general one such as "forms" or
"calendar". Otherwise only the site's address is given and `page_withheld` is
true, because a path can hold a person's name. The export tool checks all of
this before it writes.

## Addresses

A town page is `/town-check/<domain with dashes>/`, for example
`/town-check/cityofexample-gov/` for `cityofexample.gov`. A state page is
`/town-check/state/<two letters>/`.
