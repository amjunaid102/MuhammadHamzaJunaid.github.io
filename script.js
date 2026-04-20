document.addEventListener("DOMContentLoaded", function () {
    console.log("JS is working");
    document.querySelectorAll('.typing-text-animation').forEach(el => {
        console.log(el);
        // const text = el.textContent.trim();
        const text = el.dataset.text || el.textContent.trim();
        let index = 0;
        let isDeleting = false;

        el.textContent = ""; // clear initially

        function typeEffect() {
            if (!isDeleting) {
            el.textContent = text.slice(0, index++);
            
            if (index > text.length) {
                isDeleting = true;
                setTimeout(typeEffect, 1200); // pause before delete
                return;
            }
            } else {
            el.textContent = text.slice(0, index--);
            
            if (index === 0) {
                isDeleting = false;
            }
            }

            setTimeout(typeEffect, isDeleting ? 50 : 100);
        }

        typeEffect();
    });
});