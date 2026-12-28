const r = require("raylib");

const { distance, manhattanDistance } = require("./geometry.js");

const findNearestSite = function (point, sites) {
  let nearestSite = sites[0];
  let nearestDistance = distance(point, nearestSite);

  for (let i = 1; i < sites.length; i++) {
    const currentDistance = distance(point, sites[i]);
    // const currentDistance = manhattanDistance(point, sites[i]);

    if (currentDistance < nearestDistance) {
      nearestSite = sites[i];
      nearestDistance = currentDistance;
    }
  }

  return nearestSite;
};

const drawVoronoi = function (screen, sites, pixelSize) {
  for (let y = 0; y < screen.height; y += pixelSize) {
    for (let x = 0; x < screen.width; x += pixelSize) {
      const point = { x, y };

      const nearestSite = findNearestSite(point, sites);

      r.DrawPixel(x, y, nearestSite.color);
    }
  }
};

module.exports = { findNearestSite, drawVoronoi };
