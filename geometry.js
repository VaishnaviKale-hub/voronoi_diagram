const distance = (point1, point2) => {
  const dx = point1.x - point2.x;
  const dy = point1.y - point2.y;

  return Math.sqrt(dx * dx + dy * dy);
};

const manhattanDistance = (point1, point2) => {
  const dx = point1.x - point2.x;
  const dy = point1.y - point2.y;

  return Math.sqrt(Math.abs(dx) + Math.abs(dy));
};

const isBounderyTouch = (screen, point) => {
  return (
    point.x <= 0 ||
    point.x >= screen.width ||
    point.y <= 0 ||
    point.y >= screen.height
  );
};

module.exports = { distance, manhattanDistance, isBounderyTouch };
