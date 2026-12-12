# Lauren Super portfolio

The checked-in HTML is ready to serve from the repository root. Hosting needs no build step. Keep the original full-size JPEG, GLB and MP4 files in place.

## Edit the catalogue

1. Use Python 3.10 or later. Edit the records in `studio/catalogue.py` and keep published slugs stable. The first work in each gallery appears on the homepage. Each view includes a file stem, a short label and alternative text.
2. For new photography, place the JPEG at the site root. Add its width and height to `studio/dimensions.json`. A 780 px wide WebP in `gallery/small/` with the same stem is optional for larger originals. Film posters live in `gallery/`.
3. Run `python3 -B studio/build.py` at the repository root. Check in the catalogue, media and regenerated pages together. Edit shared markup in that script. The existing Web3Forms public form identifier is read from `enquire/index.html`.
4. Serve locally with `python3 -m http.server 8000 --bind 127.0.0.1`. Check the homepage, both collections, work pages, enquiry context and mobile layouts. The form connects to the existing studio inbox, so intercept requests for testing. A preview link copied from a work stays on the preview origin.
5. The legacy unlisted collection is deliberately managed separately. Keep its noindex setting and leave it out of public navigation and the sitemap.

## Pre-launch review

Check editorial descriptions, the four descriptive botanical titles and whether a series should be split. No prices, dimensions, sales status or upcoming events are assumed. Test 3D on a WebGL 2 device and confirm inbox receipt with the studio before launch. Custom analytics events are limited to production hosts and exclude form contents. Confirm support for those events on the existing analytics plan.

The icons are adapted from Feather and distributed under the licence in `gallery/icons/LICENSE`.
