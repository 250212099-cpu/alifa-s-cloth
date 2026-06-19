// =========================
// MENU MOBILE
// =========================

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

  navMenu.classList.toggle("active");

});


// =========================
// FILTER CATEGORY
// =========================

function filterProducts(category){

  const cards =
  document.querySelectorAll(".card");

  const buttons =
  document.querySelectorAll(".category-btn");

  // HAPUS ACTIVE SEMUA
  buttons.forEach(btn => {

    btn.classList.remove("active");

  });

  // TAMBAH ACTIVE KE BUTTON YANG DIKLIK
  event.target.classList.add("active");

  // FILTER PRODUK
  cards.forEach(card => {

    if(category === "all"){

      card.style.display = "block";

    }

    else if(
      card.classList.contains(category)
    ){

      card.style.display = "block";

    }

    else{

      card.style.display = "none";

    }

  });

}


// =========================
// SEARCH PRODUK
// =========================

const searchInput =
document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {

  const value =
  searchInput.value.toLowerCase();

  const cards =
  document.querySelectorAll(".card");

  cards.forEach(card => {

    const text =
    card.innerText.toLowerCase();

    if(text.includes(value)){

      card.style.display = "block";

    }

    else{

      card.style.display = "none";

    }

  });

});


// =========================
// ANIMATION CARD
// =========================

const cards =
document.querySelectorAll(".card");

window.addEventListener("scroll", () => {

  cards.forEach(card => {

    let position =
    card.getBoundingClientRect().top;

    let screenPosition =
    window.innerHeight / 1.2;

    if(position < screenPosition){

      card.classList.add("show");

    }

  });

});


// =========================
// WISHLIST LOVE BUTTON
// =========================

const loves =
document.querySelectorAll(".love");

loves.forEach(love => {

  love.addEventListener("click", () => {

    love.classList.toggle("liked");

    if(
      love.classList.contains("liked")
    ){

      love.innerHTML =
      '<i class="fa-solid fa-heart"></i>';

      love.style.color = "#ff2e63";

    }

    else{

      love.style.color = "#ff7da5";

    }

  });

});


// =========================
// CART SYSTEM
// =========================

let cartCount = 0;

const cartCounter =
document.querySelector(".cart-count");

const buyButtons =
document.querySelectorAll(".buy-btn");

buyButtons.forEach(button => {

  button.addEventListener("click", () => {

    cartCount++;

    cartCounter.innerHTML =
    cartCount;

    alert(
      "Produk berhasil dimasukkan ke keranjang 🛒💖"
    );

  });

});


// =========================
// SCROLL NAVBAR EFFECT
// =========================

window.addEventListener("scroll", () => {

  const header =
  document.querySelector("header");

  if(window.scrollY > 50){

    header.style.padding =
    "15px 8%";

    header.style.boxShadow =
    "0 10px 25px rgba(0,0,0,0.08)";

  }

  else{

    header.style.padding =
    "20px 8%";

    header.style.boxShadow =
    "0 5px 20px rgba(255,182,193,0.2)";

  }

});


// =========================
// AUTO TEXT HERO
// =========================

const texts = [

  "Fashion Pastel For Beautiful Women 💖",

  "Elegant Style Everyday ✨",

  "Cute Outfit & Luxury Accessories 👜"

];

let index = 0;

const heroTitle =
document.querySelector(".hero-text h1");

setInterval(() => {

  index++;

  if(index >= texts.length){

    index = 0;

  }

  heroTitle.innerHTML = texts[index];

}, 3000);
