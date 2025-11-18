/* ROTACIÓN SUPER SUAVE, 360°, SIN TEMBLOS, MÁS PERSPECTIVA Y MÁS RÁPIDO */
let cube = document.getElementById("cube");

let isDragging = false;
let startX, startY;
let rotX = -20;
let rotY = 20;

document.addEventListener("touchstart", e => {
    isDragging = true;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    
    // No transición al agarrar
    cube.style.transition = "transform 0s";
});

document.addEventListener("touchmove", e => {
    if (!isDragging) return;

    let dx = e.touches[0].clientX - startX;
    let dy = e.touches[0].clientY - startY;

    // Giro más rápido y suave (0.45 antes era 0.25)
    let newRotY = rotY + dx * 0.45;
    let newRotX = rotX - dy * 0.45;

    cube.style.transform = `rotateX(${newRotX}deg) rotateY(${newRotY}deg)`;
});

document.addEventListener("touchend", e => {
    isDragging = false;

    // Guardamos la rotación actual SIN que tiemble
    let transform = cube.style.transform;
    let match = transform.match(/rotateX\((-?\d+(\.\d+)?)deg\) rotateY\((-?\d+(\.\d+)?)deg\)/);

    if (match) {
        rotX = parseFloat(match[1]);
        rotY = parseFloat(match[3]);
    }

    // Devolvemos la transición suave
    cube.style.transition = "transform 0.08s linear";
});


/* ROSAS (igual que antes) */
function spawnRoses() {
    const container = document.getElementById("roses");
    const total = 10;

    for (let i = 0; i < total; i++) {
        let r = document.createElement("img");
        r.src = "rose.png";
        r.className = "rose";

        const spacing = 100 / (total + 1);
        r.style.left = `calc(${(i + 1) * spacing}% - 85px)`;

        container.appendChild(r);
    }
}

spawnRoses();

window.addEventListener('load', () => {
    const music = document.getElementById('background-music');
    music.play().catch(() => {
        console.log("El navegador bloqueó la reproducción automática.");
    });
});