# Test fixtures for the free site check

These files are test data for `/check` (`src/utils/siteCheck.ts`). They are not
imported by any page and are not part of the exported site.

- `*.fixture.json` are written by hand in the shape of an answer of Google's
  PageSpeed Insights API, version 5. The sites in them are made up (`example.org`
  is a reserved name). They are not recordings of real sites.
- `psi-error-quota-429.recorded.json` is a real answer of the API to a call with
  no key, recorded on December 28, 2026. It holds no private data.

To test the page, serve `out/` and answer the browser's call to
`https://www.googleapis.com/pagespeedonline/v5/runPagespeed` with one of these
files, for example with Playwright's `page.route`.
