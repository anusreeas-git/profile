// Smooth scroll for navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});


// Highlight active navigation while scrolling
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });

});


// Typing Effect
const text = [
    "AI & ML Student",
    "Power BI Enthusiast",
    "Aspiring Data Analyst",
    "Web Development Learner"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

const typing = document.createElement("h2");
typing.style.color = "#2563eb";
typing.style.marginTop = "15px";

document.querySelector(".hero").appendChild(typing);

(function type(){

    if(count === text.length){
        count = 0;
    }

    currentText = text[count];

    letter = currentText.slice(0, ++index);

    typing.textContent = letter;

    if(letter.length === currentText.length){

        count++;
        index = 0;

        setTimeout(type,1500);

    }else{

        setTimeout(type,100);

    }

})();