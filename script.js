// typing effect (reads data-text from element)
document.addEventListener("DOMContentLoaded", () => {
    const el = document.querySelector(".typing");
    if (!el) return;
    const text = el.getAttribute("data-text") || "";
    let i = 0;
    el.textContent = "";
    function type() {
        if (i <= text.length) {
            el.textContent = text.slice(0, i);
            i++;
            setTimeout(type, 20);
        }
    }
    type();
});
