Nepal Trails Gamification — Offline Map Plan (React Native + Expo)

1) Goal (POC)

Build an offline‑first React Native (Expo) prototype that gamifies walking/running/trekking across Nepali temples, landmarks, and hills. Must work with limited connectivity and support downloadable offline map regions, geofencing, and local XP/badge logic.

⸻

2) Map Requirements
	•	Offline vector tiles with Nepali terrain, trails, and POIs (temples, stupas, heritage zones)
	•	Small footprint downloads (per‑region packs)
	•	Smooth performance on mid‑range Android
	•	Local style (custom fonts for Devanagari/Newari labels optional)
	•	Flexible licensing (low cost; avoid lock‑in)

⸻

3) Options (React Native)

A) MapLibre GL (Recommended)
	•	Lib: react-native-maplibre-gl (aka maplibre-rn)
	•	Tiles: Vector tiles from MapTiler or self‑hosted OpenMapTiles
	•	Offline: Use offline regions (MapLibre Native parity) or prepackaged tiles via PMTiles/MBTiles fallback strategy
	•	Pros: Open source, vector styling, good performance, works well with geofencing overlays
	•	Cons: Expo requires Custom Dev Client (Bare/Prebuild)

B) React Native Maps + MBTiles (Raster)
	•	Libs: react-native-maps + react-native-mbtiles (or custom bridge)
	•	Tiles: Pre‑rendered raster tiles in MBTiles bundled or downloaded
	•	Pros: Simple, can remain closer to Expo Managed
	•	Cons: Raster only (no vector zoom smoothness), larger downloads, fewer style options

C) Mapbox SDK (Paid)
	•	Strong offline out of the box, but license/cost and lock‑in risk

D) HERE SDK / Google Maps
	•	Google offline not
