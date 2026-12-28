const distance = function (point1, point2) {
  const dx = point1.x - point2.x;
  const dy = point1.y - point2.y;

  return Math.sqrt(dx * dx + dy * dy);
};

const manhattanDistance = function (point1, point2) {
  const dx = point1.x - point2.x;
  const dy = point1.y - point2.y;

  return Math.sqrt(Math.abs(dx) + Math.abs(dy));
};

module.exports = { distance, manhattanDistance };
