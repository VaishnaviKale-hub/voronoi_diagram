const r = require("raylib");

const colors = [
  { r: 255, g: 179, b: 186, a: 255 }, // soft pink
  { r: 255, g: 223, b: 186, a: 255 }, // peach
  { r: 255, g: 255, b: 186, a: 255 }, // soft yellow
  { r: 186, g: 255, b: 201, a: 255 }, // mint
  { r: 186, g: 225, b: 255, a: 255 }, // sky blue
  { r: 202, g: 186, b: 255, a: 255 }, // lavender
  { r: 235, g: 186, b: 255, a: 255 }, // lilac
  { r: 186, g: 255, b: 244, a: 255 }, // aqua
  { r: 255, g: 204, b: 229, a: 255 }, // pink
  { r: 214, g: 255, b: 186, a: 255 }, // light green
  { r: 255, g: 210, b: 186, a: 255 }, // light coral
  { r: 200, g: 220, b: 255, a: 255 }, // periwinkle
];

const createRandomSites = function (count, screen) {
  const sites = [];

  for (let i = 0; i < count; i++) {
    const x = r.GetRandomValue(0, screen.width);
    const y = r.GetRandomValue(0, screen.height);
    const color = colors[r.GetRandomValue(0, colors.length - 1)];

    sites.push({ x, y, color });
  }

  return sites;
};

const drawSites = function (sites) {
  sites.forEach((site) => {
    r.DrawCircle(site.x, site.y, 5, r.BLACK);
  });
};

module.exports = { createRandomSites, drawSites };
