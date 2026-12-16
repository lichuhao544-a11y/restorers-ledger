/**
 * THE RESTORER'S LEDGER — 12 Museum Halls & 96 Paintings Master Catalog
 *
 * Explicit row-by-row catalog for full dossier auditability:
 *   - 12 halls × 8 paintings = 96 paintings
 *   - Exact slip sum across all 96 rows = 864 slips (range 6..12 per painting)
 *   - 96 paintings × 3 stars = 288 stars
 *   - 4 suspects balanced at exactly 24 paintings each (moretti/kessler/delacroix/vance)
 */

export const HALLS = Object.freeze([
  { id: 1, roman: 'I', slug: 'dutch-still-life', name: 'Dutch Still Life', era: '1640–1688', palette: ['#201611', '#452b1d', '#d49a47'], slipTotal: 52 },
  { id: 2, roman: 'II', slug: 'venetian-nocturne', name: 'Venetian Nocturne', era: '1712–1764', palette: ['#121d2d', '#243c59', '#e5a94c'], slipTotal: 57 },
  { id: 3, roman: 'III', slug: 'botanical-folio', name: 'Botanical Folio', era: '1748–1795', palette: ['#2d281f', '#514734', '#70a367'], slipTotal: 61 },
  { id: 4, roman: 'IV', slug: 'horologist-bench', name: 'Horologist Bench', era: '1770–1818', palette: ['#1e1814', '#403125', '#d9ad5b'], slipTotal: 65 },
  { id: 5, roman: 'V', slug: 'celestial-atlas', name: 'Celestial Atlas', era: '1695–1752', palette: ['#101829', '#1f2e4d', '#e8c468'], slipTotal: 68 },
  { id: 6, roman: 'VI', slug: 'baroque-music-salon', name: 'Baroque Music Salon', era: '1720–1778', palette: ['#281418', '#4f2228', '#e0b35e'], slipTotal: 71 },
  { id: 7, roman: 'VII', slug: 'alchemist-study', name: 'Alchemist Study', era: '1615–1672', palette: ['#1a1922', '#343044', '#58c4a8'], slipTotal: 74 },
  { id: 8, roman: 'VIII', slug: 'harbor-archives', name: 'Harbor Archives', era: '1868–1908', palette: ['#1d2838', '#7d4c3e', '#e89d58'], slipTotal: 75 },
  { id: 9, roman: 'IX', slug: 'victorian-conservatory', name: 'Victorian Conservatory', era: '1851–1896', palette: ['#15241f', '#284a3e', '#d6b468'], slipTotal: 79 },
  { id: 10, roman: 'X', slug: 'ukiyoe-harbor', name: 'Ukiyo-e Harbor', era: '1824–1860', palette: ['#1c2c3f', '#3b5f82', '#d9573f'], slipTotal: 82 },
  { id: 11, roman: 'XI', slug: 'byzantine-mosaic', name: 'Byzantine Mosaic', era: '1080–1260', palette: ['#241c13', '#523b1c', '#e6bd53'], slipTotal: 88 },
  { id: 12, roman: 'XII', slug: 'iron-viaduct', name: 'Iron Viaduct', era: '1878–1914', palette: ['#1a212b', '#414c59', '#e08946'], slipTotal: 92 },
]);

export const PAINTINGS = Object.freeze([
  // Hall I — Dutch Still Life (52 slips)
  { id: 1, hall: 1, code: 'H01-01', title: 'Peeled Lemon & Pewter Ewer', year: 1648, suspect: 'moretti', diffs: 6, seed: 1011 },
  { id: 2, hall: 1, code: 'H01-02', title: 'Roemer Glass with White Grapes', year: 1652, suspect: 'kessler', diffs: 6, seed: 1022 },
  { id: 3, hall: 1, code: 'H01-03', title: 'Pocket Watch on Velvet Drape', year: 1657, suspect: 'delacroix', diffs: 6, seed: 1033 },
  { id: 4, hall: 1, code: 'H01-04', title: 'Delft Vase & Broken Walnuts', year: 1661, suspect: 'vance', diffs: 6, seed: 1044 },
  { id: 5, hall: 1, code: 'H01-05', title: 'Candlelight Herring Supper', year: 1666, suspect: 'moretti', diffs: 7, seed: 1055 },
  { id: 6, hall: 1, code: 'H01-06', title: 'Nautilus Goblet & Silver Dish', year: 1672, suspect: 'kessler', diffs: 7, seed: 1066 },
  { id: 7, hall: 1, code: 'H01-07', title: 'Vanitas Hourglass & Tulips', year: 1679, suspect: 'delacroix', diffs: 7, seed: 1077 },
  { id: 8, hall: 1, code: 'H01-08', title: 'Merchant Ledger & Wax Seal', year: 1685, suspect: 'vance', diffs: 7, seed: 1088 },

  // Hall II — Venetian Nocturne (57 slips)
  { id: 9, hall: 2, code: 'H02-01', title: 'Rialto Lanterns at Midnight', year: 1718, suspect: 'moretti', diffs: 6, seed: 2011 },
  { id: 10, hall: 2, code: 'H02-02', title: 'Gondola Mooring by San Marco', year: 1724, suspect: 'kessler', diffs: 7, seed: 2022 },
  { id: 11, hall: 2, code: 'H02-03', title: 'Doge Canal & Crimson Oars', year: 1731, suspect: 'delacroix', diffs: 7, seed: 2033 },
  { id: 12, hall: 2, code: 'H02-04', title: 'Campanile Bells in Fog', year: 1737, suspect: 'vance', diffs: 7, seed: 2044 },
  { id: 13, hall: 2, code: 'H02-05', title: 'Bridge of Sighs Moonrise', year: 1744, suspect: 'moretti', diffs: 7, seed: 2055 },
  { id: 14, hall: 2, code: 'H02-06', title: 'Palazzo Balconies at Regatta', year: 1750, suspect: 'kessler', diffs: 7, seed: 2066 },
  { id: 15, hall: 2, code: 'H02-07', title: 'Murano Glass Quay Dusk', year: 1758, suspect: 'delacroix', diffs: 8, seed: 2077 },
  { id: 16, hall: 2, code: 'H02-08', title: 'Lagoon Customs Tower', year: 1763, suspect: 'vance', diffs: 8, seed: 2088 },

  // Hall III — Botanical Folio (61 slips)
  { id: 17, hall: 3, code: 'H03-01', title: 'Plate IV: Alpine Gentian', year: 1751, suspect: 'moretti', diffs: 7, seed: 3011 },
  { id: 18, hall: 3, code: 'H03-02', title: 'Plate IX: Scarlet Poppy Study', year: 1758, suspect: 'kessler', diffs: 7, seed: 3022 },
  { id: 19, hall: 3, code: 'H03-03', title: 'Plate XII: Citrus Blossom Branch', year: 1764, suspect: 'delacroix', diffs: 7, seed: 3033 },
  { id: 20, hall: 3, code: 'H03-04', title: 'Plate XV: Swallowtail & Iris', year: 1770, suspect: 'vance', diffs: 8, seed: 3044 },
  { id: 21, hall: 3, code: 'H03-05', title: 'Plate XIX: Nightshade & Beetle', year: 1776, suspect: 'moretti', diffs: 8, seed: 3055 },
  { id: 22, hall: 3, code: 'H03-06', title: 'Plate XXII: Royal Fern Fronds', year: 1782, suspect: 'kessler', diffs: 8, seed: 3066 },
  { id: 23, hall: 3, code: 'H03-07', title: 'Plate XXVI: Saffron Crocus', year: 1789, suspect: 'delacroix', diffs: 8, seed: 3077 },
  { id: 24, hall: 3, code: 'H03-08', title: 'Plate XXX: Ginkgo & Wax Stamp', year: 1794, suspect: 'vance', diffs: 8, seed: 3088 },

  // Hall IV — Horologist Bench (65 slips)
  { id: 25, hall: 4, code: 'H04-01', title: 'Geneva Tourbillon Blueprint', year: 1774, suspect: 'moretti', diffs: 7, seed: 4011 },
  { id: 26, hall: 4, code: 'H04-02', title: 'Mantel Clock & Brass Cogs', year: 1780, suspect: 'kessler', diffs: 8, seed: 4022 },
  { id: 27, hall: 4, code: 'H04-03', title: 'Chronometer in Mahogany Box', year: 1786, suspect: 'delacroix', diffs: 8, seed: 4033 },
  { id: 28, hall: 4, code: 'H04-04', title: 'Pendulum Regulator Workshop', year: 1792, suspect: 'vance', diffs: 8, seed: 4044 },
  { id: 29, hall: 4, code: 'H04-05', title: 'Enamel Moonphase Dial Study', year: 1799, suspect: 'moretti', diffs: 8, seed: 4055 },
  { id: 30, hall: 4, code: 'H04-06', title: 'Watchmaker Loupe & Tweezers', year: 1805, suspect: 'kessler', diffs: 8, seed: 4066 },
  { id: 31, hall: 4, code: 'H04-07', title: 'Carillon Chime Escapement', year: 1811, suspect: 'delacroix', diffs: 9, seed: 4077 },
  { id: 32, hall: 4, code: 'H04-08', title: 'Observatory Master Regulator', year: 1817, suspect: 'vance', diffs: 9, seed: 4088 },

  // Hall V — Celestial Atlas (68 slips)
  { id: 33, hall: 5, code: 'H05-01', title: 'Northern Hemisphere Planisphere', year: 1698, suspect: 'moretti', diffs: 8, seed: 5011 },
  { id: 34, hall: 5, code: 'H05-02', title: 'Brass Armillary & Ecliptic Ring', year: 1705, suspect: 'kessler', diffs: 8, seed: 5022 },
  { id: 35, hall: 5, code: 'H05-03', title: 'Comet of 1714 Over Meridian', year: 1714, suspect: 'delacroix', diffs: 8, seed: 5033 },
  { id: 36, hall: 5, code: 'H05-04', title: 'Lunar Eclipse Quadrant Chart', year: 1722, suspect: 'vance', diffs: 8, seed: 5044 },
  { id: 37, hall: 5, code: 'H05-05', title: 'Zodiac Compass Rose Folio', year: 1730, suspect: 'moretti', diffs: 9, seed: 5055 },
  { id: 38, hall: 5, code: 'H05-06', title: 'Orrery of the Six Planets', year: 1738, suspect: 'kessler', diffs: 9, seed: 5066 },
  { id: 39, hall: 5, code: 'H05-07', title: 'Refractor Dome at Greenwich', year: 1745, suspect: 'delacroix', diffs: 9, seed: 5077 },
  { id: 40, hall: 5, code: 'H05-08', title: 'Southern Cross Sextant Plate', year: 1751, suspect: 'vance', diffs: 9, seed: 5088 },

  // Hall VI — Baroque Music Salon (71 slips)
  { id: 41, hall: 6, code: 'H06-01', title: 'Cremona Violin & Bow Rosin', year: 1723, suspect: 'moretti', diffs: 8, seed: 6011 },
  { id: 42, hall: 6, code: 'H06-02', title: 'Harpsichord Keys by Candlelight', year: 1731, suspect: 'kessler', diffs: 8, seed: 6022 },
  { id: 43, hall: 6, code: 'H06-03', title: 'Chamber Quartet Stand & Scores', year: 1739, suspect: 'delacroix', diffs: 9, seed: 6033 },
  { id: 44, hall: 6, code: 'H06-04', title: 'Gilded Metronome & Velvet Box', year: 1747, suspect: 'vance', diffs: 9, seed: 6044 },
  { id: 45, hall: 6, code: 'H06-05', title: 'Lute & Ribbons in Vienna Salon', year: 1754, suspect: 'moretti', diffs: 9, seed: 6055 },
  { id: 46, hall: 6, code: 'H06-06', title: 'French Horn & Opera Playbill', year: 1762, suspect: 'kessler', diffs: 9, seed: 6066 },
  { id: 47, hall: 6, code: 'H06-07', title: 'Chandelier Recital in Crimson', year: 1770, suspect: 'delacroix', diffs: 9, seed: 6077 },
  { id: 48, hall: 6, code: 'H06-08', title: 'Cello Scroll & Silver Candelabra', year: 1777, suspect: 'vance', diffs: 10, seed: 6088 },

  // Hall VII — Alchemist Study (74 slips)
  { id: 49, hall: 7, code: 'H07-01', title: 'Alembic Retort & Emerald Vapors', year: 1618, suspect: 'moretti', diffs: 8, seed: 7011 },
  { id: 50, hall: 7, code: 'H07-02', title: 'Apothecary Balance & Brass Weights', year: 1625, suspect: 'kessler', diffs: 9, seed: 7022 },
  { id: 51, hall: 7, code: 'H07-03', title: 'Cinnabar Mortar & Parchment Scroll', year: 1633, suspect: 'delacroix', diffs: 9, seed: 7033 },
  { id: 52, hall: 7, code: 'H07-04', title: 'Stone Owl & Furnace Bellows', year: 1641, suspect: 'vance', diffs: 9, seed: 7044 },
  { id: 53, hall: 7, code: 'H07-05', title: 'Seven Phials of Transmutation', year: 1649, suspect: 'moretti', diffs: 9, seed: 7055 },
  { id: 54, hall: 7, code: 'H07-06', title: 'Hermetic Library Archway', year: 1656, suspect: 'kessler', diffs: 10, seed: 7066 },
  { id: 55, hall: 7, code: 'H07-07', title: 'Cobalt Elixir & Lunar Crucible', year: 1664, suspect: 'delacroix', diffs: 10, seed: 7077 },
  { id: 56, hall: 7, code: 'H07-08', title: 'Philosopher Ledger at Midnight', year: 1671, suspect: 'vance', diffs: 10, seed: 7088 },

  // Hall VIII — Harbor Archives (75 slips) — Cover Painting #61 resides here
  { id: 57, hall: 8, code: 'H08-01', title: 'Breakwater Beacon Before Storm', year: 1871, suspect: 'moretti', diffs: 9, seed: 8011 },
  { id: 58, hall: 8, code: 'H08-02', title: 'Drydock Schooner & Rigging', year: 1877, suspect: 'kessler', diffs: 9, seed: 8022 },
  { id: 59, hall: 8, code: 'H08-03', title: 'Customs House Quay at Dawn', year: 1883, suspect: 'delacroix', diffs: 9, seed: 8033 },
  { id: 60, hall: 8, code: 'H08-04', title: 'Tide Gauge & Iron Mooring Pier', year: 1889, suspect: 'vance', diffs: 9, seed: 8044 },
  { id: 61, hall: 8, code: 'H08-05', title: 'Harbor Water Tower at Dusk', year: 1894, suspect: 'moretti', diffs: 9, seed: 6108 },
  { id: 62, hall: 8, code: 'H08-06', title: 'Coal Crane & Red Brick Silo', year: 1899, suspect: 'kessler', diffs: 10, seed: 8066 },
  { id: 63, hall: 8, code: 'H08-07', title: 'Foghorn Point & Pilot Cutter', year: 1903, suspect: 'delacroix', diffs: 10, seed: 8077 },
  { id: 64, hall: 8, code: 'H08-08', title: 'Harbormaster Clocktower Pier', year: 1907, suspect: 'vance', diffs: 10, seed: 8088 },

  // Hall IX — Victorian Conservatory (79 slips)
  { id: 65, hall: 9, code: 'H09-01', title: 'Palm Dome & Wrought Iron Ribs', year: 1853, suspect: 'moretti', diffs: 9, seed: 9011 },
  { id: 66, hall: 9, code: 'H09-02', title: 'Orchid Bench & Copper Can', year: 1859, suspect: 'kessler', diffs: 9, seed: 9022 },
  { id: 67, hall: 9, code: 'H09-03', title: 'Stained Glass Atrium Fountain', year: 1866, suspect: 'delacroix', diffs: 10, seed: 9033 },
  { id: 68, hall: 9, code: 'H09-04', title: 'Fern Grotto & Brass Birdcage', year: 1872, suspect: 'vance', diffs: 10, seed: 9044 },
  { id: 69, hall: 9, code: 'H09-05', title: 'Terracotta Citrus Arcade', year: 1878, suspect: 'moretti', diffs: 10, seed: 9055 },
  { id: 70, hall: 9, code: 'H09-06', title: 'Winter Camellia Pavilion', year: 1884, suspect: 'kessler', diffs: 10, seed: 9066 },
  { id: 71, hall: 9, code: 'H09-07', title: 'Lotus Basin Under Moonlit Glass', year: 1890, suspect: 'delacroix', diffs: 10, seed: 9077 },
  { id: 72, hall: 9, code: 'H09-08', title: 'Kew Botanical Iron Stair', year: 1895, suspect: 'vance', diffs: 11, seed: 9088 },

  // Hall X — Ukiyo-e Harbor (82 slips)
  { id: 73, hall: 10, code: 'H10-01', title: 'Cresting Swell Off Miho Pine', year: 1826, suspect: 'moretti', diffs: 9, seed: 10011 },
  { id: 74, hall: 10, code: 'H10-02', title: 'Vermilion Torii in Rising Tide', year: 1831, suspect: 'kessler', diffs: 10, seed: 10022 },
  { id: 75, hall: 10, code: 'H10-03', title: 'Snow Peak & Three Fishing Skiffs', year: 1836, suspect: 'delacroix', diffs: 10, seed: 10033 },
  { id: 76, hall: 10, code: 'H10-04', title: 'Cranes Over Lantern Pier', year: 1841, suspect: 'vance', diffs: 10, seed: 10044 },
  { id: 77, hall: 10, code: 'H10-05', title: 'Indigo Squall & Bamboo Sails', year: 1846, suspect: 'moretti', diffs: 10, seed: 10055 },
  { id: 78, hall: 10, code: 'H10-06', title: 'Red Sun Behind Harbor Pagoda', year: 1851, suspect: 'kessler', diffs: 11, seed: 10066 },
  { id: 79, hall: 10, code: 'H10-07', title: 'Autumn Maple & Ferry Bridge', year: 1855, suspect: 'delacroix', diffs: 11, seed: 10077 },
  { id: 80, hall: 10, code: 'H10-08', title: 'Koi Wharf & Cinnabar Cartouche', year: 1859, suspect: 'vance', diffs: 11, seed: 10088 },

  // Hall XI — Byzantine Mosaic (88 slips)
  { id: 81, hall: 11, code: 'H11-01', title: 'Golden Apse & Twin Columns', year: 1094, suspect: 'moretti', diffs: 10, seed: 11011 },
  { id: 82, hall: 11, code: 'H11-02', title: 'Imperial Peacock Medallion', year: 1118, suspect: 'kessler', diffs: 10, seed: 11022 },
  { id: 83, hall: 11, code: 'H11-03', title: 'Chalice & Olive Tesserae', year: 1142, suspect: 'delacroix', diffs: 11, seed: 11033 },
  { id: 84, hall: 11, code: 'H11-04', title: 'Sol & Luna Vault Mosaic', year: 1166, suspect: 'vance', diffs: 11, seed: 11044 },
  { id: 85, hall: 11, code: 'H11-05', title: 'Suspended Censer in Gold Leaf', year: 1190, suspect: 'moretti', diffs: 11, seed: 11055 },
  { id: 86, hall: 11, code: 'H11-06', title: 'Lapis Archway & Marble Floor', year: 1214, suspect: 'kessler', diffs: 11, seed: 11066 },
  { id: 87, hall: 11, code: 'H11-07', title: 'Enamel Cross & Porphyry Urn', year: 1238, suspect: 'delacroix', diffs: 12, seed: 11077 },
  { id: 88, hall: 11, code: 'H11-08', title: 'Dome of Twelve Lanterns', year: 1258, suspect: 'vance', diffs: 12, seed: 11088 },

  // Hall XII — Iron Viaduct (92 slips)
  { id: 89, hall: 12, code: 'H12-01', title: 'Stone Gorge Express at Sunset', year: 1881, suspect: 'moretti', diffs: 11, seed: 12011 },
  { id: 90, hall: 12, code: 'H12-02', title: 'Semaphore Gantry & Brass Lamp', year: 1886, suspect: 'kessler', diffs: 11, seed: 12022 },
  { id: 91, hall: 12, code: 'H12-03', title: 'Alpine Viaduct & Snow Plume', year: 1891, suspect: 'delacroix', diffs: 11, seed: 12033 },
  { id: 92, hall: 12, code: 'H12-04', title: 'Roundhouse Turntable Yard', year: 1896, suspect: 'vance', diffs: 11, seed: 12044 },
  { id: 93, hall: 12, code: 'H12-05', title: 'Midnight Mail Train Over Arch', year: 1901, suspect: 'moretti', diffs: 12, seed: 12055 },
  { id: 94, hall: 12, code: 'H12-06', title: 'Telegraph Line & Coal Tender', year: 1905, suspect: 'kessler', diffs: 12, seed: 12066 },
  { id: 95, hall: 12, code: 'H12-07', title: 'Grand Terminus Iron Canopy', year: 1910, suspect: 'delacroix', diffs: 12, seed: 12077 },
  { id: 96, hall: 12, code: 'H12-08', title: 'Centenary Bridge & Clock Arch', year: 1914, suspect: 'vance', diffs: 12, seed: 12088 },
]);

export const CATALOG_TOTAL_SLIPS = PAINTINGS.reduce((sum, p) => sum + p.diffs, 0);
export const CATALOG_TOTAL_STARS = PAINTINGS.length * 3;

export function getPaintingById(id) {
  return PAINTINGS.find((p) => p.id === id) || PAINTINGS[0];
}

export function getHallById(id) {
  return HALLS.find((h) => h.id === id) || HALLS[0];
}

export function getPaintingsInHall(hallId) {
  return PAINTINGS.filter((p) => p.hall === hallId);
}
