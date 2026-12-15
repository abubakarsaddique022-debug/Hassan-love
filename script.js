
// Select Elements

const gift = document.getElementById("gift");
const giftBtn = document.getElementById("giftBtn");
const giftMessage = document.getElementById("giftMessage");
const heartBtn = document.getElementById("heartBtn");
const progressBar = document.getElementById("progressBar");


// Gift Opening Function

function openGift() {

    if (giftMessage.classList.contains("show")) {
        return;
    }

    gift.innerHTML = "🎉";
    gift.classList.add("opened");

    giftMessage.classList.add("show");

    giftBtn.innerHTML = "Gift Opened ❤️";

    giftBtn.disabled = true;

    giftMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    // Celebration Hearts

    for (let i = 0; i < 35; i++) {
        setTimeout(createHeart, i * 100);
    }
}


// Gift Button

giftBtn.addEventListener("click", openGift);


// Gift Box Click

gift.addEventListener("click", openGift);


// Floating Hearts

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    const heartTypes = ["❤️", "💗", "💕", "💖", "✨"];

    heart.innerHTML =
        heartTypes[Math.floor(Math.random() * heartTypes.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);

}


// Automatic Hearts

setInterval(createHeart, 900);


// Scroll Progress Bar

window.addEventListener("scroll", function() {

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = (scrollTop / documentHeight) * 100;

    progressBar.style.width = progress + "%";

});


// Final Love Button

heartBtn.addEventListener("click", function() {

    for (let i = 0; i < 60; i++) {

        setTimeout(createHeart, i * 80);

    }

    heartBtn.innerHTML = "Lots of Love for You, Noor! 💗";

});


// Reveal Sections on Scroll

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.12
});


sections.forEach(function(section) {

    section.style.opacity = "0";

    section.style.transform = "translateY(35px)";

    section.style.transition = "opacity 1s ease, transform 1s ease";

    observer.observe(section);

});


// Welcome Message

console.log("A special birthday surprise for Noor ❤️");
