# Weatherly

Live: https://weather-app-psi-jet-49.vercel.app/

A minimal weather app showing current conditions, the next 8 hours, and a 7-day forecast for any city.

## Stack

- HTML, CSS, JavaScript
- Bootstrap 5 (layout and components)
- Lucide SVG icons (stored locally in `assets/icons/`)
- Open-Meteo API (forecast and geocoding, no API key needed)

## Approach

- Typing in the search bar fetches city suggestions from the Open-Meteo Geocoding API with a short debounce, and recent searches are saved in `localStorage`.
- Selecting a city (or using geolocation) requests current, hourly, and 7-day forecast data in one call using `URLSearchParams`.
- Weather codes are mapped to local SVG icons so icons work offline and without an icon font CDN.
- Switching between °C and °F recalculates from the last fetched response instead of making another API request.
- UI elements are built with `textContent` and `replaceChildren` rather than raw HTML interpolation.
