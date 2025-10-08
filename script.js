// const hamburger = document.querySelector(".nav__hamburger");
// const linksContainer = document.querySelector(".navbar_menu");
// const links = document.querySelectorAll(".navbar_items");
// const menuMessage = document.getElementById("menu-message");

// function updateMenuMessage() {
//   if (linksContainer.classList.contains("active")) {
//     menuMessage.innerHTML = `
// <a href="index.html">HOME</a><br>
// <a href="program.html">PROGRAMS</a><br>
// <a href="FAQ.html">FAQ</a><br>
// <a href="about.html">ABOUT</a><br>
// <a href="contact.html">CONTACT</a><br>
//     `;
//   } else {
//     menuMessage.innerHTML = "";
//   }
// }

// hamburger.addEventListener("click", () => {
//   linksContainer.classList.toggle("active");
//   hamburger.classList.toggle("active");
//   updateMenuMessage();
// });

// window.addEventListener("resize", () => {
//   if (window.innerWidth > 750) {
//     linksContainer.classList.remove("active");
//     hamburger.classList.remove("active");
//     updateMenuMessage();
//   } else {
//     closeMenu();
//     updateMenuMessage();
//   }
// });

// if (window.innerWidth > 750) {
//   linksContainer.classList.remove("active");
//   hamburger.classList.remove("active");
//   updateMenuMessage();
// } else {
//   closeMenu();
//   updateMenuMessage();
// }
// function closeMenu() {
//   links.forEach((link) => {
//     link.addEventListener("click", () => {
//       linksContainer.classList.remove("active");
//       hamburger.classList.remove("active");
//       updateMenuMessage();
//     });
//   });
// }
