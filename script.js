const canvas = document.getElementById('canvas')
const ctx = canvas.getContext('2d')
const input = document.getElementById('input')
const input1 = document.getElementById('input1')
const input2 = document.getElementById('input2')
const div = document.getElementById('div')

canvas.width = window.innerWidth
canvas.height = window.innerHeight

const type = ['lime', 'red', 'cyan']
const GREEN_COLOR = type[0]
const WHITE_COLOR = type[1]
const CYAN_COLOR = type[2]


class Particle {
    constructor(ctx, color) {
        this.ctx = ctx
        this.radius = 2;
        this.m = 1
        this.x = Math.random() * (canvas.width - this.radius * 2) + this.radius;
        this.y = Math.random() * (canvas.height - this.radius * 2) + this.radius;
        this.vx = Math.random() * 2 - 1
        this.vy = Math.random() * 2 - 1
        this.fx
        this.fy
        this.color = color
    }
    move() {
        if (this.x >= canvas.width || this.x <= 0) {
            this.vx *= -1
        }
        if (this.y >= canvas.height || this.y <= 0) {
            this.vy *= -1
        }
    }
    draw() {
        this.ctx.fillStyle = this.color
        this.ctx.beginPath()
        this.ctx.moveTo(this.x, this.y)
        this.ctx.arc(this.x, this.y, this.radius, 0, 2 * Math.PI)
        this.ctx.fill()
        this.ctx.stroke()
    }
}


class World {
    constructor() {
        this.ctx = ctx
        this.particlesGreen = []
        this.particlesWhite = []
        this.particlesCyan = []
        this.objParticles = {
            lime: {
                lime: 0.1503321952186525,
                red: -0.06827917229384184,
                cyan: -0.007810545619577169,
            },
            red: {
                lime: 0.4168733237311244,
                red: -0.5082510719075799,
                cyan: 0.34198589716106653,
            },
            cyan: {
                lime: -0.966389574110508,
                red: 0.40075799310579896,
                cyan: -0.6443521692417562,
            },

        }
    }

    syncQuantity(quantity, color) {
        quantity = Number(quantity) || 2;

        const targetArray = (color === GREEN_COLOR) ? this.particlesGreen :
            (color === WHITE_COLOR) ? this.particlesWhite :
                (color === CYAN_COLOR) ? this.particlesCyan : null;

        while (targetArray.length < quantity) {
            targetArray.push(new Particle(ctx, color));
        }
        while (targetArray.length > quantity) {
            targetArray.pop();
        }
    }
    getAllParticles() {
        return [...this.particlesGreen, ...this.particlesWhite, ...this.particlesCyan]
    }

    applyGravityForces() {
        const particles = this.getAllParticles()
        particles.forEach(p => { p.fx = 0; p.fy = 0; });

        for (let i = 0; i < particles.length; i++) {
            for (let j = 0; j < particles.length; j++) {
                const a = particles[i];
                const b = particles[j];
                const FNew = this.objParticles[a.color][b.color]
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const r = Math.hypot(dx, dy);
                const F = (FNew * particles[i].m) / r

                if (r > 0 && r < 80) {
                    a.fx += (F * dx)
                    a.fy += (F * dy)
                }
            }
        }
    }

    updateParticles() {
        this.particlesGreen.forEach(p => {
            p.vx = p.vx + p.fx
            p.vy = p.vy + p.fy
            p.vx *= 0.9
            p.vy *= 0.9
            p.x += p.vx;
            p.y += p.vy;
            p.move();
            p.draw();
        });
        this.particlesWhite.forEach(p => {
            p.vx = p.vx + p.fx
            p.vy = p.vy + p.fy
            p.vx *= 0.9
            p.vy *= 0.9
            p.x += p.vx;
            p.y += p.vy;
            p.move();
            p.draw();
        });
        this.particlesCyan.forEach(p => {
            p.vx = p.vx + p.fx
            p.vy = p.vy + p.fy
            p.vx *= 0.9
            p.vy *= 0.9
            p.x += p.vx;
            p.y += p.vy;
            p.move();
            p.draw();
        });
    }
}


const world = new World()
world.syncQuantity(input.value, GREEN_COLOR)
world.syncQuantity(input1.value, WHITE_COLOR)
world.syncQuantity(input2.value, CYAN_COLOR)

input.addEventListener('input', () => {
    world.syncQuantity(input.value, GREEN_COLOR)
})
input1.addEventListener('input', () => {
    world.syncQuantity(input1.value, WHITE_COLOR)
})
input2.addEventListener('input', () => {
    world.syncQuantity(input2.value, CYAN_COLOR)
})



function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    world.applyGravityForces()
    world.updateParticles()
    requestAnimationFrame(update)
}
update()


canvas.addEventListener('click', (e) => {
    const x = e.clientX
    const y = e.clientY
    console.log(x, y)
})



