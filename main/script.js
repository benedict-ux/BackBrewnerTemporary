
// Wait until the page fully loads
window.addEventListener("DOMContentLoaded", () => {

  function focusSection(hash, smooth = true) {
    const target = document.querySelector(hash);
    const allSections = document.querySelectorAll(".menu-section");

    if (!target) return;

    // Hide others
    allSections.forEach(sec => {
      if (sec !== target) {
        sec.classList.add("hidden");
      } else {
        sec.classList.remove("hidden");
        target.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "center" });
      }
    });
  }

  // Prevent instant jump from browser default on load
  if (location.hash) {
    const savedHash = location.hash;
    history.replaceState(null, null, " "); // temporarily clear
    setTimeout(() => {
      history.replaceState(null, null, savedHash);
      focusSection(savedHash, true); // smooth scroll after restore
    }, 200);
  }

  // Handle menu link clicks
  document.querySelectorAll('.side-menu a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      const hash = this.getAttribute("href");
      history.pushState(null, null, hash);
      focusSection(hash, true);
    });
  });

  // Handle manual hash changes
  window.addEventListener("hashchange", () => {
    focusSection(location.hash, true);
  });

  // Restore all when clicking blank area
  document.addEventListener("click", e => {
    if (!e.target.closest(".menu-section") && !e.target.closest(".side-menu")) {
      document.querySelectorAll(".menu-section").forEach(sec => sec.classList.remove("hidden"));
    }
  });
});

// // When user clicks a drink item, redirect to popup page with its data
//   document.querySelectorAll('.item').forEach(item => {
//     item.addEventListener('click', () => {
//       const id = item.dataset.id;
//       const name = encodeURIComponent(item.dataset.name);
//       const category = encodeURIComponent(item.dataset.category);
//       const img = encodeURIComponent(item.dataset.img);
//       window.location.href = `drinkPopup.html?id=${id}&name=${name}&category=${category}&img=${img}`;
//     });
//   });

  const modal = document.getElementById("drinkModal");
  const modalImg = document.getElementById("modalImg");
  const modalName = document.getElementById("modalName");
  const closeBtn = document.querySelector(".close");

  // When you click a drink item, open the modal
  document.querySelectorAll(".item").forEach(item => {
    item.addEventListener("click", () => {
      const name = item.querySelector("p").innerText.split("\n")[0];
      const imgSrc = item.querySelector("img").src;

      modalName.textContent = name;
      modalImg.src = imgSrc;
      modal.style.display = "flex";
    });
  });

  // Close modal when clicking the close button
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // Close modal when clicking outside it
  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  // Simulated login state
// You can later replace this with real login logic (like checking localStorage or session)
let isLoggedIn = false; // <-- change to true when logged in


// Attach click events after DOM loads
// document.addEventListener("DOMContentLoaded", () => {
//   const buyBtn = document.querySelector(".buy");
//   const cartBtn = document.querySelector(".cart");

//   function checkLogin(action) {
//     if (!isLoggedIn) {
//       alert("Please login first to " + action + ".");
//       window.location.href = "login.html"; // Redirect to your login page
//     } else {
//       alert("✅ " + action + " successful!");
//       // Here you could add your actual buy/cart logic later
//     }
//   }

  // if (buyBtn) buyBtn.addEventListener("click", () => checkLogin("buy this item"));
  // if (cartBtn) cartBtn.addEventListener("click", () => checkLogin("add this to cart"));

  // let isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

// });

