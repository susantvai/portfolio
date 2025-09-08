// 1) Put every image filename from /images here.
//    If a name has spaces, KEEP them; we'll encode safely.
const IMAGE_FILES = [
    "1.jpg",
    "2.jpg",
    "3.jpg",
    "12.jpg",
    "22.jpg",
    "biki 2.jpg",
    "da.jpg",
    "dai.png",
    "dff.jpg",
    "f.jpg",
    "f2.jpg",
    "ff.jpg",
    "ffffffffff.jpg",
    "fin.jpg",
    "final.jpg",
    "finall sqs.png",
    "rrr.jpg",
    "s1.jpg",
    "second 1.jpg",
    "ss.jpg",
    "Untitled-1.jpg",
    "profile.jpg"
];

// Optional: quick metadata per file (category / views). Omit if you don't need it.
const META = {
    "1.jpg": { category: "Galley", views: "2.3M" },
    "2.jpg": { category: "Gallery", views: "1.8M" },
    "12.jpg": { category: "Gallery", views: "950K" },
    // ...add only what you want; the rest will just show title
};

// DOM
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");
const parallaxBg = document.querySelector(".parallax-bg");
const galleryGrid = document.getElementById("galleryGrid");

// Utils
const toTitle = (name) =>
    name
        .replace(/\.[a-z0-9]+$/i, "")      // remove extension
        .replace(/[_-]+/g, " ")            // _ or - to spaces
        .replace(/\s+/g, " ")              // collapse spaces
        .trim()
        .replace(/\b\w/g, (m) => m.toUpperCase()); // Title Case

// Build full src safely (handles spaces)
const srcFor = (file) => `images/${encodeURI(file)}`;

// Generate gallery items from IMAGE_FILES
function generateGallery() {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = "";

    IMAGE_FILES.forEach((file, index) => {
        const meta = META[file] || {};
        const title = toTitle(file);
        const category = meta.category || "Gallery";
        const views = meta.views; // may be undefined

        const item = document.createElement("div");
        item.className = "gallery-item";
        item.style.animationDelay = `${index * 0.07}s`;

        item.innerHTML = `
      <div class="gallery-image-container">
        <img
          src="${srcFor(file)}"
          alt="${title}"
          class="gallery-image"
          loading="lazy"
          onerror="this.src='images/${encodeURI("profile.png")}';this.alt='Image not found';"
        />
        <div class="gallery-overlay"></div>
        <div class="gallery-overlay-content">
          <span class="gallery-badge">${category}</span>
        </div>
      </div>
      
    `;

        galleryGrid.appendChild(item);
    });
}

// ---------- everything below is your existing effects ----------
let mouseX = 0, mouseY = 0, scrollY = 0;
document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    if (cursorDot) { cursorDot.style.left = mouseX + "px"; cursorDot.style.top = mouseY + "px"; }
    if (cursorOutline) { cursorOutline.style.left = mouseX - 20 + "px"; cursorOutline.style.top = mouseY - 20 + "px"; }
});

window.addEventListener("scroll", () => {
    scrollY = window.scrollY;
    if (parallaxBg) parallaxBg.style.transform = `translateY(${scrollY * 0.5}px)`;
});

function addHoverEffects() {
    const buttons = document.querySelectorAll(".btn");
    const galleryItems = document.querySelectorAll(".gallery-item");
    buttons.forEach((b) => {
        b.addEventListener("mouseenter", () => { if (cursorOutline) { cursorOutline.style.transform = "scale(1.5)"; cursorOutline.style.borderColor = "var(--primary)"; } });
        b.addEventListener("mouseleave", () => { if (cursorOutline) { cursorOutline.style.transform = "scale(1)"; cursorOutline.style.borderColor = "rgba(132, 204, 22, 0.5)"; } });
    });
    galleryItems.forEach((it) => {
        it.addEventListener("mouseenter", () => { if (cursorOutline) { cursorOutline.style.transform = "scale(1.2)"; cursorOutline.style.borderColor = "var(--accent)"; } });
        it.addEventListener("mouseleave", () => { if (cursorOutline) { cursorOutline.style.transform = "scale(1)"; cursorOutline.style.borderColor = "rgba(132, 204, 22, 0.5)"; } });
    });
}

function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll(".gallery-item").forEach((item, i) => {
        item.style.opacity = "0";
        item.style.transform = "translateY(30px)";
        item.style.transition = `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`;
        observer.observe(item);
    });
}

function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
        a.addEventListener("click", (e) => {
            e.preventDefault();
            const target = document.querySelector(a.getAttribute("href"));
            if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    generateGallery();
    setTimeout(() => { addHoverEffects(); setupScrollAnimations(); setupSmoothScrolling(); }, 100);
});

window.addEventListener("resize", () => { });
