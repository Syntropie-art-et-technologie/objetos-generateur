// Projet : Objeto 61 — id aLwzQO2q8
// URL : https://editor.p5js.org/cardosoleite99/sketches/aLwzQO2q8

unidade = 200

// Ecologia das ideias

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
 
  // rectMode(CENTER)
  stroke(0, 0, 26)
  strokeWeight(unidade / 75);
  fill(0, 0, 26)
  // noFill()
  
  // ================
  
//   // Horizontal Central
//   line(0, height / 2, width, height / 2)
  
//   // Vertical Central
//   line(width / 2, 0, width / 2, height)
  
//   // ==================
  
//   // Tranversal esquerda
//   line(0, 0, width, height)
  
//   // Transversal direita
//   line(0, height, width, 0)
  
//   // ==================
  
//   // Transversal 1o quadrante
//   line(width / 2, 0, 0, height / 2)
  
//   // Transversal 2o quadrante
//   line(width / 2, 0, width, height / 2)
  
//   // Transversal 3o quadrante
//   line(width / 2, height, width, height / 2)
  
//   // Transversal 4o quadrante
//   line(width / 2, height, 0, height / 2)

  
  // ==================
  
//   // Horizontal 1/4
//   line(0, height / 4, width, height / 4)
  
  
//   // Horizontal 3/4
//   line(0, height * 3/ 4, width, height * 3 / 4)
  
  
//   // Vertical 1/4
//   line(width / 4, 0, width / 4, height);
  
//   // Vertical 3/4
//   line(width * 3/4, 0, width * 3/4, height);

  
  // ===================
  
  noStroke()

  
  
  // Depois, manter os dois de baixo e fazer triângulo com o vão de cima.
  
  
  // Manter dois em cima, fazer triangulo com o vão em baixo
  
  // Triângulo de cima esquerda
  triangle(0, 0, 0 , height / 2, width / 2, height / 2)
  
  // Triângulo de cima direita
  triangle(width, 0, width , height / 2 , width / 2, height / 2)
  
  // Triângulo vão de baixo
  
  triangle(0, height / 2, width / 2 , height, width , height / 2)
  
//   // Triângulo de baixo direita
  
//   triangle(0, height / 2, 0, height, width / 2 , height)
  
//   // Triângulo de baixo esquerda
  
//   triangle(width / 2 , height, width, height, width, height / 2)
  

  

  
}