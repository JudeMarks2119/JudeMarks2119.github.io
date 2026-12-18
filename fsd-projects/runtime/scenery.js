// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: 100, y: 175, width: 150, height: 150 }],
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [
      { x: 320, width: 100, height: 300, speedX: -2 },
      { x: 200, width: 100, height: 200, speedX: -2 },
      { x: 30, width: 150, height: 180, speedX: -2 },
      { x: 440, width: 100, height: 260, speedX: -2 },
      { x: 560, width: 150, height: 180, speedX: -2 },
      { x: 730, width: 100, height: 200, speedX: -2 },
      { x: 850, width: 100, height: 300, speedX: -2 },
      { x: 970, width: 150, height: 200, speedX: -2 },
      { x: 1140, width: 100, height: 220, speedX: -2 },
      { x: 1260, width: 100, height: 180, speedX: -2 },
    ],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [
      { x: 100, width: 50, height: 150, speedX: -3 },
      { x: 400, width: 50, height: 150, speedX: -3 },
      { x: 700, width: 50, height: 150, speedX: -3 },
      { x: 1000, width: 50, height: 150, speedX: -3 },
      { x: 1300, width: 50, height: 150, speedX: -3 },
    ],
  },
};
