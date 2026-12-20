// Projet : Objeto 24 — id Fn8NOucSe
// URL : https://editor.p5js.org/cardosoleite99/sketches/Fn8NOucSe

unidade = 100

function setup() {
  createCanvas(4 * unidade, 4 * unidade);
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
  
//   line(0, unidade * 2, unidade * 4, unidade * 2)
  
//   line(unidade * 2, 0, unidade * 2, unidade * 4)
  
//   line(0, unidade * 4, unidade * 4, 0)
  
//   line(0, 0, unidade * 4, unidade * 4)
  
  
  // ================
  
  
  // Questão: Dado o lado do triângulo equilátero, construa-o estabelecido no centro da imagem.
  
  lado = unidade * (1/16)
  
  alfa = lado / 2
  
  x1 = unidade * 2 - (lado / 2)
  
  x2 = unidade * 2 + (lado / 2)
  
  x3 = unidade * 2
  
  gama = (((alfa ** 2) * Math.sqrt(3)) / 2) / (alfa + (alfa / 2))
  
  altura = (lado * Math.sqrt(3)) / 2
  
  y3 = (unidade * 2) - (altura - gama)
  
  y1 = unidade * 2 + gama
  
  y2 = y1
  
  triangle(x1, y1, x2, y2, x3, y3)
  
  
  
  
  
  
  
}