const rotatingWord = document.getElementById("rotatingWord");

if (rotatingWord) {
  const words = ["Blender", "Modeling", "Rendering", "Animation", "Portfolio"];
  let wordIndex = 0;

  setInterval(() => {
    rotatingWord.classList.add("is-changing");

    setTimeout(() => {
      wordIndex = (wordIndex + 1) % words.length;
      rotatingWord.textContent = words[wordIndex];

      rotatingWord.classList.remove("is-changing");
      rotatingWord.style.animation = "none";

      requestAnimationFrame(() => {
        rotatingWord.style.animation = "";
      });
    }, 320);
  }, 1800);
}

const accessCard = document.getElementById("accessCard");

if (accessCard) {
  accessCard.addEventListener("mousemove", (event) => {
    const rect = accessCard.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 5;
    const rotateX = ((centerY - y) / centerY) * 5;

    accessCard.style.setProperty("--tilt-x", `${rotateX}deg`);
    accessCard.style.setProperty("--tilt-y", `${rotateY}deg`);
  });

  accessCard.addEventListener("mouseleave", () => {
    accessCard.style.setProperty("--tilt-x", "0deg");
    accessCard.style.setProperty("--tilt-y", "0deg");
  });

  accessCard.addEventListener("click", (event) => {
    event.preventDefault();

    const targetPage = accessCard.getAttribute("href");

    accessCard.classList.add("is-opening");

    setTimeout(() => {
      window.location.href = targetPage;
    }, 420);
  });
}


