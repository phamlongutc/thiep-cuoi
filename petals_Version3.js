// Hiệu ứng hoa rơi đơn giản

const canvas = document.getElementById('petals-canvas');
const ctx = canvas.getContext('2d');
let petals = [];

// Responsive canvas
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Petal class
class Petal {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = -20 - Math.random() * 80;
        this.size = 12 + Math.random() * 14;
        this.speedY = 0.8 + Math.random();
        this.speedX = Math.random() * 0.6 - 0.3;
        this.angle = Math.random() * 2 * Math.PI;
        this.angularSpeed = 0.01 + Math.random() * 0.02;
        this.opacity = 0.6 + Math.random() * 0.4;
        this.color = ['#ffc2ef','#fcadb2','#da8ba5','#ffb4d2','#fcc0df'][
            Math.floor(Math.random()*5)];
    }
    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.beginPath();
        // Vẽ cánh hoa dạng elip lệch
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(
            this.size * 0.12, -this.size * 0.5,
            this.size, -this.size * 0.6,
            0, -this.size
        );
        ctx.bezierCurveTo(
            -this.size, -this.size * 0.6,
            -this.size * 0.12, -this.size * 0.5,
            0, 0
        );
        ctx.closePath();
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
    }
    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.angle += this.angularSpeed;
        if (this.y > canvas.height + 40) {
            this.reset();
            this.y = -20;
        }
        if (this.x < -40 || this.x > canvas.width + 40) {
            this.x = Math.random() * canvas.width;
            this.y = -30;
        }
    }
}

// Khởi tạo cánh hoa
function createPetals() {
    petals = [];
    let total = Math.max(30, Math.floor(window.innerWidth * 0.07));
    for (let i=0; i < total; i++) {
        petals.push(new Petal());
    }
}
createPetals();
window.addEventListener('resize', createPetals);

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let p of petals) {
        p.update();
        p.draw(ctx);
    }
    requestAnimationFrame(animate);
}
animate();