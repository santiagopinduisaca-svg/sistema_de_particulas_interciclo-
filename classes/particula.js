class Particula {
    constructor(_x, _y) {
        this.pos = createVector(_x, _y);

        this.vel = p5.Vector.random2D();
        this.vel.setMag(random(0.5, 2));

        this.tVida = int(random(100, 300));
        this.tVidaInicial = this.tVida;
        this.estaMuerta = false;
        this.diam = random(10, 30);
        this.gravedad = createVector(0, 0.98);

        this.velAngular = random(-0.1, 0.1);

        let paleta = [
            color(176, 210, 236, 255),
            color(132, 157, 187, 255), 
            color(100, 142, 192, 255), 
            color(83, 58, 51, 255)     
        ];

        this.c = random(paleta);

        //console.log('Hola, estoy viva');
    }

    update() {
        if(!this.estaMuerta) {
            this.vel.add(this.gravedad);
            this.vel.limit(4);
            //this.vel. normalize();
            //this.vel.setMag(4);
            this.vel.rotate(this.velAngular);
            this.tVida -= 1;
            this.pos.add(this.vel);

        }

        if (this.tVida <= 0 && !this.estaMuerta) {
            //console.log ('Uuuups, me morí :(');
            this.estaMuerta = true;
        }
    }
    display() {
        fill(this.c);
        noStroke(); //mantenemos sin borde

        this.diamFinal = map(this.tVida, this.tVidaInicial, 0, this.diam, 0);

        //Estela
        push();
        stroke(this.c.levels[0], this.c.levels[1], this.c.levels[2], 200);

        strokeWeight(this.diamFinal * 0.1);
        line(
            this.pos.x,
            this.pos.y,
            this.pos.x - this.vel.x * 8,
            this.pos.y - this.vel.y * 8
        );
        pop();

        circle(this.pos.x, this.pos.y, this.diamFinal);
    }
}
