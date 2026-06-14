// ===== TOP BUTTON =====
const btn = document.getElementById("goToTopBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        btn.classList.add("show");
    } else {
        btn.classList.remove("show");
    }
});

btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


// ===== SMOOTH NAV + ACTIVE LINK =====
const links = document.querySelectorAll(".nav__link");

window.addEventListener("scroll", () => {
    const scroll = window.scrollY + 150;

    document.querySelectorAll("section").forEach(sec => {
        if (scroll >= sec.offsetTop && scroll < sec.offsetTop + sec.offsetHeight) {
            links.forEach(l => l.classList.remove("active"));
            document
                .querySelector(`a[href="#${sec.id}"]`)
                ?.classList.add("active");
        }
    });
});

links.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();

        const id = link.getAttribute("href");
        document.querySelector(id).scrollIntoView({ behavior: "smooth" });
    });
});


// ===== LOADING BAR =====
const bar = document.getElementById("loading-bar");

let w = 0;
const int = setInterval(() => {
    if (w < 90) {
        w += Math.random() * 10;
        bar.style.width = w + "%";
    }
}, 200);

window.addEventListener("load", () => {
    bar.style.width = "100%";
    setTimeout(() => bar.style.display = "none", 500);
    clearInterval(int);
});