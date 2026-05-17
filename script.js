const header = document.querySelector(".site-header");
const drifting = document.querySelectorAll("[data-drift]");

const updateScene = () => {
  const scroll = window.scrollY;

  header.classList.toggle("is-scrolled", scroll > 28);

  drifting.forEach((element) => {
    const speed = Number(element.dataset.drift || 0);
    element.style.translate = `0 ${scroll * speed}px`;
  });
};

window.addEventListener("scroll", updateScene, { passive: true });
updateScene();
