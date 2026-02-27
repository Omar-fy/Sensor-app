// =====================================================
// ECHOES OF THE ITCHEN — FUTURISTIC DYSTOPIAN GLOBE
// FULL FIXED WEBGL BUILD
// =====================================================

// ---------------- FONT ----------------
let archiveFont;

// ---------------- DATA ----------------
let riverData, parkData;
let riverStress = 0;
let parkStress = 0;

// ---------------- STATE ----------------
let phase = "intro"; // intro, globeGame, riverGame, parkGame, ending
let scene = 0;
let textIndex = 0;
let lastTextTime = 0;

// ---------------- TIMING ----------------
let baseTextDelay = 800;
let fastTextDelay = 200;

// ---------------- GLOBE ----------------
let rotX = 0;
let rotY = 0;
let dragEnergy = 0;

// ---------------- MINIGAMES ----------------
let globeStability = 0;
let riverAlignment = 0;
let parkRecovery = 0;

// ---------------- VISUAL ----------------
let pulse = 0;
let distortion = 0;

// ---------------- NARRATIVE ----------------
const introScenes = [
  [
    "ARCHIVE NODE 07 ONLINE",
    "",
    "This globe is not a model.",
    "It is compressed memory.",
    "",
    "River Itchen.",
    "Public parks.",
    "Community signals.",
    "",
    "Hold SPACE to accelerate.",
    "Click to continue."
  ],
  [
    "GLOBAL CONTEXT",
    "",
    "Climate data is unevenly stored.",
    "",
    "Some regions archive.",
    "Others absorb collapse.",
    "",
    "This interface remembers touch."
  ]
];

// =====================================================
// PRELOAD (SAFE FOR WEBGL)
// =====================================================
function preload() {
  archiveFont = loadFont(
    "https://raw.githubusercontent.com/google/fonts/main/ofl/cinzel/static/Cinzel-Regular.ttf"
  );

  riverData = loadTable("data/river_data.csv", "csv", "header");
  parkData  = loadTable("data/park_data.csv", "csv", "header");
}

// =====================================================
// SETUP
// =====================================================
function setup() {
  createCanvas(900, 600, WEBGL);
  textFont(archiveFont);
  textSize(22);
  textAlign(LEFT, TOP);

  computeStress(); // SAFE NOW
}

// =====================================================
// DRAW LOOP
// =====================================================
function draw() {
  background(6, 8, 10);

  ambientLight(40);
  directionalLight(180, 180, 200, 0.4, -1, -0.5);

  if (phase === "intro") drawIntro();
  if (phase === "globeGame") drawGlobeGame();
  if (phase === "riverGame") drawRiverGame();
  if (phase === "parkGame") drawParkGame();
  if (phase === "ending") drawEnding();

  pulse += 0.03;
}

// =====================================================
// INTRO
// =====================================================
function drawIntro() {
  push();
  translate(-width / 2 + 60, -height / 2 + 60);

  let current = introScenes[scene];

  for (let i = 0; i <= textIndex && i < current.length; i++) {
    fill(220);
    text(current[i], 0, i * 30);
  }

  let delay = keyIsDown(32) ? fastTextDelay : baseTextDelay;

  if (millis() - lastTextTime > delay && textIndex < current.length - 1) {
    textIndex++;
    lastTextTime = millis();
  }

  if (textIndex >= current.length - 1) {
    fill(140);
    text("> click to continue <", 0, current.length * 30 + 20);
  }

  pop();
}

// =====================================================
// MINIGAME 1 — STABILISE THE GLOBE
// =====================================================
function drawGlobeGame() {
  rotateX(rotX);
  rotateY(rotY);

  noStroke();
  fill(20, 80 + riverStress * 120, 140);
  sphere(140, 48, 48);

  stroke(120, 180);
  noFill();
  for (let i = 0; i < 6; i++) {
    rotateY(PI / 6);
    torus(180, 2);
  }

  globeStability = constrain(
    globeStability + (0.01 - dragEnergy * 0.02),
    0,
    1
  );

  if (globeStability > 0.95) {
    phase = "riverGame";
  }
}

// =====================================================
// MINIGAME 2 — TRACE THE RIVER
// =====================================================
function drawRiverGame() {
  rotateY(rotY);

  stroke(80, 160, 220);
  for (let i = 0; i < 12; i++) {
    let offset = sin(pulse + i) * 40;
    line(
      -200 + i * 35,
      offset,
      0,
      -200 + i * 35,
      offset + riverAlignment * 80,
      0
    );
  }

  riverAlignment = constrain(
    riverAlignment + 0.004 - dragEnergy * 0.02,
    0,
    1
  );

  if (riverAlignment > 0.95) {
    phase = "parkGame";
  }
}

// =====================================================
// MINIGAME 3 — PARK SIGNAL RECOVERY
// =====================================================
function drawParkGame() {
  for (let i = 0; i < 18; i++) {
    push();
    rotateY(i * 0.3 + pulse * 0.2);
    translate(0, sin(pulse + i) * 60, 200);
    fill(120, 200, 150, 140);
    box(20 + parkRecovery * 30);
    pop();
  }

  parkRecovery = constrain(
    parkRecovery + 0.004 - dragEnergy * 0.02,
    0,
    1
  );

  if (parkRecovery > 0.95) {
    phase = "ending";
  }
}

// =====================================================
// ENDING
// =====================================================
function drawEnding() {
  let collapse = riverStress + parkStress > 1.2;

  rotateY(pulse * (collapse ? 0.6 : 0.1));

  if (collapse) {
    distortion += 0.02;
    fill(200, 50, 50);
  } else {
    distortion -= 0.01;
    fill(120, 220, 180);
  }

  sphere(160 + sin(pulse) * distortion * 40, 24, 24);

  push();
  translate(-width / 2 + 60, -height / 2 + 60);
  fill(220);
  text(
    collapse
      ? "ENDING: EXTRACTIVE COLLAPSE\nThe archive hardens.\nMemory fractures."
      : "ENDING: LIVING ARCHIVE\nThe globe remains unstable.\nCare circulates.",
    0,
    0
  );
  pop();
}

// =====================================================
// INPUT
// =====================================================
function mouseDragged() {
  let dx = movedX * 0.005;
  let dy = movedY * 0.005;
  rotY += dx;
  rotX += dy;
  dragEnergy = abs(dx) + abs(dy);
}

function mousePressed() {
  if (phase === "intro" && textIndex >= introScenes[scene].length - 1) {
    scene++;
    textIndex = 0;
    if (scene >= introScenes.length) phase = "globeGame";
  }
}

// =====================================================
// DATA (SAFE, NO CRASH)
// =====================================================
function computeStress() {
  riverStress = computeAverage(
    riverData,
    ["temperature_celsius", "vibration"],
    30
  );

  parkStress = computeAverage(
    parkData,
    ["temperature_celsius"],
    35
  );
}

function computeAverage(table, cols, normaliser) {
  if (!table || table.getRowCount() === 0) return 0;

  let sum = 0;
  let count = 0;

  for (let i = 0; i < table.getRowCount(); i++) {
    let row = table.getRow(i);
    let rowSum = 0;

    for (let c of cols) {
      let v = float(row.get(c));
      if (!isNaN(v)) rowSum += v;
    }

    sum += rowSum;
    count++;
  }

  return constrain(sum / count / normaliser, 0, 1);
}

