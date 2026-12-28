const r = require("raylib");
const { colors } = require("./colors");
const { isBounderyTouch } = require("../geometry");

const createRandomSites = (count, screen) => {
  const sites = [];

  for (let i = 0; i < count; i++) {
    const x = r.GetRandomValue(0, screen.width);
    const y = r.GetRandomValue(0, screen.height);
    const color = colors[r.GetRandomValue(0, colors.length - 1)];
    const speed = r.GetRandomValue(2, 5);
    const directions = [-speed, speed];

    sites.push({ x, y, color, direction: directions[r.GetRandomValue(0, 1)] });
  }

  return sites;
};

const updateSite = (screen, sites) => {
  sites.forEach((site) => {
    if (isBounderyTouch(screen, site)) {
      site.direction = -site.direction;
    }
    site.x += site.direction;
    // site.y += site.direction;
  });
};

const drawSites = (sites) => {
  sites.forEach((site) => {
    r.DrawCircle(site.x, site.y, 6, r.BLACK);
    r.DrawCircle(site.x, site.y, 2, r.WHITE);
  });
};

module.exports = { createRandomSites, drawSites, updateSite };
