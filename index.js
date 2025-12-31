const hiddenElements = document.querySelectorAll('.hidden');

function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.85; // نقطة تفعيل الحركة

    hiddenElements.forEach(el => {
        const elTop = el.getBoundingClientRect().top;

        if(elTop < triggerBottom){
            el.classList.add('show');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // لتفعيل الحركة فور تحميل الصفحة إذا العناصر موجودة في الشاشة

    window.addEventListener("scroll", function () {
        let navbar = document.querySelector(".navbar");
        if (window.scrollY > 100) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });
