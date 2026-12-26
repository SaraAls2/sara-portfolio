// Image Lightbox

const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.querySelector(".close-lightbox");
const prevButton = document.querySelector(".lightbox-prev");
const nextButton = document.querySelector(".lightbox-next");
if (lightbox && lightboxImage && closeLightbox && prevButton && nextButton) {
let currentImageIndex = 0;

function showImage(index) {
    currentImageIndex = (index + galleryImages.length) % galleryImages.length;
    lightboxImage.src = galleryImages[currentImageIndex].src;
}

galleryImages.forEach((image, index) => {
    image.addEventListener("click", () => {
        showImage(index);
        lightbox.classList.add("active");
    });
});

nextButton.addEventListener("click", (event) => {
    event.stopPropagation();
    showImage(currentImageIndex + 1);
});

prevButton.addEventListener("click", (event) => {
    event.stopPropagation();
    showImage(currentImageIndex - 1);
});

function closeImageLightbox() {
    lightbox.classList.remove("active");
}

closeLightbox.addEventListener("click", closeImageLightbox);

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        closeImageLightbox();
    }
});

document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeImageLightbox();
    }

    if (event.key === "ArrowRight") {
        showImage(currentImageIndex + 1);
    }

    if (event.key === "ArrowLeft") {
        showImage(currentImageIndex - 1);
    }
});
}
// Unified Scroll Reveal Animation
const revealElements = document.querySelectorAll(
    ".skill-card, .project-card, .reveal"
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});