document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("slide_container");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");

     // Berechnung der Breite eines Slides
    const getSlideWidth = () => container.clientWidth;

    // --- 1. VERWALTUNG DER PFEILE UND VIDEOS ---
    const handleScrollEffects = () => {
    const scrollLeft = container.scrollLeft;
    const maxScrollLeft = container.scrollWidth - container.clientWidth;

    // Verwaltung der Pfeile
    prevBtn.style.display = scrollLeft <= 5 ? "none" : "block";
    nextBtn.style.display = scrollLeft >= maxScrollLeft - 5 ? "none" : "block";

   // Verwaltung der Videos – pausieren nur, wenn der Slide nicht sichtbar ist
    const slides = container.children;
    Array.from(slides).forEach((slide, index) => {
        const video = slide.querySelector("video");
        if (!video) return;

        const slideLeft = index * container.clientWidth;
        const isVisible = Math.abs(scrollLeft - slideLeft) < 50;

        if (isVisible) {
            video.play();    // ← abspielen, wenn der Slide sichtbar ist
        } else {
            video.pause();  // ← pausieren, wenn der Slide nicht sichtbar ist
        }
    });
};

     // --- 2. EVENT-LISTENER ---

    // Klick auf den rechten Pfeil
    nextBtn.addEventListener("click", () => {
        container.scrollBy({
            left: getSlideWidth(),
            behavior: "smooth"
        });
    });

    // Klick auf den linken Pfeil
    prevBtn.addEventListener("click", () => {
        container.scrollBy({
            left: -getSlideWidth(),
            behavior: "smooth"
        });
    });

// Erkennung des Scrollens (ausgelöst durch Klicks oder Wischgesten)
    container.addEventListener("scroll", handleScrollEffects);

// Initialisierung beim Laden (damit der linke Pfeil anfangs ausgeblendet ist)
    handleScrollEffects();
});