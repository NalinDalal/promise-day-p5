let hearts = [];
let ambientHearts = [];
let inputEl, sendBtn;

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont('Helvetica');
  textAlign(CENTER, CENTER);
  inputEl = select('#promiseInput');
  sendBtn = select('#sendBtn');
  sendBtn.mousePressed(sendPromise);

  // create some small ambient hearts
  for (let i = 0; i < 16; i++) ambientHearts.push(new AmbientHeart());
}

function windowResized(){
  resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  background(255, 245, 250);

  // gentle floating gradient
  noStroke();
  for (let i = 0; i < ambientHearts.length; i++) {
    ambientHearts[i].update();
    ambientHearts[i].draw();
  }

  // update and draw main hearts
  for (let i = hearts.length-1; i >= 0; i--) {
    hearts[i].update();
    hearts[i].draw();
    if (hearts[i].isDone()) hearts.splice(i,1);
  }

  // small instructional hint
  push();
  fill(80,80,80);
  textSize(13);
  text('Click anywhere or type a promise and press Enter', width/2, height - 24);
  pop();
}

function sendPromise(){
  let txt = inputEl.value().trim();
  if (txt.length === 0) return;
  hearts.push(new Heart(createVector(width/2, height-40), txt));
  inputEl.value('');
}

function keyPressed(){
  if (key === 'Enter') sendPromise();
}

function mousePressed(){
  // create a heart at mouse position with a short default message
  hearts.push(new Heart(createVector(mouseX, mouseY), randomPromise()));
}

function randomPromise(){
  const samples = [
    'Always listen', 'Stay true', 'Be kind', 'Hold hands', 'Trust you',
    'Laugh together', 'Support dreams', 'Share secrets', 'Time for us'
  ];
  return random(samples);
}

class AmbientHeart {
  constructor(){
    this.pos = createVector(random(width), random(height));
    this.size = random(8, 26);
    this.offset = random(1000);
    this.speed = random(0.2, 0.7);
    this.col = color(255, 150 + random(40), 180 + random(40), 90);
  }
  update(){
    this.pos.y += sin((frameCount * 0.01) + this.offset) * 0.2 - this.speed*0.1;
    if (this.pos.y < -40) this.pos.y = height + 40;
  }
  draw(){
    push();
    translate(this.pos.x, this.pos.y);
    noStroke();
    fill(this.col);
    drawHeartShape(0,0,this.size);
    pop();
  }
}

class Heart {
  constructor(pos, text){
    this.pos = pos.copy();
    this.vel = createVector(random(-0.6,0.6), random(-2.2, -0.6));
    this.size = random(48, 110);
    this.life = 0;
    this.text = text || '';
    this.hue = random(330, 360);
    this.sat = random(60, 90);
    this.bri = random(60, 100);
    this.alpha = 255;
  }
  update(){
    this.pos.add(this.vel);
    this.vel.x *= 0.99;
    this.life += 1/60;
    this.alpha -= 0.25;
  }
  draw(){
    push();
    translate(this.pos.x, this.pos.y);
    noStroke();
    colorMode(HSB, 360, 100, 100, 255);
    fill(this.hue, this.sat, this.bri, this.alpha);
    drawHeartShape(0,0,this.size);
    if (this.text){
      fill(0, 0, 100, this.alpha);
      textSize(max(10, this.size*0.15));
      text(this.text, 0, this.size*0.07);
    }
    colorMode(RGB,255);
    pop();
  }
  isDone(){
    return (this.pos.y + this.size < -80) || this.alpha <= 0;
  }
}

function drawHeartShape(x,y,s){
  // Draw a heart centered at x,y with approximate size s
  push();
  translate(x,y);
  scale(s/100);
  beginShape();
  vertex(0, -30);
  bezierVertex(25, -60, 90, -20, 0, 40);
  bezierVertex(-90, -20, -25, -60, 0, -30);
  endShape(CLOSE);
  pop();
}
