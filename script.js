// ===== Shared script for all pages =====
(function () {
    const reduce = false; // effects always on (school PCs often turn animations off)
    const small = () => window.innerWidth <= 960;

    // ---------- Hamburger menu (mobile) ----------
    const menuIcon = document.getElementById("menu-icon");
    const navbar = document.querySelector(".navbar");
    const header = document.querySelector(".header");
    if (menuIcon) {
        menuIcon.onclick = function () {
            navbar.classList.toggle("open");
            menuIcon.classList.toggle("bx-x");
        };
    }

    // ---------- Headline words rise in (once, on load) ----------
    document.querySelectorAll(".split, .page-banner h1").forEach(function (el) {
        if (reduce) return;
        const words = el.textContent.trim().split(/\s+/);
        el.setAttribute("aria-label", el.textContent.trim());
        el.innerHTML = words.map(function (w, i) {
            return '<span class="w" aria-hidden="true"><span style="animation-delay:' + (0.08 * i) + 's">' + w + '</span></span>';
        }).join(" ");
        el.classList.add("split");
    });

    // ---------- Statement: wrap each word ----------
    const statement = document.querySelector(".statement .words");
    let statementWords = [];
    if (statement) {
        statement.innerHTML = statement.textContent.trim().split(/\s+/).map(w => "<span>" + w + "</span>").join(" ");
        statementWords = Array.from(statement.querySelectorAll("span"));
    }

    // ---------- Things that fade in when they enter the screen ----------
    function markRevealTargets(root) {
        root.querySelectorAll(".page-banner + section .form-box, .page-banner + section > .card, .nut-top, .tracker-layout, .grid, .band > div")
            .forEach(function (el) {
                if (el.classList.contains("grid")) el.classList.add("stagger");
                else el.classList.add("reveal");
            });
    }
    markRevealTargets(document);

    let observer = null;
    if (!reduce && "IntersectionObserver" in window) {
        observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) {
                    e.target.classList.add("show");
                    if (e.target.querySelector && e.target.querySelector("[data-count]")) countUp(e.target);
                    observer.unobserve(e.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
        document.querySelectorAll(".reveal, .stagger").forEach(el => observer.observe(el));
    } else {
        document.querySelectorAll(".reveal, .stagger").forEach(el => el.classList.add("show"));
    }

    // Cards added later by the page (search results, new posts) appear right away
    document.querySelectorAll(".grid").forEach(function (grid) {
        new MutationObserver(function () {
            if (grid.getBoundingClientRect().top < window.innerHeight) grid.classList.add("show");
        }).observe(grid, { childList: true });
    });

    // ---------- Numbers count up ----------
    function countUp(box) {
        const el = box.querySelector("[data-count]");
        if (!el || el.dataset.done) return;
        el.dataset.done = "1";
        const target = el.dataset.count;
        const start = performance.now(), dur = 1400;
        function frame(now) {
            const t = Math.min((now - start) / dur, 1), ease = 1 - Math.pow(1 - t, 3);
            if (target.includes("/")) {
                const [a, b] = target.split("/").map(Number);
                el.textContent = Math.max(1, Math.round(a * ease)) + "/" + b;
            } else {
                const dec = Number(el.dataset.dec || 0);
                el.textContent = (el.dataset.prefix || "") + (Number(target) * ease).toFixed(dec) + (el.dataset.suffix || "");
            }
            if (t < 1) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
    }

    // ---------- Scroll-driven scenes (home page) ----------
    const heroPin = document.getElementById("heroPin");
    const heroText = document.getElementById("heroText");
    const floats = Array.from(document.querySelectorAll("#floatStage .fl"));
    const hint = document.getElementById("scrollHint");
    const story = document.getElementById("story");
    const steps = story ? story.querySelectorAll(".step") : [];
    const dots = story ? story.querySelectorAll(".dots i") : [];

    // 0 at the start of an element's scroll range, 1 at the end
    function progress(el) {
        const r = el.getBoundingClientRect();
        const range = r.height - window.innerHeight;
        return range <= 0 ? 0 : Math.min(Math.max(-r.top / range, 0), 1);
    }

    let lastStep = -1;
    function onScroll() {
        if (header) header.classList.toggle("sticky", window.scrollY > 20);
        if (reduce || small()) {
            statementWords.forEach(w => w.classList.add("lit"));
            return;
        }

        if (heroPin) {
            const p = progress(heroPin);
            heroText.style.transform = "translateY(" + (-p * 120) + "px)";
            heroText.style.opacity = String(1 - p * 1.3);
            floats.forEach(function (f) {
                const sp = Number(f.dataset.speed || 1);
                f.style.transform = "translate3d(0," + (-p * 220 * sp) + "px,0) scale(" + (1 + p * 0.06 * sp) + ")";
            });
            if (hint) hint.style.opacity = p > 0.05 ? "0" : "1";
        }

        if (statementWords.length) {
            const r = statement.getBoundingClientRect();
            const p = Math.min(Math.max((window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.4), 0), 1);
            const lit = Math.round(p * statementWords.length);
            statementWords.forEach((w, i) => w.classList.toggle("lit", i < lit));
        }

        if (story) {
            const p = progress(story);
            const step = Math.min(Math.floor(p * 3), 2);
            if (step !== lastStep) {
                lastStep = step;
                steps.forEach((s, i) => s.classList.toggle("active", i === step));
                dots.forEach((d, i) => d.classList.toggle("on", i === step));
                story.querySelectorAll(".story-photo").forEach((ph, i) => ph.classList.toggle("active", i === step));
            }
        }
    }

    // Cards follow the mouse a little (desktop)
    const stage = document.getElementById("floatStage");
    if (stage && !reduce) {
        stage.parentElement.addEventListener("mousemove", function (e) {
            if (small()) return;
            const r = stage.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
            floats.forEach(function (f) {
                const sp = Number(f.dataset.speed || 1);
                f.firstElementChild.style.translate = (x * 18 * sp) + "px " + (y * 14 * sp) + "px";
            });
        });
    }

    let ticking = false;
    window.addEventListener("scroll", function () {
        if (navbar && navbar.classList.contains("open")) {
            navbar.classList.remove("open");
            if (menuIcon) menuIcon.classList.remove("bx-x");
        }
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(function () { onScroll(); ticking = false; });
        }
    }, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
})();
