let circles = [];

function setup() {
  const container = document.getElementById("animation-container");
  
  // use offsetWidth and offsetHeight to get the container size
  let canvasWidth = container.offsetWidth;
  let canvasHeight = container.offsetHeight;

  let canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent("animation-container");
  canvas.style('display', 'block'); // removes extra spacing

  for (let i = 0; i < 30; i++) {
    circles.push({
      x: random(width),
      y: random(height),
      size: random(10, 30),
      speed: random(0.3, 0.8),
      color: random([0, 1])
    });
  }
}

function draw() {
  background(17, 17, 17);

  for (let i = 0; i < circles.length; i++) {
    if (circles[i].color === 0) fill(207, 174, 112, 150);
    else fill(159, 184, 160, 150);

    noStroke();
    ellipse(circles[i].x, circles[i].y, circles[i].size);

    circles[i].y -= circles[i].speed;
    if (circles[i].y < -20) {
      circles[i].y = height + 20;
      circles[i].x = random(width);
    }
  }
}

// Optional: resize if browser changes
function windowResized() {
  const container = document.getElementById("animation-container");
  resizeCanvas(container.offsetWidth, container.offsetHeight);
}