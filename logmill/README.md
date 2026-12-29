# Log milling optimizer (development version)

A web page that plans how to mill a log into a lumber list, for bandsaw mills. It works from a log's size or from
photos of its ends, can aim for vertical grain, and runs without internet once it has been opened.

Address: https://mrbrianbray.github.io/neocompactjr/logmill/ (add `?card` to get the question about location, as the
QR code on the printed log card does).

- Logs, photos and locations are stored in the browser on the device. Nothing is sent to a server. "Open in maps" is a
  link that opens Google Maps with the coordinates.
- It is a planning aid. It does not grade lumber.
- `index.html`, `sw.js` and the icons are generated, so don't edit them by hand.
- Fonts: Work Sans and Zilla Slab, SIL Open Font License (see `fonts/LICENSE.txt`).

## Clean up when development ends

This sits inside the NeoCompactJr repository only to get it running. Before it is given to anyone:

1. Give it its own repository, such as `mrbrianbray.github.io/logmill/`. On the same `github.io` address the browser
   keeps the saved logs. A different domain would need a backup file loaded on each device.
2. Leave a redirect at this address that keeps `?card`, so printed QR codes still work.
   Replace `sw.js` here with one that clears the old offline copy, or devices will keep opening the old page.
3. Decide whether the page may be found by search engines. For now it asks them not to list it.
4. Replace the placeholder mill and lumber list, take "Development version" off the page, and choose a license.
5. Remove this folder's other files from this repository.
