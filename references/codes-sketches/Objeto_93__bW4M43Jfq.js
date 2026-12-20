// Projet : Objeto 93 — id bW4M43Jfq
// URL : https://editor.p5js.org/cardosoleite99/sketches/bW4M43Jfq

unité = 200



function setup() {
  createCanvas(4 * unité, 5 * unité);

// --------------------------------

  lignes = int(random(1, 10))

// --------------------------------
  
  rectMode(CENTER)
  stroke(0, 0, 26)
  strokeWeight(unité / 75);
  fill(0, 0, 26)
  // noFill()
  noLoop();
  
// ---------------------------------


  rouge = [190,12,12]

  vert = [0,128,0]

  jeune = [255,255,0]
  

}

function draw() {
  background(137, 207, 240);


// ----------------------------------

  for (let i = 0; i <= lignes; i++) {

        strokeWeight(randomGaussian(10, 20))

        let rouge = [190,randomGaussian(12, 50),randomGaussian(12, 50)]

        let vert = [randomGaussian(25, 25), 128,randomGaussian(25, 25)]

        let jeune = [255,255,randomGaussian(25, 25)]

        chance_couleurs = int(random(0, 3))
        
        let couleurs = [rouge, vert, jeune]
        
        stroke(couleurs[chance_couleurs])

        x1 = random(0 - unité, width + unité)

        y1 = random(0 - unité, height + unité)

        x2 = random(0 - unité, width + unité)

        y2 = random(0 - unité, height + unité)

        line(x1, y1, x2, y2)
    
  }


// ---------------------------------------


    noStroke()
  
  let x = width * 1 / 4
  
  let y = height * 1 / 4
  
  let i = 1
  
  let d = width * 1 / 4
  
  for (let y = height * 1 /4; y <= height *  3 /4; y += height * 1 /4) {
    
    for (let x = width * 1 / 4; x <= width * 3/4; x += width * 1 /4){
      
      chance = int(random(0, 2))
      
      if (chance == 0) {

        let rouge = [randomGaussian(190, 30),randomGaussian(12, 50),randomGaussian(12, 50)]

        let vert = [randomGaussian(25, 25), randomGaussian(128, 30),randomGaussian(25, 25)]

        let jeune = [randomGaussian(255, 30),randomGaussian(255, 30),randomGaussian(25, 25)]


        
        chance_couleur = int(random(0, 3))
        
        let couleurs = [rouge, vert, jeune]
        
        fill(couleurs[chance_couleur])
        
        chance_taille = int(random(0, 3))
        
        let tailles = [d, d / 2, d / 4]
        
        circle(x, y, tailles[chance_taille])
        
      }
      

      i ++
    }
  }


  noLoop()

  
}