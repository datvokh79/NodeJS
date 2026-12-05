// TECHVAULT - Hiệu ứng giao diện

document.addEventListener("DOMContentLoaded", () => {
    console.log("TECHVAULT: Giao diện đã sẵn sàng!");

    // Hiệu ứng xuất hiện khi cuộn trang
    const cards = document.querySelectorAll(".category-card");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15
        });

        cards.forEach((card) => observer.observe(card));
    } else {
        cards.forEach((card) => card.classList.add("is-visible"));
    }
});