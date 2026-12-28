const r = require("raylib");

const { createRandomSites, drawSites, updateSite } = require("./src/sites");
const { drawVoronoi } = require("./voronoi");

const setup = () => {
  const screen = {
    width: 800,
    height: 800,
    fps: 60,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Voronoi");
  r.SetTargetFPS(screen.fps);

  const sites = createRandomSites(25, screen, 3);
  const pixelSize = 1;

  return { screen, sites, pixelSize };
};

const update = (screen, sites) => {
  updateSite(screen, sites);
};

const loop = (world) => {
  const { screen, sites, pixelSize } = world;

  while (!r.WindowShouldClose()) {
    update(screen, sites);
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    drawVoronoi(screen, sites, pixelSize);
    drawSites(sites);

    r.EndDrawing();
  }
};

const main = () => {
  const world = setup();
  loop(world);

  r.CloseWindow();
};

main();
