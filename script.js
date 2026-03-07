
// Scroll Progress Bar
// Scroll Reveal Animation for About Section

const aboutSection = document.querySelector(".about");

window.addEventListener("scroll", () => {

const sectionTop = aboutSection.getBoundingClientRect().top;
const screenHeight = window.innerHeight;

if(sectionTop < screenHeight - 100){

aboutSection.classList.add("show");

}

});


// Counter Animation

const counters =
document.querySelectorAll(".counter");

counters.forEach(counter => {

counter.innerText = '0';

const updateCounter = () => {

const target = +counter.getAttribute("data-target");

const c = +counter.innerText;

const increment = target / 200;

if(c < target){

counter.innerText =
`${Math.ceil(c + increment)}`;

setTimeout(updateCounter,10);

}else{

counter.innerText = target;

}

};

updateCounter();

});


// Testimonial Slider Animation

let testimonialCards =
document.querySelectorAll(".testimonial-card");

let currentTestimonial = 0;

function showTestimonial(){

testimonialCards.forEach(card => {
card.classList.remove("active");
});

currentTestimonial++;

if(currentTestimonial >= testimonialCards.length){
currentTestimonial = 0;
}

testimonialCards[currentTestimonial]
.classList.add("active");

}

setInterval(showTestimonial, 3500);


// Booking Form Animation

document
.getElementById("bookingForm")
.addEventListener("submit", function(e){

e.preventDefault();

const button = document.querySelector(".reserve-btn");

button.innerText = "Booking...";

setTimeout(()=>{

button.innerText = "Table Reserved ✓";

button.style.background = "#28a745";

},1500);

});


// Dark Mode Toggle

const toggle =
document.getElementById("darkToggle");

toggle.onclick = () => {

document.body.classList.toggle("light");

};
// DARK MODE TOGGLE

const toggleBtn = document.getElementById("darkToggle");
const icon = toggleBtn.querySelector("i");

toggleBtn.addEventListener("click", () => {

document.body.classList.toggle("light-mode");

if(document.body.classList.contains("light-mode")){
icon.classList.remove("fa-moon");
icon.classList.add("fa-sun");
}else{
icon.classList.remove("fa-sun");
icon.classList.add("fa-moon");
}

});
function toggleDropdown() {
    var menu = document.getElementById("exploreMenu");

    if(menu.style.display === "block"){
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}