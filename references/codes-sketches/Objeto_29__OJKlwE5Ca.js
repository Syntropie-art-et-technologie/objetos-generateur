// Projet : Objeto 29 — id OJKlwE5Ca
// URL : https://editor.p5js.org/cardosoleite99/sketches/OJKlwE5Ca

unidade = 200

function desenhar_triangulo(x1, y1, altura, angulo) {
  
  let lado = altura * 2 / Math.sqrt(3);
  
  let xbase = x1 + altura * cos(angulo)
  
  let ybase = y1 + altura * sin(angulo)
  
  let angulo_Base  = angulo + PI / 2
  
  let x2 = xbase + (lado / 2) * cos(angulo_Base)
  let y2 = ybase + (lado / 2) * sin(angulo_Base)
  
  let x3 = xbase - (lado / 2) * cos(angulo_Base)
  let y3 = ybase - (lado / 2) * sin(angulo_Base)
  
  triangle(x1, y1, x2, y2, x3, y3)

}

function setup() {
  createCanvas(4 * unidade, 5 * unidade);
}

function draw() {
  background(137, 207, 240);
  
  // ================
 
  rectMode(CENTER)
  stroke(0, 0, 26)
  strokeWeight(unidade / 25);
  fill(0, 0, 26)
  // noFill()
  
  // ================
  
  line(0, height / 2, width, height / 2)
  
//   line(width / 2, 0, width / 2, height)
  
//   line(0, height, width, 0)
  
//   line(0, 0, width, height)
  
  
  // ================
  
//   line(0, height / 4, width, height / 4)
  
//   line(0, height * 3/ 4, width, height * 3 / 4)
  
  // ================
  
  circle(width / 2, height / 4, unidade);
  
  square(width / 4, height * 3 / 4, unidade);
  
  square(width * 3 / 4, height * 3 / 4, unidade);
  
 
  
}