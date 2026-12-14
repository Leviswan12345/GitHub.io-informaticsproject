function setup() {
  createCanvas(400, 400);
  angleMode(DEGREES);
  colorMode(HSB, 360, 100, 100, 1);}


function draw() {
  background(220);  
  push();
  translate(width / 2, height / 2);
  let angle = random([0, 90, 180, 270]);
  rotate(angle);
  fill(random(190, 240), 65, 85, 0.85);
      noStroke();
  let w = random(30, 70);
      let h = random(20, 50)  
  rectMode(CENTER);
  rect(0, 0, 100, 50);
  rectMode(CENTER);
      rect(0, 0, w, h, 4);  
  pop();
}