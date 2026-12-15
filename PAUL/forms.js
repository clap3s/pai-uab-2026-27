const missatge = document.querySelector("#missatge");

document.querySelector("#dades").addEventListener("submit", (event) => {
  event.preventDefault();
  const formulari = event.currentTarget;
  const { nom, cognoms, correu } = formulari.elements;
  console.log("Nom:", nom.value, "Cognoms:", cognoms.value);

  if (correu.value.indexOf("@") === -1) {
    missatge.textContent = "El correu electrònic no és vàlid.";
    correu.value = "";
    correu.focus();
    return;
  }

  missatge.textContent = "Processant la seva petició";
  formulari.querySelector("button").disabled = true;
});

document.querySelector("#torn").addEventListener("submit", (event) => {
  event.preventDefault();
  const dades = new FormData(event.currentTarget);
  console.log(dades.get("torn") ?? "Cap torn seleccionat");
});

document.querySelector("#activitats").addEventListener("submit", (event) => {
  event.preventDefault();
  console.log(new FormData(event.currentTarget).getAll("activitat"));
});

document.querySelector("#llista").addEventListener("submit", (event) => {
  event.preventDefault();
  console.log(event.currentTarget.elements.color.options[2].value);
});

const enllac = document.querySelector("#commuta");
const paragraf = document.querySelector("#paragraf");
enllac.addEventListener("click", (event) => {
  event.preventDefault();
  const estavaOcult = paragraf.style.display === "none";
  paragraf.style.display = estavaOcult ? "" : "none";
  enllac.innerHTML = estavaOcult ? "JavaScript" : "Prem per veure";
  enllac.setAttribute("aria-expanded", String(estavaOcult));
});
