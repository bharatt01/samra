// Geometry for the hero floor plan. One unit = one drawing unit, not a real scale.
// Rooms tile a 480 x 360 rectangle starting at (20, 20).

export const rooms = [
  {
    id: "living",
    name: "Living room",
    label: "Living room",
    x: 20, y: 20, w: 250, h: 190,
    lx: 32, ly: 42,
    note: "False ceiling, wall panelling, concealed lighting and a furniture layout that suits how you sit and host.",
  },
  {
    id: "kitchen",
    name: "Kitchen",
    label: "Kitchen",
    x: 270, y: 20, w: 230, h: 110,
    lx: 284, ly: 118,
    note: "Modular kitchen planned around how you cook, with storage where you reach for it.",
  },
  {
    id: "dining",
    name: "Dining area",
    label: "Dining",
    x: 270, y: 130, w: 230, h: 80,
    lx: 284, ly: 152,
    note: "Dining unit, crockery cabinet and pendant lighting over the table.",
  },
  {
    id: "bedroom",
    name: "Bedroom",
    label: "Bedroom",
    x: 20, y: 210, w: 170, h: 170,
    lx: 32, ly: 232,
    note: "Wardrobe, bed back panel and bedside storage, sized to the room.",
  },
  {
    id: "bath",
    name: "Bathroom",
    label: "Bath",
    x: 190, y: 210, w: 100, h: 90,
    lx: 248, ly: 232,
    note: "Waterproofing, tiling, fittings and a vanity, with the plumbing done properly behind the wall.",
  },
  {
    id: "study",
    name: "Study",
    label: "Study",
    x: 190, y: 300, w: 100, h: 80,
    lx: 200, ly: 372,
    note: "Built-in desk, shelving and good light for working from home.",
  },
  {
    id: "master",
    name: "Master bedroom",
    label: "Master bedroom",
    x: 290, y: 210, w: 210, h: 170,
    lx: 302, ly: 232,
    note: "Wardrobe, bed wall, dresser and layered lighting for a room you want to come back to.",
  },
];

// gap: wall segment to cut out. leaf + arc: the door swing (omit for open passages).
export const doors = [
  { gap: [20, 120, 20, 160], leaf: [20, 160, 60, 160], arc: "M20 120 A40 40 0 0 1 60 160" },
  { gap: [120, 210, 160, 210], leaf: [160, 210, 160, 250], arc: "M120 210 A40 40 0 0 0 160 250" },
  { gap: [205, 210, 235, 210], leaf: [205, 210, 205, 240], arc: "M235 210 A30 30 0 0 1 205 240" },
  { gap: [440, 210, 480, 210], leaf: [480, 210, 480, 250], arc: "M440 210 A40 40 0 0 0 480 250" },
  { gap: [190, 320, 190, 360], leaf: [190, 320, 230, 320], arc: "M190 360 A40 40 0 0 0 230 320" },
  // open passages
  { gap: [380, 130, 440, 130] },
  { gap: [270, 150, 270, 190] },
];

export const windows = [
  [90, 20, 200, 20],
  [340, 20, 430, 20],
  [500, 265, 500, 335],
  [20, 260, 20, 330],
];

export const furniture = [
  // living
  { x: 85, y: 165, w: 130, h: 38, rx: 6 },
  { x: 110, y: 115, w: 80, h: 30, rx: 3 },
  // kitchen
  { x: 276, y: 26, w: 218, h: 20, rx: 1 },
  { x: 472, y: 46, w: 22, h: 76, rx: 1 },
  { x: 330, y: 70, w: 90, h: 28, rx: 2 },
  // dining
  { x: 340, y: 158, w: 100, h: 38, rx: 4 },
  { x: 352, y: 149, w: 20, h: 7, rx: 3 },
  { x: 408, y: 149, w: 20, h: 7, rx: 3 },
  { x: 352, y: 198, w: 20, h: 7, rx: 3 },
  { x: 408, y: 198, w: 20, h: 7, rx: 3 },
  // bedroom
  { x: 40, y: 290, w: 90, h: 82, rx: 3 },
  { x: 40, y: 290, w: 90, h: 12, rx: 2 },
  // bath
  { x: 256, y: 258, w: 26, h: 34, rx: 9 },
  { x: 196, y: 262, w: 30, h: 24, rx: 6 },
  // study
  { x: 240, y: 342, w: 46, h: 34, rx: 2 },
  // master
  { x: 340, y: 278, w: 120, h: 94, rx: 3 },
  { x: 340, y: 278, w: 120, h: 12, rx: 2 },
];
