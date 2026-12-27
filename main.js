const r = require("raylib");

const { createRandomSites, drawSites } = require("./src/sites");

const setup = () => {
  const screen = {
    width: 500,
    height: 500,
    fps: 60,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Voronoi");
  r.SetTargetFPS(screen.fps);

  const sites = createRandomSites(20, screen);

  return { screen, sites };
};

const loop = (world) => {
  const { sites } = world;
  while (!r.WindowShouldClose()) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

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
