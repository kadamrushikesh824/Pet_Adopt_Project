// Interactivity for tabs and buttons
// Tab switching, Adopt Me, CTA, and Donate button actions

document.addEventListener("DOMContentLoaded", function () {
  // Tab switching
  const tabBtns = document.querySelectorAll(".tab-btn");
  const petCards = document.querySelectorAll(".pet-card");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const tab = btn.getAttribute("data-tab");
      petCards.forEach((card) => {
        if (card.classList.contains(tab)) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // Adopt Me button
  document.querySelectorAll(".adopt-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      alert("Thank you for your interest! We will contact you soon.");
    });
  });

  // CTA button
  const ctaBtn = document.querySelector(".cta-btn");
  if (ctaBtn) {
    ctaBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Donate button
  const donateBtn = document.querySelector(".donate-btn");
  if (donateBtn) {
    donateBtn.addEventListener("click", function () {
      alert("Thank you for your support!");
    });
  }
});
