document.addEventListener('DOMContentLoaded', () => {
    // Mouse Follower Logic
    const blob = document.createElement('div');
    blob.id = 'cursor-glow';
    document.body.appendChild(blob);

    let mouseX = 0;
    let mouseY = 0;
    let blobX = 0;
    let blobY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animate() {
        // Smooth follow effect using linear interpolation (lerp)
        // 0.1 is the speed factor (lower is smoother/slower)
        blobX += (mouseX - blobX) * 0.1;
        blobY += (mouseY - blobY) * 0.1;

        blob.style.transform = `translate(${blobX}px, ${blobY}px) translate(-50%, -50%)`;

        requestAnimationFrame(animate);
    }

    animate();
});
