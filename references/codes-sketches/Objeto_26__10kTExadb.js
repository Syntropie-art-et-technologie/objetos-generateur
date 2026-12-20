// Projet : Objeto 26 — id 10kTExadb
// URL : https://editor.p5js.org/cardosoleite99/sketches/10kTExadb

unidade = 100

let x1, x2, x3;

let lado, altura, y_base;

function setup() {
  createCanvas(6 * unidade, 4 * unidade);
  
  
  // setup triângulo
  
  
    lado = unidade * 1.5
  
  altura = Math.sqrt(3) * lado / 2
  
  y_base = height / 2 + (lado / 2 / Math.sqrt(3))
  
  x1 = width / 4 - lado / 2
  
  y1 = y_base
  
  x2 = width / 4 + lado / 2
  
  y2 = y_base  
  
  x3 = width / 4
  
  y3 = (height / 2) - (altura - (lado / 2 / Math.sqrt(3)))
  
  // =======================
  
  
  // setup círculo
  
  circunferencia= unidade * 1.5
  
  raio = circunferencia / 2
  
  
  
  
}

function draw() {
  background(137, 207, 240);
  
  // ================
 
  rectMode(CENTER)
  stroke(0, 0, 26)
  strokeWeight(3);
  fill(0, 0, 26)
  // noFill()
  
  // ================
  
  // Linhas de grade
  
  line(0, height / 2, width, height / 2)
  
  line(width / 2, 0, width / 2, height)
  
//   line(0, height, width, 0)
  
//   line(0, 0, width, height)
  
  
  // ================ //
  
  // Triângulo //

  fill(2, 143, 0)
  
  
  x1 += 1
  
  x2 += 1
  
  x3 += 1
  
  triangle(x1, y1, x2, y2, x3, y3)
  
  
  // ======================= //
  
  
  // Círculo
  
  fill(143, 0, 0)
  

  
  circle(width * 3 / 4, height / 2, circunferencia)
  
  

  
  
  
  
}