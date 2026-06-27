document.addEventListener("DOMContentLoaded", function () {
  const container = document.querySelector(".animation-container");
  const video = document.querySelector(".animation-gif");

    if (sessionStorage.getItem("animationPlayed")) {
      container.classList.add("animation-hide");
      return;
    }

  video.addEventListener("ended", function () {
    container.classList.add("animation-hide");
    sessionStorage.setItem("animationPlayed", "true");
  });
});
