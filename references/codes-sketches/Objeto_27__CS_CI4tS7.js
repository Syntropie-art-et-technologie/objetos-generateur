// Projet : Objeto 27 — id CS_CI4tS7
// URL : https://editor.p5js.org/cardosoleite99/sketches/CS_CI4tS7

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
  
  // Questão: Dado um quadrado de lado unidade / 2
  // Construa quatro triângulos equiláteros com um dos vértices
  // Em cada vértice do quadrado e que sejam com o lado
  // perpendicular ao vértice do quadrado também perpendiculares
  // às 4 linhas diagonais.
  
  // obs: o lado do triângulo deve ser variável.
  
  // quadrado centralizado de lado = unidade / 2
  
  lado_quadrado = unidade
  
  square(width / 2, height / 2, lado_quadrado)
  
  // triângulo 1
  
  x1 = width / 2 - lado_quadrado / 2
  
  y1 = height / 2 - lado_quadrado / 2
  
  // descobrir base desse primeiro triângulo
  
//   line(0, height / 2 - lado_quadrado / 2, width / 2,  height / 2 - lado_quadrado / 2)
  
  // altura do triangulo equilátero
  
  altura = (Math.sqrt(3) * lado_quadrado) / 2
  
//   line(width / 2 - lado_quadrado / 2 - altura, 0, width / 2 -lado_quadrado / 2 - altura, height / 2)
  
//   noFill()
//   circle(width / 2 - lado_quadrado / 2, height / 2 - lado_quadrado / 2,  altura * 2)
  
//   line(width / 2 - lado_quadrado / 2 - altura / Math.sqrt(2), 0,width / 2 -  lado_quadrado / 2 - (altura / Math.sqrt(2)), height / 2)
  
//   line(width / 2 - lado_quadrado / 2 - altura / Math.sqrt(2) * 2, 0,width / 2 -  lado_quadrado / 2 - (altura / Math.sqrt(2)) * 2, height / 2)
  
//   stroke(158, 2, 2)
//   line(width / 2 -  lado_quadrado / 2 - (altura / Math.sqrt(2)) * 2, height / 2 - lado_quadrado / 2, width / 2 -  lado_quadrado / 2 - (altura / Math.sqrt(2)), height / 2 - lado_quadrado / 2 - altura / Math.sqrt(2))
  
//   stroke(2, 105, 16)
//   line(width / 2 - lado_quadrado / 2, height / 2 - lado_quadrado / 2, width / 2 - lado_quadrado / 2, 0)
  
//   stroke(131, 200)
//     line(width / 2 -  lado_quadrado / 2 - (altura / Math.sqrt(2)) * 2, height / 2 - lado_quadrado / 2, width / 2 - lado_quadrado / 2, height / 2 - lado_quadrado / 2 - altura / Math.sqrt(2) * 2)
  
  

  


  
  // triângulo 1
  
  desenhar_triangulo(width / 2- lado_quadrado / 2, height / 2 - lado_quadrado / 2, altura, PI + PI / 4)
  
  
  // triângulo 2
  
  desenhar_triangulo(width / 2 + lado_quadrado / 2, height / 2  - lado_quadrado / 2, altura, PI + PI - PI / 4)
  
  // triângulo 3
  
    desenhar_triangulo(width / 2 + lado_quadrado / 2, height / 2  + lado_quadrado / 2, altura, PI / 4)
  
  // triângulo 4
  
    desenhar_triangulo(width / 2 - lado_quadrado / 2, height / 2  + lado_quadrado / 2, altura, PI - PI / 4)
  
  
  
  
  
}