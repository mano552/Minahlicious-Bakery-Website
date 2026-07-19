/*==========================================
        MOBILE MENU
==========================================*/

const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click",()=>{

navbar.classList.toggle("active");

document.body.classList.toggle("menu-open");

});

/*==========================================
        CLOSE MENU AFTER CLICK
==========================================*/

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        document.body.classList.remove("menu-open");
    });
});

/*==========================================
        STICKY HEADER EFFECT
==========================================*/

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(255,255,255,.95)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.08)";

    } else {

        header.style.background = "rgba(255,255,255,.8)";
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,.05)";
    }

});

/*==========================================
        SMOOTH SCROLL
==========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

/*==========================================
        ACTIVE NAVIGATION
==========================================*/

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (scrollY >= sectionTop) {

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

/*==========================================
        SCROLL TO TOP BUTTON
==========================================*/

const scrollBtn = document.createElement("button");

scrollBtn.innerHTML = "↑";

scrollBtn.className = "scroll-top";

document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        scrollBtn.classList.add("show");

    }

    else{

        scrollBtn.classList.remove("show");

    }

});

scrollBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/*==========================================
        SCROLL REVEAL ANIMATION
==========================================*/

const reveals = document.querySelectorAll(

".cake-card, .why-card, .menu-item, .testimonial-card"

);

function revealSections(){

    const trigger = window.innerHeight * 0.85;

    reveals.forEach(item=>{

        const top = item.getBoundingClientRect().top;

        if(top < trigger){

            item.classList.add("fade-up");

        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();

/*==========================================
        CONTACT FORM
==========================================*/

const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const inputs = form.querySelectorAll("input, textarea");

    let valid = true;

    inputs.forEach(input=>{

        if(input.hasAttribute("required") && input.value.trim()===""){

            valid = false;

        }

    });

    if(valid){

        alert("🎉 Thank you! Your message has been sent.");

        form.reset();

    }

    else{

        alert("Please fill all required fields.");

    }

});

/*==========================================
        BUTTON RIPPLE EFFECT
==========================================*/

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const diameter=Math.max(this.clientWidth,this.clientHeight);

circle.style.width=circle.style.height=diameter+"px";

circle.style.left=e.offsetX-diameter/2+"px";

circle.style.top=e.offsetY-diameter/2+"px";

circle.classList.add("ripple");

const ripple=this.querySelector(".ripple");

if(ripple){

ripple.remove();

}

this.appendChild(circle);

});

});

/*==========================================
        PAGE LOADED
==========================================*/

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});

/*==========================================
        DARK MODE TOGGLE
==========================================*/

const themeBtn=document.getElementById("theme-toggle");

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

themeBtn.innerHTML=

document.body.classList.contains("dark")

? "☀️"

: "🌙";

});

/*==========================================
        CART COUNTER
==========================================*/

let cart=0;

const count=document.getElementById("cart-count");

document.querySelectorAll(".cake-card .btn")

.forEach(button=>{

button.addEventListener("click",()=>{

cart++;

count.innerText=cart;

});

});

/*==========================================
        CAKE SEARCH FILTER
==========================================*/

const search=document.getElementById("search");

search.addEventListener("keyup",()=>{

const value=search.value.toLowerCase();

document.querySelectorAll(".cake-card")

.forEach(card=>{

const title=

card.querySelector("h3")

.innerText

.toLowerCase();

card.style.display=

title.includes(value)

? "block"

: "none";

});

});

/*==========================================
        GALLERY LIGHTBOX
==========================================*/

const lightbox=document.getElementById("lightbox");

const lightboxImg=document.getElementById("lightbox-img");

document.querySelectorAll(".gallery img")

.forEach(image=>{

image.onclick=()=>{

lightbox.style.display="flex";

lightboxImg.src=image.src;

};

});

lightbox.onclick=()=>{

lightbox.style.display="none";

};