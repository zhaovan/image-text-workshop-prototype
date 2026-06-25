const lines = [
  "a single white butterfly perched on a field of grass and flowers",
  "three clouds in rotation against the sun",
  "turret turret turret",
  "two wooden benches with no bodies",
  "line",
  "linelinelinelinelinelinelinelinelinelinelineline",
  "drive a stake into the ground",
  "one family bench in the center of a field",
  "one chair perched under a dark tree",
  "fronds",
  "authorized violators",
];

const displayDuration = 3000;
const flickerDuration = 200;

const FONT_SIZE = 128;
const LINE_HEIGHT = FONT_SIZE * 0.75;

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Helvetica");
  textSize(FONT_SIZE);
  textAlign(CENTER, CENTER);
}

function draw() {
  background(0);

  const elapsed = millis();
  const index = floor(elapsed / displayDuration) % lines.length;
  const timeInCycle = elapsed % displayDuration;
  const line = lines[index];
  const t = elapsed * 0.002;

  const frameMargin = 100;
  noFill();
  stroke(255);
  strokeWeight(4);
  rect(
    frameMargin / 2,
    frameMargin / 2,
    width - frameMargin,
    height - frameMargin,
  );

  const textMargin = 40;
  const maxTextWidth = width - frameMargin - textMargin * 2;
  const isFlicker = timeInCycle > displayDuration - flickerDuration;

  if (isFlicker) {
    const flickerStrength = map(
      timeInCycle,
      displayDuration - flickerDuration,
      displayDuration,
      1,
      0.2,
    );
    const offsetX = random(-6, 6) * flickerStrength;
    const offsetY = random(-6, 6) * flickerStrength;
    const alpha = lerp(255, 80, 1 - flickerStrength);
    fill(255, alpha);
    noStroke();
    drawWrappedText(
      line,
      width / 2 + offsetX,
      height / 2 + offsetY,
      maxTextWidth,
    );
  } else {
    fill(255);
    noStroke();
    drawWrappedText(line, width / 2, height / 2, maxTextWidth);
  }
}

function drawWrappedText(line, x, y, maxWidth) {
  const wrappedLines = wrapLine(line, maxWidth);

  const totalHeight = wrappedLines.length * LINE_HEIGHT;
  const startY = y - totalHeight / 2 + LINE_HEIGHT / 2;

  for (let i = 0; i < wrappedLines.length; i++) {
    text(wrappedLines[i], x, startY + i * LINE_HEIGHT);
  }
}

function wrapLine(line, maxWidth) {
  const words = line.split(" ");
  const wrapped = [];
  let current = words[0] || "";

  for (let i = 1; i < words.length; i++) {
    const word = words[i];
    const test = current + " " + word;
    if (textWidth(test) <= maxWidth) {
      current = test;
    } else {
      wrapped.push(current);
      current = word;
    }
  }

  wrapped.push(current);
  return wrapped;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
