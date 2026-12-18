
const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resize();
window.addEventListener("resize", resize);

let progress = 0;

const totalPoints = 1200;
const totalLayers = 6;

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

    // Draw each layer one after another
    const pointsPerLayer = totalPoints / totalLayers;

    for (let layer = 0; layer < totalLayers; layer++) {

        const completedPoints = Math.max(
            0,
            Math.min(
                pointsPerLayer,
                progress - layer * pointsPerLayer
            )
        );

        const s = size * (11 + layer) / 14;

        for (let i = 0; i < completedPoints; i++) {

            const t = (i / pointsPerLayer) * Math.PI * 2;
            const p = heart(t);

            const x = cx + p.x * s;
            const y = cy + p.y * s;

            ctx.fillText("I love you", x, y);
        }
    }

    if (progress < totalPoints) {
        progress += 1;
    }

    requestAnimationFrame(animate);
}

animate();
