// Copied by scripts/sync-tokens.ts from style-guide/kit/src/tokens.ts. Do not edit; edit the style guide and re-run.
export const T = {
  "brand": {
    "field": "#5CCDD1",
    "ink": "#3B3134",
    "paper": "#F4F5F2",
    "yellow": "#F9D60E",
    "orange": "#FCB414",
    "coral": "#F2855E",
    "chartreuse": "#D5E44D",
    "lavender": "#B5AAC1"
  },
  "bar": [
    "yellow",
    "orange",
    "coral",
    "chartreuse",
    "lavender"
  ],
  "map": {
    "paper": "#FCFCFC",
    "urban": "#F1D5D2",
    "road": "#D53C45",
    "revision": "#B2619D",
    "revisionTint": "#EBD0E7",
    "park": "#A6DD79",
    "water": "#ADE2E4",
    "waterLine": "#4BA8B8",
    "contour": "#91775E",
    "label": "#494E42"
  },
  "sequential": {
    "map": [
      "#F7E5E6",
      "#F0C2C5",
      "#E99CA1",
      "#DF6C73",
      "#D53C45"
    ],
    "brand": [
      "#E5F3D2",
      "#B5E789",
      "#98AD4B",
      "#9F7548",
      "#9F5339"
    ]
  },
  "categorical": {
    "map": [
      "#D53C45",
      "#B2619D",
      "#ADE2E4",
      "#A6DD79",
      "#494E42"
    ],
    "brand": [
      "#5CCDD1",
      "#F9D60E",
      "#F2855E",
      "#5BB697",
      "#9F5339",
      "#3B3134"
    ]
  },
  "highlight": {
    "color": "#F9D60E",
    "opacity": 0.55
  },
  "type": {
    "_why": "Type comes from the source maps. The 1970 National Atlas plates letter in a flared sans that reads as Optima, a face the USGS 1977 type specimen book lists; Optima ships with macOS. The 1961 quad letters places in a light gothic (USGS 1947 specimen book: News Gothic) and water in Century Expanded Italic; News Cycle is the free News Gothic revival.",
    "display": {
      "family": "Optima",
      "system": true,
      "weights": [
        400,
        700,
        900
      ]
    },
    "source": {
      "family": "News Cycle",
      "weights": {
        "400": "NewsCycle-400.ttf",
        "700": "NewsCycle-700.ttf"
      }
    },
    "mapLabel": {
      "family": "News Cycle",
      "weights": {
        "400": "NewsCycle-400.ttf",
        "700": "NewsCycle-700.ttf"
      }
    }
  },
  "frame": {
    "w": 1080,
    "h": 1920,
    "fps": 30,
    "safeTop": 0.1,
    "safeBottom": 0.2,
    "side": 72
  }
} as const;
