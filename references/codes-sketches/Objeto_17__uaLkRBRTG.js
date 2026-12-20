// Projet : Objeto 17 — id uaLkRBRTG
// URL : https://editor.p5js.org/cardosoleite99/sketches/uaLkRBRTG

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
  
  // line(unidade, 0, unidade, unidade * 4)
  
  
  // ================
  
  // Questão: Como posicionar o centro de um triângulo equilátero no centro da tela?
  
  // dado: h = (l * Math.sqrt(3)) / 2
  
  x1 = unidade * 1
  y1 = unidade * 2
  
  x2 = unidade * 3
  y2 = y1
  
  lado = x2 - x1
  alfa = lado / 2
  gama = (((alfa ** 2) * Math.sqrt(3)) / 2) / (alfa + (alfa / 2))
  
  // line(unidade * 2, (unidade * 2) - gama, 0, (unidade * 2) - gama)
  
  y1 = y1 + gama
  y2 = y1
  
  
  
  
  
  
  altura = (lado * Math.sqrt(3)) / 2
  
  x3 = x1 + (x2 - x1) / 2
  y3 = y1 - altura
  
  // triangle(x1, y1, x2, y2, x3, y3)
  
  // =======================
  
  // Uma solução elegante é propor a construção de um triângulo retângulo a partir do x e y do seu centro e o valor do lado.
  
  
  
  // line(x1, y1, x2 * (3/4), altura / 2)
  
  line(x1 + lado / 2, y1, x1 + lado / 2 , y1 - altura)
  
  // alfa = lado / 2
  // x_linha = x1 + alfa / 2
  // y_linha = y1 - ((alfa * Math.sqrt(3)) / 2 )
    
    
//   line(x_linha, y_linha, x2, y2)
  
  
  
//   y1 += unidade
  
  triangle(x1, y1, x2, y2, x3, y3)
  
  
  
  
  
  
  // ====================
  
//   strokeWeight(1.5)
//   line(0, y_linha, x_linha, y_linha)
//   line(x_linha, unidade * 2, x_linha, y_linha)
  
  
  
  
  
  
  

  


  
  
  
}