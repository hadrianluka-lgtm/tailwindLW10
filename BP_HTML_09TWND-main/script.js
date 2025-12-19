document.addEventListener('DOMContentLoaded', () => {
    // Spotlight Effect
    const spotlight = document.createElement('div');
    spotlight.classList.add('spotlight');
    document.body.appendChild(spotlight);

    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        spotlight.style.background = `radial-gradient(circle 600px at ${x}px ${y}px, rgba(29, 78, 216, 0.15), transparent 80%)`;
    });

    // Lightbox Effect
    const lightbox = document.createElement('div');
    lightbox.classList.add('lightbox');
    lightbox.innerHTML = '<img src="" alt="Enlarged image">';
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('img');

    // Add click event to all images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent triggering document click
            lightboxImg.src = img.src;
            lightbox.classList.add('active');
        });
    });

    // Close lightbox on click outside image
    lightbox.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });
});
