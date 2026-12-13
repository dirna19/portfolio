// Menu mobile : ouvre / ferme la navigation
document.addEventListener("DOMContentLoaded", function () {
  var bouton = document.querySelector(".menu-toggle");
  var nav = document.querySelector("nav");

  if (bouton && nav) {
    bouton.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
  }

  // Année automatique dans le pied de page
  var annee = document.getElementById("annee");
  if (annee) {
    annee.textContent = new Date().getFullYear();
  }
});
