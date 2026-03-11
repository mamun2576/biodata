// Lightbox Gallery
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const galleryImages = document.querySelectorAll('.gallery-img');
const closeBtn = document.querySelector('.close');

galleryImages.forEach(img => {
    img.addEventListener('click', () => {
        lightbox.style.display = 'flex';
        lbImg.src = img.src;
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

// Close on clicking outside image
lightbox.addEventListener('click', (e) => {
    if(e.target !== lbImg && e.target !== closeBtn){
        lightbox.style.display = 'none';
    }
});