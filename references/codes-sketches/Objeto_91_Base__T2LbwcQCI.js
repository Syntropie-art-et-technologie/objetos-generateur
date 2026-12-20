// Projet : Objeto 91 (Base) — id T2LbwcQCI
// URL : https://editor.p5js.org/cardosoleite99/sketches/T2LbwcQCI

unidade = 200

// Harmonia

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

function triangulo(x_centro, y_centro, altura) {
  
  angulo = PI + PI / 2
  
  // O lado do triângulo equilátero
  let lado = altura * 2 / Math.sqrt(3);
  
  // 1. Encontrar o vértice superior (topo) a partir do centro
  // O topo está a 2/3 da altura na direção do ângulo atual
  let x1 = x_centro + (2/3 * altura) * cos(angulo);
  let y1 = y_centro + (2/3 * altura) * sin(angulo);
  
  // 2. Encontrar o ponto médio da base
  // A base está a 1/3 da altura na direção oposta ao topo (ângulo + PI)
  let xBaseMedia = x_centro + (1/3 * altura) * cos(angulo + PI);
  let yBaseMedia = y_centro + (1/3 * altura) * sin(angulo + PI);
  
  // 3. Definir os pontos da base (usando o ângulo perpendicular)
  let angulo_Base = angulo + PI / 2;
  
  let x2 = xBaseMedia + (lado / 2) * cos(angulo_Base);
  let y2 = yBaseMedia + (lado / 2) * sin(angulo_Base);
  
  let x3 = xBaseMedia - (lado / 2) * cos(angulo_Base);
  let y3 = yBaseMedia - (lado / 2) * sin(angulo_Base);
  
  // Desenha o triângulo
  triangle(x1, y1, x2, y2, x3, y3);
}

function setup() {
  createCanvas(4 * unidade, 5 * unidade);
}

function draw() {
  background(137, 207, 240);
  
  // ================
 
  rectMode(CENTER)
  stroke(0, 0, 26)
  strokeWeight(unidade / 75);
  fill(0, 0, 26)
  // noFill()
  noLoop();
  
//   // ================
  
//   // Horizontal Central
//   line(0, height / 2, width, height / 2)
  
//   // Vertical Central
//   line(width / 2, 0, width / 2, height)
  
//   // ==================
  
//   // Tranversal esquerda
//   line(0, 0, width, height)
  
//   // Transversal direita
//   line(0, height, width, 0)
  
// //   // ==================
  
//   // Transversal 1o quadrante
//   line(width / 2, 0, 0, height / 2)
  
//   // Transversal 2o quadrante
//   line(width / 2, 0, width, height / 2)
  
//   // Transversal 3o quadrante
//   line(width / 2, height, width, height / 2)
  
//   // Transversal 4o quadrante
//   line(width / 2, height, 0, height / 2)

  
//   // ==================
  
//   // Horizontal 1/4
//   line(0, height / 4, width, height / 4)
  
  
//   // Horizontal 3/4
//   line(0, height * 3/ 4, width, height * 3 / 4)
  
  
//   // Vertical 1/4
//   line(width / 4, 0, width / 4, height);
  
//   // Vertical 3/4
//   line(width * 3/4, 0, width * 3/4, height);

  
//   // ===================
  
  noStroke()
  
  let x = width * 1 / 4
  
  let y = height * 1 / 4
  
  let i = 1
  
  let d = width * 1 / 4
  
  for (let y = height * 1 /4; y <= height *  3 /4; y += height * 1 /4) {
    
    for (let x = width * 1 / 4; x <= width * 3/4; x += width * 1 /4){
      
      chance = int(random(0, 2))
      
      if (chance == 0) {
        chance_cor = int(random(0, 3))
        
        let cores = [[190,12,12], [0,128,0], [255,255,0]]
        
        fill(cores[chance_cor])
        
        chance_tamanho = int(random(0, 3))
        
        let tamanhos = [d, d / 2, d / 4]
        
        circle(x, y, tamanhos[chance_tamanho])
        
      }
      

      i ++
    }
  }



  
}