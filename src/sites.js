const r = require("raylib");
const { colors } = require("./colors");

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
