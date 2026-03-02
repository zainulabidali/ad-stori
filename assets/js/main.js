console.log("Ad Story Website Loaded");


const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    const updateCount = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const increment = target / 100;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(updateCount, 20);
        } else {
            counter.innerText = target;
        }
    };

    updateCount();
});

function toggleFAQ(element) {
    element.parentElement.classList.toggle("active");
}
function toggleLang() {
  alert("Arabic version coming soon. We can fully localize later.");
}