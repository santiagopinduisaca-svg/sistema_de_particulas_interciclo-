let sp = [];

function setup() {
    angleMode(DEGREES);
	createCanvas(windowWidth, windowHeight);
}

function draw() {
background(181, 172, 163);

    for(let i = 0; i < sp.length-1; i++ ){
        noFill(0);
        stroke(132, 157, 187, 120);
        strokeWeight(1);
        line(sp[i].pos.x, sp[i].pos.y, sp[i + 1].pos.x, sp[i + 1].pos.y);
    }

    for (const [index, particula] of sp.entries()) {
        particula.update();
        particula.display();
        if (particula.estaMuerta) {
            sp.splice(index, 1);
            console.log('n Partículas: ' + sp.length);
        }

    }

    

    let np = new Particula(mouseX, mouseY);
    sp.push(np);
 
}

function mouseClicked() {
    let np = new Particula(mouseX, mouseY);
    sp.push(np);

    console.log('n Partículas: ' + sp.length);
}
