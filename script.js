// PAGE LOADED MESSAGE
console.log("Portfolio Loaded");

// CONTACT FORM
const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(event){

event.preventDefault();

alert("Message Sent Successfully!");

form.reset();

});

// NAVBAR ACTIVE LINK
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

link.addEventListener("click", function(){

navLinks.forEach(item => {
item.classList.remove("active");
});

this.classList.add("active");

});

});

// SCROLL ANIMATION
const cards = document.querySelectorAll(".card, .project-card");

window.addEventListener("scroll", function(){

cards.forEach(card => {

const cardTop = card.getBoundingClientRect().top;

if(cardTop < window.innerHeight - 100){
card.classList.add("show");
}

});

});