# Singapore BTS trip planner

A day-by-day planner for a BTS THE CITY ARIRANG trip to Singapore, 19–23 Dec 2026.

- **Things to do**: every saved place and event, grouped by area (Changi Airport & Jewel, Chinatown, Marina Bay, Sentosa and more) and then by place. Each card has a photo (or a small map of the spot), the opening hours for the selected day, the best time to go and a Google search link. Food centres open up to show the famous stalls, what to order and their hours.
- **Details**: each thing has its type, rough duration, dates and hours, price, booking status and the Weverse stamp rally sites (★). Filter by type or by what's on the selected day, and search.
- **Custom events**: add your own with a full form (place search, Google Maps link or map pin, fixed or flexible time, booking, plus a collapsible "More details" section for hours, address, tickets, links and planning notes).
- **Planner**: drag things into a day or onto another day's tab, reorder stops, change how long you stay. Times add themselves up from the start time and the travel between stops. Fixed-time events stay pinned and warn you if you'd arrive late; things that are closed or not on that date are flagged.
- **Map**: the day's stops are numbered on the map and the route redraws as you drag. "Open route in Google Maps" sends the same order to Google Maps.
- **Saving**: the plan saves in your browser. Share & export makes a share link, a text copy or a backup file.
- **Guide tabs**: next to the day tabs, Shopping, To book, Events, Food & tips, Passes & SIM, Stamp rallies and Routes & lists show everything from the trip sheet as searchable cards with sources. The Shopping tab starts with a step-by-step plan for the best deals (Orchard, Jewel and Changi vouchers, Charles & Keith memberships, which card to pay with, GST refunds). Link straight to one with `#shopping`, `#book`, `#events`, `#food`, `#passes`, `#stamps` or `#routes`. The data is in `js/guide.js`, built from the public copy of the spreadsheet.
- **Spreadsheet** (`sheet.html`): the trip sheet (day plan, to book, free events, food and tips, routes and Maps lists) opens right on the site, with tabs, search and filters. It reads `data/singapore-bts-trip.xlsx` in the browser, so replacing that file updates the page. You can also download the file or open it in Excel Online. Flight details are left out of this public copy.

Plain HTML, CSS and JavaScript; no build step. Map tiles © OpenStreetMap contributors, walking routes from the FOSSGIS routing service, place search from OpenStreetMap Nominatim. Photos are from Wikimedia Commons (credited in each item's details). Hours come from Google Maps for early December 2026 or from the posts. Leaflet, SortableJS and SheetJS are included under their licenses in `vendor/`.

Times, prices and dates come from Instagram posts and may change. Check the official pages before you go.
