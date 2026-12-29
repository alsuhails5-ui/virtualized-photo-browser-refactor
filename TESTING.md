# Testing checklist

Run `npm run typecheck`, `npm run lint`, `npm run format:check`, and `npm run build`.

## Manual browser checks
- [ ] Home page loads without a console error.
- [ ] Grid shows photo cards and scrolls smoothly.
- [ ] Search filters by title, photographer, and category.
- [ ] Category tabs filter the visible collection.
- [ ] Empty search results show the empty state.
- [ ] Selecting a card opens the photo viewer.
- [ ] Previous/next controls navigate between filtered results.
- [ ] Left/right arrow keys navigate photos.
- [ ] Escape closes the viewer.
- [ ] Clicking the backdrop closes the viewer.
- [ ] Grid remains usable at mobile and desktop widths.
- [ ] Only visible grid rows plus overscan are mounted while scrolling.

## Known scope
This is a reconstructed baseline and cannot be compared against the unavailable original project. Confirm any additional original features before claiming behaviour parity.
