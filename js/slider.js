document.addEventListener("DOMContentLoaded", function () {
  let index = 0;
  const slider = document.getElementById("slider");
  const totalSlides = slider.children.length;

  setInterval(() => {
    index++;
    if (index >= totalSlides) index = 0;
    slider.style.transform = `translateX(-${index * 100}%)`;
  }, 3000);
});

