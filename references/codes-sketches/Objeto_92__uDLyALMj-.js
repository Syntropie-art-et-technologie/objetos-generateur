// Projet : Objeto 92 — id uDLyALMj-
// URL : https://editor.p5js.org/cardosoleite99/sketches/uDLyALMj-

unité = 200



function setup() {
  createCanvas(4 * unité, 5 * unité);

  lignes = int(random(1, 30))


}

function draw() {
  background(137, 207, 240);

  for (i = 0; i <= lignes; i++) {

        strokeWeight(randomGaussian(10, 20))

        chance_couleurs = int(random(0, 3))
        
        let couleurs = [[190,12,12], [0,128,0], [255,255,0]]
        
        stroke(couleurs[chance_couleurs])

        x1 = random(0 - unité, width + unité)

        y1 = random(0 - unité, height + unité)

        x2 = random(0 - unité, width + unité)

        y2 = random(0 - unité, height + unité)

        line(x1, y1, x2, y2)
    
  }

  noLoop()

  
}