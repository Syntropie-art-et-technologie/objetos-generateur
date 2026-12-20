// Projet : Objeto 77 — id eTQHXZRY_
// URL : https://editor.p5js.org/cardosoleite99/sketches/eTQHXZRY_

unidade = 200



// 04/06/2026

// Ecologia do Conhecimento

// Organização de Plano de Estudos, Pesquisa e Trabalho

// Ler Pessoas

// Observar oportunidades

// Teoria dos sistemas - Análise e Ciência de Dados

// O que importa são as intensidades e os campos;

// Visualizar as vibrações, relacionar que o que entra em contato é

// Com a subjetividade, e não com uma razão separada do ente ;

// --

// O que importa é visualizar por que caminhos andar ao

// Dialogar com as pessoas.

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
  
// //   // ==================
  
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
  
  // É importante escrever os códigos e pensar?
  
  // Sim, pelo exercício é importante, porque exercita uma musculatura
  
  // Cognitiva, é o mesmo que pensar na época da escola
  
  // A questão de fazer as contas de cabeça.
  
  // Ao mesmo tempo que é importante ter sabedoria de automatizar processos.
  
  // E esse sistema pode exercitar especificamente essa atividade.

  let yOffset = 0;
  
  while (yOffset < height) {
    let x1 = 0, x2 = width / 2, x3 = width / 4;
    
    while (x1 < width) {
      triangle(x1, yOffset, x2, yOffset, x3, yOffset + height / 4);
      
      x1 += width / 2;
      x2 += width / 2;
      x3 += width / 2;
    }
    
    yOffset += height / 2;
    
  }
  
  yOffset = height / 4;
  
  while (yOffset < height) {
    let x1 = 0, x2 = width / 2, x3 = width / 4;
    
    while (x1 < width) {
      triangle(x1, yOffset + height / 4, x2, yOffset + height / 4, x3, yOffset);
      
      x1 += width / 2;
      x2 += width / 2;
      x3 += width / 2;
    }
    
    yOffset += height / 2;
    
  }

    
    // Automação leva um tempo, que é necessário pois todos os
    // Processos seguintes tornam-se mais ágeis.
  
  // Equilíbrio do pensar e do usar o chat para chegar à conclusões.




  

  
}