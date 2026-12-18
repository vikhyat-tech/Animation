
const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resize();
window.addEventListener("resize", resize);

let scale = 1;
let progress = 0;

function heart(t) {
    return {
        x: 16 * Math.pow(Math.sin(t), 3),
        y: -(13 * Math.cos(t)
            - 5 * Math.cos(2 * t)
            - 2 * Math.cos(3 * t)
            - Math.cos(4 * t))
    };
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const size = Math.min(canvas.width, canvas.height) / 38;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    ctx.fillStyle = "#ffb6c1";
    ctx.font = "bold 9px Arial";
    ctx.textAlign = "center";

    for (let layer = 11; layer <= 16; layer++) {
        const s = size * layer / 14;

        for (let i = 0; i < progress; i++) {
            const t = (i / 120) * Math.PI * 2;
            const p = heart(t);

            ctx.fillText(
                "I love you",
                cx + p.x * s,
                cy + p.y * s
            );
        }
    }

    progress += 0.2;

    if (progress > 120) {
        progress = 120;
    }

    requestAnimationFrame(animate);
}

animate();
